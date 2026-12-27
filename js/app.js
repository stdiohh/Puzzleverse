(() => {
  const games = window.PUZZLEVERSE_GAMES;
  const $ = (id) => document.getElementById(id);
  let activeGame = null;
  let activeMode = "daily";
  const pages = {home:$("homePage"),game:$("gamePage"),stats:$("statsPage")};
  function showPage(name) {
    Object.entries(pages).forEach(([key,el])=>el.classList.toggle("hidden",key!==name));
    document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===name));
    window.scrollTo({top:0,behavior:"smooth"});
  }
  function renderGames() {
    $("gameGrid").innerHTML = games.map(g=>`
      <button class="game-card" data-game="${g.id}">
        <div class="card-top"><span class="game-icon" style="background:${g.color};color:${g.ink}">${g.letter}</span><span class="tag">${g.tag}</span></div>
        <h3>${g.name}</h3><p>${g.description}</p>
        <div class="card-bottom"><span>Open game</span><span class="arrow">↗</span></div>
      </button>`).join("");
    document.querySelectorAll("[data-game]").forEach(btn=>btn.addEventListener("click",()=>openGame(btn.dataset.game)));
    const total=Object.values(Store.getStats()).reduce((n,s)=>n+(s.played||0),0);
    $("playedSummary").textContent = `${total} ${total===1?"game":"games"} played`;
  }
  function openGame(id) {
    activeGame=games.find(g=>g.id===id);
    if(!activeGame) return;
    activeMode="daily";
    $("activeIcon").textContent=activeGame.letter;
    $("activeIcon").style.background=activeGame.color;
    $("activeIcon").style.color=activeGame.ink;
    $("activeTitle").textContent=activeGame.name;
    $("activeDescription").textContent=activeGame.description;
    document.querySelectorAll(".mode-card").forEach(b=>b.classList.toggle("selected",b.dataset.mode==="daily"));
    $("modeHint").textContent="A fresh challenge every day.";
    $("modePanel").classList.remove("hidden");
    $("gamePlayRoot").classList.add("hidden");
    $("gamePlaceholder").classList.remove("hidden");
    $("gamePlayRoot").innerHTML="";
    $("gamePlaceholder").querySelector("h3").textContent=`${activeGame.name} is ready to play`;
    showPage("game");
  }
  document.querySelectorAll(".nav-link,[data-page='home']").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
  $("backHome").addEventListener("click",()=>showPage("home"));
  document.querySelectorAll(".mode-card").forEach(btn=>btn.addEventListener("click",()=>{
    activeMode=btn.dataset.mode;
    document.querySelectorAll(".mode-card").forEach(b=>b.classList.toggle("selected",b===btn));
    $("modeHint").textContent=activeMode==="daily"?"A fresh challenge every day.":"Practice as often as you want.";
  }));
  $("launchGame").addEventListener("click",()=>{
    if(!activeGame) {
      $("modeHint").textContent="Please choose a game first, then try again.";
      return;
    }
    const root=$("gamePlayRoot");
    try {
      if(!window.PuzzleGames || typeof window.PuzzleGames.mount!=="function") {
        throw new Error("Game engine didn't load. Refresh the page to load the latest version.");
      }
      window.PuzzleGames.mount(activeGame.id,activeMode,root,()=>{
        Store.recordPlay(activeGame.id,activeMode);
        renderStats(); renderGames();
      });
      $("modePanel").classList.add("hidden");
      $("gamePlaceholder").classList.add("hidden");
      root.classList.remove("hidden");
    } catch(error) {
      console.error("Puzzleverse launch error:",error);
      $("modeHint").textContent="Couldn't start this game: "+(error && error.message ? error.message : "unknown error");
    }
  });
  function renderStats() {
    const stats=Store.getStats();
    const values=Object.values(stats);
    const played=values.reduce((n,s)=>n+(s.played||0),0);
    const daily=values.reduce((n,s)=>n+(s.daily||0),0);
    const practice=values.reduce((n,s)=>n+(s.practice||0),0);
    $("statsOverview").innerHTML=`
      <div class="stat-box"><strong>${played}</strong><span>Total sessions</span></div>
      <div class="stat-box"><strong>${daily}</strong><span>Daily sessions</span></div>
      <div class="stat-box"><strong>${practice}</strong><span>Practice sessions</span></div>`;
    $("statsList").innerHTML=games.map(g=>{
      const s=stats[g.id]||{played:0,daily:0,practice:0};
      return `<div class="stats-row"><strong>${g.name}</strong><span>${s.played} played · ${s.daily} daily · ${s.practice} practice</span></div>`;
    }).join("");
  }
  $("resetStats").addEventListener("click",()=>{
    if(confirm("Reset all Puzzleverse session statistics on this device?")) {Store.reset();renderStats();renderGames();}
  });
  function applyTheme(theme) {
    document.body.classList.toggle("dark",theme==="dark");
    $("themeToggle").textContent=theme==="dark"?"☀":"☾";
    Store.setTheme(theme);
  }
  $("themeToggle").addEventListener("click",()=>applyTheme(document.body.classList.contains("dark")?"light":"dark"));
  applyTheme(Store.getTheme()); renderGames(); renderStats();
})();