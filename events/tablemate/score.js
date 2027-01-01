import { roles } from './data.js?v=copy1';
import { rounds } from './questions.js?v=copy1';
import { followupFor, specificFollowup } from './followups.js?v=copy1';
export function cardShort(role){return role.short;}
const questions = rounds[0].map((question,i)=>({...question,key:`${i}:0`}));
function shuffle(items, rng) {
  const copy = [...items];
  for (let i=copy.length-1;i>0;i--) {
    const j=Math.floor(rng()*(i+1));
    [copy[i],copy[j]]=[copy[j],copy[i]];
  }
  return copy;
}

// One scenario per slot. Each slot's four roles stay the same across all variants.
export function deal(previous=[], rng=Math.random) {
  const history=[];
  const variants=rounds[0].map((_,i)=>{
    const used=Array.isArray(previous[i])?[...new Set(previous[i].filter(n=>Number.isInteger(n)&&n>=0&&n<rounds.length))]:[];
    const all=rounds.map((_,j)=>j);
    const available=used.length===rounds.length?all.filter(j=>j!==used.at(-1)):all.filter(j=>!used.includes(j));
    const picked=available[Math.floor(rng()*available.length)];
    history.push([...(used.length===rounds.length?[]:used),picked]);
    return picked;
  });
  const deck=shuffle(variants.map((j,i)=>{
    const question=rounds[j][i];
    return {...question, options:shuffle(question.options,rng), key:`${i}:${j}`};
  }),rng);
  return {deck,variants,history};
}

// Each role has the same number of appearances in the bank. Counts are choices,
// not probabilities or percentages of a person's ability.
export function score(answers, deck=questions) {
  if (!Array.isArray(answers) || answers.length !== deck.length) throw new Error('Incomplete answers');
  const counts = Object.fromEntries(roles.map(({id}) => [id, 0]));
  const picks = deck.map(({options}, i) => {
    const n = answers[i];
    if (!Number.isInteger(n) || !options[n]) throw new Error('Invalid answer');
    const choice = options[n];
    counts[choice.role]++;
    return {...choice, questionKey:deck[i].key, questionKind:deck[i].kind};
  });
  const ranking = [...roles].sort((a, b) => counts[b.id] - counts[a.id]);
  const leaders = ranking.filter(r => counts[r.id] === counts[ranking[0].id]);
  const closest = leaders.length === 1 && counts[ranking[1].id] === counts[leaders[0].id] - 1
    ? ranking.slice(1).filter(r => counts[r.id] === counts[ranking[1].id]) : [];
  return {counts, picks, ranking, leaders, closest};
}

export function anchoredVoice(role,result){
  const matching=result.picks.filter(p=>p.role===role.id);
  const first=matching.find(p=>specificFollowup(role.id,p.questionKey)) ?? matching[0];
  if(!first)return null;
  return {choice:first.text,reaction:followupFor(role.id,first.questionKey),specific:Boolean(specificFollowup(role.id,first.questionKey))};
}

export function point(index, value, cx, cy, radius) {
  const a = index * Math.PI / 3 - Math.PI / 2;
  return [cx + Math.cos(a) * value * radius, cy + Math.sin(a) * value * radius];
}
