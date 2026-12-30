// Keep the desktop links visible and use a native disclosure on small screens.
(function () {
  const menu = document.querySelector(".section-menu");
  const summary = menu.querySelector("summary");
  const small = matchMedia("(max-width: 860px)");
  const sync = () => { menu.open = !small.matches; };
  sync();
  small.addEventListener("change", sync);
  document.addEventListener("click", (event) => {
    if (small.matches && menu.open && (!menu.contains(event.target) || event.target.closest("a"))) menu.open = false;
  });
  menu.addEventListener("keydown", (event) => {
    if (small.matches && menu.open && event.key === "Escape") {
      menu.open = false;
      summary.focus();
    }
  });
  menu.addEventListener("focusout", (event) => {
    if (small.matches && event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
  });
})();

const video=document.getElementById("film");
document.getElementById("watch").addEventListener("click",()=>video.play().catch(()=>{}));
document.getElementById("chapters").hidden=false;
for(const button of document.querySelectorAll("[data-seconds]")){
  button.addEventListener("click",()=>{video.currentTime=Number(button.dataset.seconds);video.play().catch(()=>video.focus());});
}
const samples={
  baseline:["The Google address scored zero. None of the rules found a warning sign.","Phone screenshot of the Google baseline with a SAFE verdict and score 0."],
  lookalike:["A digit 1 replaced the final letter in PayPal. The lookalike domain and the word “login” raised the score to 5.","Phone screenshot showing a SUSPICIOUS verdict for a lookalike address, score 5."],
  warning:["The phone flagged three clues: HTTP, a .xyz domain, and “verify” in the address. Together they produced a score of 6.","Phone screenshot with a HIGH RISK verdict, score 6, and the three findings."]
};
const choices=document.getElementById("sample-options");
choices.hidden=false;
for(const button of choices.querySelectorAll("button")){
  button.addEventListener("click",()=>{
    const key=button.dataset.sample, [description,alt]=samples[key];
    const img=document.getElementById("sample-image");img.alt=alt;img.src="images/"+key+".jpg";
    document.getElementById("sample-copy").textContent=description;
    for(const other of choices.querySelectorAll("button")) other.setAttribute("aria-pressed",String(other===button));
  });
}

