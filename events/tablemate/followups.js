// These are next-step questions, not claims about work the player already did.
// Specific notes are authored for an option, not inferred from keywords or a random seed.
const general={
  mark:['我会把原判断写窄一点：它在哪些条件下成立，哪项条件一变就得重查？','I’d narrow the claim: under what conditions does it hold, and what change would make us check again?'],
  p:['我会先说清这一步能核实什么、还不能证明什么。换人复核时，只用获准查阅的材料，不多留一份。','I’d separate what this step can verify from what it can’t. Give the next reviewer a way to use authorized material without keeping an extra copy.'],
  leo:['我会再问一句：不管这一步结果如何，哪条路不能断？如果要改，先找一处能单独动的。','One more question: whatever this step finds, what has to keep working? If something needs to change, start with a piece you can change on its own.'],
  lena:['我会把账再拆一下：谁得到好处，谁得多做一步？什么结果会让我改主意？','I’d split the bill: who benefits, and who has to do more? What result would change my mind?'],
  derek:['我会在交给别人前划条线：哪句现在可以让人照着办，哪句还得等核验？','Before handing this over, I’d draw a line: what can someone act on now, and what still needs checking?'],
  alex:['我会把看到的结果限在这条路径和这段时间。没走过的地方，先别算正常。','I’d report the result only for the path and time checked. Don’t mark a route as working if no one tried it.'],
};

// Qvv.ss refers to a fixed variant and slot, not the shuffled display order.
const specific={
  'mark/Q01.05':['同一台机器、同一套参数，才知道冷启动差在版本还是环境。老机器以外的情况先不下结论。','Match the machine and build settings so the cold-start comparison isolates the version. Leave other machines out of that conclusion.'],
  'mark/Q12.02':['先把「归还」拆开：收回、检查完、重新可借。如果新旧流程用的是不同一步，旧结论就不能直接套过去。','Split “returned” into received, inspected, and available again. If the systems mean different steps, the old conclusion doesn’t carry over.'],
  'p/Q09.06':['交班说明记位置和权限就好。复核记录要能单独核对，别把原分数的副本算成第二份证据。','For handoff, point to the records and their access rules. Make sure the separate review can be checked on its own; a copy of the scores isn’t a second source.'],
  'p/Q09.07':['先别让复核者看到输出。把听不清的词标出来，别用词表替听到的内容补答案。','Keep the output out of the reviewer’s sight first. Mark what they couldn’t hear rather than filling the gaps from the glossary.'],
  'p/Q11.04':['同一时点对音轨和字幕；两边都有问题也可以。别急着选一个原因。','Compare the audio and captions at the same timecode. Both can be wrong; you don’t have to pick one cause yet.'],
  'p/Q11.09':['没有预订不等于没人用。两边先对齐同一个环境、同一段时间，再看使用记录能否独立说明当时的占用。','No booking doesn’t mean no use. Match the environment and time window first, then check whether the usage records can establish occupancy on their own.'],
  'p/Q12.03':['顺着同一个批次去查两端。如果接收方只是抄了执行日志，就明说这批还没有独立复核。','Trace the same batch on both sides. If the receiving team only copied the run log, say that the batch hasn’t been independently verified.'],
  'leo/Q01.01':['这里先保的是旧调用，不是先做回退。可以改新接口，但得看旧路径还能不能独立按原约定运行。','Start by protecting existing callers, not rehearsing rollback. The new API can change if the old path can still honor its contract on its own.'],
  'leo/Q02.08':['先把脚本真正依赖的输出字段列出来。能把新旧接口分开维护，才不必让调用方跟着一起换。','List the fields scripts actually depend on. If you can maintain the old and new interfaces separately, callers don’t all have to migrate at once.'],
  'leo/Q05.07':['只撤朗读顺序，不动整版。验收时别只听顺序变没变，要走完一项设置看看。','Undo only the reading-order change. Don’t just listen for the old order; try completing a settings task.'],
  'lena/Q02.05':['先分清双写保住的是什么。补写要是长期落在值班的人身上，这笔成本也得算进去。','Start with what dual writes protect. If on-call will keep owning the repairs, put that maintenance in the cost column.'],
  'lena/Q05.04':['有的人多点两下，有的人付不了款。两种代价不能排在同一格里。','A couple of extra taps and being unable to pay aren’t the same cost. Don’t put them in the same row.'],
  'lena/Q07.05':['别只算交班前省的几分钟。省下的活如果全落到下一班，这不是省了，是挪了。','Don’t just count the minutes saved before handoff. If the next shift does all that work, we moved it; we didn’t save it.'],
  'lena/Q07.08':['别急着重做插件。会计要的是能核对的账，实时同步值不值得养，要看这件事是否非它不可。','Don’t rebuild the plugin yet. Accounting needs records it can reconcile; maintain live sync only if that work actually depends on it.'],
  'lena/Q10.01':['慢一点和必须请人代填不是同一件事。先修会让键盘用户失去独立办理能力的地方。','Taking longer and having to ask someone else to file aren’t the same. Fix the barrier that stops keyboard users from completing the form on their own.'],
  'lena/Q10.09':['先定看板要支持哪个决定。如果单靠登录数会把需要支持的团队排除掉，就别拿维护便宜当成充分理由。','Decide what the dashboard must help people decide. If sign-ins alone would hide teams that need support, lower maintenance cost isn’t a sufficient reason to keep it.'],
  'lena/Q12.09':['保住看得清代码的改善，再给错误标注一个不用猜的形状。别让一组人为另一组的可读性多付一遍返工。','Keep the readability gain, then give the error marker a shape people won’t have to guess at. One group shouldn’t pay for another group’s readability in rework.'],
  'derek/Q01.06':['没收到签字，就先写清发布停在哪一步。把放行条件和下次复核时间分开。','If sign-off is missing, state where the release stops. Keep the release condition separate from the next review time.'],
  'derek/Q05.06':['把状态写到每一页。账单页没复核，就别用其他页面的通过替它签字。','Track release status page by page. Don’t let approval elsewhere stand in for a billing page that hasn’t been reviewed.'],
  'derek/Q06.02':['能保证的是下一次回报，不是修好日期。先让新人知道哪些步骤还能做。','The next update is something you can promise. A fix date isn’t. Tell new hires which steps they can still do.'],
  'derek/Q09.07':['演示过哪种语言、哪些术语，就把承诺写到那儿。没跑的语言不要跟着算通过。','Limit the promise to the language and terms the demo test covers. Don’t mark untested languages as passed.'],
  'alex/Q01.07':['时间从入队量到结果可见，两头都数。预发这一轮的读数，别替真实高峰作保。','Time the full trip from enqueue to a visible result. One staging run doesn’t vouch for production at peak.'],
  'alex/Q02.01':['重开后先看人眼能看到的草稿；如果还没同步，别把本地出现和对端收到混成同一个结果。','Check the draft people actually see after reopening. If sync is still pending, don’t confuse what’s visible locally with what reached the other end.'],
  'alex/Q10.07':['首场对上不代表每一场都对。下一场也看参与者的日历和门牌屏，不只看后台写入成功。','A correct first occurrence doesn’t guarantee the rest. Check a later one on the attendee calendar and the room display too. A successful write isn’t enough.'],
};

export function followupFor(role,key){
  const match=/^(\d+):(\d+)$/.exec(key??'');
  const qid=match?`Q${String(Number(match[2])+1).padStart(2,'0')}.${String(Number(match[1])+1).padStart(2,'0')}`:'';
  return specific[`${role}/${qid}`]??general[role];
}
