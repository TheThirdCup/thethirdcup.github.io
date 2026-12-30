
// These are next-step questions, not claims about work the player already did.
// Specific notes are authored for an option, not inferred from keywords or a random seed.
const general={
  mark:['我会把原判断写窄一点：它在哪些条件下成立，哪项条件一变就得重查？','I’d narrow the claim: under what conditions does it hold, and what change would make us check again?'],
  p:['要是换一个人来核对，我希望对方能分清：哪些是独立观察，哪些只是同一份说法重述了一遍。','If someone else checks, I’d want them to distinguish independent observations from the same account repeated twice.'],
  leo:['我会再问一句：不管这一步结果如何，哪条路不能断？如果要改，先找一处能单独动的。','One more question: whatever this step finds, what has to keep working? If something needs to change, start with a piece you can change on its own.'],
  lena:['我会把账再拆一下：谁得到好处，谁得多做一步？什么结果会让我改主意？','I’d split the bill: who benefits, and who has to do more? What result would change my mind?'],
  derek:['我会在交给别人前划条线：哪句现在可以让人照着办，哪句还得等核验？','Before handing this over, I’d draw a line: what can someone act on now, and what still needs checking?'],
  alex:['我会把看到的结果限在这条路径和这段时间。没走过的地方，先别算正常。','I’d report the result only for the path and time checked. Don’t mark a route as working if no one tried it.'],
};

// Qvv.ss refers to a fixed variant and slot, not the shuffled display order.
export const specificReplies = {
  "mark/Q06.06": [
    "交接卡上把上次通过的系统版本和构建工具版本写在一起。新组合没测之前，别把旧的「通过」抄过去。",
    "Put the OS and build-tool versions together on the handoff card. Don’t carry over last time’s “passed” before testing the new combination."
  ],
  "mark/Q01.05": [
    "同一台机器、同一套参数，才知道冷启动差在版本还是环境。老机器以外的情况先不下结论。",
    "Match the machine and build settings so the cold-start comparison isolates the version. Leave other machines out of that conclusion."
  ],
  "mark/Q12.02": [
    "先把「归还」拆开：收回、检查完、重新可借。如果新旧流程用的是不同一步，旧结论就不能直接套过去。",
    "Split “returned” into received, inspected, and available again. If the systems mean different steps, the old conclusion doesn’t carry over."
  ],
  "p/Q09.06": [
    "交班说明记位置和权限就好。复核记录要能单独核对，别把原分数的副本算成第二份证据。",
    "For handoff, point to the records and their access rules. Make sure the separate review can be checked on its own; a copy of the scores isn’t a second source."
  ],
  "p/Q06.03": [
    "找没参与工具评测的人计时。准备好的模板和手动补配置的时间都要算进去，才知道两份计时到底能不能互证。",
    "Have someone outside the extension evaluation time the setup. Account for prepared templates and manual cleanup before deciding whether that run can corroborate the reported savings."
  ],
  "p/Q09.07": [
    "先别让复核者看到输出。把听不清的词标出来，别用词表替听到的内容补答案。",
    "Keep the output out of the reviewer’s sight first. Mark what they couldn’t hear rather than filling the gaps from the glossary."
  ],
  "p/Q11.04": [
    "同一时点对音轨和字幕；两边都有问题也可以。别急着选一个原因。",
    "Compare the audio and captions at the same timecode. Both can be wrong; you don’t have to pick one cause yet."
  ],
  "p/Q11.09": [
    "没有预订不等于没人用。两边先对齐同一个环境、同一段时间，再看使用记录能否独立说明当时的占用。",
    "No booking doesn’t mean no use. Match the environment and time window first, then check whether the usage records can establish occupancy on their own."
  ],
  "p/Q12.03": [
    "顺着同一个批次去查两端。如果接收方只是抄了执行日志，就明说这批还没有独立复核。",
    "Trace the same batch on both sides. If the receiving team only copied the run log, say that the batch hasn’t been independently verified."
  ],
  "leo/Q01.01": [
    "这里先保的是旧调用，不是先做回退。可以改新接口，但得看旧路径还能不能独立按原约定运行。",
    "Start by protecting existing callers, not rehearsing rollback. The new API can change if the old path can still honor its contract on its own."
  ],
  "leo/Q02.08": [
    "把机器可读选项当成脚本的契约：字段和类型有兼容测试。默认显示可以为人改，不用为了保脚本而养两套默认格式。",
    "Treat the machine-readable option as a contract for scripts: test field and type compatibility. Change the human-facing default without maintaining two defaults just to keep scripts working."
  ],
  "leo/Q05.07": [
    "只撤朗读顺序，不动整版。验收时别只听顺序变没变，要走完一项设置看看。",
    "Undo only the reading-order change. Don’t just listen for the old order; try completing a settings task."
  ],
  "lena/Q02.05": [
    "先分清双写保住的是什么。补写要是长期落在值班的人身上，这笔成本也得算进去。",
    "Start with what dual writes protect. If on-call will keep owning the repairs, put that maintenance in the cost column."
  ],
  "lena/Q05.04": [
    "有的人多点两下，有的人付不了款。两种代价不能排在同一格里。",
    "A couple of extra taps and being unable to pay aren’t the same cost. Don’t put them in the same row."
  ],
  "lena/Q07.05": [
    "别只算交班前省的几分钟。省下的活如果全落到下一班，这不是省了，是挪了。",
    "Don’t just count the minutes saved before handoff. If the next shift does all that work, we moved it; we didn’t save it."
  ],
  "lena/Q07.08": [
    "别急着重做插件。会计要的是能核对的账，实时同步值不值得养，要看这件事是否非它不可。",
    "Don’t rebuild the plugin yet. Accounting needs records it can reconcile; maintain live sync only if that work actually depends on it."
  ],
  "lena/Q08.08": [
    "少一张图，不等于少一份活。对准备撤掉的图，先写清谁还要用这些数做什么决定，拿不到又得去哪里抄。",
    "One fewer chart doesn’t mean less work. For each chart you might cut, name the decision it supports and where people would have to fetch those numbers instead."
  ],
  "lena/Q10.01": [
    "慢一点和必须请人代填不是同一件事。先修会让键盘用户失去独立办理能力的地方。",
    "Taking longer and having to ask someone else to file aren’t the same. Fix the barrier that stops keyboard users from completing the form on their own."
  ],
  "lena/Q10.09": [
    "先定看板要支持哪个决定。如果单靠登录数会把需要支持的团队排除掉，就别拿维护便宜当成充分理由。",
    "Decide what the dashboard must help people decide. If sign-ins alone would hide teams that need support, lower maintenance cost isn’t a sufficient reason to keep it."
  ],
  "lena/Q12.09": [
    "保住看得清代码的改善，再给错误标注一个不用猜的形状。别让一组人为另一组的可读性多付一遍返工。",
    "Keep the readability gain, then give the error marker a shape people won’t have to guess at. One group shouldn’t pay for another group’s readability in rework."
  ],
  "derek/Q01.06": [
    "没收到签字，就先写清发布停在哪一步。把放行条件和下次复核时间分开。",
    "If sign-off is missing, state where the release stops. Keep the release condition separate from the next review time."
  ],
  "derek/Q03.02": [
    "先告诉容量承诺的负责人，哪条承诺可能受影响、几点再核对。没有验证归档恢复，就别把下次回报的时间说成恢复时间。",
    "Tell the owner which capacity commitment is at risk and when you’ll check again. Until the archive is verified, don’t let an update time become a recovery promise."
  ],
  "derek/Q05.06": [
    "把状态写到每一页。账单页没复核，就别用其他页面的通过替它签字。",
    "Track release status page by page. Don’t let approval elsewhere stand in for a billing page that hasn’t been reviewed."
  ],
  "derek/Q06.02": [
    "能保证的是下一次回报，不是修好日期。先让新人知道哪些步骤还能做。",
    "The next update is something you can promise. A fix date isn’t. Tell new hires which steps they can still do."
  ],
  "derek/Q09.07": [
    "演示过哪种语言、哪些术语，就把承诺写到那儿。没跑的语言不要跟着算通过。",
    "Limit the promise to the language and terms the demo test covers. Don’t mark untested languages as passed."
  ],
  "derek/Q11.01": [
    "把「表单到了」和「照片齐了」分开。接收方认哪一项才算交付，照片还没到时由谁在约定时间内通知，先写清楚。",
    "Separate “form received” from “photos complete.” Write down which one the receiving team accepts as delivery and who must notify them, by when, if photos are missing."
  ],
  "alex/Q01.07": [
    "时间从入队量到结果可见，两头都数。预发这一轮的读数，别替真实高峰作保。",
    "Time the full trip from enqueue to a visible result. One staging run doesn’t vouch for production at peak."
  ],
  "alex/Q02.01": [
    "重开后先看人眼能看到的草稿；如果还没同步，别把本地出现和对端收到混成同一个结果。",
    "Check the draft people actually see after reopening. If sync is still pending, don’t confuse what’s visible locally with what reached the other end."
  ],
  "alex/Q05.07": [
    "返回时别只记「回到设置页」。记下读屏第一个念的是哪个控件、用户能不能从那里继续。",
    "On return, don’t just record “back at settings.” Note which control the screen reader announces first and whether the user can continue from there."
  ],
  "alex/Q10.01": [
    "写下焦点从哪个控件跳到了哪儿，以及不碰鼠标还能不能提交。能用鼠标救回来，不算键盘路径通过。",
    "Note which control lost focus, where focus went, and whether you can still submit without a mouse. A mouse-only recovery doesn’t pass the keyboard path."
  ],
  "alex/Q10.07": [
    "首场对上不代表每一场都对。下一场也看参与者的日历和门牌屏，不只看后台写入成功。",
    "A correct first occurrence doesn’t guarantee the rest. Check a later one on the attendee calendar and the room display too. A successful write isn’t enough."
  ],
  "mark/Q01.02": [
    "按原始用例和首轮编号把各次重试串起来。单列「首轮超时、重试通过」这一档，别让它挤进首轮通过率。",
    "Link retries back to the original test case and first attempt. Report “timed out first, passed on retry” separately from the first-attempt pass rate."
  ],
  "mark/Q01.03": [
    "拆组时把普通模块和原生模块分开；挑一个代表性的原生模块，在相同构建器上测一次冷缓存、一次热缓存。",
    "Split ordinary and native modules into separate groups, then time one representative native module on the same builder with a cold cache and a warm one."
  ],
  "mark/Q01.06": [
    "请写上观测起止日期，再注明月末任务是否真的在窗口里跑过。若没跑过，就把「未见读取」限定在那段时间。",
    "Ask for the start and end dates and whether the month-end job actually ran during that window. If it didn’t, limit “no reads observed” to the period actually monitored."
  ],
  "mark/Q01.08": [
    "先把压测里的输入尺寸和高峰那批图对上。若大图没进样本，就保持并发不变，补测同一批大图在拆分前后的排队时间。",
    "Compare the test input sizes with the images seen at peak. If large images were missing, use the same batch and concurrency to measure queue time with and without the split."
  ],
  "mark/Q01.09": [
    "给旧索引和新索引喂同一批查询；耗时照原口径算，但零结果率单列。这样结果消失不会被读成提速。",
    "Run the same queries against both indexes. Keep the timing rule unchanged, but report the zero-result rate separately so missing results don’t read as a speed gain."
  ],
  "mark/Q02.02": [
    "拿目标平台清单逐项对包仓库，判据是对应版本的产物能否取到。流水线结束只记为一个节点，不替仓库签收。",
    "Check the target list against the registry and verify that the artifact for each platform and version can actually be fetched. A finished pipeline is a milestone, not a receipt."
  ],
  "mark/Q02.03": [
    "从维护最难的报表里挑一张，把联表数和数据量写进样本说明。对照时还要核对结果集，别只比较代码行数。",
    "Pick one of the hardest reports to maintain and record its join count and data volume. Compare the result sets as well as the lines of code."
  ],
  "mark/Q02.05": [
    "用同一批写入 ID 做补写前后的两次快照，再单列必须补写才一致的比例。别拿今天修齐的数据倒填昨天的一致率。",
    "Take before-and-after snapshots for the same write IDs and report the share that matched only after repair. Don’t use today’s repaired records to fill in yesterday’s agreement rate."
  ],
  "mark/Q02.06": [
    "把原样本页数写在旁边，再让接班人用长文档划出排队和实际打印的时间段。要验的是超时从哪一步开始计。",
    "Record the original sample’s page count, then have the incoming operator mark the queue and print intervals for the long document. The point is to verify which step starts the timeout clock."
  ],
  "mark/Q02.08": [
    "先把定时任务清单里的调用按输出格式分组，再跟交互式调用分开报采用率。一条每天跑的脚本不等于每天多一个主动选择。",
    "Group scheduled calls by output format and report their adoption separately from interactive use. A script that runs daily isn’t a fresh choice every day."
  ],
  "mark/Q02.09": [
    "让平时少用聊天工具的维护者参与一轮试点，把发出时间和实际确认时间分开记录。没有确认的提醒留在样本里。",
    "Include maintainers who rarely use chat, and log send time separately from acknowledgment time. Keep unacknowledged alerts in the sample."
  ],
  "mark/Q03.02": [
    "挑一个还在续写的对象，标出最后写入时间和归档资格，再看它落在哪个查询结果里。等写入结束后用同一个对象复核一次。",
    "Pick an object still being appended to and note its last write time and archive eligibility before checking how the query classifies it. Repeat the check on that same object after writes stop."
  ],
  "mark/Q03.03": [
    "给最老的受支持编译器和非默认架构留一个交叉测试格，用同一份源代码在新旧镜像各构建一次。没测到的组合标成未验证。",
    "Add a matrix cell that pairs the oldest supported compiler with a non-default architecture, and build the same source on both images. Mark combinations you haven’t run as unverified."
  ],
  "mark/Q03.05": [
    "挑一份新版才接受的文件，对照原文件和导入后的字段。只要关键字段被丢掉，就别把这条算作完整导入。",
    "Take a file only the new parser accepts and compare its source fields with what was imported. If a required field is dropped, don’t count it as a full import."
  ],
  "mark/Q03.06": [
    "让同一条迟到记录分别走增量和全量计算，核对它归属日期的那一行。同一路径重跑一致，不代表历史分区更新了。",
    "Run the same late record through both incremental and full recomputation, then compare the row for its original date. Repeatability on one path doesn’t show that the historical partition was updated."
  ],
  "mark/Q03.08": [
    "先按文件来源拆清单，生成代码的告警追到模板或生成规则。评估拦截会增加多少人工整改时，别把每份生成副本都算一遍。",
    "Split the list by file origin and trace findings in generated code back to the template or generator rule. Don’t count every generated copy separately when estimating how much cleanup the blocking rule would require."
  ],
  "mark/Q03.09": [
    "请夜班挑一条月末实际跑过的查询，用原来的通过条件在新工具里复跑。对不上的先记为覆盖缺口，不算成使用偏好。",
    "Ask the night shift for a query they actually ran at month-end, then rerun it in the new tool against the original pass criteria. Record a failed match as a coverage gap, not a matter of preference."
  ],
  "mark/Q04.02": [
    "拿被跳过的作业 ID 对入日汇总，逐条看它们落在「完成」「跳过」还是没入账。下游没报错不能替代这笔核对。",
    "Trace the skipped job IDs into the daily totals and see whether each is counted as completed, skipped, or not counted at all. Downstream silence isn’t a substitute for that check."
  ],
  "mark/Q04.03": [
    "固定测试顺序和并发数，只换数据隔离方式，再看失败出现在什么用例。两组若跑的不是同一批用例，先别比较总失败率。",
    "Hold test order and concurrency steady, change only data isolation, and see which cases fail. If the groups didn’t run the same cases, hold off on comparing overall failure rates."
  ],
  "mark/Q04.05": [
    "把新租户单独放一行，按分片列出请求量和读时延。整体均值可能被流量大的老租户拉动，不能代替这一行。",
    "Give new tenants their own row, with request volume and read latency by shard. High-volume older tenants can drive the overall average, so it can’t stand in for that row."
  ],
  "mark/Q04.06": [
    "在共享兼容性矩阵上记下旧的语言和生成器组合，再挑一个交接后会变的组合，指定一位复验人。签字看新组合的结果，不沿用旧格子的绿灯。",
    "Record the old language and generator combinations in the shared compatibility matrix, then assign an owner to retest one combination that will change at handoff. Sign off on its own result, not the green cell from the old setup."
  ],
  "mark/Q04.08": [
    "用同一个候选超时值，分别算长任务和交互请求有多少会被截断。总分布看着合适，也不能替两类调用方分别验收。",
    "Apply the same proposed timeout to both groups and count how many long jobs and interactive requests it would cut off. A good fit in the pooled distribution doesn’t establish a good fit for both groups."
  ],
  "mark/Q04.09": [
    "先锁定原模板版本，再从没有预装项目依赖的环境生成一次，走到原评测的启动验收点。若卡住，记下第一个缺失的依赖，不要先把它装上再报通过。",
    "Pin the original template version and generate the project with no project dependencies preinstalled, then run the original startup check. If it stalls, record the first missing dependency instead of installing it before reporting a pass."
  ],
  "mark/Q05.02": [
    "用同一段有已知字幕的片段，分别走网页播放和下载播放。下载这组要看到那句字幕出现在画面上才算过。",
    "Play the same clip with a known caption in the web player and from the download. Count the download as a pass only if that caption actually appears on screen."
  ],
  "mark/Q05.03": [
    "请对方用周首不同的两个地区设置选同一个跨月日期。除了看表头，也核对提交的预约日期有没有跟着变。",
    "Ask them to select the same date at a month boundary in two locales with different week starts. Check the date submitted with the booking, not just the calendar headers."
  ],
  "mark/Q05.05": [
    "沿用原可读性判据，拿同一页的禁用按钮和提示做新旧主题对照。把读不清的状态单列，不拿正文的结果替它过关。",
    "Apply the original readability criteria to disabled buttons and notices on the same page in both themes. Report any unreadable states separately rather than giving them a pass based on body text."
  ],
  "mark/Q05.06": [
    "在术语表旁写清它对应的产品版本，再链接两三个含旧产品名的界面或帮助示例。让接手人按这张短清单复核，不用通篇猜哪些词受影响。",
    "Put the product version beside the glossary and link two or three UI or help examples that use the old name. Give the incoming maintainers a short checklist instead of making them guess what the rename affects."
  ],
  "mark/Q05.08": [
    "给三种帮助选同一个任务终点，比如用户独立做成一次设置。打开量可以解释触达，别拿它填完成率的空白。",
    "Use the same task endpoint for all three formats, such as a user completing a setup unaided. Opens can explain reach, but they can’t fill in missing completion data."
  ],
  "mark/Q05.09": [
    "抽一批夜班复杂工单，从最初入队追到最终接手；自动改队列也留在路径上。把这组的等待时间从总均值里拆出来。",
    "Trace a sample of complex night-shift tickets from first queue entry to final assignment, including automatic queue changes. Report their wait times separately from the overall average."
  ],
  "mark/Q06.02": [
    "别只看退出码；用干净环境照文档跑到示例页面，再断言一个只有示例加载成功才会出现的元素。",
    "Don’t stop at the exit code. Follow the docs in a clean environment and assert that the page shows an element that only appears when the example loads."
  ],
  "mark/Q06.03": [
    "请用同一条计时规则各做一遍新装和旧项目修改，连扩展本身的设置时间也算进去。只测最顺的一次，不能支撑「省一半」。",
    "Time a fresh setup and an existing-project change with the same rules, including time spent configuring the extension itself. The smoothest run alone doesn’t support “half the work.”"
  ],
  "mark/Q06.05": [
    "选一个跨文件且有行为变化的补丁，把找全行为变化点设为评审通过条件。别用一个更短、却漏看实质改动的用时来算提速。",
    "Pick a multi-file patch with behavior changes and make spotting all those changes the review pass criterion. A shorter review that misses a meaningful change isn’t evidence of a speedup."
  ],
  "mark/Q06.08": [
    "先用已知的定时链接检查时段校验过滤规则，再看排除自动流量后哪些页面还被人访问。处置建议依据这批页面，不依据总请求数。",
    "Check your filter against known scheduled link-check windows, then see which pages still get human visits after automated traffic is removed. Base the recommendation on those pages, not the total request count."
  ],
  "mark/Q06.09": [
    "用恢复环境里的副本做一次小编辑，再换另一个账号打开确认同步。把存在、能读和能协作分别记账。",
    "Make a small edit to the copy in the recovery environment and open it from another account to verify sync. Record file presence, readability, and collaboration separately."
  ],
  "mark/Q07.02": [
    "拿一张缺失发票的编号去对发送端和财务端的记录，找最后一个双方都能核实的节点。仅有本地排队记录时，别写成对方已收。",
    "Trace one missing invoice ID in both the sender’s and finance’s records and find the last step both sides can verify. A local queue entry isn’t proof of receipt."
  ],
  "mark/Q07.03": [
    "请厂商跑一份先退回修改、再由两人顺序签的样本；计时从首次发出到最终签妥。中途重发不要重置时钟。",
    "Ask the vendor to run a document that’s returned for edits and then signed in order by two people. Time it from first send to final signature, without resetting the clock on resend."
  ],
  "mark/Q07.05": [
    "抽一条需要补问的聊天，计到接手人拿齐能处理的信息为止。把创建工单的用时和补问的用时分开记。",
    "Sample a chat that required a follow-up and time it until the next agent has enough information to act. Log ticket creation and follow-up time separately."
  ],
  "mark/Q07.06": [
    "交接写明旧基线对应的每小时提交量，并约在新连接遇到相近负载时复测。从表单提交计到通讯录里实际可见。",
    "Record the hourly submission volume behind the old baseline and schedule a retest at a comparable load on the new connection. Time it from form submission until the entry is visible in the directory."
  ],
  "mark/Q07.08": [
    "挑一笔分批发货、后来又部分退款的订单，走一遍手工导出到会计入账；核对金额和订单引用都对得上。这样的样本不过，先别用普通订单的用时估算月底工作量。",
    "Take an order with split shipments and a partial refund through manual export and accounting entry, then reconcile the amounts and order references. If that case doesn’t pass, don’t estimate month-end work from standard orders alone."
  ],
  "mark/Q07.09": [
    "挑几条找不到入口的咨询，确认它们在计时表里是缺失还是另有记录。把寻找入口和提交后的处理分段报，别替未提交的人填零。",
    "Sample a few “can’t find the form” requests and check whether they’re missing from the timing data or logged elsewhere. Report time spent finding the form separately from post-submission handling; don’t enter zero for people who never submitted."
  ],
  "mark/Q08.02": [
    "挑一条滚到底却没点下一页的会话，按改版前后两套规则各算一次。若归类变了，就先用同一种事件重算两期。",
    "Take a session that reached the bottom but never opened the next page and score it under both definitions. If its classification changes, recalculate both periods using the same event."
  ],
  "mark/Q08.03": [
    "请供应商拿同一时段、同一批服务的原始告警，按一套规则各重算一次；同时列过去重前后的数量。少了四成究竟少在哪，要能追得回去。",
    "Ask the vendor to recalculate raw alerts for the same period and services using one set of rules, and show totals before and after deduplication. We should be able to trace where that 40 percent went."
  ],
  "mark/Q08.05": [
    "选一项需要授权才能下载的资料，把点到结果和最终拿到文件分开计时。若旧样本没这类资料，就别把提速结论套到它们身上。",
    "Pick a file that requires approval and time reaching the result separately from obtaining the file. If the original sample excluded those files, the speed claim doesn’t cover them."
  ],
  "mark/Q08.06": [
    "填上旧门槛对应的文件大小，再挑一份接近如今常见上限的文件重测。把实际导出完成的时刻记下来，别只记超时告警响没响。",
    "Record the file size behind the old threshold and retest with a file near the upper end of today’s typical sizes. Record when export actually completes, not just whether the timeout alert fires."
  ],
  "mark/Q08.08": [
    "拿同一时段的几个失败事件 ID 对两张图的取数规则。只有相同事件、相同计数单位才适合合并；不一样就在首页标题写明区别。",
    "Trace a few failure event IDs from the same period through both charts’ counting rules. Combine charts only if they cover the same events and counting units; otherwise make the distinction clear in the dashboard titles."
  ],
  "mark/Q08.09": [
    "在同一种网络下对比同一张带小字的票据压缩前后的上传时间，再请财务按同一套字段核读。关键字段读不出，就不算有效提速。",
    "Compare upload times for the same small-print receipt before and after compression on the same network, then have finance check the same fields in both versions. If a key field is illegible, don’t count it as a usable speed gain."
  ],
  "mark/Q09.02": [
    "从原评测里挑一条引用，点进去看落地页能不能直接支撑答案中的那句话。文档命中和页码命中分开记。",
    "Take a citation from the original evaluation and check whether its landing page directly supports the claim. Score document matches and page matches separately."
  ],
  "mark/Q09.03": [
    "拿同一批有标注的图片，把两版放到同一个通过判据下比较；边界样本的漏判和误判分开报。别直接并排放两份口径不明的通过率。",
    "Compare both versions on the same labeled images using the same acceptance rule, and separate misses from false flags on borderline cases. Don’t put two pass rates side by side until you know they measure the same thing."
  ],
  "mark/Q09.05": [
    "用同一批 PR 对读评论条数、主动阅读和等待合并的时间；排队不能算作阅读。按改动规模分一层，再看评论变少是否伴随阅读变短。",
    "Line up comment counts, active reading time, and time waiting to merge for the same PRs; queue time isn’t reading time. Break the sample down by change size before checking whether fewer comments came with shorter reads."
  ],
  "mark/Q09.06": [
    "把旧分数旁边的模型版本、样本版本和判分规则写成一条可复跑记录。改其中一项时，指定一组固定样本先复验，别把分数直接接到旧趋势上。",
    "Put the model version, sample version, and scoring rule next to the old score so it can be reproduced. If one changes, specify a fixed subset to rerun before extending the old trend."
  ],
  "mark/Q09.08": [
    "先在事件里拆开自动加载、主动触发和实际采用，再用同一个观察窗口看三项功能。默认亮着不是有人把它选进工作流。",
    "Separate automatic loads, deliberate invocations, and actual adoption in the event data, then compare the three features over the same window. Being on by default isn’t the same as being chosen."
  ],
  "mark/Q09.09": [
    "用原样本的同一批留言，把计时拉到回电号码核对完为止。重听和补录各记一栏，别让号码缺失的样本从省时统计里消失。",
    "Use the original messages and stop the clock only after the callback number is verified. Log replay and re-entry time separately, and keep cases with missing numbers in the savings calculation."
  ],
  "mark/Q10.02": [
    "用同一个工单 ID 把首关、重开和跨语种转接串起来，再并排报首关与最终解决用时。这样才看得见第二次求助落在哪儿。",
    "Use the same ticket ID to trace first close, reopen, and transfers between language queues. Report time to first close and time to final resolution side by side so the second request doesn’t disappear."
  ],
  "mark/Q10.03": [
    "用一条实际研究问题，事先约好什么摘录算能支撑答案；关键词撞上了不算。试用时让研究员按这个判据评一条结果。",
    "Take a real research question and agree in advance on what would make an excerpt useful evidence. A keyword hit isn’t enough; have a researcher assess one result against that rule."
  ],
  "mark/Q10.05": [
    "抽几份显示「完成」的报表，核对生成时有没有现场协助，并把独立完成与协助完成分列。没有协助记录的先标未知。",
    "Sample a few reports marked complete and check whether anyone helped produce them. Report unaided and assisted completions separately, and mark cases with no help record as unknown."
  ],
  "mark/Q10.06": [
    "给两个「停用」各写一条带版本和读者的定义，再找一张按它筛选的报表当复验点。改名后核对的是纳入哪些记录，不只是标题变没变。",
    "Write a versioned definition for each use of “inactive,” with its intended audience, and pick one report that filters on it. After renaming, verify which records are included, not just whether the title changed."
  ],
  "mark/Q10.08": [
    "按一次入职流程把三个门户的事件串起来，把系统必跳和用户主动回访分开计。入口必经，不能当成它帮人解决了问题。",
    "Link the portal events for a single onboarding journey and count mandatory redirects separately from voluntary return visits. A required stop isn’t evidence that the resource helped."
  ],
  "mark/Q10.09": [
    "取同一时间窗的同一批团队，列出只因登录而进榜的团队，再核对团队 ID 有没有按成员重复计数。未对齐前，两边的总数别拿来互证。",
    "Use the same teams and time window, list those included solely because someone logged in, and check whether team IDs get counted once per member. Don’t use the totals to corroborate each other until the definitions line up."
  ],
  "mark/Q11.02": [
    "锁定示例和测试的版本，在没有预设路径的环境里照文档跑到读取配置那一步。把测试夹具额外提供的路径单列，不算文档已交代。",
    "Pin the example and test versions, then follow the docs through config loading with no path preset. List any path supplied by the fixture separately; don’t count it as documented setup."
  ],
  "mark/Q11.03": [
    "给旧编码和多分支供应商各留一个样本，核对目标系统记录是否真指向对应分支。有多个候选的，别因为命中一个编码就记作匹配。",
    "Include a retired ID and a multi-branch vendor, then verify that the destination record points to the right branch. If there are several candidates, a code hit alone doesn’t count as a match."
  ],
  "mark/Q11.05": [
    "按会话重算，一次搜索点三份旧文档仍只是一场搜索。另记这场搜索最后有没有找到当前版本，别让多点几次自动加分。",
    "Recount by session: three old documents opened from one search are still one search. Record separately whether that session reached the current version so extra clicks don’t automatically count in its favor."
  ],
  "mark/Q11.06": [
    "在卡上用一张跨交班的工单示例标出两边各自从哪刻起计、到哪刻停。时区先对齐，起止事件还不同的历史数字仍标不可比。",
    "Use one ticket that crosses the shift boundary to show where each team starts and stops its clock. Align the time zones, but still mark historical figures incomparable if the start and stop events differ."
  ],
  "mark/Q11.08": [
    "抽一个曾有分歧的字段，把各副本版本和一条实际业务记录排在一起核对。若同一条记录按业务规则就该有不同结果，合并副本时要保留这个区别。",
    "Take a previously disputed field and compare the copy versions against one real business record. If the business rules call for different results on that same record, preserve the distinction when consolidating the copies."
  ],
  "mark/Q11.09": [
    "拿群里说在用的一个时段，对齐预订记录和任务的起止时间。先单列无预订但有任务的窗口，再把空闲率拿来谈扩容。",
    "Take a period the on-call team flagged as busy and align bookings with job start and stop times. List windows with work but no booking before using the free-time rate to discuss expansion."
  ],
  "mark/Q12.03": [
    "把旧覆盖报告的几条关键断言映射到现在的样本版本，挑一条结构变过的样本复跑。没对应样本的断言标未复验，不自动转成新覆盖。",
    "Map a few key assertions from the old coverage report to current fixture versions, then rerun one whose structure changed. Mark assertions without a matching fixture as unverified rather than carrying them into the new coverage figure."
  ],
  "mark/Q12.05": [
    "把上线前后各取一小批问题，用同一分类表盲分一次。找标注位置和问清需求分栏，否则总数不变也不知道模板帮了哪一步。",
    "Blind-code a small sample from before and after launch using the same categories. Separate locating annotations from clarifying requirements; an unchanged total doesn’t tell you which step the template helped."
  ],
  "mark/Q12.06": [
    "在每个取消示例旁标明实测接口版本和接收方应看到的事件。挑一个换版后可能不同的行为复验，没测的别写成兼容承诺。",
    "Next to each cancellation example, specify the tested interface version and what event the receiver should observe. Retest one behavior that may have changed, and don’t turn untested cases into a compatibility promise."
  ],
  "mark/Q12.08": [
    "让同一个问题跨渠道追问时仍用同一个记录 ID；在统一窗口内分别报一次解决率和重复求助率。否则来回问会把渠道用量抬高。",
    "Keep the same issue ID when a follow-up moves between channels. Use one observation window for first-contact resolution and repeat requests, so bouncing between channels doesn’t inflate their usage."
  ],
  "mark/Q12.09": [
    "在同一段代码里让错误标记和选中范围重叠，把新旧主题并排测。验收时要能分别认出两种状态，不只问文字是否看得见。",
    "Overlap an error marker and a selection on the same code and test the old and new themes side by side. Passing means users can identify both states, not just read the text."
  ],
  "p/Q01.02": [
    "先只看首轮超时前的运行器记录。重试若换了机器，通过也不能排除原机器的资源争用。",
    "Start with runner events just before the first timeout. If the retry moves to another worker, a pass doesn’t rule out contention on the original one."
  ],
  "p/Q01.03": [
    "挑一个原生模块的产物，用同一次构建编号对清单和缓存命中记录。只有清单注明「用了缓存」，不算另一边也核实了。",
    "Pick one native build artifact and match its manifest and cache hit record by build ID. A cache note in the manifest alone isn’t corroboration."
  ],
  "p/Q01.04": [
    "对齐同一条变更的编号和两边时钟，再看它是晚写进去，还是根本没找到写入记录。这两种别混报。",
    "Match the change ID and align both clocks, then distinguish a late index write from a missing write record. Don’t report them as the same thing."
  ],
  "p/Q01.06": [
    "请标明访问记录覆盖不到哪些调用方。查不到访问，只有在调用方确实被记录时才有意义。",
    "Ask which callers the access records miss. Finding no reads matters only for callers the records actually cover."
  ],
  "p/Q01.07": [
    "用获准的合成消息核对业务写入次数。同一条消息投递两次，不一定意味着写了两次。",
    "Use an approved synthetic message and count the application writes. Two deliveries don’t necessarily mean two writes."
  ],
  "p/Q01.09": [
    "按同一批发布去核对。清单里有、入库记录里没有，和两边都有但搜不到，是两条不同的线索。",
    "Match records from the same release. A page listed only in the manifest and a page logged as ingested but absent from search are two different leads."
  ],
  "p/Q02.02": [
    "先按发布版本和目标平台找仓库回执。任务显示成功，不能证明仓库收到了那个平台的包。",
    "Look for a registry receipt for the exact version and platform. A successful job doesn’t prove the registry received that package."
  ],
  "p/Q02.03": [
    "按同一次测试请求把 ORM 的日志和数据库自己的执行计划对起来。应用说发了什么，不等于数据库实际跑了什么。",
    "Match the ORM log and the database’s own execution plan to the same test request. What the application says it sent isn’t necessarily what the database ran."
  ],
  "p/Q02.04": [
    "先挑一个受影响语种查导入前最后批准的版本；旧目录里有文件，不等于那是该恢复的版本。",
    "For one affected language, identify the last approved version before import. A file in the old folder isn’t necessarily the one to restore."
  ],
  "p/Q02.06": [
    "让接班人只凭测试单号找到接收回执，并说出没有回执时该找谁，不必留下文档正文。",
    "Ask the incoming operator to find the receipt using only the test job ID and name the escalation contact if it’s missing. There’s no need to retain the document itself."
  ],
  "p/Q02.07": [
    "用一批有成功也有失败的测试项，对照服务端逐项结果；整批返回成功不代表每项都读到了。",
    "Use a test batch with both successes and failures and check individual server outcomes. Batch success doesn’t mean every item was read."
  ],
  "p/Q02.09": [
    "用一条测试告警请低频登录的维护者确认是否看见；群里有入站记录，不等于轮值人员能及时看到。",
    "Ask a maintainer who rarely signs in to confirm whether they see a test alert. Channel receipt doesn’t mean the on-call person will notice it in time."
  ],
  "p/Q03.02": [
    "先在获准的存储记录里确认新增对象由谁写入。容量上涨也可能来自归档任务不负责的前缀。",
    "Use authorized storage records to identify the writer of one new object. Growth may be coming from a prefix outside the archive job’s scope."
  ],
  "p/Q03.03": [
    "要求试验记录运行器实际拉取的镜像摘要；同名标签可能已经换了内容。",
    "Ask the trial to record the image digest each runner actually pulled. The same tag can point to different content."
  ],
  "p/Q03.04": [
    "只记获准留存的版本号，不留文档正文；刷新后核对冲突前那次编辑是否出现在服务端历史里。",
    "Keep only approved revision IDs, not document text. After refresh, check whether the pre-conflict edit appears in server history."
  ],
  "p/Q03.06": [
    "选一个允许复算的小分区，用原始输入做一次全量结果；别拿共享中间表的两个重跑结果互证。",
    "Recompute one approved small partition from raw inputs. Two reruns using the same intermediate table don’t corroborate each other."
  ],
  "p/Q03.07": [
    "只用键盘选一项并提交测试表单；焦点移到了正确选项，也要看服务端收到的是不是那个值。",
    "Choose an item by keyboard and submit a test form. Even if focus reaches the intended option, check whether the server receives that value."
  ],
  "p/Q03.09": [
    "先看夜班的记录是不是独立于迁移清单写下的。再按查询内容和适用时段核对，别只凭同名就勾成已迁。",
    "Check that the night-shift notes were made independently of the migration list. Match query contents and time ranges rather than treating a shared name as evidence of migration."
  ],
  "p/Q04.02": [
    "挑一条获准核查的作业，看输入是否在排程截点前到达；晚到和被评分程序漏掉不是同一回事。",
    "Pick one authorized job and check whether its input arrived before the scheduling cutoff. Late input and a missed grading job aren’t the same."
  ],
  "p/Q04.03": [
    "请试点让两端分别记下分支和数据批次；测试通过也不能证明它没误读别的分支的数据。",
    "Ask the pilot to record branch and fixture batch separately on both sides. A passing test doesn’t prove it avoided another branch’s data."
  ],
  "p/Q04.04": [
    "挑一个获准复查的长片，用独立媒体探测核对最后一帧的时间码；先别把播放器进度条当成片尾。",
    "Pick an approved long render and use a separate media probe to check its last frame’s timecode. Don’t take the player’s progress bar as proof of the ending."
  ],
  "p/Q04.06": [
    "先定谁能从部署版本追到准确的描述符；能找到提案，不代表能查到当时实际发布的定义。",
    "First name who can trace a deployed version to its exact descriptor. Finding the proposal doesn’t tell you which schema actually shipped."
  ],
  "p/Q04.07": [
    "按同一个容器实例对齐探针判定和进程启动的时点。交接时标明哪条记录是谁产生的，别拿同一事件的转发当第二份证据。",
    "Match the probe decision and process start to the same container instance. Note which system recorded each event; a forwarded event isn’t a second source."
  ],
  "p/Q04.09": [
    "让安装日志指回具体生成批次和模板版本。两边的时间线对不上，就先记成无法归因，别急着判给模板或机器。",
    "Tie the install log to the specific generation batch and template version. If the timelines don’t match, leave the cause open rather than blaming the template or the machine."
  ],
  "p/Q05.02": [
    "查看一次获准的实际下载里是内嵌字幕、独立字幕文件，还是两者都没有；网页预览可能走另一条交付路径。",
    "Inspect an approved download for embedded captions, a sidecar file, or neither. The web preview may use a different delivery path."
  ],
  "p/Q05.03": [
    "请拿独立维护的节假日表核对一个调休周末；界面本地化不代表可约日期规则也正确。",
    "Check one rescheduled work weekend against the independently maintained holiday calendar. A localized interface doesn’t establish that booking rules are right."
  ],
  "p/Q05.04": [
    "先对齐两张图的页面版本、视口和结账步骤；条件不同，今早那张图就不能证明问题已消失。",
    "Match page version, viewport, and checkout step across the screenshots. If the conditions differ, this morning’s image can’t establish that the issue is gone."
  ],
  "p/Q05.06": [
    "用一条已批准的界面文案示范怎么从原文版本找到对应的西语评审；交接页只放有权限的链接。",
    "Use one approved UI string to show how to trace a source revision to its Spanish review. Keep only access-controlled links in the handoff."
  ],
  "p/Q05.07": [
    "对照前保留原来的预期顺序，不要听完才改预期。写下第一处不一致和测试版本，换个人也能复查。",
    "Keep the original expected order unchanged before comparing it with the recording. Note the first mismatch and the build so someone else can check it."
  ],
  "p/Q05.09": [
    "取一个获准核查的复杂工单，查它是否先到过别的队列；只看最终接收时间，分不清误派和积压。",
    "For one complex ticket you’re authorized to check, see whether it first landed in another queue. The final arrival time alone can’t distinguish misrouting from backlog."
  ],
  "p/Q06.02": [
    "把文档版本和实际拿到的示例版本写在同一条记录里。示例发布日期只能帮你缩小范围，不能单独证明是文档指错了。",
    "Record the guide version and the example version actually received together. The example’s release date can narrow the search, but can’t prove the guide pointed to the wrong file."
  ],
  "p/Q06.04": [
    "用获准的文件名和时间核对当时链接指向的发布项；如果没有旧回执，公告别把两种原因写定。",
    "Use the approved filename and time to check which release item the link pointed to. If the old receipt is missing, don’t give the announcement a definitive cause."
  ],
  "p/Q06.06": [
    "让接班人用一个版本号找到发布包和独立安装检查；卡片注明若检查已过期找谁，不另存副本。",
    "Have the incoming maintainer use one version to find both the release package and independent install check. Name a contact for expired records instead of keeping copies."
  ],
  "p/Q06.07": [
    "让一位没看过教程的人完成一项任务，由观察员只认实际结果；点了「完成」不一定做成。",
    "Have a newcomer attempt one task and ask an observer to judge the actual outcome. Clicking Done doesn’t establish completion."
  ],
  "p/Q06.09": [
    "用文档编号和版本对上备份与恢复端。就算两边一致，也只证明恢复到了那一版，不证明现在还能协作。",
    "Match document ID and version across the backup and the destination. Agreement establishes which version was restored, not whether collaboration works now."
  ],
  "p/Q07.02": [
    "查财务入口是否有同一单号的拒收回执；只见发送记录时，不要再传一份发票当作排查。",
    "Check Finance intake for a rejection receipt with the same reference. A sender log alone isn’t a reason to circulate another copy of the invoice."
  ],
  "p/Q07.03": [
    "请用一份测试文件演示收件方自己的回执；厂商页面和它导出的报告仍可能是同一个来源。",
    "Ask for a recipient-side receipt using a test document. The vendor’s screen and its exported report may still be one source."
  ],
  "p/Q07.04": [
    "先对齐同一货号、仓位和库存口径。把仓库实存和网店可售数混比，即使今早相等也说明不了昨晚。",
    "Match the SKU, location, and stock definition first. Physical stock and sellable stock can agree this morning without explaining last night."
  ],
  "p/Q07.06": [
    "交接写清用哪个获准查看的申请编号能追到通讯录变动，以及找不到时由谁接手；不用抄通讯录。",
    "Specify which authorized request ID leads to the address book change and who follows up if it’s missing. Don’t copy the address book."
  ],
  "p/Q07.07": [
    "只用合成客户资料，选一条目标平台应该保留的字段核对；导入条数吻合，也可能漏字段。",
    "Use synthetic customer data and check one field the new platform must preserve. Matching row counts can still hide dropped fields."
  ],
  "p/Q07.09": [
    "按同一版本查匿名咨询和入口是否对目标角色可见；已经提交的申请更快，不说明没人卡在提交前。",
    "For the same release, compare anonymous support reports with entry visibility for the intended role. Faster submitted requests say nothing about users stuck before submission."
  ],
  "p/Q08.02": [
    "先核对新版把哪一步算作看完，再看同一时段的匿名「找不到下一步」来电；完读口径可能也变了。",
    "Check what the new guide counts as completion before comparing anonymous next-step calls for that window. The completion definition may have changed too."
  ],
  "p/Q08.03": [
    "同一服务、同一时段，有没有用户报故障但新版没告警？告警少四成不能替代这个核对。",
    "For the same service and time window, are there user-reported incidents with no alert from the new monitor? Forty percent fewer alerts can’t answer that."
  ],
  "p/Q08.04": [
    "先追一条下午的获准测试通知到手机端。队列清空只说明不再待处理，不能补上送达证据。",
    "Trace one approved afternoon test notification to the handset. An empty queue only shows nothing is pending; it doesn’t establish delivery."
  ],
  "p/Q08.06": [
    "写清接班人用哪个任务编号查文件生成回执，以及回执过期该找谁；不用另存导出的文件。",
    "State which job ID locates the file creation record and whom to contact if it has expired. Don’t keep another export copy."
  ],
  "p/Q08.07": [
    "在交班时发一条测试提醒，请接班人用自己的记录确认首次看到的时点；没人观察的时段留作未知。",
    "Send one test reminder at shift change and ask the incoming operator to independently note when they first see it. Leave unobserved periods marked unknown."
  ],
  "p/Q08.09": [
    "用合成票据，让财务在不知道压缩档位的情况下标出读不出的字段；上传更快不能替代可读性检查。",
    "Use synthetic receipts and have Finance mark unreadable fields without knowing the compression setting. Faster uploads don’t establish legibility."
  ],
  "p/Q09.02": [
    "用当前读者权限核对一条获准示例的页码和原文位置；别用回答里的引用文字替索引作证。",
    "Check the page number and source passage for one approved example using the reader’s permissions. Don’t use the answer’s citation text to corroborate the index."
  ],
  "p/Q09.03": [
    "请独立复核者先看获准复用的同一批图，不看供应商标签；尤其核对哪些旧版拦下的图会被新版放行。",
    "Have an independent reviewer assess the same approved images without vendor labels first. Check especially which items blocked by the old model the new one would pass."
  ],
  "p/Q09.04": [
    "先用两次运行各自的记录核对随机种子和依赖锁定版本；代码没改不代表测试条件没变。",
    "Start by checking the random seed and locked dependency versions in each run’s own records. Unchanged code doesn’t mean unchanged test conditions."
  ],
  "p/Q09.09": [
    "用合成留言让获准的复核者先独立听写，再看号码是在哪一层不见的；不要为排查另存真实号码。",
    "Use a synthetic voicemail and have an authorized reviewer transcribe it independently before checking where the number disappears. Don’t retain a copy of a real number for debugging."
  ],
  "p/Q10.02": [
    "取一个获准核查的西语工单，确认结单前是否有答复发出；发送记录也不能证明内容解决了问题。",
    "For one Spanish-language ticket you’re authorized to review, check whether a reply went out before closure. A send record still doesn’t establish that the reply solved the problem."
  ],
  "p/Q10.03": [
    "先用合成摘录做一次越出试用角色范围的查看检查；访问记录只说明发生了什么，不能替代参与者同意。",
    "Use a synthetic excerpt to verify that a role outside the trial scope can’t view it. An access record shows what happened, not what participants consented to."
  ],
  "p/Q10.04": [
    "经同意安排一道无提示的新筛选任务；两位观察者看的是同一场，不算两次独立验证。",
    "With consent, try a new filter task without prompting. Two observers of the same session don’t make it two independent tests."
  ],
  "p/Q10.06": [
    "在获准的流程历史里找一条有两个状态时点的样例，核对「停用」各指哪个状态转换，不按同名合并。",
    "Find an approved workflow example with both state timestamps and map each use of “deactivated” to its transition. Don’t merge them just because the labels match."
  ],
  "p/Q10.07": [
    "用一条跨夏令时切换的合成重复预订，对照两端各自记录的本地时间和时区；首场对上不代表整组没偏。",
    "Use one synthetic recurring booking across a daylight-saving change and compare each system’s local times and zones. A correct first occurrence doesn’t establish that the series stays aligned."
  ],
  "p/Q10.09": [
    "用获准的测试团队验证一次不伴随新登录的协作能否被看板计入；两张图若共用来源，曲线一致也不算互证。",
    "For an approved test team, check whether collaboration without a new login appears on either dashboard. If they share a source, matching curves aren’t independent evidence."
  ],
  "p/Q11.02": [
    "在获准的测试环境对照安装器写入路径和示例读取路径；分享结果前去掉账号名等路径信息。",
    "In an approved test environment, compare where the installer writes the config with where the example reads it. Redact account names and similar path details before sharing."
  ],
  "p/Q11.03": [
    "找一项两套系统各自记录的稳定标识，先核对一个冲突编码；名字相似不够用来自动合并。",
    "Pick one conflicting code and compare a stable identifier recorded separately by both systems. Similar names aren’t enough to merge records automatically."
  ],
  "p/Q11.06": [
    "给接班人一张按工单编号索引的待办清单，标明交班时尚待谁回复；原始对话留在获准系统内。",
    "Give the incoming shift a ticket-indexed list showing whose reply is pending at handoff. Leave the original conversations in the authorized system."
  ],
  "p/Q11.07": [
    "用两个合成候补报名和一次取消，核对排班变更能否说明为什么轮到这一位；只显示结果不够。",
    "Use two synthetic waitlist entries and one cancellation to see whether the scheduling history explains who moved up and why. The final roster alone isn’t enough."
  ],
  "p/Q12.02": [
    "按同一设备编号查归还后是否还有限制状态；实物已到服务台，不能替代预约系统的重新开放记录。",
    "For the same device ID, check whether a restriction remains after return. Desk receipt doesn’t substitute for confirmation that booking reopened."
  ],
  "p/Q12.04": [
    "经同意选一个不预演的新评审点，独立记录判断依据；正式评审的记录本身看不出提示来自哪里。",
    "With consent, try one fresh review item without rehearsal and record the rationale separately. The formal review record alone can’t show where a prompt came from."
  ],
  "p/Q12.06": [
    "用一条合成取消通知示范按事件编号找两端回执；接收记录若只是发送报表的副本，就标作未独立核实。",
    "Use a synthetic cancellation to show how event IDs locate records on both sides. If the receiver’s record is just a copy of the send report, mark receipt as unverified."
  ],
  "p/Q12.07": [
    "用同一测试单号对队列和打印机。若打印机有完成记录但仍领不到，先把问题留在取件环节，不回填成没打印。",
    "Use the same test job ID on the queue and printer sides. If the printer records completion but pickup fails, flag a pickup problem instead of recoding the job as unprinted."
  ],
  "p/Q12.09": [
    "在同一测试样例里分别显示「报错」和「选中」，让观察者不看主题版本先辨认；对比度提高不等于两种状态更好区分。",
    "Show error and selection states in the same test fixture and ask observers to identify them without seeing the theme version. Higher contrast doesn’t mean the states are easier to tell apart."
  ],
  "leo/Q01.03": [
    "用同一次提交跑一份原生模块冷构建，再确认其他任务仍能命中缓存。前者过了，还不代表开关隔离好了。",
    "Run a cold native build from the same commit, then check that unrelated jobs still hit the cache. A passing cold build alone doesn’t prove the switch is isolated."
  ],
  "leo/Q01.05": [
    "拿新版实际保存的文件给老机器上的旧版打开、编辑、再保存。要是这一步不通，旧产物只能救启动，救不了工作进度。",
    "Open, edit, and resave a file created by the new build on an older machine running the old build. If that fails, the old build may get people started but won’t let them continue their work."
  ],
  "leo/Q01.06": [
    "请维护者留一个任务名和一条实际查询。先用它核对视图返回的值，再决定能不能删列。",
    "Ask for the job name and a real query. Check what the view returns for that query before deciding whether to drop the column."
  ],
  "leo/Q01.07": [
    "记下调回 4 前已领取的消息，核对它们各自的最终状态。并发数字降下来了，不等于这些任务都收尾了。",
    "Record which messages were claimed before dropping back to four, then check where each one ended up. A lower concurrency count doesn’t mean those jobs finished."
  ],
  "leo/Q01.08": [
    "先在测试里让重算服务不可用，再走一遍上传，确认原文件仍能保存，上传返回也不变。",
    "Make the regeneration service unavailable in a test, then upload a file. Check that the original is still saved and the upload response hasn’t changed."
  ],
  "leo/Q02.01": [
    "断网改一段内容，重启应用，再从本地草稿里接着改。别只看草稿列表里有没有标题。",
    "Edit something offline, restart the app, then keep editing from the local draft. Seeing a title in the draft list isn’t enough."
  ],
  "leo/Q02.03": [
    "挑一份手写 SQL 的报表跑迁移前后对照，核对行和排序。不用先把它改成 ORM 查询才能试。",
    "Run one hand-written SQL report before and after the partial migration and compare rows and ordering. There’s no need to port that query just to run the test."
  ],
  "leo/Q02.05": [
    "停双写前记下未补齐的记录和归属。关掉第二个写入口后，还得有人能查清哪些写入没落地。",
    "Before stopping dual writes, record the outstanding repairs and who owns them. Once the second write path is off, someone still needs to account for writes that didn’t land."
  ],
  "leo/Q02.06": [
    "让接班人各放一份标准文件和待转换文件，分别追到投递结果或等待状态。别让后一种堵住前一种。",
    "Have the incoming operator track a ready-to-print file through delivery and a file that still needs conversion into its waiting state. Check that the latter doesn’t block the former."
  ],
  "leo/Q02.07": [
    "把候选 SDK 连到一个确实没有批量接口的服务端，用旧方法读一次，并核对失败时仍按旧约定报错。",
    "Point the release candidate at a server that genuinely lacks batch reads. Try the old method and verify that failures still follow its existing error contract."
  ],
  "leo/Q03.01": [
    "先拿调用方会分别处理的两种异常试转换。要是转换后分不清，就别急着把第二个模块也接进去。",
    "Try the adapter with two errors callers handle differently. If it erases that distinction, hold off on moving a second module over."
  ],
  "leo/Q03.03": [
    "给试点项目锁定两版镜像的摘要，再实际切回旧版构建一次。仅留一个会变动的标签不算退路。",
    "Pin both image digests for the pilot project and actually build again on the old one. A mutable tag isn’t a reliable way back."
  ],
  "leo/Q03.05": [
    "找一份旧批处理必须拒绝的文件，确认严格模式仍会拒绝它，退出状态也和原来一样。",
    "Pick a file the old batch job must reject. Check that strict mode still rejects it with the same exit status."
  ],
  "leo/Q03.06": [
    "在测试环境模拟一个分区的进度丢失，从保留的输入重建，再核对未受影响的分区没有被改写。",
    "Simulate a missing checkpoint for one partition in a test environment and rebuild it from retained inputs. Verify that unaffected partitions weren’t rewritten."
  ],
  "leo/Q03.07": [
    "试点页用键盘选一项并提交，再在一个旧页面走同样的操作。这样也能查出新版公共样式是否误伤旧版。",
    "Select and submit an option with the keyboard on the pilot page, then do the same on an old page. That can catch shared styles spilling over into the old component."
  ],
  "leo/Q03.08": [
    "先用一个带旧告警的修复分支试跑。基线里的告警要留账，新引入的问题才按新规则拦。",
    "Try the gate on a fix branch with existing warnings. Keep those warnings visible in the baseline, but use the new rule to block newly introduced ones."
  ],
  "leo/Q04.01": [
    "用没装新服务的干净环境跑一项日常任务。轻量入口若还要等那个服务启动，就没真正分开。",
    "Run a routine task in a clean environment without the new service installed. If the lightweight entry point still waits for that service, it isn’t independent."
  ],
  "leo/Q04.03": [
    "让两条分支同时跑试点测试，检查各自的临时数据不串，同时确认共享参考数据仍从原入口读取。",
    "Run the pilot suite on two branches at once. Check that their temporary data stays separate and shared reference data is still read through its existing entry point."
  ],
  "leo/Q04.05": [
    "先在测试里分配一个新租户，再核对已有租户的分片映射没变。新租户分散了，不代表存量也该跟着迁。",
    "Place a new tenant in a test, then check that existing tenant mappings haven’t changed. Spreading out new tenants doesn’t mean moving the existing ones."
  ],
  "leo/Q04.06": [
    "给跨团队消息约定字段号和变更批准人；内部类型若会出现在这条线上，就不能只当作实现细节。",
    "Agree on field numbers and who approves changes to cross-team messages. If an internal type appears on that boundary, it isn’t just an implementation detail."
  ],
  "leo/Q04.07": [
    "给试点实例模拟一次慢启动，看看探针怎么判，再核对其他实例的配置和状态有没有一起变。",
    "Simulate a slow start on the pilot instance, observe the probe decision, and check that other instances’ configuration and status didn’t change with it."
  ],
  "leo/Q04.08": [
    "先给一个长任务试接提交和查状态，明确超时后用什么编号继续查；交互请求的超时先不动。",
    "Pilot submission and status checks with one long job. Specify which ID callers use to resume checking after a timeout, and leave interactive timeouts alone for now."
  ],
  "leo/Q05.01": [
    "用新版存一份带附件的草稿，再试着用旧版打开、换附件并保存。只看见文件名还不算接得住。",
    "Save an attached draft in the new uploader, then open it in the old one, replace the attachment, and save. Just seeing the filename isn’t enough."
  ],
  "leo/Q05.03": [
    "先查预约记录和时段是由谁保存的。用一条试约走一遍撤组件后的改期，别把演示能选日期当成能接手旧预约。",
    "Find out where the booking and its time slot are stored. Try rescheduling a test booking without the component; picking a date in the demo doesn’t prove existing bookings can still be managed."
  ],
  "leo/Q05.05": [
    "改一项普通主题样式，再到高对比度主题里看键盘焦点和错误提示。光看主题开关还在，不足以确认它没被盖掉。",
    "Change a default theme style, then check keyboard focus and error messages in high-contrast mode. The theme toggle can still be there even when styles have been overridden."
  ],
  "leo/Q05.06": [
    "在交接页记下确认按钮和提示用的词条键，再删掉一个西语词条试跑，确认原文可见、按钮仍可用。",
    "List the keys for the confirmation button and prompt on the handoff page. Remove one Spanish string in a test and confirm that the source text appears and the button still works."
  ],
  "leo/Q05.08": [
    "挑一个软件内入口和一个旧书签试走到对应主题。只跳到帮助首页，不算把原来那条路接上。",
    "Follow one in-app link and one old bookmark to their intended topics. Redirecting everything to the help homepage doesn’t preserve those paths."
  ],
  "leo/Q06.01": [
    "把模板故意加载失败一次，用普通入口发一条测试反馈，再看维护者是否能在正常队列收到。",
    "Force the template to fail, submit a test message through the plain entry point, and check that maintainers receive it in their usual queue."
  ],
  "leo/Q06.03": [
    "用普通编辑器改一个生成的值，再让原工具读回。能打开文件不等于离开扩展后还能维护它。",
    "Edit one generated value in a standard editor and have the underlying tool read it back. A file that opens isn’t necessarily maintainable after uninstalling the extension."
  ],
  "leo/Q06.05": [
    "拿一个同时改新旧文件的提交试跑。新文件可以自动排版，旧文件的差异里应该只剩本来要评审的改动。",
    "Try a commit that touches both a new file and an existing one. The new file can be formatted automatically; the existing file’s diff should show only the changes reviewers meant to see."
  ],
  "leo/Q06.06": [
    "在交接卡上写清备用入口、对应版本和校验方法，让接班人用普通用户权限下载一次。",
    "Put the fallback location, version, and verification steps on the handoff card. Have the incoming maintainer try downloading with ordinary user permissions."
  ],
  "leo/Q06.07": [
    "找一个做到一半的人只用书面指引继续。要是对不上当前步骤，就先补进度和纸面章节的对应关系。",
    "Ask someone halfway through to finish using only the written guide. If they can’t find their place, first map the tutorial steps to the relevant sections."
  ],
  "leo/Q06.08": [
    "抽一个仍被引用的地址，用旧工具下载并运行一次。记下谁维护地址，别只存一份没人接手的压缩包。",
    "Pick a link that’s still cited, then download and run the sample with the older tool. Name someone to maintain the link; an unowned archive isn’t enough."
  ],
  "leo/Q07.01": [
    "用同一场测试会议走完同步、停用和改期，核对原系统的记录与参会人收到的邀请。",
    "Take one test meeting through sync, disablement, and rescheduling. Check both the original record and the invitations attendees actually receive."
  ],
  "leo/Q07.03": [
    "拿测试件分别试取一份签完的文件和一份草稿：前者要带签署记录，后者要能继续编辑。",
    "Use test documents to retrieve one signed file and one draft. The signed file needs its signing record; the draft needs to remain editable."
  ],
  "leo/Q07.05": [
    "走一笔人工建单，让接手人拿工单上的编号找到原对话。编号能填进去，不代表另一班真能查到。",
    "Create a ticket by hand and ask the next owner to find the original chat using its reference. Being able to enter the reference doesn’t prove the next shift can use it."
  ],
  "leo/Q07.06": [
    "在交接说明里标清暂存位置和最后一条已补入的记录，让接班人能从断点续补，不从头重放。",
    "Document where submissions are held and how to find the last one replayed. The next shift should be able to resume at that point rather than start over."
  ],
  "leo/Q07.07": [
    "事先记下测试批次和原有联系人的标识。若工具不能按批区分，别把清空再重导当成撤销。",
    "Record the test batch and existing contact IDs beforehand. If the tool can’t distinguish the batch, clearing everything and reimporting isn’t an undo."
  ],
  "leo/Q07.08": [
    "请会计用旧账试收一批，核对订单号、退款和汇总金额，再确定月底由谁接这条路径。",
    "Have Accounting try a batch from an earlier period and reconcile order IDs, refunds, and totals. Then confirm who will own the handoff at month-end."
  ],
  "leo/Q08.01": [
    "用一个恢复做到一半的测试账号换回旧说明，检查能否从当前步骤继续，而不是重开恢复流程。",
    "Switch back to the old instructions with a test account halfway through recovery. Check that it can resume at its current step rather than start over."
  ],
  "leo/Q08.03": [
    "在演练里停掉新工具，用一条测试告警走到原值班渠道，再请值班人确认能找到处理入口。",
    "Disable the new tool in a drill and trace a test alert to the existing on-call channel. Ask the responder to find where they would act on it."
  ],
  "leo/Q08.05": [
    "挑一个带关键词和旧参数的书签，核对关闭新筛选前后实际提交的查询。页面能打开，不代表查询没变。",
    "Choose a bookmark with keywords and existing parameters. Compare the actual query before and after disabling the filter; a page that opens may still be running a different search."
  ],
  "leo/Q08.06": [
    "让夜班先按请求编号查现有产物，再走备用导出。交接也要写清自动任务恢复时如何认领这笔请求。",
    "Have the night shift look up any existing output by request ID before using the fallback. Document how automation will recognize that request when it resumes."
  ],
  "leo/Q08.07": [
    "留一条快到处理时限的测试请求，只靠待办视图交班，确认接班人能看到它、认领它。",
    "Leave a test request close to its response deadline and hand it over using only the task view. Verify that the next shift can see and claim it."
  ],
  "leo/Q08.08": [
    "拿一条测试告警走到服务详情和接手人，确认中间没有跳回待下线的大看板。",
    "Follow a test alert to the service details and the person who owns it. Check that no step routes back through the dashboard being retired."
  ],
  "leo/Q09.01": [
    "关闭补全后重开编辑器，走一遍现有插件里的常用操作。最好从同一个项目接着做，而不只是确认能启动。",
    "Turn off autocomplete, reopen the editor, and try a routine action in an existing extension. Continue in the same project rather than just checking that the editor starts."
  ],
  "leo/Q09.03": [
    "拿一笔待审测试单交给人工队列，核对图片、状态和负责人能否一同接过去。别把即将停用的旧模型算成退路。",
    "Send a pending test item to the manual queue and check that the image, status, and owner carry over. Don’t count the retiring model as a fallback."
  ],
  "leo/Q09.05": [
    "用一条测试 PR 只关闭助手那一步，确认人工评审、必要检查和批准记录都照常保留。",
    "Disable only the assistant step on a test PR. Check that human review, required checks, and approval records remain intact."
  ],
  "leo/Q09.06": [
    "给每一段留版本和输入输出示例，让接班人用一个小样本试跑离线路径；跑不通的地方明确标出来。",
    "Record versions and example inputs and outputs for each stage. Have the next shift try a small sample offline and mark anything that doesn’t work there."
  ],
  "leo/Q09.07": [
    "在词表读不到时用同一段试音，确认能拿到普通转写，并让使用者看得出词表没有生效。",
    "Use the same audio clip with the glossary unavailable. Check that plain transcription comes back and that users can tell the glossary wasn’t applied."
  ],
  "leo/Q09.08": [
    "各关掉一项试一次，看看另外两项最常用的操作是否仍能完成，再把维护成本算到各自头上。",
    "Disable each feature in turn and check whether the other two still support their everyday tasks. Then estimate what it costs to maintain each one."
  ],
  "leo/Q10.01": [
    "用键盘选部门并提交一份测试表单，记下提交接口收的部门标识。换控件时先守住这个约定。",
    "Choose a department with the keyboard and submit a test form. Record the department ID the submission endpoint expects and keep that contract when changing the picker."
  ],
  "leo/Q10.03": [
    "在工具外打开导出件，顺着一个标签找到摘录，再沿引用回到虚构来源。三个字段都在，还得能对得上。",
    "Open the export outside the tool. Follow a tag to an excerpt and its reference back to the fictional source. The three pieces need to stay linked, not just present."
  ],
  "leo/Q10.05": [
    "拿一个会上反复出现的问题走完整条报表路径，标出人卡在哪一步，再只改负责那一步的材料或接口。",
    "Trace one recurring question through the reporting workflow. Find where people get stuck before changing just the instructions or interface responsible for that step."
  ],
  "leo/Q10.06": [
    "拿一条状态记录对照源值和客服显示，把术语转换规则放在明确的一层。别为了改界面叫法就改源系统的状态码。",
    "Follow one state record from source value to support label and give the mapping a clear home. Don’t change the source system’s status code just to rename it in the interface."
  ],
  "leo/Q10.07": [
    "停同步后，让前台在主日程里只改跨时区系列中的一次预约，再核对本地时刻和其他场次。",
    "With sync off, ask the front desk to edit one occurrence in a cross-time-zone series on the master schedule. Check its local time and make sure the other occurrences didn’t change."
  ],
  "leo/Q10.08": [
    "先用一份导航收好三个入口，再请新人从开户走到领设备。合并的是指路，不是各系统的验证步骤。",
    "Collect the three entry points in one guide, then ask a new hire to go from account setup to equipment pickup. Consolidate the directions, not each system’s verification steps."
  ],
  "leo/Q11.01": [
    "跟一张离线照片从草稿入队走到服务器，记下它靠什么标识接回原记录，再动上传环节。",
    "Trace one offline photo from the draft through the queue to the server. Find the ID that links it back to the original inspection before changing uploads."
  ],
  "leo/Q11.03": [
    "用一个找不到映射的测试工单，确认它不会生成错误的订单草稿，采购员也还能从人工入口继续。",
    "Try a test ticket with no vendor mapping. Check that it doesn’t create the wrong draft order and that Purchasing can still proceed manually."
  ],
  "leo/Q11.05": [
    "从一条被误认成最新版的结果往回查，用权威来源的版本字段核对标签，不拿点击量或更新时间代替。",
    "Trace back from a result mistaken for the latest copy. Verify the label against the authoritative version field, not clicks or modification time."
  ],
  "leo/Q11.06": [
    "请两班用一张测试工单走一次改归属再切回，分别核对新通知发给谁、未办工单还在哪儿。",
    "Have both shifts transfer and return a test ticket. Check who receives notifications and where the open ticket sits after each change."
  ],
  "leo/Q11.07": [
    "暂停期间手工调整一次候补顺序，再恢复导入。核对人没重复，人工调好的顺序也没被盖回去。",
    "Make one manual waitlist change while the import is paused, then resume it. Check for duplicate entries and make sure the manual ordering wasn’t overwritten."
  ],
  "leo/Q11.08": [
    "先记下试点字段在三份视图里的旧地址和内容。生成后再试切回，核对链接和字段说明都还能用。",
    "Record the pilot field’s old links and content in all three views. After generating the views, try switching back and verify that both the links and the field description still work."
  ],
  "leo/Q12.01": [
    "用同一档放大文字对照问题页和另一张共用表格的页面。验收要能聚焦并操作按钮，不只是看得见。",
    "Compare the affected page with another page using the same table at the same text size. Check that the button can be focused and used, not just seen."
  ],
  "leo/Q12.03": [
    "让一个接手团队不用原维护者的账户，从导出的样本和版本说明独立跑一遍。缺的依赖先写进交接清单。",
    "Ask a receiving team to run the exported fixtures using the version notes, without the original maintainer’s account. List any missing dependencies in the handoff."
  ],
  "leo/Q12.05": [
    "挑一个经常手填的组件属性，让标注引用对应版本的组件库，再请工程师从稿里找到原定义。",
    "Pick a component property that’s often entered manually. Reference the matching library version and ask an engineer to find the original definition from the design."
  ],
  "leo/Q12.06": [
    "用一个测试活动停掉接收器，按文档里的活动编号走备用查询，并标清查询结果以哪个系统为准。",
    "Disable the receiver for a test event and look it up by the event ID in the docs. State which system is authoritative for the cancellation result."
  ],
  "leo/Q12.07": [
    "先留一笔待领任务，再关扫码，用原来的方式领走。最后核对队列只结掉这笔，没有丢掉其他任务。",
    "Leave one job pending, turn off QR pickup, and collect it the old way. Verify that only that job was closed and the rest of the queue is intact."
  ],
  "leo/Q12.08": [
    "挑一个常见问题，从准备停掉的入口一路走到保留的答案，再确认谁负责更新那份答案。",
    "Take a common question from the entry point you might retire to the answer you’ll keep, then confirm who will keep that answer up to date."
  ],
  "lena/Q01.01": [
    "先找个空值真的会算错日期的例子。挡不住真问题，就别让调用方全跟着改。",
    "Find a case where an empty value actually gives the wrong date. If this prevents no real mistake, don’t make every caller change."
  ],
  "lena/Q01.03": [
    "算算大家少等多久、原生模块维护者又多花多久查缓存。冷构建先留给排障的人。",
    "Compare the wait everyone saves with the time native-module maintainers spend chasing cache bugs. Keep cold builds for troubleshooting."
  ],
  "lena/Q01.04": [
    "问使用方哪类内容今天搜不到就会卡住工作。先保它，其他能隔夜的先等等。",
    "Ask what content blocks work if it isn’t searchable today. Prioritize that and let the rest catch up overnight if it can."
  ],
  "lena/Q01.05": [
    "找台还在用的老机器测冷启动。包变小帮了谁，天天开工具的人又多等多久？",
    "Time a cold start on an older machine people still use. Who benefits from the smaller package, and how much longer do frequent users wait?"
  ],
  "lena/Q01.08": [
    "拆出来能让谁少等缩略图？少等的这点时间，值不值得多养一个值班项？",
    "Who gets thumbnails sooner after the split? Is that worth putting another service on call?"
  ],
  "lena/Q01.09": [
    "请读者挑几篇搜不到就做不了事的页面。入门和排障离不开的先找回来。",
    "Ask readers which missing pages they can’t work without. Restore the ones they need for setup and troubleshooting first."
  ],
  "lena/Q02.01": [
    "找个真在地铁上编辑的人试：断网时能放心退出吗，重连后知道传好了没？",
    "Have someone who edits on the subway try it. Can they safely close the app offline and tell when it syncs after reconnecting?"
  ],
  "lena/Q02.03": [
    "拿一份常用报表和一条非得手写的查询算账。短几行值不值，要看以后谁养两套写法。",
    "Put a routine report next to a query that still needs hand-written SQL. Whether shorter queries are worth it depends on who maintains both styles."
  ],
  "lena/Q02.04": [
    "请编辑挑出影响用户下一步操作的文案，先恢复这些。只是润色的，下一轮再补。",
    "Have editors pick out wording that changes what users do next. Restore that first; copy polish can wait."
  ],
  "lena/Q02.08": [
    "找出还靠旧输出跑的脚本。给作者一个有帮手、有截止日的迁移窗口，比比长期养两套要花谁的时间。",
    "Find the scripts that still need the old output. Compare a supported migration window with a clear end date against maintaining two formats indefinitely."
  ],
  "lena/Q02.09": [
    "问最近谁靠邮件接住了构建失败。真有人会漏接，就先留邮件，别让他们天天多盯一个工具。",
    "Find out who last picked up a build failure from email. If they’d miss it in chat, keep email for now instead of making them watch another tool."
  ],
  "lena/Q03.01": [
    "挑个用到这三个模块的调用方。统一类型能少写几段处理，会不会反倒让人猜该重试还是报错？",
    "Pick a caller that uses all three modules. How much handling would a common type remove, and would it leave them guessing when to retry?"
  ],
  "lena/Q03.03": [
    "先看需要特殊工具链的构建。省几个镜像没问题，别让这些团队转头自己养一套旁路。",
    "Start with builds that need a special toolchain. Fewer images is good, unless those teams just end up maintaining their own workarounds."
  ],
  "lena/Q03.04": [
    "找常一起长时间编辑的人走一遍冲突。刷新就能继续，和几个人重做同一段，不该排一个优先级。",
    "Walk through a conflict with people who edit together for long stretches. A refresh and a team having to redo a section aren’t the same priority."
  ],
  "lena/Q03.05": [
    "拿一种新版才收得下的文件问问：用户少改几遍，客服多解释几轮？先保真能少返工的兼容。",
    "Take a file only the new parser accepts. How much rework does it spare users, and how much extra explaining lands on support? Keep the compatibility that saves real work."
  ],
  "lena/Q03.08": [
    "先挑一条真能挡住返工、旧告警也清得动的规则做拦截。其他先当提示，别让全员一起补作业。",
    "Start blocking on a rule that prevents real rework and has a backlog you can clear. Leave the rest as warnings rather than handing everyone a cleanup bill."
  ],
  "lena/Q03.09": [
    "请夜班用新工具跑一遍出事时非用不可的查询。查不到的留过渡，别只为旧界面续命。",
    "Have the night shift run the queries they need during an incident. Cover any gaps through the transition; don’t keep the old interface for its own sake."
  ],
  "lena/Q04.01": [
    "先问日常开发有哪些活离不开新服务。只有少数人需要，就按需装，别让全员等初始化。",
    "Find the everyday dev tasks that need the new service. If only a few people use it, make it optional instead of slowing setup for everyone."
  ],
  "lena/Q04.03": [
    "拿个老被别的分支改数据拖住的测试算算：少几次重跑，值不值得每个分支自己养夹具？",
    "Start with a test often tripped up by another branch’s data. Are the reruns you’d avoid worth maintaining fixtures on every branch?"
  ],
  "lena/Q04.04": [
    "请最依赖长视频的项目拿个真要交付的样本。先查少几秒就不能交片的场景，小样过关不算。",
    "Ask a team that depends on long exports for a sample they need to deliver. Start where losing a few seconds makes it unusable; passing the short sample doesn’t settle it."
  ],
  "lena/Q04.05": [
    "先看下批入驻租户谁最容易被挤慢。挪租户会打扰谁，原地加容量又要花多少？",
    "Start with the incoming tenants most likely to slow down. Who gets disrupted if you move tenants, and what does adding capacity in place cost?"
  ],
  "lena/Q04.08": [
    "交互请求多等的时间，和长任务超时白跑的成本，分开算。差得多就别硬用一个默认值。",
    "Count extra waiting on interactive requests separately from work wasted when long jobs time out. If the costs differ sharply, don’t force one default on both."
  ],
  "lena/Q04.09": [
    "让最近入职的人在干净环境跑最常用的模板。先修得老同事善后的那一步，别只看生成成功没。",
    "Have a recent hire run the most-used template in a clean environment. Fix the step where an experienced teammate has to bail them out, not just what the generator reports."
  ],
  "lena/Q05.01": [
    "找一位报销人试传附件。出错就交不了，先把提示写清；主要卡在逐个点，才把时间留给批量上传。",
    "Watch someone attach receipts. If an error blocks submission, clarify the message first. If attaching files one by one is the bottleneck, spend the time on bulk upload."
  ],
  "lena/Q05.03": [
    "请当地用户约一次：是读日期费劲、选时段费劲，还是不知道哪天不开门？能切语言不算过关。",
    "Have a local user make a booking. Where do they get stuck: reading dates, picking a slot, or figuring out when the business is closed? Switching languages isn’t enough."
  ],
  "lena/Q05.05": [
    "请低视力用户用平常的设置办一件账户页上的事。站内主题得补上系统设置办不到的，才值得单独养。",
    "Have low-vision users do an account task with their usual settings. Keep investing in the site theme if it fills a gap their system settings don’t cover."
  ],
  "lena/Q05.08": [
    "拿同一个任务试三种帮助。哪种真能让人不求人就做完？撤掉它，谁得去排人工支持的队？",
    "Try the same task with each format. Which lets people finish on their own, and who would be stuck waiting for support if it went away?"
  ],
  "lena/Q05.09": [
    "挑几张晚到夜班的复杂单，拿白天省下的分拣和夜班补的活比。省的还不够善后，那类单先走人工。",
    "Pick complex tickets that reached the night shift late. Weigh the time saved sorting against the night shift’s cleanup. If cleanup costs more, route that category by hand."
  ],
  "lena/Q06.01": [
    "翻几条维护者来回问得最多的反馈。能少问一轮的字段才必填，别让新手填完长表才开得了口。",
    "Pull up reports that took the most back-and-forth. Require a field only if it saves a round of questions; don’t make newcomers fill out a long form to speak up."
  ],
  "lena/Q06.03": [
    "一半听着不少。是每周开新项目的人次次省时间，还是大家只在第一次少填几行？",
    "Half sounds like a lot. Does it save time every week for people starting projects, or spare everyone a few lines just once?"
  ],
  "lena/Q06.04": [
    "先弄清拿错包的人要补做哪一步。换个文件就行的话，公告开头就说这个，别让人白重装。",
    "Find out what people who got the wrong package need to do. If swapping a file is enough, lead with that instead of sending them through a reinstall."
  ],
  "lena/Q06.05": [
    "拿一份自动排版的改动，作者和评审人分开算时间。让评审反复找实际改动的默认项，先考虑关。",
    "Take an auto-formatted change and count author and reviewer time separately. Consider turning off defaults that make reviewers hunt for the actual change."
  ],
  "lena/Q06.08": [
    "看看哪些旧例子还在解决新教程没覆盖的问题。先搬去有人维护的地方，其余再谈停更。",
    "Find old examples people still use for problems the tutorials don’t cover. Move those somewhere with an owner before retiring the rest."
  ],
  "lena/Q06.09": [
    "让还等着交付的项目组试一次共同编辑。要接着做的先恢复编辑，只查旧档的先给只读。",
    "Have a team with work still due try editing together. Restore editing first for people picking up where they left off; read-only can do for people looking things up."
  ],
  "lena/Q07.01": [
    "请协调员挑两次最添乱的漏通知。改期和取消哪种更耽误人，试点就先做哪种。",
    "Ask coordinators for two missed updates that caused trouble. Start the pilot with whichever was more disruptive: reschedules or cancellations."
  ],
  "lena/Q07.03": [
    "拿最近一份拖了很久的文件问：是在等签字，还是签完找不到？让厂商演示怎么省这段时间。",
    "Look at a recent document that took too long. Were people waiting for signatures or hunting for the signed copy? Ask the vendor to show how they cut that delay."
  ],
  "lena/Q07.04": [
    "请店员挑今天库存一报错就难补救的畅销品，开门前先对这几件。不用让人把全店重数一遍。",
    "Ask staff which popular items would cause the biggest headaches if the count were wrong. Check those before opening instead of recounting the whole store."
  ],
  "lena/Q07.09": [
    "找几个没找到入口的人：路没标清，还是他们本来就办不了？前者先改入口，后者别急撤人工。",
    "Talk to people who couldn’t find where to apply. If the route is unclear, fix it. If they can’t complete the request on their own anyway, keep assisted access."
  ],
  "lena/Q08.01": [
    "请客服挑最常被选反的两个恢复选项。用剩下的时间讲清各自会发生什么，别润色整页。",
    "Ask support which two recovery options people mix up. Spend the remaining time spelling out what each one does, not polishing the whole page."
  ],
  "lena/Q08.03": [
    "少掉的四成里，多少是值班不用再看的噪声，多少原本会让另一个团队去处理问题？",
    "Of the alerts that went away, how many were noise for on-call, and how many told another team it had a problem to handle?"
  ],
  "lena/Q08.04": [
    "问客服哪种通知晚到会让人按旧信息白忙一场。先处理这种；队列空了，耽误的事还在。",
    "Ask support which late notices could make people act on stale information. Deal with those first; an empty queue doesn’t undo the delay."
  ],
  "lena/Q08.05": [
    "找两种人试：一个有能用的文件就行，一个非找指定资料不可。默认筛选要是藏起后者要的东西，就按需开。",
    "Try it with someone who needs any usable file and someone who needs a specific one. If the default hides what the second person needs, make it opt-in."
  ],
  "lena/Q08.09": [
    "请外勤和财务一起看张小字难辨的票据：现场少等多久，财务多查多久？先给这类票据保清晰度。",
    "Look at a hard-to-read receipt with field staff and Finance. How much upload time did one side save, and how much checking did the other take on? Keep those receipts legible first."
  ],
  "lena/Q09.01": [
    "把这一小时给常写样板代码的人，让他们带个真任务来。把改错和复核也算上，再说补全省不省时间。",
    "Give the hour to people who write boilerplate often and have them bring a real task. Count corrections and review before calling it a time saver."
  ],
  "lena/Q09.03": [
    "先问审核员：新版最该帮你们快点过队列，还是少拦本来没问题的小语种图片？误拦后复核的工夫别漏算。",
    "Ask reviewers what they need more: a faster queue, or fewer false flags on images with text in less-represented languages? Count the time spent reviewing flags again."
  ],
  "lena/Q09.04": [
    "先说清这条测试失灵会放过什么。守的是关键流程就值得追；没人靠它挡风险，别先耗半天。",
    "First name the bug this test could let through. If it guards a critical workflow, dig in. If no one relies on it to catch a real risk, don’t spend half a day on it by default."
  ],
  "lena/Q09.05": [
    "拿几份改动比：作者省了哪些解释，维护者多做哪些核对？评论少了但评审得自己猜，不算省工。",
    "Compare explanations authors no longer write with the checks maintainers now do. Fewer comments don’t save work if reviewers spend longer figuring things out."
  ],
  "lena/Q09.08": [
    "让新手和熟手各拿一个常做的任务，比比每项到底省了哪一步。选真省时间的两项，不选呼声最高的。",
    "Give newer and experienced developers a routine task each. Keep the two features that actually save them time, not the ones with the loudest backers."
  ],
  "lena/Q09.09": [
    "挑几条漏号码的留言，看哪类害客服重听整段。摘要真省工的可以接着试，回电先别全靠它。",
    "Take a few messages with missing numbers and see which make agents replay the whole thing. Keep testing where summaries save work, but don’t make callbacks depend on them yet."
  ],
  "lena/Q10.03": [
    "请真要用摘录的人挑一件现在难一起做的事，用它试工具。没比原来省事，就别给研究团队多养一样。",
    "Ask the people who need the excerpts to pick a task that’s hard to do together. Try the tool on that; if it doesn’t save work, don’t give the research team another thing to maintain."
  ],
  "lena/Q10.04": [
    "两种解读会让筛选设计不一样吗？会的话，请另一位参与者不看提示试一次；不会就别为争输赢加访谈。",
    "Would the two readings lead to different filter designs? If so, have another participant try without hints. If not, don’t schedule another interview just to settle the argument."
  ],
  "lena/Q10.05": [
    "翻翻前几次答疑：同一步反复被问，就补模板；非得结合业务判断的，还留给人讲。",
    "Look through the last few Q&As. Fix the template if people keep asking about the same step. Keep live help for questions that need business judgment."
  ],
  "lena/Q10.08": [
    "问刚入职的人，哪份资源真带他们办完事，哪份只把人送到下一个门户。维护时间留给前者。",
    "Ask recent hires which resource got a task done and which just sent them to another portal. Spend maintenance time on the one that helped them finish."
  ],
  "lena/Q11.01": [
    "和巡检员分一下：哪张照片不当场传就会卡住下一步，哪张能回办公室再传？别让每张都跟信号较劲。",
    "Sort the photos with inspectors: which block the next step if they don’t upload on site, and which can wait until they’re back at the office? Not every photo has to fight for a signal."
  ],
  "lena/Q11.03": [
    "请采购挑类最耗录入时间的工单，看看供应商编码是不是还得逐笔对。省的录入多过新增的核对，才值得试。",
    "Ask Procurement which ticket type takes the most typing, then see whether its vendor codes need matching by hand. Pilot it only if it saves more entry work than it adds in checking."
  ],
  "lena/Q11.04": [
    "请学员指出哪个术语没听清就做不下去。先校这些片段，别把时间平均花在每一分钟。",
    "Ask learners which terms they need to understand to get through the exercise. Fix those captions first instead of spreading the time evenly across the recording."
  ],
  "lena/Q11.05": [
    "捞几条「最新版在哪」：是新文档排太后、根本没人更新，还是没人知道哪份算数？先解决最常见的。",
    "Pull a few “where’s the latest?” messages. Is the current doc buried, is nobody updating it, or can nobody say which copy counts? Start with whichever comes up most."
  ],
  "lena/Q11.08": [
    "请三组各说自己那份里什么不能丢。公共字段收在一处改，各组真要用的说明自己接着养。",
    "Ask each team what it can’t lose from its copy. Keep shared fields in one place and let teams maintain only the notes they actually need."
  ],
  "lena/Q11.09": [
    "先问哪些测试被打断就得重跑。给这类测试留整段独占，再比调排班还是添机器划算。",
    "Find the tests that have to start over if interrupted. Set aside uninterrupted slots for those, then compare changing the schedule with adding machines."
  ],
  "lena/Q12.01": [
    "请用大字号的同事挑个每天要做的表格操作。先让那几个按钮看得全、点得到，不用缩回小字。",
    "Have someone who uses large text pick a daily table task. Make those buttons visible and usable first so nobody has to shrink the text to get work done."
  ],
  "lena/Q12.03": [
    "请各组报每周非靠生成器不可的样本。先圈这部分交给下任；没人用的选项别把维护债也传下去。",
    "Have teams name the fixtures they need the generator for every week. Use that to set the next owner’s scope; don’t hand off maintenance for options nobody uses."
  ],
  "lena/Q12.04": [
    "拿一次实际评审让两边说说，预演哪一步让评论有用。保这一步；耗时却只在第一次管用的，不用每次做。",
    "Use a real review and ask both sides which rehearsal step made the comments more useful. Keep that step; don’t repeat time-consuming prep that only helped the first time."
  ],
  "lena/Q12.05": [
    "从工程师最常回头问的问题查起。能挡住追问的标注才必填，别让设计师替没人看的格子花时间。",
    "Start with the questions engineers keep coming back with. Require annotations that head off real follow-ups, not boxes that cost designers time and go unread."
  ],
  "lena/Q12.08": [
    "翻一周求助：哪些靠提示能当场做完，哪些能查文档，哪些非得聊一轮？别砍会让人无处解决问题的那项。",
    "Look through a week of help requests. Which prompts let people finish on the spot, which answers can they look up, and which take a conversation? Don’t cut a channel if it leaves people with nowhere to get an answer."
  ],
  "derek/Q01.01": [
    "拿一个仍传空值的旧调用跟接收方对一遍。若这次要保持兼容，就不能把空值报错当成内部重构放行。",
    "Walk through an existing call that passes null with the team using the library. If this merge must stay compatible, don’t ship the new error as an internal refactor."
  ],
  "derek/Q01.02": [
    "重试通过不算首轮门禁稳定。先告诉排队团队哪些合并得等，复核首轮结果后再更新。",
    "A passing retry doesn’t make the first-run gate reliable. Tell teams which merges need to wait, then update them after reviewing first-run results."
  ],
  "derek/Q01.04": [
    "拿白天的入队和可搜索时间核对，再告诉使用方白天能依赖什么时限。夜里追平不代表白天也能按时搜到。",
    "Compare daytime queue and searchable timestamps before telling consumers what daytime turnaround they can rely on. Catching up overnight doesn’t establish that."
  ],
  "derek/Q01.07": [
    "先对照下游限额，在预发用 16 并发看限流和积压。下游还没验证能扛住，就别承诺提速。",
    "Check the downstream limit and look for throttling and backlog at 16 workers in staging. Don’t promise a speedup until downstream can handle it."
  ],
  "derek/Q01.08": [
    "上传返回成功和预览可用要分开承诺，各自对照拆分前后的实测。上传快了，不等于预览也快。",
    "Set separate targets for upload completion and preview availability, backed by measurements before and after the split. A faster upload doesn’t mean a faster preview."
  ],
  "derek/Q02.01": [
    "一起走一遍断网编辑和恢复联网，约定何时只显示「保存在本机」，何时才显示「已同步」。",
    "Walk through an offline edit and reconnection together. Agree on when the app can say “saved on this device” and when it can say “synced.”"
  ],
  "derek/Q02.02": [
    "先压住全平台通知。逐个平台核对能否下载正确版本，只报已核实的，其余核实后再补报。",
    "Hold the all-platform announcement. Check that the correct build can be downloaded for each platform, report only confirmed downloads, and follow up on the rest after verification."
  ],
  "derek/Q02.04": [
    "按语言核对恢复稿和被覆盖前的版本。告诉地区团队哪些语言可以验收，哪些要等新版文案复核。",
    "Compare restored copy with the pre-overwrite version for each language. Tell regional teams which languages are ready for acceptance and which still need the newer copy checked."
  ],
  "derek/Q02.06": [
    "演练一批作业快要逾期：让接班人找出受影响的接收方，说明哪些会晚、何时再更新，不把更新时间说成完成时间。",
    "Rehearse a batch about to miss its delivery commitment. Have the new on-call explain what will be late and when recipients will get an update, without promising completion at that time."
  ],
  "derek/Q02.07": [
    "用最低拟支持的服务端版本跑一次批量读取，再按结果更新支持清单。示例跑通不代表旧服务端也支持。",
    "Run a batch read against the oldest server version you plan to support, then update the support matrix. A working example doesn’t establish support on older servers."
  ],
  "derek/Q02.08": [
    "找出仍依赖旧输出的已发布脚本。写清旧格式保留多久、怎么切换，以及停止支持前怎么通知脚本作者。",
    "Identify published scripts that still depend on the old output. Spell out how long the old format stays supported, how to switch, and how script authors will hear before support ends."
  ],
  "derek/Q03.01": [
    "请使用方拿出依赖现有错误类型或字段的处理分支，先把这些行为变成验收用例，再谈统一返回类型。",
    "Ask consumers which branches depend on current error types or fields. Turn those behaviors into acceptance cases before unifying the return type."
  ],
  "derek/Q03.04": [
    "让支持组只推荐已经复现成功的恢复步骤。等核实未保存内容能不能保留，再更新指引，不先说刷新无损。",
    "Have Support recommend only recovery steps that have worked in a test. Check whether unsaved changes survive before updating the guidance; don’t call refresh lossless."
  ],
  "derek/Q03.06": [
    "拿一条月结后才到的数据走一遍，确认是补进当期、触发重发还是滚到下期。把口径写进月报签发条件。",
    "Trace a record that arrives after month-end. Confirm whether it goes into the current report, triggers a reissue, or rolls into the next one, and make that a release criterion."
  ],
  "derek/Q03.07": [
    "挑一个承诺支持的旧浏览器，实际操作一次下拉菜单。记录通过的组合，别拿快照替没测的组合放行。",
    "Run a real dropdown interaction in a legacy browser you’ve committed to support. List the combinations that passed hands-on testing; don’t use snapshots to clear untested ones."
  ],
  "derek/Q03.08": [
    "按仓库写清哪些告警会拦合并、存量告警怎么处理。让维护者在切到拦截前看到规则和生效时间。",
    "For each repo, spell out which warnings will block merges and how existing warnings will be handled. Give maintainers the rules and effective time before enforcement starts."
  ],
  "derek/Q04.01": [
    "先定支持哪些开发环境，再选一条初始化后必须跑通的本地请求。脚本执行成功，不等于新服务可用。",
    "Name the supported development environments and pick one local request that must succeed after setup. A successful script run doesn’t prove the service is usable."
  ],
  "derek/Q04.02": [
    "把跳过的作业对应到依赖它们的批次。先提醒下游别用这些分数，等补跑或核对完整性后再放行。",
    "Map skipped jobs to the batches that rely on them. Ask downstream teams to hold those scores until a rerun or completeness check clears them."
  ],
  "derek/Q04.04": [
    "先按实测时长给编辑团队圈出可用范围。长片要对照原片核查导出末尾，复测后再扩大交付范围。",
    "Tell editors which durations are backed by tests. For longer videos, compare the export ending with the source before expanding the delivery scope."
  ],
  "derek/Q04.06": [
    "先定谁批不兼容变更、哪些调用方要提前知道，再约定凭什么兼容性证据决定能不能切。",
    "Agree on who approves breaking changes, which callers need advance notice, and what compatibility evidence is needed to roll out."
  ],
  "derek/Q04.07": [
    "对照部署要求测重启和慢启动，看未就绪时会不会接流量。上线说明把复验覆盖的场景和未测的分开。",
    "Test restarts and slow startups against deployment requirements. Check for traffic before readiness, and distinguish verified and untested scenarios in the release notes."
  ],
  "derek/Q04.08": [
    "分别对齐交互请求和长任务最多等多久、超时后谁查结果。工具的默认超时不是两类请求的完成承诺。",
    "Agree separately on how long interactive callers and long-running jobs should wait, and who checks the outcome after a timeout. A tool default isn’t a completion promise."
  ],
  "derek/Q05.01": [
    "把三种输入方式下走通的上传操作列给发布负责人。某种方式没测，就别拿鼠标通过的结果替它放行。",
    "Give the release owner the upload actions verified with each input method. Don’t use a passing mouse test to clear an untested method."
  ],
  "derek/Q05.02": [
    "先告诉授课团队在线预览和下载版要分别核实。实际下载一份查字幕有没有随文件提供，再更新学员指引。",
    "Tell instructors that previews and downloads need separate checks. Download a copy and see whether captions come with it before updating learner guidance."
  ],
  "derek/Q05.04": [
    "按实际结账流程复跑截图对应的屏幕尺寸，确认按钮都能点到。发布单上把复验过和没测的尺寸分开。",
    "Run through checkout at the screen size shown in the screenshot and confirm all buttons can be reached. Separate rechecked sizes from untested ones in the release ticket."
  ],
  "derek/Q05.07": [
    "选发布说明拟列的一组设备和系统，按屏幕阅读器实际朗读顺序走一遍。其他组合别跟着标成已验证。",
    "Test one device and OS combination you plan to name in the notes. Follow the screen reader’s actual reading order, and don’t mark other combinations verified."
  ],
  "derek/Q05.08": [
    "先查客户是否被承诺过某种帮助形式。若缩减会影响既有承诺，先明确替代方式和要通知的人。",
    "Check whether customers were promised a particular help format. If dropping it changes an existing commitment, identify the replacement and who needs notice first."
  ],
  "derek/Q06.01": [
    "模板里把「已收到」和「有人接手」分开写。对提交者只承诺维护者能做到的响应时限。",
    "Separate “received” from “assigned” in the template. Promise only a response window the maintainers can meet."
  ],
  "derek/Q06.04": [
    "从公开下载页逐个点开，核对包的平台和版本。公告只列核实过的入口，其余复验后再补。",
    "Follow each link from the public download page and verify the package’s platform and version. Announce only checked links and add the rest after verification."
  ],
  "derek/Q06.06": [
    "交接卡按平台写验包人和要留的下载、安装证据。哪个平台缺检查，就先不把它列进公告。",
    "List who checks each installer and what download and installation evidence is needed. Leave a platform out of the announcement if its checks are missing."
  ],
  "derek/Q06.07": [
    "用新人权限从教程末尾实际提交一次练习，看能不能拿到提交凭证。没跑通就别列成迎新当天必交。",
    "Submit the exercise from the end of the tutorial with a new hire’s permissions and look for a receipt. If that path doesn’t work, don’t make it a day-one requirement."
  ],
  "derek/Q06.08": [
    "先核对培训伙伴已被承诺的旧示例维护范围。确认新链接能用、伙伴知道怎么切换，再撤旧入口。",
    "Check what maintenance training partners were promised for the old examples. Keep the old links until the replacements work and partners know how to switch."
  ],
  "derek/Q07.01": [
    "把日历和预约类型列成试点清单，用试点用户的权限测同步。试点只承诺清单里验证过的组合。",
    "List pilot calendars and booking types, then test sync with pilot-user permissions. Commit only to combinations that have passed."
  ],
  "derek/Q07.02": [
    "用发票提交编号和财务核对收件，先告诉报销人不用重复提交。等确认原件去向，再通知要不要补交。",
    "Use the submission ID to check receipt with Finance. Ask the claimant not to submit it again yet, then tell them whether to resend once the first copy is accounted for."
  ],
  "derek/Q07.04": [
    "把昨晚对不上的商品单列出来，核实可售数量。门店先接已确认库存的订单，其余复核后再恢复。",
    "Isolate the items that disagreed last night and verify sellable quantities. Let the store accept orders for confirmed stock and reopen the rest after review."
  ],
  "derek/Q07.06": [
    "交接写明谁复验新提交和改地址。两条路径都在通讯录里对上前，不对外说切换完成。",
    "Name who will verify a new submission and an address change. Don’t announce the switch until both show the expected results in the address book."
  ],
  "derek/Q07.07": [
    "拿一批含必需字段和重复记录的样本做导入，跟合作方逐项对结果。没覆盖的字段和去重情形先别算通过。",
    "Import a sample with required fields and duplicate records, then compare results with the partner. Don’t count untested fields or duplicate cases as accepted."
  ],
  "derek/Q07.08": [
    "跟会计确认关账需要哪些订单、交接时怎么查漏单。在插件停用前让门店知道切换后的订单去向。",
    "Confirm with Accounting which orders are needed for close and how to check for missing ones. Tell the store where orders will go before the plugin is switched off."
  ],
  "derek/Q08.01": [
    "按账户类型核对能否走完恢复流程。先只向已验证的类型扩大开放，其余等复核再纳入。",
    "Check that recovery works end to end by account type. Expand access only for verified types and review the rest before adding them."
  ],
  "derek/Q08.02": [
    "从教程结束的位置实际走到下一步，把测通的一条路径先给电话客服。不要用完播率当作能找到下一步的证据。",
    "Start where the tutorial ends and try to reach the next step. Give phone agents one route that works; completion rates aren’t proof that people can find it."
  ],
  "derek/Q08.04": [
    "交班前按通知类型查实际送达，别把清空队列当成用户收到。交接写明哪些可确认、哪些要接班后复核。",
    "Check actual delivery by notification type before handing off. An empty queue doesn’t prove receipt; note what’s confirmed and what the next shift still needs to check."
  ],
  "derek/Q08.06": [
    "把快到承诺交付时间的卡单列出来，写清谁接手。预计赶不上就通知客户，不等过了时间才说。",
    "List stuck exports nearing a promised delivery time and name who takes each one. If the deadline looks likely to slip, notify the customer before it passes."
  ],
  "derek/Q08.07": [
    "按周末实际排班发一笔紧急测试提醒，核对谁收到、多久接手。只对测过的班次和路径承诺响应。",
    "Run an urgent drill with the actual weekend rota and check who receives it and how long acknowledgment takes. Keep the response commitment within the shifts and routing tested."
  ],
  "derek/Q08.08": [
    "首页先留能核验对外承诺的图。撤图前跟服务负责人核对替代数据是否覆盖同样的口径和时间窗。",
    "Keep charts that verify external commitments on the front page. Before removing one, check with the service owner that its replacement covers the same measure and time window."
  ],
  "derek/Q09.01": [
    "跟维护者定一组试用范围内的语言、任务和权限做验收。结论只写实测组合，不替其他场景放行。",
    "Agree with maintainers on one in-scope language, task, and permission level to test. Limit any passing result to that combination."
  ],
  "derek/Q09.02": [
    "先请支持组别转发引文错位的答案。只有点进去能找到原文、原文确实支持结论的，才继续给用户。",
    "Ask Support to hold answers with mismatched citations. Pass one along only if the link leads to source text that actually supports the claim."
  ],
  "derek/Q09.04": [
    "告诉评审这次无改动转绿不算稳定通过。按相同条件重跑，能复现结果后再更新。",
    "Tell reviewers a pass without a code change doesn’t establish stability. Rerun under the same conditions and update them once the result is reproducible."
  ],
  "derek/Q09.06": [
    "按批次标出已有完整结果的分数和要暂缓发布的分数。写清失败时接班人通知谁，别让半跑结果混进发布。",
    "Mark which scores come from complete runs and which must be held. Tell the next shift whom to notify on failure so partial scores don’t get published."
  ],
  "derek/Q09.08": [
    "找出靠这三项功能完成日常工作的团队，核对已有支持承诺。要停一项，先验证替代路径并通知受影响的人。",
    "Find the teams that use these features for daily work and check what support they were promised. Before dropping one, verify a usable alternative and notify those affected."
  ],
  "derek/Q10.01": [
    "和财务定一条只用键盘的验收路径：找到部门控件、选中部门并继续填表。鼠标能选不算这条通过。",
    "Agree with Finance on a keyboard-only acceptance path: reach the department control, choose a department, and continue. A working mouse path doesn’t count."
  ],
  "derek/Q10.02": [
    "跟西语队列负责人核对用户多久能收到有用答复，转接后谁跟进。别把工单关得快当作用户不用再问。",
    "Check with the Spanish-language queue lead when users can expect an actionable answer and who follows up after a transfer. Faster closure doesn’t mean they won’t have to ask again."
  ],
  "derek/Q10.04": [
    "把实际点了什么、当时给了什么提示交给报告接收方。没有独立完成的证据，就不把这次观察写成「已经理解」。",
    "Give the report recipient the observed clicks and the prompts that preceded them. Without evidence of independent completion, don’t report that the participant understood it."
  ],
  "derek/Q10.06": [
    "做一张对照，写明两个「停用」分别影响什么、客服可以怎么说。请业务负责人核对后再更新话术。",
    "Make a side-by-side note of what each meaning of “disabled” affects and what Support can tell users. Have the business owner check it before updating the script."
  ],
  "derek/Q10.07": [
    "试一笔跨夏令时切换的重复预订，对照供应商规则检查会议和房间时段。只承诺核实过的时区和预订类型。",
    "Test a recurring booking across a daylight-saving change and check meeting and room times against the vendor’s rules. Commit only to verified time zones and booking types."
  ],
  "derek/Q10.08": [
    "列出承诺首日做完的任务，让门户负责人核对入口和权限。前提没确认的步骤，不要写成首日可完成。",
    "List the tasks promised for day one and have portal owners confirm entry points and access. Don’t label steps day-one ready if their prerequisites aren’t confirmed."
  ],
  "derek/Q11.02": [
    "按维护者承诺支持的环境重跑读取配置的步骤，给读者说明哪些环境确实跑通、哪些还要核对。",
    "Rerun the configuration step in the environments maintainers commit to supporting. Tell readers what worked and what still needs checking."
  ],
  "derek/Q11.04": [
    "和培训团队核对必学术语能否从字幕或配套文字准确读到。缺关键术语的录像先补说明，再列为必修。",
    "Check with the training team that required terms are accurately available in captions or companion text. Add written guidance before requiring any recording that leaves key terms unclear."
  ],
  "derek/Q11.06": [
    "交班表逐条写清对用户承诺的下一步、答复时限和接手人。预计赶不上时，由接班人及时更新用户。",
    "For each open promise, record the next step given to the user, the reply deadline, and the new owner. Have the incoming shift update the user if that deadline may slip."
  ],
  "derek/Q11.07": [
    "用一个候补转正样本走完排班和通知，跟负责人核对名额何时算确认。报名页把「候补」和「已确认」分开写。",
    "Run one waitlist promotion through scheduling and notification, and check with the event owner when the spot counts as confirmed. Keep “waitlisted” separate from “confirmed” on the signup page."
  ],
  "derek/Q11.08": [
    "先定一个三组都认的来源，明确谁确认字段变更、下游怎么看到更新。旧副本没退出前，要标明哪个版本可信。",
    "Agree on one source, who confirms field changes, and how downstream teams see updates. While old copies remain, label which version people can rely on."
  ],
  "derek/Q12.01": [
    "让页面负责人列出必须走通的表格任务，在约定字号和视口组合上验证操作按钮。没测的组合不算通过。",
    "Ask page owners which table tasks must work, then verify the action buttons at the agreed text sizes and viewport widths. Don’t count untested combinations as passing."
  ],
  "derek/Q12.02": [
    "跟服务台核对「已归还」后还有哪些检查会卡预约。只报已可预约的取件时段，其他等检查通过再确认。",
    "Check which inspections can still block booking after an item is marked returned. Offer only bookable pickup slots and confirm the others after inspection clears."
  ],
  "derek/Q12.04": [
    "挑一类真实评审，让新同事不经预演先做一遍，再跟带教负责人划清哪些能独立接、哪些还要搭档。",
    "Have the new hire try a real review task without a rehearsal. Use that result with the training lead to decide which reviews they can own and which still need a partner."
  ],
  "derek/Q12.06": [
    "写清取消通知怎样才算交付、合作方接收端需要什么，以及示例验收覆盖哪些情况。示例没验证的不列入承诺。",
    "Document what counts as delivery, what the partner’s receiver needs, and which cancellation cases the example verifies. Keep untested cases out of the commitment."
  ],
  "derek/Q12.07": [
    "现场走一遍没有扫码手机时怎么到服务台领取，核对凭证和接手人。试用告示只写服务台能兑现的辅助时段。",
    "Try assisted pickup without a phone that can scan. Check what proof staff need and who handles it, then advertise only the hours the desk can cover."
  ],
  "derek/Q12.08": [
    "核对已承诺的答疑时段和文档更新时限。保不住哪项，就先跟依赖它的团队重谈，不把引导提示默认当成替代。",
    "Check the office-hour slots and documentation turnaround already promised. If either can’t be maintained, renegotiate with teams that rely on it rather than assuming in-app tips are a substitute."
  ],
  "alex/Q01.01": [
    "保存后重开这份草稿，看它还在不在；如果被拦，评审里就报这条缺日期的路径和用户看到的提示。",
    "Reopen that draft after saving to see whether it is still there. If saving is blocked, tell the reviewers which missing-date case failed and what the user sees."
  ],
  "alex/Q01.02": [
    "把空闲运行器上的首轮和重试分开记；首轮若仍超时，报用户等到哪一步才拿到结果，别用重试通过盖过去。",
    "Record the first attempt separately from retries on the idle runner. If it still times out, report how far the submission gets before the timeout; a passing retry does not erase it."
  ],
  "alex/Q01.04": [
    "计时到常用关键词真能搜出那条记录。如果到采样结束仍搜不到，就报「至少等了多久」，别用夜间追平替白天作答。",
    "Stop the clock when a normal query actually finds the record. If it never appears during the sample, report the minimum wait observed; overnight catch-up says nothing about that daytime wait."
  ],
  "alex/Q01.05": [
    "启动画面出现不算可用，计时到第一次操作有响应。和旧版比时用同一台老机，结果也只报到测过的机型。",
    "A splash screen is not readiness; stop the clock when the first action responds. Compare with the previous build on the same older machine and report only the models tested."
  ],
  "alex/Q01.09": [
    "把搜得快慢和旧页面有没有出现分开记。没找到就把查询词和目标页面交给搜索维护者，不先断言页面被删了。",
    "Record search speed separately from whether the old page appears. If it is missing, give the search maintainers the query and target page; do not assume the page was deleted."
  ],
  "alex/Q02.02": [
    "记下平台、实际拿到的版本，或者安装报错。这个平台没拿到目标包，就别把发布按钮已点写成全平台已可安装。",
    "Record the platform and version actually returned, or the install error. If that platform cannot fetch the intended package, do not report that every platform is installable just because Publish was clicked."
  ],
  "alex/Q02.04": [
    "把当前页面上仍错的语种和提示位置列给编辑组。旧目录可恢复只是线索，复查页面之前不算恢复完成。",
    "Give the editors the languages and locations where the current pages still show the wrong text. The old directory offers a recovery path, not proof that the pages have been fixed."
  ],
  "alex/Q02.05": [
    "两条读入口分别记首次看到新值的时间；测到结束仍是旧值的也记下来，别让最终对账一致掩盖等待。",
    "Record when each read endpoint first shows the new value, and note any that still show the old value at the end. Eventual agreement does not tell you how long readers waited."
  ],
  "alex/Q02.07": [
    "从调用者看到的返回值核对：已有项是否还在，缺失项指不指得明白。只报这版候选包的混合批次结果。",
    "Check the caller’s response: are the available items still returned, and can the caller tell which are missing? Keep the report scoped to this mixed batch on the candidate build."
  ],
  "alex/Q02.09": [
    "把聊天里收到、点开能直达、维护者实际看到分开记。很少登录聊天工具的人有没有看到，单条测试提醒还不能回答。",
    "Separate delivery to chat, the link opening the failed job, and a maintainer actually seeing it. One test alert does not establish that people who rarely log in will notice."
  ],
  "alex/Q03.01": [
    "有按钮还不够，点一次，看客户端是继续原操作，还是又把人留在错误页。只报这类错误的结果。",
    "A retry button alone is not enough. Use it once and see whether the original action resumes or the client leaves the user on the error screen. Report this error case only."
  ],
  "alex/Q03.02": [
    "下一轮按对象标识查实际存储层；如果还在原层，就把对象和运行时间交给归档值班，不把它记成「没有该归档的对象」。",
    "After the next run, look up the test object’s actual storage tier. If it has not moved, give the on-call team the object ID and run time instead of recording it as “nothing eligible.”"
  ],
  "alex/Q03.04": [
    "刷新后两边都看，分别记下哪段保留、哪段没了。能继续打字不等于冲突前的修改都保住了。",
    "Check both accounts after refreshing and note which edits survived and which did not. Being able to keep typing does not mean the earlier edits were preserved."
  ],
  "alex/Q03.05": [
    "两种格式分开记：用户是能打开解析结果，还是只看到上传成功？若走不下去，把页面原话留给支持团队。",
    "Record the two formats separately: can users open the parsed result, or do they only see an upload confirmation? If they cannot continue, save the exact message for support."
  ],
  "alex/Q03.07": [
    "提交后从表单结果核对实际值。菜单高亮正确但最后存了别的值，键盘这条路径就没过。",
    "Check the value in the submitted result. If the menu highlights the right option but the form saves a different one, the keyboard path did not pass."
  ],
  "alex/Q03.09": [
    "把查询能运行和所需时段真有结果分开记。夜班账号若看不到那段，停旧工具前把查询和时段告诉夜班。",
    "Separate a query that runs from one that shows results for the needed window. If the night-shift account cannot see that period, tell the night shift which query and window are affected before retiring the old tool."
  ],
  "alex/Q04.01": [
    "记下哪一步首次需要文档之外的配置；要是走到测试，也写清是能启动测试还是能跑完，别只记脚本退出成功。",
    "Note the first step that needs setup not covered by the docs. If you reach testing, distinguish starting the tests from completing them; a successful installer exit is not enough."
  ],
  "alex/Q04.02": [
    "用同一个作业编号核对下游实际读到的值和时间。若还读不到，报这条测试作业的缺口，不从下游没报错推断它收到了。",
    "Use the same job ID to check what downstream actually reads and when. If the result is missing, report the gap for that job; no downstream error does not prove receipt."
  ],
  "alex/Q04.04": [
    "让播放器播到最后，核对合成片的已知尾帧；若提前结束，记下实播时长和缺掉的秒数，不用导出成功代替验收。",
    "Play the clip to the end and check for its known final frame. If it stops early, record the playable duration and missing seconds; export success does not settle it."
  ],
  "alex/Q04.05": [
    "在热分片上把新租户的读和写分开计时。汇报时带上测量时段和负载，不拿常见查询的提速替新租户作保。",
    "Time reads and writes separately for new tenants on the hot shard. Include the sampling window and workload; faster common queries do not establish what new tenants experience."
  ],
  "alex/Q04.07": [
    "记下探针就绪到入口首个成功响应隔了多久；若第一下失败，发布说明要保留这段空档，别只写实例就绪。",
    "Record the gap between probe readiness and the first successful response through the service entry point. If the first request fails, keep that gap in the release notes rather than reporting readiness alone."
  ],
  "alex/Q04.09": [
    "把装依赖、启动和看到可用页面分开记录。若卡住，把第一处失败和干净环境的条件交给维护者，不用团队评测结果替代。",
    "Distinguish dependency installation, launch, and reaching a usable page. If it stalls, give the maintainer the first failure and clean-environment details rather than relying on the team benchmark."
  ],
  "alex/Q05.01": [
    "出错那刻记下焦点落在哪、能不能回到附件框并继续提交。需要鼠标才能恢复，就把它报成键盘路径阻塞。",
    "At the error, note where focus lands and whether the keyboard can get back to the attachment field and on to submission. If recovery needs a mouse, report a keyboard blocker."
  ],
  "alex/Q05.02": [
    "字幕菜单有选项也要打开确认字幕真显示。把「没有选项」和「选了也不出字」分开报给课程团队。",
    "If there is a caption option, turn it on and check that text actually appears. Tell the course team whether the option is missing or present but not displaying captions."
  ],
  "alex/Q05.04": [
    "到提交前既看得清两个标签，也要确认两处都能分别点到。例会只报这台手机和所测字号，不拿早上的截图作保。",
    "At checkout, check that both labels are legible and each button can be tapped on its own. In the meeting, scope the result to the phone and text size tested, not the morning screenshot."
  ],
  "alex/Q05.05": [
    "记下切页后第一个看不清焦点的控件，以及还能不能继续找明细。只看配色，回答不了键盘是否走得下去。",
    "Note the first control whose focus is hard to see after the page change and whether a keyboard user can still reach the transactions. The colors alone do not answer that."
  ],
  "alex/Q05.09": [
    "从提交计到接班人看得到，把自动归类的时间另记。接班队列里没出现，就按未到手报，不从人工转派变少推断更快。",
    "Time from submission to visibility in the receiving shift’s queue, and log classification separately. If the ticket never appears there, report it as not received; fewer manual transfers do not mean a faster handoff."
  ],
  "alex/Q06.01": [
    "记下新人第一次需要现问的问题和对应字段；能把表单提交出去，不等于对方知道该写什么。",
    "Note the first question a newcomer would have to ask and the field it concerns. Being able to submit the form does not mean the field is clear."
  ],
  "alex/Q06.02": [
    "把最后一个走通的步骤、点开示例时看到的提示和机器条件一起报给文档维护者。自动检查通过不覆盖这条首次安装路径。",
    "Give the docs maintainer the last successful step, what appears when opening the example, and the test machine’s setup. Passing automated checks does not cover this fresh-install path."
  ],
  "alex/Q06.04": [
    "逐系统核对实际下载文件的版本和平台。公告只写已经从首页复验的系统，没测的先不承诺。",
    "Check the platform and version of the file each OS actually downloads. In the announcement, name only the systems retested from the homepage and leave the rest unconfirmed."
  ],
  "alex/Q06.05": [
    "先别指出答案。记下同事能否独立定位那一行；如果只能看出有格式调整，就把这一处评审盲区带回讨论。",
    "Do not point out the answer first. Note whether the reviewer can find the line unaided. If all they can see is formatting churn, bring that specific blind spot back to the discussion."
  ],
  "alex/Q06.07": [
    "从邮件链接开始记第一次求助的位置，成功则看首题是否真的完成，不只看教程是否打开。迎新前报这个起点和终点。",
    "Starting at the email link, note the first request for help. If the participant gets through, check that the first exercise was actually completed, not just that the tutorial opened. Report that exact route before onboarding."
  ],
  "alex/Q06.09": [
    "分别记普通成员能否编辑、第二个账号何时看到新内容。哪一步还没证实，就别把「备份已恢复」报成可以继续协作。",
    "Record separately whether a member can edit and when the second account sees the change. Until both are verified, “backup restored” is not the same as “collaboration can resume.”"
  ],
  "alex/Q07.01": [
    "改期后分别记预约页和共享日历何时显示新时段、旧时段是否还在。发出了改期通知，不等于两边都改了。",
    "After rescheduling, record when the booking page and shared calendar show the new slot and whether the old one remains. A notice going out does not mean both views changed."
  ],
  "alex/Q07.02": [
    "用测试发票号对齐发送提示和财务待处理列表。若接收端仍找不到，把编号和时间交给财务，不记成已收到。",
    "Use the test invoice ID to match the send confirmation against Finance’s pending list. If Finance still cannot find it, pass along the ID and time and leave receipt unconfirmed."
  ],
  "alex/Q07.04": [
    "订单确认后再看仓储和网店是否都从一件变为零，也记下不同步持续多久。只说明这一单的结果，不倒推昨晚的原因。",
    "After order confirmation, check that both stock counts go from one to zero and note how long any mismatch lasts. Report this order’s result without inferring what caused last night’s discrepancy."
  ],
  "alex/Q07.05": [
    "在接手视图里找那条总要追问的信息；它若没带过去，指出缺的是哪个字段，别把「工单已建」当成交接完整。",
    "Look for the piece of information agents keep asking for in the receiving view. If it did not make it across, identify the missing field rather than treating ticket creation as a complete handoff."
  ],
  "alex/Q07.07": [
    "让客服按平时的查找方式核对姓名和电话，不换成管理员视图。验收只写这条资料、这个角色实际能找到什么。",
    "Check name and phone through support’s usual lookup, without switching to an admin view. In acceptance notes, state what that role could find on that test profile."
  ],
  "alex/Q07.09": [
    "把首页找入口和表单提交确认分开记。无权限账号若找不到入口，处理时长再短也没覆盖这类用户。",
    "Record finding the entry point and getting a submission confirmation as separate steps. Faster processing does not cover people who cannot find where to apply."
  ],
  "alex/Q08.01": [
    "恢复后回到原任务，确认还能从中断处继续；只到登录成功就停，不能算这版措辞把人带回去了。",
    "After recovery, return to the original task and check that it can resume where it stopped. A successful sign-in alone does not show that the new instructions get people back on track."
  ],
  "alex/Q08.02": [
    "记下手机上最后一条能照做的指令，以及下一步缺的是链接还是说明。把这个断点给编辑，不用完读统计替它作答。",
    "Note the last instruction you can follow on the phone and whether the next link or explanation is missing. Give the editor that break point; completion stats do not answer it."
  ],
  "alex/Q08.04": [
    "交班时把手机实收时间、点击落点和下午旧积压的状态分开说。新通知准时，也不能证明旧通知都到了。",
    "At handoff, separate the phone’s receipt time, the page the tap opened, and what is known about the earlier backlog. One timely new notification does not establish that the old ones arrived."
  ],
  "alex/Q08.05": [
    "沿着同一个搜索词记下哪个筛选操作让结果变空，以及留下的结果能否真的下载。把断点说清，不凭一次测试推断所有搜索变慢。",
    "Use the same query to record which filter action empties the results and whether any remaining item actually downloads. Report the break point without generalizing one run to all searches."
  ],
  "alex/Q08.07": [
    "交接时间和值班者看到提醒的时间分开记，也确认链接能打开原请求。周末前只报这次演练覆盖的班次，不把提醒发出算成看到了。",
    "Record the handoff time separately from when the on-duty agent saw the reminder, and check that its link opens the original request. Before the weekend, report the shift tested; sent does not mean seen."
  ],
  "alex/Q08.09": [
    "让财务按平时的方式打开压缩件，逐项核对必填小字。哪一项读不出来就报哪一项，上传变快不能抵掉它。",
    "Open the compressed copy the way Finance normally does and check the required small-print fields one by one. Name anything unreadable; faster uploads do not make up for it."
  ],
  "alex/Q09.01": [
    "记下补全在哪一步让人停手、撤销或改道，也看这次小改动能否照常完成。一小时里这一例不代表整个试点。",
    "Note where autocomplete makes the pilot user pause, undo, or change course, and whether the small edit can still be completed normally. One case in an hour does not speak for the pilot."
  ],
  "alex/Q09.02": [
    "记下普通账号点击后的页码，以及那一页能不能核实答案。有引用和引用能用，是两回事。",
    "Record the page a regular account lands on and whether it actually supports the answer. Showing a citation and making it useful are two different things."
  ],
  "alex/Q09.04": [
    "把当前环境中用户操作的结果和测试通过分开记。要是两边不一致，先交代差在哪一步，不用一次通过解释昨天的失败。",
    "Record what happens in the current user workflow separately from the passing test. If they disagree, report the step where they diverge rather than using one pass to explain yesterday’s failure."
  ],
  "alex/Q09.05": [
    "分开记读懂改动、补上下文和确认结果花的时间。给维护者报这一个 PR 的耗时点，不拿评论条数当评审结束的证据。",
    "Separate time spent understanding the change, filling in context, and verifying the result. Report where time went on this PR rather than treating the comment count as evidence that review was done."
  ],
  "alex/Q09.07": [
    "拿新录音对照转写里的关键术语，记下哪些会让读者误解。演示前只报这段新样本，不用旧样片或总体准确率撑过去。",
    "Compare the key terms in the transcript with the fresh recording and flag anything that could mislead the reader. Before the demo, report this new sample without leaning on the old clip or overall accuracy."
  ],
  "alex/Q09.09": [
    "从客服平时打开的页面核对号码是否完整、能否直接辨认。摘要生成成功但回电号码缺失，要单独报。",
    "In the view support normally uses, check that the callback number is complete and easy to read. Report a missing number separately even if the summary generated successfully."
  ],
  "alex/Q10.02": [
    "从西语用户的接收端看答复有没有解决测试问题；只有结单通知就这样记，不从关闭速度推断不用再问。",
    "Check from the Spanish-speaking user’s side whether the reply addresses the test question. If all they get is a closure notice, record that; faster closure does not mean they will not need to ask again."
  ],
  "alex/Q10.04": [
    "先定好目标结果，不告诉参与者点哪里。只记是否独立筛到、在哪一步开始需要提示，不替上一场访谈下结论。",
    "Set the target without telling the participant where to click. Record whether they reach it on their own and where prompts become necessary, without drawing a conclusion about the earlier interview."
  ],
  "alex/Q10.05": [
    "把实际生成的报表和第一处场外帮助都记下；靠别人提醒才走通的步骤，不计作模板自助。",
    "Record the actual report and the first point where outside help was needed. If someone had to supply a hint, do not count that step as self-service."
  ],
  "alex/Q10.09": [
    "看使用者能不能把这次协作和单纯登录区分开。报告两块看板各自能回答哪个问题，不凭一个事件就替全部团队决定留哪块。",
    "Check whether a viewer can distinguish this collaboration from a simple login. Report what question each dashboard can answer; one event is not enough to choose for every team."
  ],
  "alex/Q11.01": [
    "低带宽下逐张核对界面提示和接收端能打开的照片。表单填完不等于照片到了；仍在等待的要单独记。",
    "On the slow connection, compare each photo’s on-screen status with what the receiving end can open. A completed form does not mean the photos arrived; list those still pending separately."
  ],
  "alex/Q11.02": [
    "把第一次走不下去的指令、实际报错和环境条件交给文档维护者。绕过读配置才能继续，就不算入门流程原样通过。",
    "Give the docs maintainer the first instruction that blocks progress, the actual error, and the environment. Working around configuration does not count as following the quickstart as written."
  ],
  "alex/Q11.04": [
    "记下只靠字幕时，哪句让学员不知道下一步怎么做。报给培训团队时，把能打开字幕和能照字幕完成练习分开。",
    "Note which caption leaves the learner unsure what to do next without audio. Tell the training team separately whether captions open and whether they support completing the exercise."
  ],
  "alex/Q11.05": [
    "从前几条结果看版本号或日期是否足以认出最新版；标不清的查询单列，别把点进去了算作找对了。",
    "Check whether the version or date in the top results is enough to identify the latest copy. List queries where it is unclear; a click is not proof the right version was found."
  ],
  "alex/Q11.07": [
    "递补后从候补人一端看通知何时到、是否说清要不要确认。只在排班工具里变成已递补，不等于对方已经知道。",
    "After promotion, check when the waitlisted participant gets the notice and whether it says if they need to confirm. A status change in the scheduling tool does not mean they know."
  ],
  "alex/Q11.09": [
    "把页面显示空闲、预约成功和真的能进入环境分开记。给扩容讨论带上这次的时段和断点，不用一次试预约推断整体容量。",
    "Record displayed availability, a successful booking, and actual access as separate outcomes. Bring the test window and any break point to the capacity discussion, without extrapolating from one booking."
  ],
  "alex/Q12.01": [
    "把字号、页面和点不到的按钮一起报给组件维护者；按钮露出来但打不开编辑，仍是用户路径堵住。",
    "Give the component maintainers the text size, page, and unreachable button. A button that is visible but cannot open the editor still blocks the user."
  ],
  "alex/Q12.02": [
    "记下服务台显示已还的时间，再看普通借用者何时能拿到新预约确认。仍预约不了就报卡在哪一步，不把归还当成已可借。",
    "Note when the desk shows the device as returned and when a regular borrower can get a new booking confirmation. If rebooking is still blocked, report the step rather than equating returned with available."
  ],
  "alex/Q12.04": [
    "把独立完成的步骤和第一次导师提示分开记。这次低风险练习的结果，可以指出还需帮助的地方，不能替正式评审打包票。",
    "Record the steps completed unaided separately from the first mentor prompt. This practice run can show where help is still needed, but it does not certify readiness for a live review."
  ],
  "alex/Q12.05": [
    "记下阻塞实现的是哪个标注、工程师还缺哪项信息。模板填满不等于交接清楚，报告限定在这次打开的设计稿。",
    "Record which annotation blocks implementation and what information the engineer is missing. A filled-in template is not proof of a clear handoff; scope the report to this design."
  ],
  "alex/Q12.07": [
    "不用手机一路走到取件确认；如果只能停在扫码提示，就把无手机路径报成未通过，不从手机用户的结果外推。",
    "Follow the no-phone path through pickup confirmation. If it stops at the scan prompt, report that path as blocked rather than extrapolating from users with phones."
  ],
  "alex/Q12.09": [
    "记下错误标注和选中状态叠在一起时，用户还能不能认出错误位置。报清所测主题和场景，不把代码更清楚概括成两种状态都更清楚。",
    "When the error marker overlaps the selection, check whether the user can still locate the error. Name the theme and scenario tested; more legible code does not mean the two states are easier to tell apart."
  ]
};

export function specificFollowup(role,key){
  const match=/^(\d+):(\d+)$/.exec(key??'');
  const qid=match?`Q${String(Number(match[2])+1).padStart(2,'0')}.${String(Number(match[1])+1).padStart(2,'0')}`:'';
  return specificReplies[`${role}/${qid}`];
}

export function followupFor(role,key){return specificFollowup(role,key)??general[role];}

export const regularPerspective={
  mark:['我先问：这句结论是在哪些条件下得出来的？','My first question: under what conditions did that conclusion hold?'],
  p:['两份摘要出自同一底稿，我只算一份证据。','Two summaries from the same source count as one piece of evidence to me.'],
  leo:['我先看哪条路不能断，再决定动哪一块。','I look for what has to keep running before deciding what to change.'],
  lena:['我想知道谁省了事，谁又多接了一份活。','I want to know who saves work and who ends up doing more.'],
  derek:['下个复核时间能答应，不代表交付日期也能答应。','I can promise the next check-in without promising a delivery date.'],
  alex:['面板亮绿灯时，我还是会去看人能不能把事办完。','Even if the dashboard is green, I still check whether people can finish the task.'],
};
