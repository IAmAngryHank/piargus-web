const events=[
["The court list was right. Fifteen minutes ago.","The list went out at 05:00. At 05:15, someone on it moved from B3 to C1. Who tells the deputy heading to the old cell?",
"Argus is built so the court list on your connected handheld updates to C1 as soon as staff record the move. You go straight to the right housing unit.",
"You can see the new location on the same court list your deputies use and coordinate the pull with C1.",
"You can trace the housing change and the court movement in one record when you review a delayed departure."],
["You just saw him at breakfast.","During meal service, the deputy checks on the person and records the contact. Does that observation count toward the next welfare check?",
"When your observation meets agency requirements, the contact can count as a welfare check. A wristband scan alone only identifies the person.",
"You can distinguish a qualifying observation from a meal delivery and see whose checks are still due.",
"You can review which contacts fulfilled a check and where an obligation was missed. A later observation doesn’t erase the delay."],
["He left the unit. Who has him now?","The housing count is right, but a person on the court list is outside the building. Who accepted custody?",
"You can check the recorded handoff to the transport officer before calling around to locate the person.",
"You can see who left the unit, who received them and which transfers still need confirmation.",
"You can distinguish people in custody from those physically in the building and review the chain of responsibility for an off-site trip."],
["What’s still open at shift change?","Court is over. One person has yet to return. How does the incoming watch know who’s responsible for the follow-up?",
"You can pick up the open assignment and see the last recorded contact without waiting to find the outgoing deputy.",
"The passdown is built to bring outstanding movements and approaching obligations together so you can brief the next watch.",
"You can review what was handed over and distinguish the commander’s notes from events drawn from the custody record."]];
let eventIndex=0,role=0;
const q=s=>document.querySelector(s), times=[...document.querySelectorAll('.timeline button')],roles=[...document.querySelectorAll('.roles button')];
function render(){
 times.forEach((t,i)=>t.setAttribute('aria-pressed',i===eventIndex));
 roles.forEach((t,i)=>t.setAttribute('aria-pressed',i===role));
 const e=events[eventIndex];q('#question').textContent=e[0];q('#problem').textContent=e[1];q('#answer').textContent=e[2+role];
 q('#next').firstChild.nodeValue=eventIndex===3?'Restart shift ':'Next event ';
}
times.forEach((t,i)=>t.onclick=()=>{eventIndex=i;render()});
roles.forEach((t,i)=>t.onclick=()=>{role=i;render()});
q('#next').onclick=()=>{eventIndex=(eventIndex+1)%4;render();if(innerWidth<800)q('.timeline').scrollIntoView()};
function menu(on){q('#menu').setAttribute('aria-expanded',on);q('#menu').textContent=on?'Close ×':'Menu ☰';q('nav').classList.toggle('visible',on)}
q('#menu').onclick=()=>menu(!q('nav').classList.contains('visible'));q('header').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&q('nav').classList.contains('visible')){menu(false);q('#menu').focus()}});
render();
