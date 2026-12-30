---
title: 几个智能体，怎样才算一个团队？
date: '2026-12-30T18:00:00+08:00'
layout: essay
url: /articles/swarm-agents/
essay_lang: zh-CN
authors: [admin]
tags: [AI, Swarm Agents, Swarm Harnesses]
categories: [个人观察]
summary: 三个智能体都说，关门声晚了三帧。请来第四个，我让它先别听声音。借一段虚构的配音和两组真实的实验，聊聊一支队伍怎样才会想出一个谁都没提过的好问题。
---

## 先别动那条音轨 {#door}

有人拎着菜进屋，回身用脚后跟带上门。画面是无声的。我请一个模型给它配上塑料袋的窸窣声、脚步声，还有最后那一声“咔哒”。

这是我编的一个小故事。为了方便检验，我们先约定，画面里门扣上的那一帧，就是锁舌应该响的时刻。

三个智能体照着同一张送检清单取了文件。一个把画面逐帧摊开，对着波形找响声的起点。一个跑了声画对齐工具。第三个在播放器里来回拖动，在时间轴上分别标出关门和响声。三份报告都说，声音晚了。

从片头算起，门在 1.88 秒合上，声响出现在 2.00 秒。每秒 25 帧，一帧 40 毫秒，正好差三帧。

现在请来第四个智能体。我想让它先别听声音，去对一对送检清单和导出记录。

它发现，画面已经是第八版，声音还取自第七版。两版之间只改过一次。剪辑师从片头剪掉三帧，连画带声。送检清单却只更新了画面那一栏。

<figure style="margin:1.65rem auto 1.85rem;max-width:33rem;break-inside:avoid"><figcaption style="font-size:1rem;font-weight:650;color:var(--accent);margin-bottom:.6rem">把两版音轨放在同一条时间轴上</figcaption><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 334 199" width="100%" style="height:auto;display:block;font-family:inherit;font-variant-numeric:tabular-nums" role="img" aria-label="同一扇门的三个时间点。第八版画面在 1.88 秒合门。第七版音轨在 2.00 秒响，第八版音轨在 1.88 秒响。"><title>同一扇门的三个时间点</title><desc>第八版画面在 1.88 秒合门。第七版音轨在 2.00 秒响，第八版音轨在 1.88 秒响。</desc><g fill="currentColor"><line x1="108" y1="32" x2="108" y2="151" stroke="currentColor" stroke-width="1" stroke-opacity="0.22" stroke-dasharray="3 3"/><line x1="148" y1="32" x2="148" y2="151" stroke="currentColor" stroke-width="1" stroke-opacity="0.22" stroke-dasharray="3 3"/><line x1="188" y1="32" x2="188" y2="151" stroke="currentColor" stroke-width="1" stroke-opacity="0.22" stroke-dasharray="3 3"/><line x1="228" y1="32" x2="228" y2="151" stroke="currentColor" stroke-width="1" stroke-opacity="0.22" stroke-dasharray="3 3"/><line x1="268" y1="32" x2="268" y2="151" stroke="currentColor" stroke-width="1" stroke-opacity="0.22" stroke-dasharray="3 3"/><line x1="308" y1="32" x2="308" y2="151" stroke="currentColor" stroke-width="1" stroke-opacity="0.22" stroke-dasharray="3 3"/><text x="148" y="21" font-size="16" text-anchor="middle" font-weight="650">1.88 秒</text><text x="268" y="21" font-size="16" text-anchor="middle" font-weight="650">2.00 秒</text><text x="2" y="53" font-size="16" text-anchor="start" font-weight="400">画面 · 八版</text><line x1="97" y1="48" x2="320" y2="48" stroke="currentColor" stroke-width="2" stroke-opacity="0.22"/><rect x="141" y="41" width="14" height="14" fill="#22857d" fill-opacity="1" rx="2"/><line x1="148" y1="34" x2="148" y2="62" stroke="#22857d" stroke-width="2" stroke-opacity="1"/><text x="2" y="97" font-size="16" text-anchor="start" font-weight="400">声音 · 七版</text><line x1="97" y1="92" x2="320" y2="92" stroke="currentColor" stroke-width="2" stroke-opacity="0.22"/><line x1="268" y1="88" x2="268" y2="96" stroke="#c28935" stroke-width="2.6" stroke-opacity="1"/><line x1="272" y1="80" x2="272" y2="104" stroke="#c28935" stroke-width="2.6" stroke-opacity="1"/><line x1="276" y1="84" x2="276" y2="100" stroke="#c28935" stroke-width="2.6" stroke-opacity="1"/><line x1="280" y1="82" x2="280" y2="102" stroke="#c28935" stroke-width="2.6" stroke-opacity="1"/><line x1="284" y1="88" x2="284" y2="96" stroke="#c28935" stroke-width="2.6" stroke-opacity="1"/><line x1="288" y1="90" x2="288" y2="94" stroke="#c28935" stroke-width="2.6" stroke-opacity="1"/><line x1="268" y1="78" x2="268" y2="106" stroke="#c28935" stroke-width="2" stroke-opacity="1"/><text x="2" y="141" font-size="16" text-anchor="start" font-weight="400">声音 · 八版</text><line x1="97" y1="136" x2="320" y2="136" stroke="currentColor" stroke-width="2" stroke-opacity="0.22"/><line x1="148" y1="132" x2="148" y2="140" stroke="#22857d" stroke-width="2.6" stroke-opacity="1"/><line x1="152" y1="124" x2="152" y2="148" stroke="#22857d" stroke-width="2.6" stroke-opacity="1"/><line x1="156" y1="128" x2="156" y2="144" stroke="#22857d" stroke-width="2.6" stroke-opacity="1"/><line x1="160" y1="126" x2="160" y2="146" stroke="#22857d" stroke-width="2.6" stroke-opacity="1"/><line x1="164" y1="132" x2="164" y2="140" stroke="#22857d" stroke-width="2.6" stroke-opacity="1"/><line x1="168" y1="134" x2="168" y2="138" stroke="#22857d" stroke-width="2.6" stroke-opacity="1"/><line x1="148" y1="122" x2="148" y2="150" stroke="#22857d" stroke-width="2" stroke-opacity="1"/><line x1="148" y1="154" x2="148" y2="167" stroke="currentColor" stroke-width="1" stroke-opacity="0.55"/><line x1="268" y1="154" x2="268" y2="167" stroke="currentColor" stroke-width="1" stroke-opacity="0.55"/><line x1="148" y1="163" x2="268" y2="163" stroke="currentColor" stroke-width="1.5" stroke-opacity="0.66"/><path d="M262 159l6 4 -6 4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M154 159l-6 4 6 4" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="208" y="190" font-size="16" text-anchor="middle" font-weight="650">三帧 · 120 毫秒</text></g></svg><p style="font-size:.91rem;color:var(--muted);line-height:1.65;margin:.6rem 0 0">虚构示例。每两个相邻刻度相隔一帧，方块标出关门的时刻，波形左端标出响声的起点。</p><details style="border-top:1px solid var(--line);margin-top:.6rem;padding:.2rem 0"><summary style="font-size:1rem">如果把第八版声音再提前三帧呢？</summary><p style="margin:.45rem 0 0;font-size:1rem">声音会在 1.76 秒响。画面依然在 1.88 秒合门，于是声音早了 120 毫秒。</p></details></figure>

我会先改清单，让质检程序重新取文件。原来的三份报告可以保留，给它们补上当时测的两个版本号。

最让我好奇的是，这第四个智能体该有什么本事？它也许对声音一窍不通。只要多看一份导出记录，就有机会叫停一次本来很有说服力的返工。

## 三份报告里有几份证据 {#evidence}

遇到一道拿不准的题，找五个模型各答一遍，再投票选出多数答案，是个很自然的办法。每个模型都有一定把握，犯的错又不太一样时，投票还挺有用。

可在选择文件这一步，三位质检员共用了一双眼睛。换个听声音的模型，换个播放器，仍会拿到同一份错配的文件。多一张赞成票，让我更相信自己听对了，也更容易忘掉自己可能拿错了。

我希望第四个智能体看到什么，和我希望它暂时看不到什么，同样值得设计。给它原始文件的版本和导出记录，先别给它那三份结论。它能独立回答“这两份文件是否属于同一版”。等它报出版本差异，再把前三次测量放回来，三帧的偏移才有了用处。**剪掉的长度，恰好解释了听到的误差。**

单看版本号，两版之间也许只差一行字幕。单独看时间差，也可能是生成模型把声响放晚了。把两条线索合在一起，可以做一个很容易被推翻的预测。要是拿错版本造成了全部偏移，那么除了关门，保留下来的那几声脚步也该晚三帧。换回同版音轨，两处误差应该一起消失。假如只修好了门，脚步又早了，查到版本问题也得接着往下查。

这里有三种不同的收益。请三个智能体各看三分之一的片子，交卷可能更早。请它们各看一遍完整的片子，漏掉同一个声音的机会可能更小。这一次，测时间的和查版本的交换了发现，却多出一件谁都没打算做的事。为了弄清门为什么响晚了，回头去听脚步。

第三种最接近我对群体智能涌现的直觉。**一个成员的发现，改变了另一个成员接下来会问的问题。** 假如我把两份报告的结论抄到一起就交差，这个实验根本不会发生。

当然，一个资料齐全、足够细心的智能体也能想出来。要检验这支队伍究竟多做到了什么，我还想看两份对照。一份让一个智能体独自做，另一份让几位成员各自做完，最后才汇总。给它们一样的材料，先约定总预算和验收办法。要是最后汇总也能稳定发现错版，额外开放的通信就未必值回成本。

## 群里坐着谁，谁又能听到谁 {#harness}

读 Letta 的 [Swarm Harnesses](https://www.letta.com/blog/swarm-harness/) 时，我一直在想，假如换掉整支队伍的通信方式，面前这几个智能体的本事会变吗？这里有两个容易混在一起的概念。

**Swarm Agents** 是为了同一个目标一起工作的智能体。它们各有一段上下文，能读不同的材料，试不同的路径，还会用到彼此的发现。看画面的可以把注意力花在画面上，查版本的可以一头扎进剪辑记录。

**Swarm Harnesses** 则是让这群智能体一起干活的整套安排。谁能领走一个问题，拿到哪个版本，谁能看到同伴的中间发现，做到哪一步得停下来等别人，最后由谁把改动写回去。写进程序的流程、可查的记录和通信方式，都在里面。

乍看之下，四个能各自读一百页材料的智能体，加起来就能读四百页。麻烦在第十页和第三百九十页。假如前面定义了一个量，后面悄悄换了单位，四份摘要很有可能一句都不假，合起来却是错的。能不能让负责最后一段的人知道自己该回头问谁，决定了摊开以后还能不能读懂。

所以回到那段关门的视频，我会先画两条线。一条从导出记录连到做复核的智能体，另一条从它连到准备改音轨的智能体。前一条决定它有没有机会发现错，后一条决定它来不来得及阻止这次修改。

## 一张留言板能值多少 {#decode}

Letta 在 [Studying Swarm Architectures](https://www.letta.com/blog/studying-swarm-architectures/) 里比较了三套安排。智能体有六个小时，可以动手优化一款运行大模型的软件 vLLM。几支队伍各自改一份相同的软件，再让改过的软件处理同一批请求。

第一支队伍用 Metaharness。由框架规定通信方式，协调者把子任务交给相互隔开的成员，收回结果再安排下一轮。为了方便比较，下面把这种组织方式简称为“集中分派”。第二支队伍用动态工作流（Dynamic Workflows）。协调者自己写一段程序，规定何时并行、在哪儿碰头、哪一步失败了可以重试。分工可以量身定做，运行中想换个讨论对象，也得看程序里有没有这条路。

第三支队伍用共享留言板（Message Board）。成员能持续工作，保留各自的上下文。它们既能向协调者汇报，也可以把刚测出的结果告诉正在做另一项实验的同伴。收到消息的一方改变主意时，发消息的人甚至还没做完自己的那一份。

下面画的是三种做法下，**改完的软件在解码阶段相对基线快了多少**。解码就是模型接着往下生成内容的阶段。图里列的是动手优化代码的模型。想知道协作方式有什么影响，可以在同一个模型下面，比较三根横条。

<figure style="margin:1.65rem auto 1.85rem;max-width:33rem;break-inside:avoid"><figcaption style="font-size:1rem;font-weight:650;color:var(--accent);margin-bottom:.6rem">解码速度相对基线的平均增幅</figcaption><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 334 402" width="100%" style="height:auto;display:block;font-family:inherit;font-variant-numeric:tabular-nums" role="img" aria-label="解码增益。依次为留言板、集中分派、动态工作流。Claude Opus 5.5，42.3%、12.6%、32.8%。GPT-6.3 Astra，41.7%、19.9%、35.0%。Gemini 4 Neon，21.4%、4.8%、20.4%。"><title>解码增益</title><desc>依次为留言板、集中分派、动态工作流。Claude Opus 5.5，42.3%、12.6%、32.8%。GPT-6.3 Astra，41.7%、19.9%、35.0%。Gemini 4 Neon，21.4%、4.8%、20.4%。</desc><g fill="currentColor"><text x="92" y="18" font-size="15" text-anchor="middle" font-weight="400">0%</text><text x="174" y="18" font-size="15" text-anchor="middle" font-weight="400">25%</text><text x="256" y="18" font-size="15" text-anchor="middle" font-weight="400">50%</text><line x1="2" y1="32" x2="332" y2="32" stroke="currentColor" stroke-width="1" stroke-opacity="0.25"/><text x="2" y="54" font-size="18" text-anchor="start" font-weight="650">Claude Opus 5.5</text><line x1="92" y1="62" x2="92" y2="145" stroke="currentColor" stroke-width="1" stroke-opacity="0.22"/><line x1="174" y1="62" x2="174" y2="145" stroke="currentColor" stroke-width="1" stroke-opacity="0.22" stroke-dasharray="3 3"/><line x1="256" y1="62" x2="256" y2="145" stroke="currentColor" stroke-width="1" stroke-opacity="0.22" stroke-dasharray="3 3"/><text x="2" y="81" font-size="16" text-anchor="start" font-weight="400">留言板</text><rect x="92" y="71" width="138.744" height="10" fill="#22857d" fill-opacity="1" rx="1.5"/><text x="330" y="81" font-size="16" text-anchor="end" font-weight="650">+42.3%</text><text x="2" y="109" font-size="16" text-anchor="start" font-weight="400">集中分派</text><rect x="92" y="99" width="41.328" height="10" fill="#82909e" fill-opacity="1" rx="1.5"/><text x="330" y="109" font-size="16" text-anchor="end" font-weight="400">+12.6%</text><text x="2" y="137" font-size="16" text-anchor="start" font-weight="400">动态工作流</text><rect x="92" y="127" width="107.584" height="10" fill="#c28935" fill-opacity="1" rx="1.5"/><text x="330" y="137" font-size="16" text-anchor="end" font-weight="400">+32.8%</text><line x1="2" y1="154" x2="332" y2="154" stroke="currentColor" stroke-width="1" stroke-opacity="0.25"/><text x="2" y="176" font-size="18" text-anchor="start" font-weight="650">GPT-6.3 Astra</text><line x1="92" y1="184" x2="92" y2="267" stroke="currentColor" stroke-width="1" stroke-opacity="0.22"/><line x1="174" y1="184" x2="174" y2="267" stroke="currentColor" stroke-width="1" stroke-opacity="0.22" stroke-dasharray="3 3"/><line x1="256" y1="184" x2="256" y2="267" stroke="currentColor" stroke-width="1" stroke-opacity="0.22" stroke-dasharray="3 3"/><text x="2" y="203" font-size="16" text-anchor="start" font-weight="400">留言板</text><rect x="92" y="193" width="136.776" height="10" fill="#22857d" fill-opacity="1" rx="1.5"/><text x="330" y="203" font-size="16" text-anchor="end" font-weight="650">+41.7%</text><text x="2" y="231" font-size="16" text-anchor="start" font-weight="400">集中分派</text><rect x="92" y="221" width="65.272" height="10" fill="#82909e" fill-opacity="1" rx="1.5"/><text x="330" y="231" font-size="16" text-anchor="end" font-weight="400">+19.9%</text><text x="2" y="259" font-size="16" text-anchor="start" font-weight="400">动态工作流</text><rect x="92" y="249" width="114.8" height="10" fill="#c28935" fill-opacity="1" rx="1.5"/><text x="330" y="259" font-size="16" text-anchor="end" font-weight="400">+35.0%</text><line x1="2" y1="276" x2="332" y2="276" stroke="currentColor" stroke-width="1" stroke-opacity="0.25"/><text x="2" y="298" font-size="18" text-anchor="start" font-weight="650">Gemini 4 Neon</text><line x1="92" y1="306" x2="92" y2="389" stroke="currentColor" stroke-width="1" stroke-opacity="0.22"/><line x1="174" y1="306" x2="174" y2="389" stroke="currentColor" stroke-width="1" stroke-opacity="0.22" stroke-dasharray="3 3"/><line x1="256" y1="306" x2="256" y2="389" stroke="currentColor" stroke-width="1" stroke-opacity="0.22" stroke-dasharray="3 3"/><text x="2" y="325" font-size="16" text-anchor="start" font-weight="400">留言板</text><rect x="92" y="315" width="70.192" height="10" fill="#22857d" fill-opacity="1" rx="1.5"/><text x="330" y="325" font-size="16" text-anchor="end" font-weight="650">+21.4%</text><text x="2" y="353" font-size="16" text-anchor="start" font-weight="400">集中分派</text><rect x="92" y="343" width="15.744" height="10" fill="#82909e" fill-opacity="1" rx="1.5"/><text x="330" y="353" font-size="16" text-anchor="end" font-weight="400">+4.8%</text><text x="2" y="381" font-size="16" text-anchor="start" font-weight="400">动态工作流</text><rect x="92" y="371" width="66.912" height="10" fill="#c28935" fill-opacity="1" rx="1.5"/><text x="330" y="381" font-size="16" text-anchor="end" font-weight="400">+20.4%</text></g></svg><p style="font-size:.91rem;color:var(--muted);line-height:1.65;margin:.6rem 0 0">按 <a href="https://www.letta.com/blog/studying-swarm-architectures/">Letta 的三种架构对照实验</a>数据重绘。每组都从零起算，条越长，增幅越大。</p></figure>

从集中分派换到留言板，按图中三个模型的顺序，解码速度的**提升幅度**分别多了 **29.7、21.8 和 16.6 个百分点**。

“两到四倍”的说法最容易在这里读岔。拿第一组来说，假设基线每秒生成 100 个词元，提升 42.3% 对应每秒 142.3 个，提升 12.6% 对应每秒 112.6 个。把两份增量相除，42.3 ÷ 12.6 ≈ 3.36。把两份程序放到同一起跑线上，142.3 ÷ 112.6 ≈ 1.26。**同一张图，换一个分母，三倍多的增量就变成快了约 26%。**

再看 Gemini。共享板比集中分派多出了 16.6 个百分点，可它只比动态工作流多了 1 个百分点。如果我正在用后一套办法，这 1 个百分点能省下多少算力，愿不愿意为此改掉一整套工作流程，才和我有关系。

我会在这张图边上画两只表。一只给改过的软件计时，看看它生成同样多的词元要多久。另一只从智能体开工时按下去，一直走到交差。图里比较的是第一只表上的表现。想知道这群智能体能否更早完成同样的优化，还得给大家定一个相同的目标，看第二只表。

这三套实现还同时改变了成员能工作多久、上下文怎么保留、结果如何汇合。单看排名，算不出允许成员互相写信这一项贡献了几个百分点。

## 有用的消息常常来得很早 {#message}

在 [Letta 写下的协作记录](https://www.letta.com/blog/studying-swarm-architectures/) 里，有个成员准备优化一段程序。37 秒内，同伴帮它确认了一个事实。那段代码在这次测试里根本没跑到。另一次，只用了 9 秒，就有人指出，类似的优化已经做过了。

“这里还可以写得更快”和“测试会不会经过这里”，各自都说得通。知道后半句的时候，前半句的价值骤然变了。如果因此取消一个实验，跑分报告也就不会出现。事后要是按写了多少代码、做了多少实验来评贡献，报信的人和听劝的人都会吃亏。

共享板对这种消息格外友好。一个人不必知道谁正准备动那段代码。它可以把测试条件和观察贴在相关话题下，过十分钟才遇上这个问题的成员也能找到。换成一对一地问，很可能连该问谁都不知道。

更有意思的是，留下这句话的人可能已经走了。等测试请求换了一批，又有人想动那段程序，板上那句“这次没跑到”就成了一个精确的问题。新请求还绕过它吗？把“这次”两个字删掉，经验立刻可能变成误导。

这样的板子也很容易越用越吵。要是每贴一段完整日志，五个人都重读一遍，原来只费一个人的上下文，现在就得按人数付账。最先发言的人如果猜错了，后面的人还可能花整整一轮，给同一个错误猜测找理由。

所以我会把随时能查和立刻通知分开。某种方法在什么条件下没奏效，记下来就好。一个人正拿错版本做返工，得赶紧叫停。至于还没查清的一点怀疑，先说清楚别人做什么检查就能证伪它。

## 换成给后来的人留笔记 {#memory}

读到这里，我猜留言板用来给下一拨人留笔记，效果应该也很好。毕竟每个人手里都有一段别人没见过的经历。

Letta 的另一道题恰好考了这件事。它叫 [FrontierMemory](https://www.letta.com/blog/is-search-all-you-need/)。一组智能体花一个小时读过去解决问题的记录，整理成笔记。接下来换一个智能体，带着笔记去做新题。[这轮实验](https://www.letta.com/blog/studying-swarm-architectures/)给接手者准备了 45 道题。下面是通过率。

| 模型 | 留言板 | 集中分派 | 动态工作流 |
|:---|---:|---:|---:|
| Opus | **62.2%** | 42.2% | 60.0% |
| Astra | **55.6%** | 26.7% | 31.1% |
| Gemini | 57.8% | 20.0% | **66.7%** |

Gemini 这次倒了过来。动态工作流做对 30 道，留言板做对 26 道，相差四道。换成 Opus，留言板比动态工作流多做对一道。45 道题里，一道就占约 2.2 个百分点。再换一批题，领先一道的名次还保不保得住，我心里没底。

我能想到一种解释，尽管它还只是个猜想。优化软件的时候，发现得越早，越可能改变别人的下一步。给后来的人写笔记时，最难的也许是删掉大部分过程，把真正能迁移的经验留在最容易找到的地方。一个只负责整理、查重和找矛盾的步骤，在这里可能很值钱。

这个解释还得另做实验。我会取同一批原始笔记，一份让成员各自精简后直接合并，另一份再安排一次交叉查重和消解矛盾。限制相同的整理预算与成稿长度，用同一个模型开互不相通的新对话去做同一批题，多做几次，记录哪些题会受益。在这以前，我会把解码和写笔记分开考虑。

## 专家会让你先查哪里 {#expert}

回到那扇门。要给下一次质检留一句话，最容易写的是“遇到关门声慢三帧，检查有没有读到旧音轨”。

这条经验比什么都没留下好。可下一次送来一段篮球视频，声音早了五帧，接手的人多半想不起要搜“关门声”。要是它特别听话，直接把所有差三帧的音轨都换掉，反而会惹出新麻烦。

同一位剪辑师要是坐在身边，我更想问他，接手一条从没见过的片子，头三十秒会做什么。假设他这样回答。

**在开头、中间和结尾各找一次看得清、听得见的接触。** 把声音开始的时刻减去画面里发生接触的时刻，把三次结果并排写下来。先确认两个标记指向同一次接触。脚后跟着地和鞋底蹭过地板可以挨得很近，听上去却是两个声音。

| 三处偏移，单位为毫秒 | 我会先查什么 |
|:--|:--|
| +120、+120、+120 | 起点与版本是否一致 |
| 0、+60、+120 | 两条轨道的时间尺度 |
| 0、+120、0 | 中间那次事件有没有认错 |

表里的正数表示声音偏晚。这三行也都是假设。第一行可能是整个音轨推迟了，也可能是播放器做了补偿。第二行值得看一眼帧率、采样率和时间戳的解释方式。第三行甚至可能是画面里关了两扇门，模型只给其中一扇配了音。三次采样远远不够定案，已经够我决定下一步该拿哪份材料。

专家有个可贵的本领，知道下一眼看哪里。他们能在几个看似都能解释现象的说法之间，挑出代价很小、结果又能把几种说法分开的动作。

这种经验值得传给整个团队。一条具体的结论却应该带着它的保质期。旧的送检程序修好以后，“它还在读第七版”这句话就该从当前问题里划掉。留下来的是哪种现象值得查版本，怎么查，什么结果会让你收回原来的猜测。

我理解的“把一个人的经验蒸馏给智能体”，就从这里开始。我会请这位剪辑师再挑两段短片。一段适用，一段照做就会看走眼。再请另一位同事拿一段新片来，只给智能体看这两份例子，观察它头一个问题问得对不对。如果它背得出“三个点”，却把鞋底摩擦声认成着地声，缺的那一课就很清楚了。

等专家下次推翻自己的判断，我尤其想知道，哪一条新证据让他改了主意。把这条证据补进反例，下一位接手的人就能知道，这条经验可以用到哪里。要是把当年的全部聊天记录留给他，那个改变判断的瞬间反而很难找。

## 写信给正在做事的智能体 {#mail}

我用 AMail 让智能体互相写信。它有点像电子邮件，来回几封信都能沿着原来的话题找到。写之前，我会先替收信人想一步。假如它正全神贯注地处理另一件事，这封信值得它停下来读吗？

沿用刚才的虚构例子，试写两封。第一封只有一句，“音画对齐异常，麻烦再查一下”。它确实很短。可收信人得倒回去查是哪一版，谁测的，量过几个点，有没有人正在修。最保险的办法是再做一遍。

我会多写几行。

<blockquote style="margin:1.4rem 0;padding:.85rem 1rem;border-left:3px solid var(--gold);background:var(--note)"><p style="margin:0"><strong>请先保留第八版音轨。</strong> 送检清单把第八版画面配给了第七版声音。实测关门声晚 120 毫秒，刚好等于片头剪掉的三帧。<br>我去核对清单。请你用第八版画面和第八版声音重测，回我关门和脚步两个点的时间。换对版本后如果还慢，先留样。</p></blockquote>

收信人现在可以独立开工。它也知道我包下了哪一步，不会和我同时去改同一张清单。等结果回来，原先那句“先保留”就能接上“已经复测”或者“仍然有问题”。

我喜欢把这类来回留在同一个话题里。接手的人沿着问题找下去，能看到哪条猜测被推翻了，哪条还在等证据。把结果压成一句“已处理”会丢掉最有用的部分。收到、做过和验证通过，是三个不同的时刻。

还有个容易忽略的地方。你需要的是对方手里的一个判断，有时甚至只要一个数字。材料可以留在能看它的地方，收信人只拿到做判断必需的部分。知道怎么改一段声音，和有权替别人把它发出去，也得分开。

留言板和信还可以搭着用。把“第八版清单错配，待复测”写在板上，方便后来的人看。再给正在改声音的那一位写信，请它停一下。复测通过了，回到原来的记录下面补上一行结果。这样，无论谁明天再来查这个问题，第一条告警都不会孤零零地留在那里。

还有一次交接值得单独想。假如负责复测的智能体半路断了，新来的只看到“请重测”，很可能把已经跑过的任务再开一遍。要是信里带着原任务的编号，它就能先去查，上一轮到底没开始，还是做完了，回信丢了。接替的人确认接手以后，旧成员才退出。换了同事，问题仍然只有一份。

## 什么时候让它们互相看答案 {#topology}

把每个智能体画成一个点，能直接交换信息的两个点之间连一条线，这张图就是团队的通信拓扑。要是让我重新安排这段视频的质检，从找问题到交片，我会把图改两次。

找问题的时候，我希望看画面的和听声音的各自标一次时间。提前把“晚了三帧”告诉两边，谁都很容易从好几个相邻的声音里挑出最符合预期的那个。两边都交了初稿，才把时间摆到一起。

查原因的时候，我又希望线越短越好。发现送检清单有问题的人，最好能直接叫住准备改音轨的人。若还要往上汇报，等谁看完、再往下转告，两边很可能都干完了。

到了要交片的时候，我又会收回其中几条线。我会只认一份候选成片，交给一个事先没看过故障说明的复核者，从头听一遍。前面参与的人可以继续提意见，最后改交付文件的入口只有一个。

<figure style="margin:1.65rem auto 1.85rem;max-width:33rem;break-inside:avoid"><figcaption style="font-size:1rem;font-weight:650;color:var(--accent);margin-bottom:.6rem">同一个任务，三次不同的分工</figcaption><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 334 280" width="100%" style="height:auto;display:block;font-family:inherit;font-variant-numeric:tabular-nums" role="img" aria-label="质检的三种通信安排。三方先独立记录，发现错版时直接叫停，最后将唯一一份成片交给独立复核者。"><title>质检的三种通信安排</title><desc>三方先独立记录，发现错版时直接叫停，最后将唯一一份成片交给独立复核者。</desc><g fill="currentColor"><text x="3" y="22" font-size="17" text-anchor="start" font-weight="650">1  先分开量，互相看不到答案</text><text x="3" y="120" font-size="17" text-anchor="start" font-weight="650">2  查到错版，直接通知对方</text><line x1="2" y1="96" x2="330" y2="96" stroke="currentColor" stroke-width="1" stroke-opacity="0.25"/><text x="3" y="218" font-size="17" text-anchor="start" font-weight="650">3  只交一版，再找人独立复核</text><line x1="2" y1="194" x2="330" y2="194" stroke="currentColor" stroke-width="1" stroke-opacity="0.25"/><rect x="3" y="37" width="94" height="37" fill="#22857d" fill-opacity="0.16" rx="6"/><text x="50.0" y="61" font-size="16" text-anchor="middle" font-weight="400">标画面</text><rect x="118" y="37" width="94" height="37" fill="#22857d" fill-opacity="0.16" rx="6"/><text x="165.0" y="61" font-size="16" text-anchor="middle" font-weight="400">标声音</text><rect x="233" y="37" width="94" height="37" fill="#22857d" fill-opacity="0.16" rx="6"/><text x="280.0" y="61" font-size="16" text-anchor="middle" font-weight="400">查版本</text><rect x="3" y="135" width="97" height="37" fill="#22857d" fill-opacity="0.16" rx="6"/><text x="51.5" y="159" font-size="16" text-anchor="middle" font-weight="400">查版本</text><rect x="230" y="135" width="97" height="37" fill="#c28935" fill-opacity="0.16" rx="6"/><text x="278.5" y="159" font-size="16" text-anchor="middle" font-weight="400">改声音</text><line x1="109" y1="155" x2="221" y2="155" stroke="currentColor" stroke-width="1.5" stroke-opacity="0.66"/><path d="M215 151l6 4 -6 4" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="165" y="145" font-size="16" text-anchor="middle" font-weight="400">先停一下</text><rect x="3" y="233" width="81" height="37" fill="#22857d" fill-opacity="0.16" rx="6"/><text x="43.5" y="257" font-size="16" text-anchor="middle" font-weight="400">合成</text><rect x="121" y="233" width="88" height="37" fill="#c28935" fill-opacity="0.16" rx="6"/><text x="165.0" y="257" font-size="16" text-anchor="middle" font-weight="400">成片</text><rect x="246" y="233" width="81" height="37" fill="#22857d" fill-opacity="0.16" rx="6"/><text x="286.5" y="257" font-size="16" text-anchor="middle" font-weight="400">复核</text><line x1="90" y1="252" x2="115" y2="252" stroke="currentColor" stroke-width="1.5" stroke-opacity="0.66"/><path d="M109 248l6 4 -6 4" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="215" y1="252" x2="240" y2="252" stroke="currentColor" stroke-width="1.5" stroke-opacity="0.66"/><path d="M234 248l6 4 -6 4" fill="none" stroke="currentColor" stroke-width="1.5"/></g></svg></figure>

这样改动，也出于一个很实际的考虑。四个成员两两都能对话，最多有六对。加到十个成员，最多就有四十五对。线路开着可以不用，但要是每轮都要求互相同步一遍，真正拿到的新材料未必比上一轮多，等着读的回信却涨得很快。

人怎么交流，也有类似的实验。[Bernstein、Shore 和 Lazer 的研究](https://doi.org/10.1073/pnas.1802407115)请三人小组规划经过一批城市的短路线。有些组随时能看彼此的解法，有些组完全看不到，还有些组隔几轮才能看一次。间歇交流的组既保持了较好的平均表现，又比始终交流的组更常找到最优路线。和全程独立的组比，最优解出现率的差别并不显著。

这是关于人解路线题的实验。拿它给智能体规定“每隔三轮开一次会”就走远了。对我更有用的提醒是，**要保住几条真正不同的思路，可以把交流的时间也当作一个能调的变量。**

## 一个人从哪里开始搭 {#personal}

要是今天从头搭一套给自己用的团队，我会先挑一件下星期还会再做的事。第一次就搭一个带主管、规划师、执行者和检查员的组织，等出了一点差错，很难知道到底该撤掉谁。

拿写一篇技术文章来说。我会先让一个智能体把事情做完，自己在读稿的时候记一笔，哪一处让我不得不停下来，重新找原文。假如最常见的是“这个数到底和谁比的”，下一次我就有了找第二个人的理由。

我会先给这两个人一张共用的小纸条。

<blockquote style="margin:1.4rem 0;padding:.85rem 1rem;border-left:3px solid var(--gold);background:var(--note)"><p style="margin:0">这篇文章要解释，换一种协作方式究竟省了什么。初稿只由一人修改。复核的人先看原文，写下最可能被读错的数字，附上图的位置和自己的算法。两份都齐了再交换。遇到决定整篇结论的数据错误，马上叫停。</p></blockquote>

复核者只需要回答几个问题。谁在做实验，谁是被测的对象，基线是什么，一格代表多少。两边交卷以后，把这几句话和正文放在一起读。只要一边写着“优化后的程序”，另一边写着“写程序的智能体”，这次复核就值了。

要是第二个人每次都在做同样的减法，我会把减法交给程序。下一次让它去找原图脚注里的限定条件。遇到一串彼此独立的数字，可以多开两份对话，按表格分开查。遇到几张图共用一个模糊的分母，先让一个人问清分母，其他人不要同时猜。

还缺一条散会规则。我给这轮复核定的终点是，读者拿着文中的链接和式子，能独自算回同一个数。双方都找不到分母，就把这句比较撤掉，同时记下缺什么证据。换第三个智能体来投票，也投不出一个分母。

再往后，有些角色值得常留。一个很熟悉读者会卡在哪儿的编辑，越用越顺手。可要找一位第一次读文章的人，让这位编辑继续演新手就有点难。每次请一位没看过前文的读者，往往比给老编辑加长提示词方便。

事情多起来以后，我给自己画两张图。第一张写清每件事谁负责。第二张只记最近谁在找谁，为什么找。把两张图叠起来，有时会发现一个很奇怪的现象。两个人天天合作，中间却隔着一个专门复制粘贴的我。

在自己的小团队里，我愿意留一个统一入口，帮我记住已经做过哪些决定。任务由一处登记，同事之间可以直接补证。谁接下了哪件事、现在等谁、上一次确认是什么时候，都能沿着那个问题查到。临时请来的帮手也有名字、有来处，交卷以后从当前视图退出。这样我一眼就能区分三件事。有人负责，正在干活，活已经验过。

我会把自己留在两个地方。一个在开头，把值得写的问题说清楚。一个在分歧最要紧的时候，决定一条证据究竟够不够支撑我要公开写下的那句话。

## 并行省下的十五分钟去了哪儿 {#cost}

多请几个帮手，很容易把交第一稿的时间压短。我更在意的是从开工到拿到一份敢用的结果，一共过了多久。

举个算得清的小账。假设链接已经备好。读方法要二十分钟，核图里的数字要十五分钟，合起来写要十分钟。顺着做是四十五分钟。读方法和核数字可以同时开始，就只要三十分钟。

现在加上六分钟，双方弄清楚图例里各个缩写的含义，剩下九分钟的好处。再多返工十分钟，就比一个人从头做到尾还慢了一分钟。

如果核数的人得等读完方法才能确定分母，它连那十五分钟都省不下。很多岗位画起来是并列的，工作要用的东西却有严格的先后顺序。

并行还有一笔容易忘的账。两个人同时干了二十分钟，墙上的钟走了二十分钟，账单上却可能有两份消耗。[Anthropic 在介绍多智能体研究系统时](https://www.anthropic.com/research/multi-agent-research-system)，把普通聊天、单智能体和多智能体的词元消耗放在一起比较。在他们的用法里，后两项大约是普通聊天的 4 倍和 15 倍。这里的 15 倍以聊天为参照，换成你的工作还得自己量。

我会把这些账摊到**最终通过验收的每一份结果**上。两支队伍各写十篇稿子，总开销一样。一边九篇能用，另一边只有三篇。平均到每篇能用的稿子上，后者就得花三倍的钱。

除了模型和工具的账单，我还想多记三笔。哪一次交付后来被退回，哪条消息让谁及时停了手，我亲自花了几分钟处理分歧。过一阵回头看，假如绝大多数时间都花在替两个智能体互相传话，就该换一条通信路径了。

## 谁把一件难事拆成了五件 {#company}

一个人可以凭印象决定下次再找谁，到了公司，总得有一些别人也看得懂的依据。这里我很喜欢 [Anthropic 让一组智能体写 C 编译器的经历](https://www.anthropic.com/research/building-c-compiler)。

编译器要能把源代码变成能运行的程序。任务还分得开的时候，各人修各人的问题。可到了一起编 Linux 内核，大家都碰到同一处失败，于是许多智能体开始反复修同一个地方。

他们手上恰好有一个成熟的编译器 GCC。让它先负责大部分文件，只拨出一小部分给新编译器，看看合起来的结果能不能工作。换一批文件再试，问题就可以往小处找了。原来大家面前只有一个“整个内核没跑起来”，现在能分头追几组不同的文件。

这让我想到企业里常常被低估的一种工作。一个老手花半天工夫，做出一小套能复现错误的样本，标明什么算通过，什么只算运气好。从这天开始，五个人可以同时干活，还能互相检查。按他当天亲自解决了几件问题来算，这半天几乎是空白。

回到做视频的团队。公司一旦把“测试通过”当成唯一奖励，团队就有动力把功夫全花在那几段熟悉的视频上。我的做法会是留一批不参与日常修改的片段，偶尔从真正交出去的成片里抽几条重新听。谁能补进一个过去根本测不到的例子，谁就在替所有后来的人改进验收办法。

如果智能体越来越容易请到，老手的那半天反而可能越来越值钱。愿意投钱做测试、留反例、记录版本的团队，可以放心让更多工作并行推进。规则只长在几位老员工脑子里的团队，每添一个能干活的智能体，就往这几个人桌上多放一叠待批的报告。

还有一种组队方式，我觉得比给每个部门配一排助手更有意思。假设剪辑师、录音师和程序员都教会了自己的智能体，平时各管各的工作。交片前，三位助手围绕同一个版本临时合作。剪辑师那边知道哪一刀改了时间，录音师那边知道哪种响声可以拿来对点，程序员那边能重建那次导出。三个人的经验第一次在同一个小问题上碰头，可能只需要交换一条剪辑记录和两个时间点。

这会改变管理者手里的一部分工作。过去，找齐三位专家最难的是腾出同一个下午。将来，难的也许是让三方认同同一个版本、允许交换哪几项事实，以及一次改动伤到别人的工作时，谁有权叫停，谁负责恢复。

也有个分配问题。假如一位老员工教出来的助手一天帮了十个团队，省下来的工时算在十个团队的账上，更新经验、纠正误用的时间却全在他自己的账上，下一位老员工还愿意花半天写反例吗？我希望管理者看得见这些被别人反复用到的贡献，也给维护它们的人留出时间。

## 那些不在群里的人 {#outside}

再往外想一点。假设一位独立创作者明天就能请到字幕、声音、剪辑和校对几个帮手，过去因为人手不够而搁下的片子，确实可能做出来。可如果一百个人都能在周五交片，周末只有一个放映厅，谁替观众从一百部片子里挑出两部？谁又有工夫听一个不服气的人说，自己的片子送审时配错了音轨？

同样的事也可能发生在一个开源项目。贡献者用自己的智能体一天改好十个小问题，维护者打开邮箱却很难判断，十份报告是十个独立的发现，还是同一个例子被转述了十遍。一个人省下来的核对时间，可能完整地转到了另一个人身上。

更麻烦的是，十份报告传了几手，“十个人都这么说”本身又会被人当成新的证据。要是报告里都带着最初那个样本的编号，维护者就能把十份相似的发现合并，再把力气花在第二个真正不同的例子上。没必要把样本里所有人的信息也一并公布。

我希望以后给别人交一份结果时，自己也能顺手附上一个尽量便宜的复核办法。有时是一段能单独运行的小例子，有时是一张标着来源和分母的表，有时只需要一行版本号。对方要是指出错了，还能找到一个愿意接着查下去的人。

开头那扇门最后应该怎么验收？我会请一个人拿到准备交出去的那个文件，从拎着菜走进屋开始，按正常速度看完。脚步、塑料袋、门扣，听起来都对了，再记下这次用的是哪一版。

等下次有人说“这扇门响晚了”，我希望整支队伍里至少有一个人会先问一句。

**你听的是哪一版？**
