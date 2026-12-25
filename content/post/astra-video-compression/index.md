---
title: What does Astra skip in a video?
date: '2026-12-25T19:49:00+08:00'
layout: essay
url: /articles/astra-video-compression/
authors: [admin]
tags: [AI, Video Understanding, Visual Tokens]
categories: [个人观察]
summary: "With video compression on, GPT-6.3 Astra missed a pale gray square in twelve different positions. Move each square one pixel to the right and one pixel down and it gets all twelve right. The square is the same size, the same shade of gray, and on screen for exactly as long. What changed?"
links:
  - name: 中文版
    url: articles/astra-video-compression/zh/
    hreflang: zh-CN
---

## Too big to miss {#square}

The video is two frames long. The first is a flat gray image, 256 pixels square. In the second, a slightly lighter square appears. At 64 pixels on a side it takes up a sixteenth of the picture. All Astra has to do is name the quadrant.

Here’s what happened [at twelve positions](https://www.lmms-lab.com/posts/openai-visual-token-compression/), with frame compression off and on.

| Square position | Compression off | Compression on |
|:--|--:|--:|
| Edges on a 32-pixel grid | 11/12 correct | 0/12 correct |
| Shifted by one pixel | 12/12 correct | 12/12 correct |

What caught my eye was the zero. In every one of those twelve cases, Astra said there was no square. And in every case, shifting it by one pixel added exactly eight tokens to the input. Turn compression off and both positions cost the same.

What could those eight tokens possibly buy?

## Which frames get paired? {#pairs}

The API gives us a total token count for the request. To see what goes into that number, start with two dark gray frames (A) and two light gray ones (B). Keep the resolution at 256 × 256 and compression at 0.05. Change only the order.

| Sequence | Adjacent matches | Input tokens |
|:--|:--|--:|
| ABAB | None | 820 |
| ABBA | BB | 746 |
| AABB | AA and BB | 672 |

Each extra pair of identical neighbors saves 74 tokens. In ABAB both images repeat, but having a different frame in between wipes out the saving. ABBA tells us a pair can start at frame two. A fixed split down the middle would separate the Bs.

Now give the middle frame a choice. In one three-frame test, the first two frames have just enough in common to save one token. The last two are identical and could save 74. The input drops from 735 tokens to 734. It looks as though **the first pair that saves anything wins**, and neither frame gets another turn.

This also explains why a perfectly still shot can be surprisingly expensive. For eight identical frames, the pairs would be 1–2, 3–4, 5–6 and 7–8. Each odd-numbered frame goes in at full cost. A method like [Gated Residual Tokenization](https://arxiv.org/html/2509.14199v2#S3.SS2) can start with one full frame and then track changes through the rest of a shot. Pairing starts over four times.

## What survives in the second frame? {#patches}

Take a larger gray frame, 512 pixels square. Brighten 256 pixels in the top-left corner, keeping them together in a little square. The two frames cost 807 tokens. Spread the same number of bright pixels across the image, one every 32 pixels in each direction, and the count jumps to 1,112.

Draw a grid of 32 × 32 pixel patches over the image. The first edit touches one patch. The second touches all 256. How widely the changes are scattered appears to matter a great deal.

Here’s a way to predict the counts. Compare each patch with the same location in the previous frame. Compute structural similarity (SSIM) separately for red, green and blue, average the three values and subtract the result from one. At a compression setting of 0.05, keep patches whose difference exceeds 0.05. Always include the top-left and bottom-right patches of the full image, counting each only once.

Every five additional patches cost six tokens. For the part of the bill that varies with patch count, multiply by 1.2 and round down.

That puts a full frame of 256 patches at 307 tokens. If the next frame is identical, its two corners cost two tokens. Four pairs save **4 × (307 − 2) = 1,220 tokens**. That accounts for the entire drop from 3,008 to 1,788 in the eight-frame test. The saving is about 49.5% of the estimated visual input and 40.6% of the whole request, which includes the prompt and tool descriptions.

## Eight tokens for an outline {#details}

Back to the missing square. The background has a gray value of 96 and the square is 132. When the edges line up with the grid, four patches go from one flat shade to another. The difference score is 0.0486, just shy of 0.05. Every edge we can see in the full picture lies between patches. Inside any one patch there’s no edge at all.

{{< astra-grid >}}

Shift the square by a pixel in both directions. In the top-left patch only 31 × 31 pixels brighten. A dark row across the top and a dark column down the left now trace an L. Fewer pixels changed, yet the difference score jumps to 0.58.

The shifted square touches nine patches. The center patch still brightens uniformly. The bottom-right patch of this crop changes by just one pixel. Both stay below the threshold. The other seven trace the outline. Add the two corners of the full image and the second frame goes from two retained patches to nine. The cost goes from two tokens to ten. There are our eight tokens.

This rule reproduces the savings in [223 measurements with matching baselines](https://github.com/Purshow/astra-video-probe), including repeated inputs and some shared baselines. Predicting what the model will make of the remaining information is a different question.

## A change can go missing in either direction {#reading}

Take a four-frame clip with a yellow square in frame three. Frame four is plain gray again. Ask whether the square is still there in frame four. With compression off, Astra answered no five times out of five. With compression on, it answered yes every time.

For tasks like reading small text or following a fast ball, I’d check frame rate and compression separately. In four trials, asking Astra to inspect every frame left compression at 0.05. Explicitly requesting `compression = 0` in `video_read` turned it off in all four corresponding trials.

If a model misses a change that seems obvious, the first comparison I’d make is a simple one. Send the exact same frames again with compression off. Keep the question, timing and resolution fixed. See whether the square comes back.
