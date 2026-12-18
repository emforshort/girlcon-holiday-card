{
const alts=[
  "GirlCon 2026 organizing team in matching shirts in front of the GirlCon 2026 banner",
  "Organizers chatting with a sponsor at the merch table",
  "Speakers sharing their stories on a panel",
  "A one-on-one mentorship conversation by the window",
  "Attendees listening to the opening keynote",
  "Attendees listening during a session",
  "Group photo of attendees, organizers and RSM hosts"
];
const n=alts.length,track=document.getElementById('track'),dots=document.getElementById('dots'),count=document.getElementById('count');
track.innerHTML=alts.map((a,i)=>`<figure><img src="images/photo${i+1}.jpg" alt="${a}" ${i?'loading="lazy"':''} draggable="false"></figure>`).join('');
dots.innerHTML=alts.map((a,i)=>`<button type="button" role="tab" aria-label="Photo ${i+1} of ${n}" aria-current="${i===0}"></button>`).join('');
let cur=0;
const go=i=>{i=(i+n)%n;track.scrollTo({left:i*track.clientWidth})};
const mark=i=>{cur=i;[...dots.children].forEach((d,j)=>d.setAttribute('aria-current',j===i));count.textContent=`${i+1} / ${n}`};
track.addEventListener('scroll',()=>{const i=Math.round(track.scrollLeft/track.clientWidth);if(i!==cur)mark(i)},{passive:true});
dots.addEventListener('click',e=>{const b=e.target.closest('button');if(b)go([...dots.children].indexOf(b))});
document.getElementById('prev').onclick=()=>go(cur-1);
document.getElementById('next').onclick=()=>go(cur+1);
addEventListener('keydown',e=>{if(!card.classList.contains('show'))return;if(e.key==='ArrowLeft'){e.preventDefault();go(cur-1)}if(e.key==='ArrowRight'){e.preventDefault();go(cur+1)}});
addEventListener('resize',()=>track.scrollTo({left:cur*track.clientWidth,behavior:'instant'}));

const intro=document.getElementById('intro'),card=document.getElementById('card');
for(let k=0;k<18;k++){const f=document.createElement('span');f.className='flake';f.textContent=k%3?'❄':'✦';f.style.left=Math.random()*100+'%';f.style.animationDuration=7+Math.random()*7+'s';f.style.animationDelay=-Math.random()*12+'s';f.style.fontSize=12+Math.random()*16+'px';intro.appendChild(f)}
let opened=false;
const open=()=>{if(opened)return;opened=true;intro.classList.add('gone');card.removeAttribute('aria-hidden');requestAnimationFrame(()=>card.classList.add('show'));setTimeout(()=>track.focus({preventScroll:true}),900)};
document.getElementById('open').onclick=open;
setTimeout(open,60000);
}
