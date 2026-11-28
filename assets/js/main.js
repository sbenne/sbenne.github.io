(() => {
 const button=document.querySelector(".nav-toggle"),nav=document.querySelector("#main-nav");
 if(button&&nav){button.addEventListener("click",()=>{const open=button.getAttribute("aria-expanded")==="true";button.setAttribute("aria-expanded",String(!open));nav.classList.toggle("is-open",!open)});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{button.setAttribute("aria-expanded","false");nav.classList.remove("is-open")}))}
 const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();
})();