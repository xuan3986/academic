---
title: Recursive self-improvement and compute deflation
date: '2026-12-25'
layout: essay
url: /articles/compute-deflation/
authors: [admin]
tags: [AI, Compute Deflation, Recursive Self-Improvement]
categories: [个人观察]
summary: "If an experiment took half as much GPU time tomorrow, most researchers could tell you what they’d do with the other half. If answering a support ticket took half as much GPU time, where would the support team find twice as many tickets?"
links:
  - name: 中文版
    url: articles/compute-deflation/zh/
    hreflang: zh-CN
---

## A free day on a thousand GPUs {#rsi}

Suppose a training run on a thousand GPUs starts going wrong on Saturday morning. An AI assistant spots the problem and helps the researcher stop the run a day earlier. That saves 24,000 GPU-hours.

How long do those GPUs sit idle?

If there’s a queue of experiments, probably very little time at all. And once an assistant can write training code, track down errors and make sense of the results, each researcher can pursue more ideas at once. An experiment that looked too expensive a month ago might now be worth a try.

The people who train a model are often among its first users. They put it to work improving the way they train its successor. When the next model arrives, it can help them do that again. That’s the part of recursive self-improvement (RSI) I find easiest to picture.

**Compute deflation means it takes less computation to reach the same level of model performance or finish a task to the same standard.** A lab can get more efficient by that measure and still use more GPUs every year.

## How many tries went into the model that shipped? {#research}

Would more code in the training data make a model a better programmer? Suppose it worked on a small model. Would it still work at full scale? And what happens to the skills the model learned from the data we took out to make room for code?

Waiting for a full training run to finish before trying a different mix might cost a month. A lab with enough capacity can try its most promising recipes in parallel. Say one run stops halfway through, another finishes as a control and a third produces the model that ships. At the same cost per full run, the lab has paid for two and a half runs. The one that shipped accounts for 40% of that total.

Then there’s post-training. To learn to fix a piece of code, a model reads the files, makes an edit, runs tests and tries again if the tests fail. In reinforcement learning it may try the same problem many times before there are enough results for a single update to its weights.

Each attempt involves inference. So does generating training data, grading answers and evaluating different versions of a model. Long before the first customer sends a request, a research lab is already a substantial user of its own inference service.

## A flat token price can hide a cheaper task {#efficiency}

One coding assistant makes an edit that passes the tests on the first try. Another reads the errors, opens several files again and spends three more rounds on the fix. At identical prices per million tokens, the two bills can be quite different.

The provider has a separate calculation to make. If the instructions and code at the start of a request stay the same, it can reuse earlier computations. A smaller model can learn routine tasks from a larger one and handle them at a lower cost. Faster software lets each GPU serve more requests.

I try to keep three numbers separate here. How many tokens did the customer use? How much did they pay? How long were the GPUs busy? More cache hits and a shift to smaller models can let token volume grow quickly while the bill barely moves and the same machines keep up.

If revenue grows faster than the cost of serving paying customers, that leaves more room for research. It’s easy to overestimate how much actually goes into training. Subtract the cost of serving paying customers from a lab’s total compute bill and the remainder still includes internal use and free accounts.

The savings carry over into research. Cheaper inference buys more attempts at a reinforcement learning task. Several releases can share a base model. A sparse model can activate just a fraction of its parameters for each token. When customer traffic is low, the lab can put spare capacity to work generating data.

## From drafting a reply to issuing a refund {#demand}

Back to the support team. It handles 10,000 tickets a day, with one model call per ticket to draft a reply. Halve the GPU time per call and the same machines can draft 20,000 replies. Customers still send in 10,000 tickets.

What if the model could issue refunds too? It would need to look up the order, check the shipment, decide whether the purchase qualifies and confirm the money went back to the customer.

Take three tickets. Two still need a single call each. The third takes four calls to handle the refund. That makes six calls for three tickets, or two per ticket. **Twice as many calls at half the GPU time per call brings total usage right back to where it started.**

In practice, I’d measure the time the GPU actually spent on each ticket. During a ten-second wait for a shipping update it could serve other requests. An agent can spend half an hour on a task and occupy a GPU for a small fraction of that time.

The harder part is getting the company ready. Drafting a reply takes access to the customer’s message and the returns policy. Moving money means connecting order, shipping and payment systems, granting permissions and deciding which exceptions need a person. A lab can put spare GPUs to work tonight. A business has to get through all of that before cheaper inference translates into more work for the model.

## The orders I’ll watch after 2028 {#capacity}

I expect labs to keep booking capacity well in advance through 2027. Getting a new model a month earlier gives the researchers building its successor a month’s head start.

Delivery dates matter too. Anthropic’s [agreement with Google and Broadcom](https://www.anthropic.com/news/google-broadcom-partnership-compute), for instance, calls for new capacity to start coming online in 2027. Much of what gets installed in 2027 and 2028 will reflect decisions made years earlier. The next orders will tell us more about the returns labs expect from another round of experiments.

Different hardware has different drivers. For GPUs, it matters how many requests arrive together at peak times and how many each chip can serve. For memory and storage, it matters how much context each task needs and how long it stays around. Keep four times as many tasks in cache at one eighth the space per task and the cache takes up half as much space.

As long as more experiments buy a meaningful lead, labs have good reason to expand. The interesting possibility is a gap in timing. Research budgets could start growing more slowly while businesses are still figuring out which jobs beyond coding they can hand over to AI. During that gap, usage could grow much faster than hardware orders.

That’s why, when a company rolls out AI for customer support, I’d like to know how many refunds it handled all the way through last month, and whether the company is paying for it again this month.
