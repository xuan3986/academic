---
title: Recursive self-improvement and compute deflation
date: '2026-12-25'
layout: essay
url: /articles/compute-deflation/
authors: [admin]
tags: [AI, Compute Deflation, Recursive Self-Improvement]
categories: [个人观察]
summary: "It takes less compute to train a model to a given level of performance or to do a job equally well. For now, labs can use the savings to run more experiments. If growth in research spending slows, growth in compute demand will increasingly depend on new tasks customers keep paying for."
links:
  - name: 中文版
    url: articles/compute-deflation/zh/
    hreflang: zh-CN
note: "Reading notes on FUNDA’s report on recursive self-improvement and compute deflation. The spending estimates and outlook are FUNDA’s."
---

## How AI helps build the next model {#rsi}

Researchers are often among the first people to use a new model. They ask it to write code, improve the software that runs training, and test ideas for its successor. The next model can help with the next round of research. FUNDA calls this feedback loop recursive self-improvement (RSI).

An AI assistant can catch a failing training run early and save days of GPU time. The same assistant lets one researcher supervise more experiments, including ideas that used to cost too much to test. **Each experiment can take less compute while the lab as a whole uses more.**

## What a single training run leaves out {#research}

Suppose a lab tries three training recipes. It stops one halfway through, finishes a second for comparison and releases the third. If each full run would take the same amount of compute, the lab has paid for two and a half runs. The one that led to the release accounts for just 40% of the total.

There’s more to count. During reinforcement learning, a model may try the same problem many times. Labs also run models to generate training data, score answers and evaluate new versions. All of that is inference, well before the first customer pays to use the model.

FUNDA used Anthropic’s cost of revenue to estimate the cost of serving paying customers. On that measure, service costs grew more slowly than revenue. Most of the increase in compute spending fell into a broad training and research category that also included employees’ usage and free users.

## How cheaper inference feeds back into training {#efficiency}

The price per token can stay flat while the price of getting a job done falls. A better model may finish in fewer steps, with fewer retries. The provider can also reuse earlier computations for repeated inputs and train smaller models to handle routine requests. The customer’s bill and the provider’s GPU time can fall at different rates.

Cheaper inference also lowers the cost of generating training examples and running reinforcement learning trials. Labs can train more efficiently by activating only part of a model at a time, building several releases on one base model and running experiments when customer traffic is low. Together, these improvements reduce the compute needed for a given result. That’s compute deflation.

## Why the report singles out 2028 {#capacity}

Competition gives labs a reason to reserve capacity early. FUNDA expects spending to remain high in 2027. In its analysis of Anthropic’s contracts, much of the capacity already on order is scheduled to come online in 2027 and 2028.

**The date comes from the delivery schedule.** By then, better software could also let existing machines handle more experiments. If the extra experiments keep giving labs a clear lead, another round of large orders could follow. If research budgets grow more slowly, new paying customers will have to make up the difference to sustain the pace of growth.

## From drafting replies to issuing refunds {#demand}

Consider the report’s example of a support team handling 10,000 tickets a day. It calls a model once per ticket to draft a reply. If GPU time per call halves, the team would need 20,000 tickets a day to use as much compute as before.

The volume of tickets could also stay flat. Suppose the model now handles refunds on a third of them. Checking the order, tracking the shipment, deciding eligibility and confirming the refund take four calls in total. The other two thirds still take one call apiece. That averages two calls per ticket. At half the GPU time per call, total usage is back where it started. The GPU can serve other requests while the model waits for a shipping update, so the time a refund takes tells us little about how long it occupied a GPU.

Connecting order, shipping and payment systems and granting access takes longer than starting another experiment. If labs slow their expansion before customers put enough of these services into daily use, growth in compute demand could slow too.

Hardware orders depend on what happens at the busiest hour. For GPUs, what matters is how many jobs run at once and how many each chip can handle. For memory and storage, it matters how much context each job needs and how long the system keeps it.

I’d watch two things after the current orders are filled. How much more capacity do labs book? And beyond coding, how many tasks will customers keep paying AI to handle from start to finish?
