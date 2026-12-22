// Gregorian month/day of Chinese New Year, indexed from 1901.
// Reference: https://www.hko.gov.hk/en/gts/time/calendar/conversion.htm
const newYears = `
0219 0208 0129 0216 0204 0125 0213 0202 0122 0210
0130 0218 0206 0126 0214 0203 0123 0211 0201 0220
0208 0128 0216 0205 0124 0213 0202 0123 0210 0130
0217 0206 0126 0214 0204 0124 0211 0131 0219 0208
0127 0215 0205 0125 0213 0202 0122 0210 0129 0217
0206 0127 0214 0203 0124 0212 0131 0218 0208 0128
0215 0205 0125 0213 0202 0121 0209 0130 0217 0206
0127 0215 0203 0123 0211 0131 0218 0207 0128 0216
0205 0125 0213 0202 0220 0209 0129 0217 0206 0127
0215 0204 0123 0210 0131 0219 0207 0128 0216 0205
0124 0212 0201 0122 0209 0129 0218 0207 0126 0214
0203 0123 0210 0131 0219 0208 0128 0216 0205 0125
0212 0201 0122 0210 0129 0217 0206`.trim().split(/\s+/).map(Number);

export const animals = [
  ['rat','Rat','鼠','In zodiac folklore, the Rat is quick-witted and resourceful, the first animal to reach the finish in a familiar telling of the zodiac race.','May a small idea open a big door.','愿巧思开新路。',['Make a little space to try the idea you keep filing away.','Share a useful discovery with someone who could use it.','Enjoy a good surprise close to home.']],
  ['ox','Ox','牛','The Ox is associated with patience and steady effort: the kind of strength that doesn’t need to announce itself.','May the things you tend take root.','愿耕耘终有收获。',['Let a steady rhythm carry the work that matters.','Make time for the people who have quietly shown up for you.','Leave a little room to rest after a job well done.']],
  ['tiger','Tiger','虎','The Tiger stands for courage and vitality. Tiger imagery is also used as a symbol of protection in Chinese folk art.','May courage bring you somewhere good.','愿勇气带你走向好地方。',['Take a first step toward something worth the nerves.','Stand beside a friend who’s trying something new.','Put a little adventure on an otherwise ordinary day.']],
  ['rabbit','Rabbit','兔','The Rabbit is often linked to gentleness and sensitivity. It also has a well-known cousin in folklore: the Jade Rabbit on the moon.','May quiet days bring you bright things.','愿静日也有光。',['Choose one small project you can tend at your own pace.','Make a place at the table for a quiet conversation.','Let an ordinary evening become something you look forward to.']],
  ['dragon','Dragon','龙','The Dragon is an auspicious figure in Chinese tradition, associated with strength and vitality. Stories often link it with water and rain.','May a bold idea find good company.','愿壮志遇良伴。',['Give a big idea a small, practical starting point.','Invite someone to build with you before the plan is perfect.','Celebrate what has already grown, not only what comes next.']],
  ['snake','Snake','蛇','The Snake is often associated with insight and patience: a reminder that there is value in looking closely before moving.','May clear thought lead to good changes.','愿静思迎来新变。',['Give a tricky decision the time it needs.','Tell someone what their advice helped you notice.','Let go of an old habit that no longer fits.']],
  ['horse','Horse','马','The Horse evokes energy, movement and independence. In festive greetings, a horse can also be a wish for a good beginning.','May the road ahead feel like yours.','愿前路自在开阔。',['Put your energy into the next useful mile.','Ask someone to come along for part of the journey.','Make time for a road you’ve never taken.']],
  ['goat','Goat','羊','The Goat is associated with gentleness, harmony and creativity. 2027 brings your animal back around in the twelve-year cycle.','May good company find you, and may the things you care about have room to grow.','愿新岁有知己，心中所念，慢慢长成。',['Pick up a small creative plan you set aside.','Invite someone you’ve missed to sit down for a coffee.','Keep a little time for moving at your own pace.']],
  ['monkey','Monkey','猴','The Monkey is associated with curiosity, play and quick thinking. It brings a taste for finding another way to do things.','May curiosity make the year a little brighter.','愿好奇心点亮新年。',['Try a playful first draft before settling on a solution.','Trade stories with someone who sees things differently.','Make something for the pleasure of making it.']],
  ['rooster','Rooster','鸡','The Rooster calls in the dawn. In zodiac folklore it is often linked with confidence, diligence and a readiness to begin.','May each new dawn bring a clear start.','愿每个清晨都有好开端。',['Name one thing you’re proud to do well and give it room.','Speak up when there’s something kind worth saying.','Make a morning ritual that feels like your own.']],
  ['dog','Dog','狗','The Dog is associated with loyalty and friendship: a companion for the long walk, not just the easy stretch.','May good friends make the miles feel short.','愿一路有良友相伴。',['Back a project whose purpose you can believe in.','Send a note to someone whose reliability you treasure.','Take an unhurried walk with good company.']],
  ['pig','Pig','猪','The Pig is associated with abundance and generosity. Think of a good meal with enough for an unexpected guest.','May there be plenty, and someone to share it with.','愿丰足常在，好事有人分享。',['Build something useful enough to share.','Set an extra place at a meal when you can.','Enjoy the simple pleasures you already have.']],
].map(([key,name,han,description,wish,cn,wishes]) => ({key,name,han,description,wish,cn,wishes}));

export function daysInMonth(year, month) {
  if (!Number.isInteger(year) || !Number.isInteger(month) || month < 1 || month > 12) return 0;
  if (month === 2) return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? 29 : 28;
  return [4, 6, 9, 11].includes(month) ? 30 : 31;
}

export function zodiacFor(year, month, day) {
  if (!Number.isInteger(day) || year < 1901 || year > 2027 || day < 1 || day > daysInMonth(year, month)) return null;
  const newYear = newYears[year - 1901];
  const previousYear = month * 100 + day < newYear;
  const zodiacYear = year - Number(previousYear);
  const index = ((zodiacYear - 2020) % 12 + 12) % 12;
  return {animal: animals[index], zodiacYear, newYear, previousYear};
}
