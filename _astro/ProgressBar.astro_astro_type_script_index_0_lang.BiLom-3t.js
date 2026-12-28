const r=document.getElementById("progress-bar"),o=()=>{const s=window.scrollY,e=document.body.scrollHeight-window.innerHeight,t=s/e*100;r.style.width=t+"%"};window.addEventListener("scroll",o);o();
