// A small, honest demo: pick a job, watch the steps run, then you make the last call
(()=>{
const $=i=>document.getElementById(i),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const J=[
["Book patients","A clinic front desk","Booking agent","Example",["A patient writes at 23:40: \u201cCan I come tomorrow?\u201d","Finds the patient and the last visit","Checks which slots are free tomorrow","Writes a reply offering 10:20 or 12:00"],"Send this reply?","Send reply","Reply sent. The slot is held until the patient answers."],
["Write visit notes","MediAssist, for doctors","Visit note agent","Building now",["The visit recording ends","Turns English, Urdu or Punjabi speech into text","Drafts the note and matches the medicine names","Prepares the prescription PDF"],"Is this note correct?","Approve note","Approved. The prescription goes out by email."],
["Follow up orders","An online store","Order agent","Example",["A new order comes in with no house number","Finds the customer\u2019s earlier orders","Sees the address is still unclear","Writes a short message asking for it"],"Send this message?","Send message","Message sent. The order waits until the address is complete."],
["Collect fees","A school office","Fees agent","Example",["It\u2019s the 5th, the day fees are due","Finds which families haven\u2019t paid","Leaves out anyone on a payment plan","Writes a polite reminder for each family"],"Send these reminders?","Send reminders","Reminders sent. The office sees who replied."],
["Answer reviews","A restaurant","Review agent","Example",["A new two-star review: \u201cFood was cold\u201d","Looks up the order and the delivery time","Marks it for the manager to see","Drafts an apology with an offer to fix it"],"Post this answer?","Post answer","Answer posted. The manager has the details."]];
const jobs=$("agj"),run=$("agr"),st=run.querySelector("ol"),ask=run.querySelector(".ask"),btn=$("ago"),again=$("agn"),done=run.querySelector(".fin");let T=[],cur=0,seen=false;
jobs.innerHTML=J.map((j,i)=>`<button type="button" data-i="${i}" aria-pressed="${!i}"><b>${j[0]}</b><span>${j[1]}</span></button>`).join("");
const play=i=>{T.forEach(clearTimeout);T=[];cur=i;const j=J[i];[...jobs.children].forEach((b,k)=>b.setAttribute("aria-pressed",k===i));
 $("agt").textContent=j[2];const tg=$("agg");tg.textContent=j[3];tg.classList.toggle("now",j[3]!=="Example");
 st.innerHTML=j[4].map(t=>`<li>${t}</li>`).join("");ask.classList.remove("on");done.classList.remove("on");ask.querySelector("p").textContent=j[5];btn.textContent=j[6];btn.disabled=true;done.querySelector("p").textContent=j[7];
 const L=[...st.children],gap=calm?0:850;L.forEach((l,k)=>{T.push(setTimeout(()=>{l.className="run1"},k*gap+(calm?0:250)));T.push(setTimeout(()=>{l.className="fin1"},(k+1)*gap+(calm?0:150)))});
 T.push(setTimeout(()=>{ask.classList.add("on");btn.disabled=false},L.length*gap+(calm?0:400)))};
jobs.addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(b)play(+b.dataset.i)});
btn.addEventListener("click",()=>{ask.classList.remove("on");btn.disabled=true;done.classList.add("on");again.focus({preventScroll:true})});again.addEventListener("click",()=>play(cur));
play(0);T.forEach(clearTimeout);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting&&!seen){seen=true;o.disconnect();play(cur)}},{threshold:.4}).observe(run);
})();
