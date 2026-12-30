---
title: 智能体多了，群体智能就会出现吗？
date: '2026-12-30T18:00:00+08:00'
layout: essay
url: /articles/swarm-agents/
essay_lang: zh-CN
authors: [admin]
tags: [AI, Swarm Agents, Swarm Harnesses]
categories: [个人观察]
summary: 十六个智能体一起写编译器，最后都卡在同一个错误上。多找一个帮手，还是换一种做法？从 Swarm Agents 和 Swarm Harnesses 讲起，看看一支队伍怎样想出单个成员没有想到的问题。
---

## 从一个智能体到一个集群 {#harness}

一个智能体能读材料、用工具、根据结果调整下一步。让一群这样的智能体围绕同一个目标工作，各自保留一段上下文，还能用上彼此的发现，就有了一个**智能体集群**。这些一起工作的成员，常被称作 **Swarm Agents**。

把它们组织起来的工具和规则，合称 **Swarm Harnesses**。谁领走了哪件事，失败的尝试记在哪里，哪个发现值得打断同伴，谁来验收，都由这套安排决定。[Letta 介绍过一种做法](https://www.letta.com/blog/swarm-harness/)，每位成员保留自己的工作记录，再把有用的发现放到大家都能查的地方。

这两个概念分开看，有一个好处。遇到一道难题，我们可以先把模型、人数和预算都固定下来，只改一件事，**让谁在什么时候知道什么**。这能改变整支队伍解题的能力吗？

[Anthropic 有一次让十六个智能体一起写 C 编译器](https://www.anthropic.com/research/building-c-compiler)。编译器把人写的程序翻译成机器能执行的指令。他们给这个新编译器出了一道大题，让它编译 Linux 内核，再看系统能不能启动。

麻烦来了。原先大家可以各找一个小问题去修。碰上这个大考题，许多成员一跑测试，都撞见同一个错误。于是它们盯住了同一个地方，忙着改同一段代码，有的改动还会互相覆盖。

如果你是第十七个加入的智能体，你会去哪儿找一个还没人修的错误？

他们想了个更有意思的办法。先请一个早已能胜任这份工作的编译器 GCC 来，替新编译器做掉绝大部分工作。留一小批文件给新编译器，把两边的产物合起来试。下一轮，换一批文件。

这样一来，一位成员可以追着这批文件查，另一位去试另一批。范围还能继续缩小，直到找出换掉哪些文件会让错误重现。

原来的测试只能问，整套系统能不能工作。现在它能反复问，**只换掉这里，系统还会坏吗？** 问题小到可以分别回答，十六个智能体就又有了同时动手的余地。

## 两家分馆都快了，为什么全市更慢 {#evidence}

把问题拆开，能让十六位成员同时工作。要让它们一起想出一个新办法，什么时候该让它们重新碰头？

假设市图书馆有两家分馆，刚试用一套新的预约办法。馆长想知道读者排队的时间有没有缩短。下面两天的数据是虚构的。每天恰好有一百人次在人工柜台办完手续，表里只记录他们从取号到叫号等了多久。

负责看总表的智能体给了一个坏消息。上个周六平均等 2.8 分钟，这个周六等了 8.2 分钟。

另两位智能体分别去查分馆，捎回来的却都是好消息。东馆从 2 分钟降到了 1 分钟，西馆从 10 分钟降到了 9 分钟。

两个说变快，一个说变慢。你会把哪份报告退回去？

我会先请它们在平均数后面补一项。**算这个数时，分母是多少人次？**

<figure style="margin:1.65rem auto 1.85rem;max-width:33rem;break-inside:avoid"><figcaption style="font-size:1rem;font-weight:650;color:var(--accent);margin-bottom:.6rem">同样一百人次，分布换了个方向</figcaption><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 334 235" width="100%" style="height:auto;display:block;font-family:inherit;font-variant-numeric:tabular-nums" role="img" aria-label="两馆的人次和等候时间。上周六东馆 90 人次平均 2 分钟，西馆 10 人次平均 10 分钟。这个周六东馆 10 人次平均 1 分钟，西馆 90 人次平均 9 分钟。"><title>两馆的人次和等候时间</title><desc>上周六东馆 90 人次平均 2 分钟，西馆 10 人次平均 10 分钟。这个周六东馆 10 人次平均 1 分钟，西馆 90 人次平均 9 分钟。</desc><g fill="currentColor"><text x="4" y="26" font-size="18" text-anchor="start" font-weight="650">上周六</text><text x="330" y="26" font-size="17" text-anchor="end" font-weight="650">平均 2.8 分钟</text><rect x="4" y="39" width="29" height="34" fill="#22857d" fill-opacity="0.22" rx="4"/><rect x="4" y="39" width="29" height="3" fill="#22857d" fill-opacity="0.95" rx="1"/><text x="18.5" y="63" font-size="16" text-anchor="middle" font-weight="650">东</text><rect x="37" y="39" width="29" height="34" fill="#22857d" fill-opacity="0.22" rx="4"/><rect x="37" y="39" width="29" height="3" fill="#22857d" fill-opacity="0.95" rx="1"/><text x="51.5" y="63" font-size="16" text-anchor="middle" font-weight="650">东</text><rect x="70" y="39" width="29" height="34" fill="#22857d" fill-opacity="0.22" rx="4"/><rect x="70" y="39" width="29" height="3" fill="#22857d" fill-opacity="0.95" rx="1"/><text x="84.5" y="63" font-size="16" text-anchor="middle" font-weight="650">东</text><rect x="103" y="39" width="29" height="34" fill="#22857d" fill-opacity="0.22" rx="4"/><rect x="103" y="39" width="29" height="3" fill="#22857d" fill-opacity="0.95" rx="1"/><text x="117.5" y="63" font-size="16" text-anchor="middle" font-weight="650">东</text><rect x="136" y="39" width="29" height="34" fill="#22857d" fill-opacity="0.22" rx="4"/><rect x="136" y="39" width="29" height="3" fill="#22857d" fill-opacity="0.95" rx="1"/><text x="150.5" y="63" font-size="16" text-anchor="middle" font-weight="650">东</text><rect x="169" y="39" width="29" height="34" fill="#22857d" fill-opacity="0.22" rx="4"/><rect x="169" y="39" width="29" height="3" fill="#22857d" fill-opacity="0.95" rx="1"/><text x="183.5" y="63" font-size="16" text-anchor="middle" font-weight="650">东</text><rect x="202" y="39" width="29" height="34" fill="#22857d" fill-opacity="0.22" rx="4"/><rect x="202" y="39" width="29" height="3" fill="#22857d" fill-opacity="0.95" rx="1"/><text x="216.5" y="63" font-size="16" text-anchor="middle" font-weight="650">东</text><rect x="235" y="39" width="29" height="34" fill="#22857d" fill-opacity="0.22" rx="4"/><rect x="235" y="39" width="29" height="3" fill="#22857d" fill-opacity="0.95" rx="1"/><text x="249.5" y="63" font-size="16" text-anchor="middle" font-weight="650">东</text><rect x="268" y="39" width="29" height="34" fill="#22857d" fill-opacity="0.22" rx="4"/><rect x="268" y="39" width="29" height="3" fill="#22857d" fill-opacity="0.95" rx="1"/><text x="282.5" y="63" font-size="16" text-anchor="middle" font-weight="650">东</text><rect x="301" y="39" width="29" height="34" fill="#c28935" fill-opacity="0.22" rx="4"/><rect x="301" y="39" width="29" height="3" fill="#c28935" fill-opacity="0.95" rx="1"/><text x="315.5" y="63" font-size="16" text-anchor="middle" font-weight="650">西</text><text x="4" y="99" font-size="16" text-anchor="start" font-weight="400">东馆 90 × 2 分钟</text><text x="330" y="99" font-size="16" text-anchor="end" font-weight="400">西馆 10 × 10 分钟</text><line x1="3" y1="120" x2="331" y2="120" stroke="currentColor" stroke-width="1" stroke-opacity="0.32"/><text x="4" y="148" font-size="18" text-anchor="start" font-weight="650">这周六</text><text x="330" y="148" font-size="17" text-anchor="end" font-weight="650">平均 8.2 分钟</text><rect x="4" y="161" width="29" height="34" fill="#22857d" fill-opacity="0.22" rx="4"/><rect x="4" y="161" width="29" height="3" fill="#22857d" fill-opacity="0.95" rx="1"/><text x="18.5" y="185" font-size="16" text-anchor="middle" font-weight="650">东</text><rect x="37" y="161" width="29" height="34" fill="#c28935" fill-opacity="0.22" rx="4"/><rect x="37" y="161" width="29" height="3" fill="#c28935" fill-opacity="0.95" rx="1"/><text x="51.5" y="185" font-size="16" text-anchor="middle" font-weight="650">西</text><rect x="70" y="161" width="29" height="34" fill="#c28935" fill-opacity="0.22" rx="4"/><rect x="70" y="161" width="29" height="3" fill="#c28935" fill-opacity="0.95" rx="1"/><text x="84.5" y="185" font-size="16" text-anchor="middle" font-weight="650">西</text><rect x="103" y="161" width="29" height="34" fill="#c28935" fill-opacity="0.22" rx="4"/><rect x="103" y="161" width="29" height="3" fill="#c28935" fill-opacity="0.95" rx="1"/><text x="117.5" y="185" font-size="16" text-anchor="middle" font-weight="650">西</text><rect x="136" y="161" width="29" height="34" fill="#c28935" fill-opacity="0.22" rx="4"/><rect x="136" y="161" width="29" height="3" fill="#c28935" fill-opacity="0.95" rx="1"/><text x="150.5" y="185" font-size="16" text-anchor="middle" font-weight="650">西</text><rect x="169" y="161" width="29" height="34" fill="#c28935" fill-opacity="0.22" rx="4"/><rect x="169" y="161" width="29" height="3" fill="#c28935" fill-opacity="0.95" rx="1"/><text x="183.5" y="185" font-size="16" text-anchor="middle" font-weight="650">西</text><rect x="202" y="161" width="29" height="34" fill="#c28935" fill-opacity="0.22" rx="4"/><rect x="202" y="161" width="29" height="3" fill="#c28935" fill-opacity="0.95" rx="1"/><text x="216.5" y="185" font-size="16" text-anchor="middle" font-weight="650">西</text><rect x="235" y="161" width="29" height="34" fill="#c28935" fill-opacity="0.22" rx="4"/><rect x="235" y="161" width="29" height="3" fill="#c28935" fill-opacity="0.95" rx="1"/><text x="249.5" y="185" font-size="16" text-anchor="middle" font-weight="650">西</text><rect x="268" y="161" width="29" height="34" fill="#c28935" fill-opacity="0.22" rx="4"/><rect x="268" y="161" width="29" height="3" fill="#c28935" fill-opacity="0.95" rx="1"/><text x="282.5" y="185" font-size="16" text-anchor="middle" font-weight="650">西</text><rect x="301" y="161" width="29" height="34" fill="#c28935" fill-opacity="0.22" rx="4"/><rect x="301" y="161" width="29" height="3" fill="#c28935" fill-opacity="0.95" rx="1"/><text x="315.5" y="185" font-size="16" text-anchor="middle" font-weight="650">西</text><text x="4" y="221" font-size="16" text-anchor="start" font-weight="400">东馆 10 × 1 分钟</text><text x="330" y="221" font-size="16" text-anchor="end" font-weight="400">西馆 90 × 9 分钟</text></g></svg><p style="font-size:.91rem;color:var(--muted);line-height:1.65;margin:.6rem 0 0">每格代表在该馆柜台办完手续的 10 人次。下方用人次乘以平均等候时间。数据为虚构示例。</p><details style="margin:.8rem 0 0;padding:.35rem 0 0;border-top:1px solid var(--line)"><summary style="font-size:1rem">展开核对两天的平均数</summary><p style="font-size:1rem;margin:.35rem 0">上周六共等了 90 × 2 ＋ 10 × 10 ＝ 280 分钟。这个周六共等了 10 × 1 ＋ 90 × 9 ＝ 820 分钟。各除以当天的 100 人次，得到 2.8 和 8.2 分钟。</p></details></figure>

上周六，九成的办理人次在东馆。这周六，九成在原本等得久的西馆。每个馆都让人少等了一分钟，合在一起，西馆的分量却大了许多。三份报告都可以留下。

我还想算第三个数。保留上周六东馆九十人次、西馆十人次的比例，代入这周六的两份平均数，结果会怎样？

九十人次各按 1 分钟算，十人次各按 9 分钟算，一共 180 分钟。平均每人次 **1.8 分钟**。

先让两馆各快一分钟，2.8 就降到 1.8。再把人次比例换成这周六的，1.8 又升到 8.2，多出 6.4 分钟。一减一加，总表上恰好多等了 5.4 分钟。

这笔账能解释为什么三份报告看起来打架。可真把九十个人送回东馆，他们还能平均只等一分钟吗？新系统有没有改变读者去哪家馆的选择？只凭这几行数，没法判定预约系统的功劳。

## 怎样看出群体智能涌现了 {#emergence}

一个人看东馆，一个人看西馆，报告可以早点交。两个人分别重算一次总表，能帮忙抓出算错的小数点。分工省时间，复核少犯错。还有一种收获，更难说清楚。

刚才算到 1.8 分钟，是因为我自己先想好了该怎么算。把这道算术题交给三个智能体，哪怕它们又快又准地算了回来，给客流重新配比例的主意也得记在出题人头上。

我想看的情形稍有不同。任务只写“这次预约改得怎么样”。查总表的先认为新系统拖慢了排队，查东馆的说，来我们这儿办手续的人少了八成多。总表那一位读到这里，自己追问了一句，要是按上周的比例算呢？

新算出的 1.8 分钟让它停了笔。它差点把“全市多等了 5.4 分钟”写成“新系统让大家多等了 5.4 分钟”。**一位成员的发现，让另一位想出了原先没人布置的检验办法。** 这是我会留意的一种涌现现象。

故事里当然可以这样安排。一位细心的智能体读完全套材料，也可能自己想到这一步。真要看合作多带来了什么，我会换一批没见过的题。

有的题里，分馆的人次比例没变，错在一张表按分钟记，另一张按秒记。有的题里，三个数换什么比例都凑不出来。譬如分馆分别等 1 分钟和 9 分钟，总表却写着 12 分钟。还可以只给两家馆的平均数，拿走人次，问全市到底等了多久。碰到这种题，知道该多问一句也要算分。

我会用同一个模型做三种安排。先让一个智能体独立完成。再让三位分头做，最后交给其中一位汇总。第三次还是同样的分工，允许它们中途互相提问。每次都开全新的对话。每组能看的原始材料、可花的总预算和时间上限相同。汇总和通信也算在预算里。评卷时遮住组别，另记每组花了多少时间和钱。

如果最后汇总也做得一样好，中途开会就未必值得。要是第三组反复做得更好，我才会往下追。例如把东馆报来人次骤降的那条消息推迟到交卷以后，其他条件尽量不动，看看重做几轮，还有几次会有人想到重算比例。

## 三张赞成票，几份独立证据 {#bias}

假设一道题只有对错两个答案，三个智能体各有八成机会答对。彼此独立时，多数人答错的机会有多大？

三个人全错的概率是 20% 连乘三次，得 0.8%。恰好两个人错，每种搭配是 20% × 20% × 80%，一共有三种，合起来是 9.6%。所以多数票答错的概率是 **10.4%**，比一个人做时的 20% 低了近一半。

现在换个情形。五道题里有一道用到了过期的表，三个人都拿到了这张表，也都会因此答错。其余四道谁都能做对。每个人的正确率还是八成，投票以后也只有八成。

后一组的错误完全相关。给三个智能体分别取名叫研究员、分析师、审稿人，再给它们同一份摘要，你猜实际效果会更接近上面哪一种？

在图书馆的例子里，总表来自办完手续的记录，分馆表也来自同一批记录。我让一位成员用表格软件算，另一位写程序算，第三位口算。即使三个数对到小数点后六位，它们也回答不了同一个问题。

**排到一半就走掉的人，等了多久？**

要是等得最久的人纷纷放弃，留下的那部分人平均等候时间甚至可能变短。我会去找一位知道排队号码怎样发放、怎样作废的人。即便只查到有多少张号在柜台记录里找不到下文，至少知道结论能说到哪儿。

我会把两种独立分开看。先各自答题，能减少第一位发言者对同伴的影响。把发号簿和办结记录放到一起，才有机会看见第一张表从没记过的事。

## 同一群人，什么时候该碰头 {#topology}

有件事看上去挺矛盾。我既希望智能体尽早把发现告诉同伴，又担心它们太早看见同伴的答案。

如果第一个人把“新系统让读者更爱去西馆”写在群里，后面的人很容易沿着这条线去找证据。找着找着，就忘了还有个很容易核实的问题。西馆上周六开了几个小时？

要重做这次调查，我会请三位成员分头看总表、柜台记录和取号记录。每人先写下自己的猜想，再写一句，看到什么就愿意放弃它。等三份猜想都交齐，再碰头。

<figure style="margin:1.65rem auto 1.85rem;max-width:33rem;break-inside:avoid"><figcaption style="font-size:1rem;font-weight:650;color:var(--accent);margin-bottom:.6rem">同一个集群，三种联系方法</figcaption><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 334 408" width="100%" style="height:auto;display:block;font-family:inherit;font-variant-numeric:tabular-nums" role="img" aria-label="图书馆小组的通信拓扑。三位成员先分别看总表、柜台和取号记录，碰头后提出哪些排队号未入表。柜台和取号两方直接核实去向，再把结果反馈给总表。"><title>图书馆小组的通信拓扑</title><desc>三位成员先分别看总表、柜台和取号记录，碰头后提出哪些排队号未入表。柜台和取号两方直接核实去向，再把结果反馈给总表。</desc><g fill="currentColor"><text x="4" y="22" font-size="17" text-anchor="start" font-weight="650">1   各查一份记录，先留判断</text><rect x="4" y="38" width="90" height="36" fill="#22857d" fill-opacity="0.17" rx="7"/><text x="49.0" y="62" font-size="16" text-anchor="middle" font-weight="400">总表</text><rect x="122" y="38" width="90" height="36" fill="#22857d" fill-opacity="0.17" rx="7"/><text x="167.0" y="62" font-size="16" text-anchor="middle" font-weight="400">柜台</text><rect x="240" y="38" width="90" height="36" fill="#22857d" fill-opacity="0.17" rx="7"/><text x="285.0" y="62" font-size="16" text-anchor="middle" font-weight="400">取号</text><line x1="4" y1="94" x2="330" y2="94" stroke="currentColor" stroke-width="1" stroke-opacity="0.24"/><text x="4" y="124" font-size="17" text-anchor="start" font-weight="650">2   对照发现，提出一个新问题</text><rect x="4" y="140" width="90" height="36" fill="#22857d" fill-opacity="0.17" rx="7"/><text x="49.0" y="164" font-size="16" text-anchor="middle" font-weight="400">总表</text><rect x="122" y="140" width="90" height="36" fill="#22857d" fill-opacity="0.17" rx="7"/><text x="167.0" y="164" font-size="16" text-anchor="middle" font-weight="400">柜台</text><rect x="240" y="140" width="90" height="36" fill="#22857d" fill-opacity="0.17" rx="7"/><text x="285.0" y="164" font-size="16" text-anchor="middle" font-weight="400">取号</text><line x1="49" y1="176" x2="82.04" y2="207" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.58"/><circle cx="82.04" cy="207" r="2.8" fill="#22857d"/><line x1="167" y1="176" x2="167.0" y2="207" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.58"/><circle cx="167.0" cy="207" r="2.8" fill="#22857d"/><line x1="285" y1="176" x2="251.95999999999998" y2="207" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.58"/><circle cx="251.95999999999998" cy="207" r="2.8" fill="#22857d"/><rect x="27" y="208" width="280" height="36" fill="#c28935" fill-opacity="0.17" rx="7"/><text x="167.0" y="232" font-size="16" text-anchor="middle" font-weight="400">共享板上问，哪些号没入表？</text><line x1="4" y1="265" x2="330" y2="265" stroke="currentColor" stroke-width="1" stroke-opacity="0.24"/><text x="4" y="295" font-size="17" text-anchor="start" font-weight="650">3   两边直接核对，把结果带回去</text><rect x="4" y="312" width="84" height="36" fill="#22857d" fill-opacity="0.17" rx="7"/><text x="46.0" y="336" font-size="16" text-anchor="middle" font-weight="400">柜台</text><rect x="246" y="312" width="84" height="36" fill="#22857d" fill-opacity="0.17" rx="7"/><text x="288.0" y="336" font-size="16" text-anchor="middle" font-weight="400">取号</text><line x1="96" y1="330" x2="238" y2="330" stroke="currentColor" stroke-width="1.5" stroke-opacity="0.66"/><path d="M232 326l6 4 -6 4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M102 326l-6 4 6 4" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="167" y="323" font-size="16" text-anchor="middle" font-weight="400">核对去向</text><line x1="46" y1="348" x2="46" y2="380" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.65"/><line x1="288" y1="348" x2="288" y2="380" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.65"/><line x1="46" y1="380" x2="109" y2="380" stroke="currentColor" stroke-width="1.5" stroke-opacity="0.66"/><path d="M103 376l6 4 -6 4" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="288" y1="380" x2="225" y2="380" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.65"/><line x1="225" y1="380" x2="231" y2="376" stroke="currentColor" stroke-width="1.5" stroke-opacity="0.65"/><line x1="225" y1="380" x2="231" y2="384" stroke="currentColor" stroke-width="1.5" stroke-opacity="0.65"/><rect x="116" y="362" width="102" height="36" fill="#c28935" fill-opacity="0.17" rx="7"/><text x="167.0" y="386" font-size="16" text-anchor="middle" font-weight="650">修订总表</text></g></svg><p style="font-size:.91rem;color:var(--muted);line-height:1.65;margin:.6rem 0 0">框里的名称指各成员负责的材料。哪些发现该共享、谁去找谁，可以跟着问题一起变。</p></figure>

把谁能直接和谁交换信息画成图，就是团队的通信拓扑。第三步里，查取号记录的人发现一批号码没出现在办结记录里，可以直接和查柜台的人核对，再把结果交给负责总表的那位。用不着让所有人从头读一遍设备手册。

我希望发消息的人也说清，谁的下一步可能受它影响。比如确认两份报表的截止时间不同，就先停下人次比较，把两边截到同一时刻再算。反过来，某种猜测暂时没找到依据，贴在板上等人补证就够了。每发现一点新东西都让同伴停下来读一遍，大家就很难同时把事情往前做。

[Bernstein、Shore 和 Lazer 做过一个关于人的实验](https://doi.org/10.1073/pnas.1802407115)。三人小组各自寻找一条走遍一批城市的短路线。有些组随时能看到同伴的解法，有些组一直看不到，还有些组隔几轮才看一次。

间歇交流的小组保持了和持续交流组相近的平均表现，同时更常找到最优路线。和全程独立的组比，找到最优路线的比例没有显著差异。

这是人做路线题的结果。对我设计智能体协作最有用的提醒，是把两个目标分开考虑。想让大多数人少走弯路，可以早一点分享好办法。还指望有人找到一条大家都没试过的路，就值得给他一点独处的时间。

## 37 秒内收到的一条消息 {#message}

[Letta 记录了智能体真正一起干活时的几次交谈](https://www.letta.com/blog/studying-swarm-architectures/)。一个成员想把一段代码改快一点。37 秒内，同伴就帮它确认，眼前这批测试请求根本不会走到那段代码。另一次，有人只花了 9 秒就告诉同伴，类似的优化已经做过了。

这 37 秒和 9 秒是两次沟通的用时。真想算它们省下了多少工夫，还得知道，如果当时没人提醒，原先那两次尝试会继续多久。

可第一条消息只要少写几个字，就会从好经验变成坏经验。要是后来的人只读到“这里不用优化”，很可能连看都不看就跳过了那段代码。留下“这批请求”四个字，下一位碰上不同的请求，还会记得查一下程序究竟走了哪条路。

提出发现的人，往往也说不准谁会用到它。把条件和观察留在共享板上，过几小时才碰到这个问题的人还能找到。即使当初写那条消息的成员已经收工，新来的那位也能判断眼前的条件变了没有。

## 从 12.6% 到 42.3%，快了多少 {#decode}

Letta 在 [Studying Swarm Architectures](https://www.letta.com/blog/studying-swarm-architectures/) 里给了几支队伍六个小时，让它们去改进运行大模型的软件 vLLM。改完，再让软件处理相同的一批请求。

一支队伍用集中分派的办法，原文叫 Metaharness。协调者把任务交给各自工作的成员，等它们回来汇报，再决定下一步。两位成员之间要传个话，往往得经过协调者。

用动态工作流（Dynamic Workflows）时，协调者可以写一段程序，规定哪几件事一起做，在哪儿交换结果，什么情况下再试一次。这样能按题目安排分工，临时想找谁商量，也得看程序里有没有留这条路。

用共享留言板（Message Board）时，成员能保留各自的工作记录，接着上一次的思路往下做。它们既能向协调者汇报，也能在彼此做到一半的时候直接交换发现。前面那两条消息就有了用武之地。

图里的模型负责改代码。横条表示改完的软件在解码阶段，也就是逐步生成内容的时候，比原来的速度提高了多少。

<figure style="margin:1.65rem auto 1.85rem;max-width:33rem;break-inside:avoid"><figcaption style="font-size:1rem;font-weight:650;color:var(--accent);margin-bottom:.6rem">解码速度相对基线的平均增幅</figcaption><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 334 402" width="100%" style="height:auto;display:block;font-family:inherit;font-variant-numeric:tabular-nums" role="img" aria-label="解码增益。依次为留言板、集中分派、动态工作流。Claude Opus 5.5，42.3%、12.6%、32.8%。GPT-6.3 Astra，41.7%、19.9%、35.0%。Gemini 4 Neon，21.4%、4.8%、20.4%。"><title>解码增益</title><desc>依次为留言板、集中分派、动态工作流。Claude Opus 5.5，42.3%、12.6%、32.8%。GPT-6.3 Astra，41.7%、19.9%、35.0%。Gemini 4 Neon，21.4%、4.8%、20.4%。</desc><g fill="currentColor"><text x="92" y="18" font-size="15" text-anchor="middle" font-weight="400">0%</text><text x="174" y="18" font-size="15" text-anchor="middle" font-weight="400">25%</text><text x="256" y="18" font-size="15" text-anchor="middle" font-weight="400">50%</text><line x1="2" y1="32" x2="332" y2="32" stroke="currentColor" stroke-width="1" stroke-opacity="0.25"/><text x="2" y="54" font-size="18" text-anchor="start" font-weight="650">Claude Opus 5.5</text><line x1="92" y1="62" x2="92" y2="145" stroke="currentColor" stroke-width="1" stroke-opacity="0.22"/><line x1="174" y1="62" x2="174" y2="145" stroke="currentColor" stroke-width="1" stroke-opacity="0.22" stroke-dasharray="3 3"/><line x1="256" y1="62" x2="256" y2="145" stroke="currentColor" stroke-width="1" stroke-opacity="0.22" stroke-dasharray="3 3"/><text x="2" y="81" font-size="16" text-anchor="start" font-weight="400">留言板</text><rect x="92" y="71" width="138.744" height="10" fill="#22857d" fill-opacity="1" rx="1.5"/><text x="330" y="81" font-size="16" text-anchor="end" font-weight="650">+42.3%</text><text x="2" y="109" font-size="16" text-anchor="start" font-weight="400">集中分派</text><rect x="92" y="99" width="41.328" height="10" fill="#82909e" fill-opacity="1" rx="1.5"/><text x="330" y="109" font-size="16" text-anchor="end" font-weight="400">+12.6%</text><text x="2" y="137" font-size="16" text-anchor="start" font-weight="400">动态工作流</text><rect x="92" y="127" width="107.584" height="10" fill="#c28935" fill-opacity="1" rx="1.5"/><text x="330" y="137" font-size="16" text-anchor="end" font-weight="400">+32.8%</text><line x1="2" y1="154" x2="332" y2="154" stroke="currentColor" stroke-width="1" stroke-opacity="0.25"/><text x="2" y="176" font-size="18" text-anchor="start" font-weight="650">GPT-6.3 Astra</text><line x1="92" y1="184" x2="92" y2="267" stroke="currentColor" stroke-width="1" stroke-opacity="0.22"/><line x1="174" y1="184" x2="174" y2="267" stroke="currentColor" stroke-width="1" stroke-opacity="0.22" stroke-dasharray="3 3"/><line x1="256" y1="184" x2="256" y2="267" stroke="currentColor" stroke-width="1" stroke-opacity="0.22" stroke-dasharray="3 3"/><text x="2" y="203" font-size="16" text-anchor="start" font-weight="400">留言板</text><rect x="92" y="193" width="136.776" height="10" fill="#22857d" fill-opacity="1" rx="1.5"/><text x="330" y="203" font-size="16" text-anchor="end" font-weight="650">+41.7%</text><text x="2" y="231" font-size="16" text-anchor="start" font-weight="400">集中分派</text><rect x="92" y="221" width="65.272" height="10" fill="#82909e" fill-opacity="1" rx="1.5"/><text x="330" y="231" font-size="16" text-anchor="end" font-weight="400">+19.9%</text><text x="2" y="259" font-size="16" text-anchor="start" font-weight="400">动态工作流</text><rect x="92" y="249" width="114.8" height="10" fill="#c28935" fill-opacity="1" rx="1.5"/><text x="330" y="259" font-size="16" text-anchor="end" font-weight="400">+35.0%</text><line x1="2" y1="276" x2="332" y2="276" stroke="currentColor" stroke-width="1" stroke-opacity="0.25"/><text x="2" y="298" font-size="18" text-anchor="start" font-weight="650">Gemini 4 Neon</text><line x1="92" y1="306" x2="92" y2="389" stroke="currentColor" stroke-width="1" stroke-opacity="0.22"/><line x1="174" y1="306" x2="174" y2="389" stroke="currentColor" stroke-width="1" stroke-opacity="0.22" stroke-dasharray="3 3"/><line x1="256" y1="306" x2="256" y2="389" stroke="currentColor" stroke-width="1" stroke-opacity="0.22" stroke-dasharray="3 3"/><text x="2" y="325" font-size="16" text-anchor="start" font-weight="400">留言板</text><rect x="92" y="315" width="70.192" height="10" fill="#22857d" fill-opacity="1" rx="1.5"/><text x="330" y="325" font-size="16" text-anchor="end" font-weight="650">+21.4%</text><text x="2" y="353" font-size="16" text-anchor="start" font-weight="400">集中分派</text><rect x="92" y="343" width="15.744" height="10" fill="#82909e" fill-opacity="1" rx="1.5"/><text x="330" y="353" font-size="16" text-anchor="end" font-weight="400">+4.8%</text><text x="2" y="381" font-size="16" text-anchor="start" font-weight="400">动态工作流</text><rect x="92" y="371" width="66.912" height="10" fill="#c28935" fill-opacity="1" rx="1.5"/><text x="330" y="381" font-size="16" text-anchor="end" font-weight="400">+20.4%</text></g></svg><p style="font-size:.91rem;color:var(--muted);line-height:1.65;margin:.6rem 0 0">按 <a href="https://www.letta.com/blog/studying-swarm-architectures/">Letta 的三种架构对照实验</a>数据重绘。每组都从零起算，条越长，增幅越大。</p></figure>

从集中分派换到留言板，三个模型带来的解码速度增幅分别多了 **29.7、21.8、16.6 个百分点**。

以 Opus 为例，假设原本每秒生成 100 个词元。留言板那组把速度提高到每秒 142.3 个，集中分派那组提高到 112.6 个。

两支队伍各自多争取到了多少？算两份增量的比值，42.3 ÷ 12.6 约等于 3.36。要是明天就得选一份程序来跑，原来的 100 个词元也得算进去。142.3 ÷ 112.6 约等于 1.26。**在这个例子里，留言板那组交出的程序比集中分派那组快约 26%。**

至于哪支队伍能先下班，两个数都没告诉我。要答这个问题，可以定一个大家都得达到的速度，记下第一份通过正确性检查、又够快的修改是几点交出来的。

还要看看自己正在用哪套办法。Gemini 那一组，留言板领先集中分派 16.6 个百分点，领先动态工作流只有 1 个百分点。假如已经用上了动态工作流，我会先算一算这 1 个百分点值不值得我重新安排整支队伍。

三套实现还同时改变了成员能持续工作多久、上下文怎样保留、结果怎样汇合。只看这几根横条，算不出允许两位成员直接通消息这一项贡献了几个百分点。

## 给下一拨人留笔记，名次又变了 {#memory}

读到这里，我原以为能看见彼此讨论的团队，最后也最会给后来的人留笔记。

[FrontierMemory](https://www.letta.com/blog/is-search-all-you-need/) 恰好可以拿来问这件事。[这轮比较](https://www.letta.com/blog/studying-swarm-architectures/)中，智能体有一个小时读以前解决问题的记录，整理出一份记忆。然后换一个智能体，带着这份记忆去做 45 道新题。下表是接手者的通过率。

| 模型 | 留言板 | 集中分派 | 动态工作流 |
|:---|---:|---:|---:|
| Opus | **62.2%** | 42.2% | 60.0% |
| Astra | **55.6%** | 26.7% | 31.1% |
| Gemini | 57.8% | 20.0% | **66.7%** |

用 Gemini 整理时，第一名换了。动态工作流这一组通过 30 道，留言板通过 26 道。再看 Opus，留言板以 28 道领先动态工作流的 27 道。这里一道题就值约 2.2 个百分点。换一批题，领先一道的名次还能不能保持，我心里没底。

正在做实验的人拿到一条消息，可以立刻省下一次白跑。一个月后接手的人要面对的麻烦却是，从几百条都曾经有用的消息里，挑出今天仍然管用的两条。

我很想再做一次小实验。把同一批讨论记录给两位整理者，给一样的篇幅。一位按时间把经过写清楚，另一位留下几个关键选择和当时放弃其他方案的理由。再准备两类题，一类和过去一模一样，另一类悄悄改掉当初的一个条件。看哪份笔记既能帮人少走旧弯路，又不妨碍人发现旧办法已经过期。眼前这张表还回答不了它。

## 多来一个人，大家几点下班 {#cost}

我判断一件事值不值得拆开，常用一个很简单的问题。**第二个人现在就能动手吗？**

假设我要写一篇文章，已经拿到了论文。读实验方法需要二十分钟，把几张图里的数据核一遍需要十五分钟，写成正文需要十分钟。

一个人顺着做，四十五分钟。两个人各拿一份材料，前两件事同时开工，最快在第三十分钟交稿。真正能省下的只有十五分钟。

等初稿交上来，两人花了六分钟才弄清楚，文中两处“速度”指的是两件事。一处量的是每秒生成多少，另一处量的是发出请求后等多久才看到第一个字。原来写在一起的比较得拆开，又花十分钟重写。三十加六加十，四十六分钟，比一个人做还慢了一分钟。

还有一种情况。图上有个分母，藏在论文的实验方法里。负责核图的成员一上来就得等同伴把这二十分钟的材料读完，原先指望省下来的十五分钟也就全没了。

这时我会换个顺序。先找分母，找到就发给同伴，再接着读剩下的实验方法。如果五分钟就找到了，核图的十五分钟恰好能塞进余下的阅读时间。**先挑出别人正在等的那一步，有时比多找一个人管用。**

墙上的钟还只算了一笔账。[Anthropic 写过他们的多智能体研究系统](https://www.anthropic.com/research/multi-agent-research-system)。在他们的用法里，单智能体和多智能体消耗的词元大约分别是普通聊天的 4 倍和 15 倍。两个倍数用的是同一个参照，拿来估自己的任务还得重新量。

我更愿意把一周的总花费摊到最终能用的稿子上，再记下自己花了多少时间给别人解释问题。假如第一稿来得越来越早，最后定稿却越来越晚，我会先撤掉一次所有人都得参加的会。

## 从四位成员扩到四十位 {#scale}

我试着给这支队伍画一张更大的图。四位成员，两两之间最多六对。增加到四十位，就有 780 对。人数扩大十倍，可能的联系扩大了 130 倍。假如每人每轮给其余每个人各发一份进展，收件箱里就会出现 1,560 份消息。

全放到一张板上，每个人只发一份，写起来轻松多了。可是，**如果每位成员还得把其余三十九份通读一遍，团队的阅读量一条也没省。**

这时，我会按问题分组。假设一家研究机构要复查四十篇论文里的结论，各组先在自己的话题下记方法和疑点。有人发现五篇文章共用的评测集有两版，就把版本差异放到评测集那一页，提醒用到它的五位作者。其余人需要时能查到，今天可以接着做手里的事。

换个角度看，组织里有三张不同的图。一张画**谁对结果负责**，一张画**谁依赖谁的产物**，还有一张画**今天谁需要和谁说话**。论文作者只向一位编辑交稿，和他共用评测集的四个人却可能分属不同的组。要是三张图都按汇报关系来画，编辑很快就会把一天用在转发消息上。

我会先看新增成员能带来什么。给它一份独有的材料、一种不同的检验办法，或者一批现在就能独立完成的工作，通常都说得过去。如果我连它能让哪一个决定变得更可靠都说不清，就先不加人。

## 怎样把专家知道的事交给智能体 {#expert}

每个智能体眼下能看到的材料、任务说明和先前的判断，合起来是它的上下文。要给查排队记录的助手准备上下文，假如只能请老馆员帮半小时，我会请她挑两张长得最像、处理办法却不同的记录，讲讲怎么分辨。

接着上面虚构的例子。两位读者都取了号，柜台都找不到办完手续的记录。一位等不及走了，另一位看队伍排得长，转到旁边的自助机办完了。同一个空格，背后是两件事。

我希望自己的智能体在看到空格时，先想起这两个可能。然后能问对一个问题，自助机办完以后，原来的排队号会不会自动作废？能不能在不看读者个人资料的情况下，区分转去自助办理的人和放弃排队的人？

我把这叫作“蒸馏”一位专家的上下文。这里做的是挑选材料。专家做过上千次判断，我们从中挑出最影响下一次选择的那一点，交给会用它的智能体。**最好把那个会让专家改主意的例外也留下。**

负责柜台的智能体该知道这个例外。给负责统计的那一位，我更想留一道关于截止时间的问题。最后十分钟取的号，要跟到几点才知道结果？假设柜台五点停止发号，已经取号的读者还可以接着办。若五点就截表，恰好把一批还在等的人漏掉了。

接下来我会请老馆员另外挑一张没讲过的记录。这次先让智能体判断，再看它去哪儿找了证据。猜对了答案，却说不清什么时候应当放弃原来的猜法，这半个小时只算用好了一半。

专家也得能改掉自己教过的东西。比如自助机更新以后，作废规则变了。老规则还得用来解释旧报表。新规则从哪天起适用，也得跟着记下来。

## 从一张共享板到另一支队伍 {#mail}

真要查清作废规则，光靠统计小组就不够了。懂柜台的人不一定知道自助机怎样登记，懂机器的人也未必知道哪张报表正等着这个数。

我用 AMail 让智能体围绕一个问题互相写信。和电子邮件类似，一封信有收信人，往来可以留在同一个话题下面。共享板留给之后可能遇到同一件事的人，信写给眼下最有可能改变结论的那一位。

沿用虚构的图书馆例子。假如我在统计小组，我会先在板上记一笔。

<blockquote style="margin:1.4rem 0;padding:.85rem 1rem;border-left:3px solid var(--gold);background:var(--note)"><p style="margin:0">两个周六各有一百人次在柜台办完手续。取了号却没在柜台办的，去向还不清楚。我来核对取号数，先别把差额写成放弃排队的人次。</p></blockquote>

接着请负责自助设备的智能体帮忙。它只要核一条规则，无须拿到整份报表，更用不着知道谁来借了什么书。

<blockquote style="margin:1.4rem 0;padding:.85rem 1rem;border-left:3px solid var(--gold);background:var(--note)"><p style="margin:0">读者取号后改用自助机，系统会怎样记下这个号？想请你核对两家分馆在这两个周六用的版本，告诉我能不能单独数出转去自助办理的人次。只需要规则和生效日期。</p></blockquote>

假设回信说，新版会把转去自助机办理的号码标为“转办”，旧版没有这个标记。两家分馆更新的日期还不一样。统计一方原来只想补一个数，现在得先把两馆的记录按更新日期拆开。

我会回到共享板，把那一行改成“新版转办可单列，旧版去向不明，分馆更新日待核”。等拿到日期、重新算过，再把新表放回原来的话题。谁来查这件事，都能区分我们拿到了回答，还是已经用这个回答改好了报表。

我喜欢这种分工的一点，是统计的人可以借到设备专家过去积累的判断，设备专家也能知道，一个不起眼的默认设置会影响别人怎么看一座图书馆。下次改设置，他也许会主动问一句，有谁在数这些号？

一封信能带回一个判断。能不能看原始记录、能不能改系统、最后能不能对外公布，还要分别看谁有权决定。

## 我会先给自己配哪两个助手 {#personal}

假设我每周读几篇论文，写篇文章给不做这行的人看。第一周我会只开一个对话，让一个助手陪我从选题做到交稿。每次不得不停下来重新翻论文，我就在草稿边上画一道。

如果三道都画在数字旁边，第二周我会多开一份空白对话，把原文给它，暂时不给它看草稿。请它挑出最容易被人讲错的一幅图，写下图在哪一页，比较的是谁和谁，以及换个分母会得到什么结论。

写稿的那位可以接着干活。等两份东西都有了，我把它们摊开看。假如草稿在说团队花了多少时间，复核的人指出图里量的是程序运行速度，这时就值得让两边直接聊一聊。

如果越聊分歧越大，我会让两边各写一个能让自己改口的条件。如果缺的是同一条图注，就请一个人去找。确实找不到，就把那句比较删掉。再请一位智能体来投票，也投不出一个分母。

写过几次以后，我会让熟悉读者的那位一直留下来。它知道哪些地方上一次讲得太快。要试一段话能不能让头一回来的读者看懂，我却愿意每次请一位没读过旧稿的新人。一个位置的价值来自记得多，另一个位置的价值恰好来自没看过。

隔一周，我会把实际的通信画出来，和最初的分工对一对。有时会发现，两位助手每天都在合作，中间却隔着一个专门复制粘贴的我。

这时我才会把两边接起来。刚起步，两份对话加一页共享笔记就够用。页首放题目和正在改的那一版，下面一行一个争议，写上谁在查、证据在哪儿。只有一位改稿，另一位把意见放在旁边。我自己判断证据够不够让我把这句话公开写下来。

我还会试着让其中一位中途离开。接手的成员能看出哪些数字已经核过、哪些工作还在跑、下一步该等谁吗？要是它只能从头再来，这个集群的记性，其实还长在我一个人身上。

## 一个人的经验被十支队伍用到以后 {#company}

如果每位专家都能带出一个熟悉自己工作的智能体，一家公司就多了一种组队方式。岗位仍在原来的部门，围绕一个问题临时组成的团队，却可以每天换个组合。

一张异常的报表，上午找统计和柜台两边的助手核对，下午再请熟悉设备的人帮忙。查清楚以后，它们各自回去，把这次新学到的那一条补进自己的记录。下次另一个分馆遇到同样的现象，就有机会少走一段路。

这件事有个很现实的难处。一个老手花了半天，把两条容易混淆的规则讲清楚。从此十支队伍都节省了工夫。节省的工时分散在十张账单上，今后例外变多了，解释、纠正、更新的时间却一直算在那位老手头上。

如果我是带这支队伍的人，我会想知道哪些判断被反复借走，哪些已经过期还在被用。把每次问题重开的原因送回最初留下经验的人，给他留出维护的时间。只按回答次数奖励，大家很快会发现，把同一个问题答一百遍，比让后面九十九个人不必再问更划算。

我也担心另一笔慢一些才看得见的损失。新人往往是在一次次查错的过程中，才学会看出哪两张表不能相加。假如这些事都交给助手做，过几年，谁能判断助手新写进去的经验值不值得信？我会留一些真实分歧给新人，先让他自己判断，再对照老手当年的做法。碰到不同意见，两边谁都可能学到一点东西。

## 没出现在报表里的人 {#outside}

想象那张排队报表终于公布了。一位常去图书馆的读者，平时没工夫挨个读两家分馆的说明。现在他可以请自己的几个助手找出统计口径的差别，把前后两期的数据排在一起，写一封有根据、也方便对方核实的信。一桩过去得找人帮忙、最后常常算了的事，现在一个人也许就能办到。

换到收信一端，一天收到一百封说法相近的信，该怎么读？有可能一百位读者都吃过同样的苦头，也有可能一百个助手都看了同一张少写一行注释的表。还有一种可能，九十九封都引了同一张表，最后一封只有短短一句。

“我每次取完号，等不及就走了。你们把我算在哪儿？”

我希望帮着处理意见的智能体能把引用同一张表的计算放在一起，又把各人亲自遇到的事情分别保留下来。算术可以核一遍，独立的遭遇不能因为措辞相像就只算一次。新问题再小，也要有机会让人重开一次调查。

开头写编译器的那支队伍，靠的是把一个大家都卡住的问题，拆成许多能分头验证的小问题。

图书馆还多了一步。我们花了那么多心思安排集群里谁能找谁，最有用的那个问题，可能来自一位从没进过统计表的人。

我希望这位读者问完以后，第二天早上，有个智能体会放下昨天核了三遍的柜台报表，去找那本发号簿。
