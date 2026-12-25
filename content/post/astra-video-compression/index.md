---
title: What does Astra skip in a video?
date: '2026-12-25T19:49:00+08:00'
layout: essay
url: /articles/astra-video-compression/
authors: [admin]
tags: [AI, Video Understanding, Visual Tokens]
categories: [个人观察]
summary: "Eight copies of the same gray frame cost GPT-6.3 Astra 3,008 input tokens. Turning on compression brought that down to 1,788, a saving of 40.6%. If nothing moved, why did the model still need so many tokens?"
links:
  - name: 中文版
    url: articles/astra-video-compression/zh/
    hreflang: zh-CN
note: "Adapted from the experiments published by Yuwei Niu and LMMs-Evangelist at LMMs-Lab on December 17, 2026. The proposed rules explain the observed counts. The internal implementation remains unconfirmed."
---

## Four frames in three orders {#pairs}

In [a test published by LMMs-Lab](https://www.lmms-lab.com/posts/openai-visual-token-compression/?lang=cn), the authors took two dark gray frames (A) and two light gray frames (B), each 256 pixels square. They set compression to 0.05 and changed only the order.

| Sequence | Adjacent matches | Input tokens |
|:--|:--|--:|
| ABAB | None | 820 |
| ABBA | BB | 746 |
| AABB | AA and BB | 672 |

Each match saved 74 tokens. The revealing case is ABBA. Fixed pairs of frames 1–2 and 3–4 would split the two Bs.

The authors inferred that Astra checks neighboring frames of the same dimensions in sequence. It takes the first pair that saves tokens and moves past both frames. Otherwise it keeps the first frame and compares the second with the third. Each frame can belong to only one pair.

## How much of the second frame survives? {#patches}

The proposed rule keeps the first frame in full. It divides the second into 32 × 32 pixel patches and compares each with the same location in the first. At a compression setting of 0.05, a patch stays if its structural similarity (SSIM), averaged across red, green and blue, falls below 0.95. The top-left and bottom-right patches always stay.

That explains the eight gray frames. Each 512 × 512 frame has 256 patches. The second frame in each pair keeps just two corners. The measured counts fit a simple rule. Multiply the patch count by 1.2 and round down. Going from 256 patches to two cuts the variable cost from 307 tokens to two. Four pairs save **4 × 305 = 1,220 tokens**.

That’s an estimated 49.5% of the visual input. The prompt and tool descriptions bring the saving for the whole request down to 40.6%.

A related method, [Gated Residual Tokenization](https://arxiv.org/html/2509.14199v2#S3.SS2), can keep a single full frame for a scene and record changes across several frames that follow. The proposed rule for Astra starts each pair with a fresh full frame. That puts the savings for a perfectly still scene at roughly half the visual input.

## A one-pixel shift {#details}

A pale square, two patches wide and two high, appeared on a gray background in the second frame. The authors asked Astra which quadrant it was in. They tested twelve positions and then moved each square one pixel to the right and one pixel down.

| Square position | Compression off | Compression on |
|:--|--:|--:|
| Edges on grid lines | 11/12 correct | 0/12 correct |
| Shifted by one pixel | 12/12 correct | 12/12 correct |

With the edges on grid lines, each affected patch brightened uniformly, too little to cross the threshold. The shift put the square and the background inside the same patches. The contrast along the edges was enough to keep the outline.

**Reading every frame still leaves room to skip details within it.** In four tests involving small text or a moving ball, asking for frame-by-frame inspection left compression at 0.05. Explicitly requesting zero turned it off in all four corresponding tests.

The predicted savings matched all 223 follow-up measurements with an uncompressed baseline in the [published records](https://github.com/Purshow/astra-video-probe). Some inputs repeat and some measurements share a baseline. The API reports totals. The pairings and patch selections remain inferences.
