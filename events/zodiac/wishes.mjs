// Authored alternatives. Each card wish is translated as a pair, never mixed.
const cards = {
  rat:[['May your next good idea come at just the right moment.','愿好点子来得正是时候。'],['May a little ingenuity take you somewhere unexpected.','愿一点巧思，带你遇见意外的好风景。']],
  ox:[['May steady steps carry you farther than you imagined.','愿步步踏实，走到比想象更远的地方。'],['May the year bring you good work and well-earned rest.','愿新岁有事可做，也有闲可享。']],
  tiger:[['May the leap you’ve been weighing land you somewhere good.','愿你鼓起勇气的一跃，落在好地方。'],['May you find a good reason to be brave.','愿你遇见值得勇敢的事。']],
  rabbit:[['May you find a quiet corner and a reason to stay awhile.','愿你找到一个安静角落，安心坐上片刻。'],['May the gentlest days be the ones you remember.','愿最温柔的日子，留在你的记忆里。']],
  dragon:[['May what you dare to imagine take shape this year.','愿今年，你敢想的事渐渐成形。'],['May you make something bigger than you could have made alone.','愿你与同路人一起，做成独自做不到的好事。']],
  snake:[['May a little patience show you what haste would miss.','愿多一点耐心，看见匆忙里错过的好事。'],['May you know when to pause and when to begin again.','愿你知道何时歇一歇，何时再出发。']],
  horse:[['May a road you didn’t plan on turn out to be a good one.','愿一条不在计划里的路，带你去个好地方。'],['May the miles ahead bring good stories and good company.','愿前路有好故事，也有好伙伴。']],
  goat:[['May something you love find room to flourish this year.','愿你热爱的事，在本命年有地方生长。'],['May your zodiac year bring warm tables and bright beginnings.','愿本命年饭桌常暖，新事有好开头。']],
  monkey:[['May the year leave room for a delightful detour.','愿新岁留一点空，给有趣的岔路。'],['May your curiosity lead you to good surprises.','愿好奇带你遇见好惊喜。']],
  rooster:[['May good mornings give way to even better days.','愿清晨有喜，往后的时光更好。'],['May you wake up to work worth doing and people worth calling.','愿醒来有值得做的事，也有想问候的人。']],
  dog:[['May a good friend be close when you have news to share.','愿有好消息时，好朋友就在身边。'],['May the kindness you give find its way back to you.','愿你给出的善意，也能回到你身旁。']],
  pig:[['May your table be full and your evenings unhurried.','愿桌上丰盛，晚间从容。'],['May good things arrive in portions big enough to share.','愿好事多一点，够与你在意的人分享。']],
};

const moreCards = {
  rat:[['May you spot a little opening where others see a wall.','愿你在别人以为没路的地方，看见一扇小门。'],['May you find a use for something everyone else forgot.','愿你让一件被遗忘的东西重新派上用场。']],
  ox:[['May the work you do quietly bear fruit in its own time.','愿你默默做的事，到时候自有收获。'],['May you have good soil, patient hands, and time to rest.','愿你有好土可耕，有耐心，也有时间歇息。']],
  tiger:[['May you speak up when a good thing needs defending.','愿你在好事需要维护时，敢于开口。'],['May the first step be easier than the waiting.','愿迈出第一步，比一直等着更轻松。']],
  rabbit:[['May the coming year be kind to your quiet hopes.','愿新的一年善待你那些没说出口的愿望。'],['May you have a safe place to land on busy days.','愿再忙的日子里，你也有个安心落脚的地方。']],
  dragon:[['May the thing you once dreamed of become everyday practice.','愿你曾经梦想的事，慢慢变成每天都能做的事。'],['May your boldest plan find one small place to begin.','愿你最大胆的计划，也能找到一个小小的起点。']],
  snake:[['May the answers come without having to chase them.','愿有些答案不必追赶，也会自己到来。'],['May you leave behind what no longer fits.','愿你放下不再适合自己的东西。']],
  horse:[['May you have somewhere good to go and time to get there.','愿你有好地方可去，也有时间慢慢抵达。'],['May you know which road to take and when to stop for tea.','愿你知道该走哪条路，也知道何时停下来喝杯茶。']],
  goat:[['May your zodiac year bring a door that opens and a place to stay.','愿本命年有新门向你敞开，也有旧桌等你回来。'],['May your zodiac year bring good company and time to make things.','愿本命年有人作伴，也有时间做喜欢的东西。']],
  monkey:[['May a good question lead you somewhere new.','愿一个好问题带你去个新地方。'],['May you be surprised by what you can make for fun.','愿你随手做来取乐的东西，给自己一个惊喜。']],
  rooster:[['May the first light find you looking forward to the day.','愿天刚亮时，你已对这一天有一点期待。'],['May a small morning habit make the year feel more your own.','愿清晨的一个小习惯，让这一年过得更像自己。']],
  dog:[['May someone keep a promise that matters to you.','愿有人记得并兑现那个对你重要的承诺。'],['May you be as well cared for as the people you look after.','愿你也能像你照顾的人一样，被好好照顾。']],
  pig:[['May there always be one more chair at your table.','愿你的饭桌边，总能再添一把椅子。'],['May the year bring food worth lingering over and news worth sharing.','愿新岁有舍不得匆匆吃完的饭，也有想告诉别人的好消息。']],
};

const shared = [
  ['Give a neglected idea one quiet afternoon.', 'Find someone who enjoys the same kind of work, and compare notes.', 'Make a small thing that solves a real annoyance.', 'Finish something small before making the next grand plan.', 'Find a way to make the work a little more fun.', 'Keep the first draft rough enough to learn from.', 'Let a useful side project surprise you.'],
  ['Bring someone a coffee without waiting for an occasion.', 'Make a plan to see the friend you always mean to call.', 'Tell someone which small thing they did made a difference.', 'Spend an evening with people you don’t have to impress.', 'Send a friend something that made you think of them.', 'Trade a useful tip for a good story.', 'Welcome someone new to a table you know well.'],
  ['Keep one evening free of plans, just to see where it goes.', 'Take the slower route home once in a while.', 'Make a little ritual out of something you already enjoy.', 'Take a photo of somewhere ordinary that feels like home.', 'Set aside some daylight for a walk with no errands attached.', 'Have something small to look forward to on a weekday.', 'Make yourself a proper meal on a day that calls for it.'],
];

export const wishThemes = [['Work & Ideas','工作与灵感'], ['Friends & Connections','朋友与人际关系'], ['Everyday Life','日常生活']];
const sharedCn = [
  ['留一个安静的下午，给搁了很久的点子。','找个喜欢同一件事的人，聊聊各自的心得。','做个小东西，解决一个真烦恼。','先完成一件小事，再想下一份大计划。','试着让手头的事变得有趣一点。','初稿不必完美，留些边做边学的余地。','愿一件顺手做的小事给你惊喜。'],
  ['不用等什么特别日子，给人带杯咖啡吧。','约那个一直想联系的朋友见一面。','告诉对方，哪一件小事曾帮了你。','和不必费心讨好的人共度一个晚上。','把那个让你想起朋友的东西发给对方。','拿一个实用小窍门，换一个好故事。','在熟悉的桌边，给新朋友留个座位。'],
  ['留一个没安排的晚上，看看会遇见什么。','偶尔走一条慢一点的路回家。','把一件喜欢的小事变成自己的日常仪式。','给一个平常却让你安心的地方拍张照。','趁天亮散个步，不为办任何事。','给平常的工作日留一点小盼头。','挑一天，好好给自己做一顿饭。'],
];
const moreShared = [
  [
    ['Turn a recurring frustration into a better habit.','把反复遇到的烦恼，变成一个更好的习惯。'],
    ['Ask a good question before offering a quick answer.','先问一个好问题，再给答案也不迟。'],
    ['Share something useful you wish you’d known earlier.','把那件希望自己早点知道的事分享出去。'],
    ['Keep a note of what went well and why.','记下哪件事做得顺，还有为什么。'],
    ['Leave an hour between the task and the final edit.','做完先放一小时，回来再改最后一遍。'],
    ['Set a tidy stopping point for a big task.','给一件大事找个可以安心停手的节点。'],
    ['Spend more time on the part only you can do.','把更多时间留给只有你能做的那部分。'],
    ['Let someone see what you’re making before it’s finished.','东西还没做完，也可以先给人看看。'],
    ['Protect your best hour from small errands.','把状态最好的一小时留给重要的事。'],
    ['Make a useful thing easier for the next person to find.','把有用的东西放到下一个人容易找到的地方。'],
  ],
  [
    ['Tell a friend the good news while it’s still fresh.','好消息刚到，就找个朋友说说。'],
    ['Keep a regular date with someone whose company you miss.','和想念的人约个固定见面的日子。'],
    ['Ask what someone is looking forward to.','问问对方最近有什么期待。'],
    ['Thank someone for telling you the truth kindly.','谢谢那个用善意告诉你实话的人。'],
    ['Bring a story to the table, not just an update.','下次见面，讲个故事，不只汇报近况。'],
    ['Pass along a book to the person it made you think of.','把那本书送给你读着就想起的人。'],
    ['Ask for help before a small problem becomes a large one.','趁麻烦还小，早点开口请人帮忙。'],
    ['Give a friend time to finish a hard story.','朋友讲到难开口的地方，就等他慢慢说完。'],
    ['Let a short thank-you note do more than a perfect speech.','写张简短的感谢便条，不用等漂亮话。'],
    ['Make a new memory with someone from an old chapter.','和老朋友再一起做一件新鲜事。'],
  ],
  [
    ['Open a window before opening your messages.','先开窗透气，再打开消息。'],
    ['Find one place nearby where the seasons are easy to notice.','在家附近找个看得见四季变化的地方。'],
    ['Get the good cup out on an ordinary morning.','平常的清晨，也用一次你最喜欢的杯子。'],
    ['Save a little of Sunday for doing nothing.','周日留一点时间，什么都不做。'],
    ['Eat something in season while it’s still at its best.','趁当季最好吃的时候，尝尝时令的东西。'],
    ['Finish a song before reaching for your phone.','听完一首歌，再伸手拿手机。'],
    ['Spend ten minutes outside without keeping score.','出门待十分钟，不用记步数。'],
    ['Keep the things you like using within easy reach.','把常用又喜欢的东西放在顺手的地方。'],
    ['Go to bed with one good thing to remember.','带着今天一件值得记住的好事入睡。'],
    ['Let a rainy day change your plans for the better.','让一场雨把今天的计划改得更有意思。'],
  ],
];
const signCn = {
  rat:['给那个一再搁置的点子留一点试验的时间。','把一个有用的新发现分享给需要的人。','愿家附近就有一件出乎意料的好事。'],
  ox:['用平稳的步调，做好真正重要的事。','给那些默默支持你的人留点时间。','做好一件事之后，记得好好歇一歇。'],
  tiger:['朝那件值得紧张的事迈出第一步。','陪在那个正试新事物的朋友身边。','给一个普通的日子安排点小冒险。'],
  rabbit:['选一件能按自己的节奏慢慢做的小事。','在桌边留个位置，好好聊一聊。','让一个平凡的晚上变得值得期待。'],
  dragon:['给一个大点子找个小而可行的起点。','不必等计划完美，就可以请人一起动手。','庆祝已经长成的事，不只惦记下一步。'],
  snake:['给一个难做的决定多一点时间。','告诉对方，那条建议让你看见了什么。','放下一个已经不适合自己的旧习惯。'],
  horse:['把力气用在眼前值得走的一程。','约一个人同行一段。','留点时间，走一条从未走过的路。'],
  goat:['捡起那个被你搁置的小创作。','约一个惦记了很久的人喝杯咖啡。','留一点时间，按自己的步子过。'],
  monkey:['先写个好玩的初稿，再决定怎么做。','和看法不同的人交换一个故事。','就为了开心，亲手做点什么。'],
  rooster:['想想哪件事你做得好，给它多留些时间。','有一句善意的话值得说，就说出来。','给清晨留一个属于自己的小习惯。'],
  dog:['支持一件你认同其意义的事。','给那位一直很可靠的人捎个问候。','和喜欢的人慢慢走一段路。'],
  pig:['做一件有用、也能和人分享的东西。','方便的时候，吃饭多留一个座位。','享受那些已经拥有的简单快乐。'],
};

export function drawWishes(animal, previous, random = Math.random) {
  function pick(choices, exclude, key = value => value) {
    const eligible = choices.filter(value => key(value) !== exclude);
    return eligible[Math.floor(random() * eligible.length)];
  }
  const [wish, cn] = pick([[animal.wish, animal.cn], ...cards[animal.key], ...moreCards[animal.key]], previous?.wish, pair => pair[0]);
  const pairs = shared.map((pool, i) => pick([[animal.wishes[i], signCn[animal.key][i]], ...pool.map((en, j) => [en, sharedCn[i][j]]), ...moreShared[i]], previous?.wishes[i], pair => pair[0]));
  return {...animal, wish, cn, wishes: pairs.map(([en]) => en), wishesCn: pairs.map(([, zh]) => zh)};
}
