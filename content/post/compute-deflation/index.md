---
title: Where do the saved GPU hours go?
date: '2026-12-25'
layout: essay
url: /articles/compute-deflation/
authors: [admin]
tags: [AI, Speech Synthesis, Recursive Self-Improvement]
categories: [个人观察]
summary: "If I could dub a scene tomorrow with half the GPU time, I know what I’d do with the other half. I’d dub the same scene again."
links:
  - name: 中文版
    url: articles/compute-deflation/zh/
    hreflang: zh-CN
note: "I started thinking about this after reading FUNDA’s work on recursive self-improvement and compute deflation. The scene and its GPU budget are invented."
---

## One more take {#takes}

A phone rings. A man answers, hangs up and puts the phone face down on the table. The camera cuts to his wife.

“Who was that?”

“Nobody.”

Try reading the reply twice. Once, start talking almost before she finishes the question. Then leave half a second of silence.

I find myself watching her face during that half second. The line is one word long, the speaker is off camera, and somehow it’s the most interesting dubbing problem in the scene.

When I hear the phrase *compute deflation*, this is where my mind goes. Suppose we can now produce a take of the same quality on the same hardware in half the GPU time. How much of that saving would we actually keep?

Say there are 100 lines in a script. A take used to cost two GPU-seconds. Now it costs one. I’m happy with the first take on 80 lines. On the other 20, I’d like to hear five more versions of each. That brings me right back to 200 GPU-seconds. And I’ve just given somebody an extra hundred takes to listen to.

{{< takes >}}

The number I’d put in a dubbing benchmark is **GPU time per finished minute of dialogue**. Charge every discarded take to the minute that made the cut. A model that finally gets a character’s name right on the first try could do well here even if it generates speech at exactly the same speed. The studio’s bill is another matter. On a flat monthly plan it could stay exactly where it was.

## Why train a worse model? {#runs}

There’s a table in our [FunCineForge paper](https://www.ijcai.org/proceedings/2026/0654.pdf) that I like for a slightly odd reason. Most of the rows describe models I wouldn’t want to use.

In one experiment we took away the explicit information about who speaks when, along with the associated training objective. In scenes with several speakers, the error we measured at the boundaries of their lines (SBFE) went from 0.078 to 0.389. Lower is better. Think of the last word of her question getting clipped as his reply comes in.

That row in Table 3 cost us GPU time. It helped answer a question that another hundred samples from the full model would have left open. Was it worth all the trouble of labeling who spoke when?

I read [Table 1 of the DeepSeek-V3 report](https://arxiv.org/pdf/2412.19437v2) with that in mind. The authors put the official training run at 2.788 million H800 GPU-hours. A few lines below the table they explain that the figure excludes their earlier experiments on architecture, algorithms and data. If I had to budget for a new model, that’s the part I’d find hardest to estimate. How many tries will it take to find the recipe?

## One percent off the next run {#research}

Even before anybody gets to try a new model, the lab has already done a fair amount of inference. A model generates training examples. Another scores them. In reinforcement learning the model may attempt the same problem many times before a single update. A cheaper forward pass stretches the research budget too.

One small piece of recursive self-improvement (RSI) that I find convincing is [AlphaEvolve](https://arxiv.org/abs/2506.13131). Google DeepMind used a system powered by Gemini to find a better way to split up matrix multiplications in Gemini training. The team reported a 23% speedup for the kernel and a 1% reduction in overall training time.

The 1% is the interesting number to me. You spend compute up front searching for the improvement. Then every run that uses it gets a little cheaper, even the ones you abandon halfway through. Get the next model trained a little sooner and it can start looking for the next improvement. How far that loop can take you depends a lot on how you tell a good idea from a bad one.

I’d be quite happy to let a program try thousands of ways to tile a matrix. Give it a clock and a correctness check and it can make a decent choice. Give it a thousand readings of “Nobody” and a word error rate, and it might hand me a thousand-way tie.

## Will they dub season two? {#demand}

Back in {{< staticref "articles/ai-thinking.html" >}}June{{< /staticref >}} I wrote about how a tight compute budget limits the experiments you get to run. Give a research group a free afternoon on a cluster and I suspect they’ll have a use for it by lunchtime. The experiment that narrowly missed the cut yesterday is still sitting there.

A dubbing studio has a different calendar. Once the editor locks the soundtrack, a million more people can watch the film without the model doing another second of work. Even if the studio spends every saved GPU-hour on retakes, the machine is only as busy as it used to be.

What would get me interested is a whole shelf of old shows that were never dubbed because the audience for each language was too small. If the economics change, a studio might commission the first season in a new language. I’d watch for the order for season two. By then they’ve paid for the retakes, the listening time and the mix. They know how many people came back.

By the time a batch of new GPUs arrives, the software running on the old ones may already be doing twice as much useful work. I’d pay attention when the rental contracts come up for renewal. If the easy experiments have run their course by then, will there be enough paying customers on their second season to keep the new machines busy?

As for the extra hundred takes, I’ve changed my mind a bit. I’d start by showing the editor two cuts. Same recording of “Nobody” in both. Move it half a second down the timeline.

I want to see if I still believe him.
