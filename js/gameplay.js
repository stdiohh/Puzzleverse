(() => {
  const WORDS = ["apple","brick","chair","crown","dream","flame","grape","house","lemon","plant","pride","smile","stone","tiger","water","world","crane","slate","trace","audio","adore","beach","bread","cloud","dance","eagle","field","giant","heart","ivory","juice","light","mango","night","ocean","piano","queen","river","storm","train","under","voice","wheat","zebra","blush","charm","drive","frost","globe","horse","ideal","joker","kneel","magic","novel","orbit","peace","quick","radio","sheep","table","urban","vivid","whale","yeast","zesty"];
  const VALID = new Set(WORDS.concat(["wood","wool","pool","poop","cold","cord","word","sold","solo","polo","fool","poll","about","above","after","again","alone","along","angel","angry","arise","awake","baker","basic","began","being","below","black","blame","blank","blind","block","board","brain","brave","break","bring","brown","build","cable","carry","catch","cause","chain","cheap","check","child","class","clean","clear","click","close","coach","coast","could","count","court","cover","crack","craft","crash","cream","crime","cross","daily","death","depth","doing","doubt","dozen","early","earth","eight","enemy","enjoy","enter","equal","error","event","every","exact","extra","faith","false","fancy","fatal","fault","favor","feast","fence","fewer","fight","final","first","fixed","flash","floor","focus","force","found","frame","fresh","front","fruit","funny","given","glass","going","grade","grand","grant","grass","great","green","group","grown","guard","guess","guide","happy","heavy","hello","honey","human","humor","hurry","image","index","inner","input","issue","items","joint","judge","known","label","large","later","laugh","learn","least","leave","legal","level","limit","local","lucky","lunch","major","maker","match","maybe","metal","might","model","money","month","motor","mount","mouse","mouth","music","never","newer","noble","noise","north","occur","offer","often","order","other","owner","paint","panel","paper","party","peace","phone","piece","pilot","pitch","place","plain","plane","plate","point","power","press","price","print","prior","proof","proud","prove","queen","query","quite","radio","raise","range","reach","ready","refer","right","rival","round","route","royal","scale","scene","score","sense","serve","seven","shape","share","sharp","sheet","shift","shirt","shock","short","shown","since","skill","sleep","small","smart","solid","solve","sound","south","space","spare","speak","speed","spend","spent","spice","spite","split","sport","staff","stage","stand","start","state","steam","steel","stick","still","stock","store","story","style","sugar","super","sweet","swing","taken","taste","teach","teeth","thank","their","theme","there","these","thick","thing","think","third","those","three","throw","tight","title","today","total","touch","tower","track","trade","trail","treat","trend","trial","tried","truly","trust","truth","twice","under","until","upper","upset","usual","value","video","visit","vital","waste","watch","weird","wheel","where","which","while","white","whole","whose","woman","women","would","write","wrong","young","youth"]));
  const LADDERS = [
    {start:"WOOD",path:["WOOD","WOOL","POOL","POOP"]},
    {start:"COLD",path:["COLD","CORD","WORD","WOOD","WOOL","POOL","POOP"]},
    {start:"SOLD",path:["SOLD","SOLO","POLO","POLL","POOL","POOP"]},
    {start:"FOOL",path:["FOOL","POOL","POOP"]},
    {start:"POLL",path:["POLL","POOL","POOP"]}
  ];
  const ITEMS = [
    {name:"Family-size pizza",emoji:"🍕",price:12.99},{name:"Olive oil (1L)",emoji:"🫒",price:18.49},
    {name:"Wireless headphones",emoji:"🎧",price:79.99},{name:"Coffee beans (2 lb)",emoji:"☕",price:21.99},
    {name:"Pack of paper towels",emoji:"🧻",price:24.99},{name:"Blender",emoji:"🥤",price:39.99},
    {name:"Protein powder",emoji:"🥛",price:34.99},{name:"Electric kettle",emoji:"🫖",price:29.99},
    {name:"Gaming mouse",emoji:"🖱️",price:27.99},{name:"Sunglasses",emoji:"🕶️",price:49.99}
  ];
  const RECIPES = [
    {name:"Crafting Table",grid:["plank","plank","empty","plank","plank","empty","empty","empty","empty"]},
    {name:"Chest",grid:["plank","plank","plank","plank","empty","plank","plank","plank","plank"]},
    {name:"Furnace",grid:["cobble","cobble","cobble","cobble","empty","cobble","cobble","cobble","cobble"]},
    {name:"Torch",grid:["empty","coal","empty","empty","stick","empty","empty","empty","empty"]},
    {name:"Iron Pickaxe",grid:["iron","iron","iron","empty","stick","empty","empty","stick","empty"]},
    {name:"Bread",grid:["empty","empty","empty","wheat","wheat","wheat","empty","empty","empty"]},
    {name:"TNT",grid:["gunpowder","sand","gunpowder","sand","gunpowder","sand","gunpowder","sand","gunpowder"]}
  ];
  const MATERIALS = [
    ["empty","Empty"],["plank","Oak Planks"],["cobble","Cobblestone"],["stick","Stick"],
    ["coal","Coal"],["iron","Iron Ingot"],["wheat","Wheat"],["gunpowder","Gunpowder"],["sand","Sand"]
  ];
  const dayNumber = () => Math.floor(Date.now()/86400000);
  const seeded = (n,len) => {let x=(n+1)*2654435761>>>0; x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)%len;};
  const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function mount(id,mode,root,onStart) {
    const daily=mode==="daily", practiceSeedKey="pv-practice-seed-"+id;
    let seed=daily?dayNumber():Number(sessionStorage.getItem(practiceSeedKey));
    if(!daily&&!seed){seed=dayNumber()+Math.floor(Math.random()*100000)+1;sessionStorage.setItem(practiceSeedKey,String(seed));}
    const storeKey="pv-game-"+id+"-"+(daily?new Date().toISOString().slice(0,10):"practice-"+seed);
    let saved={}; try{saved=JSON.parse(localStorage.getItem(storeKey)||"{}");}catch(e){}
    const save=()=>{try{localStorage.setItem(storeKey,JSON.stringify(state));}catch(e){}};
    const shell=(subtitle,body)=>{root.innerHTML='<div class="play-shell"><div class="play-meta"><span class="tag">'+(daily?"DAILY CHALLENGE":"PRACTICE MODE")+'</span><span class="play-date">'+(daily?"Puzzle #"+(dayNumber()+1):"Unlimited play")+'</span></div><p class="play-subtitle">'+subtitle+'</p>'+body+'<div class="play-feedback" id="playFeedback" aria-live="polite"></div></div>';};
    const feedback=(msg,kind)=>{const el=root.querySelector("#playFeedback");if(el){el.textContent=msg;el.className="play-feedback "+(kind||"");}};
    const done=(msg)=>{feedback(msg,"success");root.querySelectorAll(".play-shell input,.play-shell button").forEach(el=>{if(!el.classList.contains("play-reset"))el.disabled=true;});};
    if(id==="wordle") wordle();
    else if(id==="poople") poople();
    else if(id==="angle") angle();
    else if(id==="coscodle") costcodle();
    else if(id==="minecraftle") minecraftle();
    function wordle(){
      const answer=daily?WORDS[seeded(dayNumber(),WORDS.length)]:WORDS[seeded(seed,WORDS.length)];
      const guesses=Array.isArray(saved.guesses)?saved.guesses:[];let finished=!!saved.finished;
      shell("Find the hidden five-letter word in six tries.",'<div class="word-board" id="wordBoard"></div><div class="word-input-row"><input id="wordInput" maxlength="5" autocomplete="off" autocapitalize="characters" placeholder="TYPE A WORD" aria-label="Your five-letter guess"><button class="primary-button" id="wordSubmit">Enter ↵</button></div><div class="word-keyboard" id="wordKeys"></div><button class="text-button play-reset" id="wordReset">New practice puzzle</button>');
      const board=root.querySelector("#wordBoard"),input=root.querySelector("#wordInput");
      const paint=()=>{
        board.innerHTML="";
        for(let r=0;r<6;r++){const row=document.createElement("div");row.className="word-row";let marks=[];
          if(guesses[r]){const guess=guesses[r];let remaining=answer.split("");marks=Array(5).fill("absent");
            for(let c=0;c<5;c++)if(guess[c]===answer[c]){marks[c]="correct";remaining[c]=null;}
            for(let c=0;c<5;c++)if(marks[c]!=="correct"){const at=remaining.indexOf(guess[c]);if(at>=0){marks[c]="present";remaining[at]=null;}}
          }
          for(let c=0;c<5;c++){const cell=document.createElement("span");cell.className="word-cell";if(guesses[r]){cell.textContent=guesses[r][c];cell.classList.add(marks[c]);}row.appendChild(cell);}board.appendChild(row);}
        const keys="QWERTYUIOPASDFGHJKLZXCVBNM".split("");root.querySelector("#wordKeys").innerHTML=keys.map(k=>'<button class="key" data-key="'+k+'">'+k+'</button>').join("")+'<button class="key key-wide" data-key="ENTER">ENTER</button><button class="key key-wide" data-key="BACK">⌫</button>';
        root.querySelectorAll("[data-key]").forEach(b=>b.addEventListener("click",()=>{if(finished)return;const k=b.dataset.key;if(k==="ENTER")submit();else if(k==="BACK")input.value=input.value.slice(0,-1);else if(input.value.length<5)input.value+=k;input.focus();}));
      };
      const submit=()=>{const w=input.value.trim().toLowerCase();if(w.length!==5)return feedback("Enter a five-letter word.","error");if(!VALID.has(w))return feedback("That word isn't in this game's word list.","error");if(guesses.includes(w))return feedback("You've already tried that word.","error");guesses.push(w);input.value="";finished=w===answer||guesses.length===6;state.guesses=guesses;state.finished=finished;save();paint();if(w===answer)done("Brilliant! You found "+answer.toUpperCase()+" in "+guesses.length+" tries.");else if(finished)done("The word was "+answer.toUpperCase()+". Try another puzzle!");else feedback("Guess "+(guesses.length+1)+" of 6.","");};
      root.querySelector("#wordSubmit").onclick=submit;input.addEventListener("keydown",e=>{if(e.key==="Enter")submit();});
      root.querySelector("#wordReset").onclick=()=>{if(daily)return feedback("Daily puzzle is saved for today. Try Practice for another word.","");localStorage.removeItem(storeKey);sessionStorage.removeItem(practiceSeedKey);mount(id,mode,root,onStart);};
      paint();if(finished)done(guesses[guesses.length-1]===answer?"You already solved today's word!":"Puzzle complete. The answer was "+answer.toUpperCase()+".");
      else if(guesses.length)feedback("Welcome back — your guesses are saved.","");
    }
    function poople(){
      const ladder=daily?LADDERS[seeded(dayNumber(),LADDERS.length)]:LADDERS[seeded(seed,LADDERS.length)];
      const path=[ladder.start];let current=ladder.start;
      shell("Change exactly one letter per move. Every step must be a real four-letter word. Reach POOP in as few moves as possible.",'<div class="ladder-goal">P O O P</div><div class="ladder-start">START <strong>'+ladder.start.split("").join(" ")+'</strong></div><div class="ladder-history" id="ladderHistory"></div><div class="word-input-row"><input id="ladderInput" maxlength="4" autocomplete="off" autocapitalize="characters" placeholder="NEXT WORD"><button class="primary-button" id="ladderSubmit">Add word</button></div><div class="ladder-hint">One letter different · 4 letters · valid word</div><button class="text-button play-reset" id="ladderUndo">↶ Undo last move</button>');
      const history=root.querySelector("#ladderHistory"),input=root.querySelector("#ladderInput");
      const paint=()=>{history.innerHTML=path.slice(1).map((w,i)=>'<div class="ladder-step"><span>'+(i+1)+'</span><strong>'+w.split("").join(" ")+'</strong></div>').join("");};
      const submit=()=>{const w=input.value.trim().toLowerCase();if(w.length!==4)return feedback("Enter exactly four letters.","error");if(!VALID.has(w))return feedback("That word isn't in the accepted word list.","error");if(path.includes(w))return feedback("You've already used that word.","error");let diff=0;for(let i=0;i<4;i++)if(w[i]!==current[i])diff++;if(diff!==1)return feedback("Change exactly one letter from "+current.toUpperCase()+".","error");path.push(w);current=w;input.value="";paint();state.path=path;save();if(w==="poop")done("You reached POOP in "+(path.length-1)+" moves! Par: "+(ladder.path.length-1)+".");else feedback("Nice move! "+(path.length-1)+" move"+(path.length===2?"":"s")+" so far.","");};
      root.querySelector("#ladderSubmit").onclick=submit;input.addEventListener("keydown",e=>{if(e.key==="Enter")submit();});
      root.querySelector("#ladderUndo").onclick=()=>{if(path.length>1){path.pop();current=path[path.length-1];paint();feedback("Last move undone.","");}};
      if(Array.isArray(saved.path)&&saved.path[0]===ladder.start){path.splice(0,path.length,...saved.path);current=path[path.length-1];paint();}
      if(current==="poop")done("You already reached POOP in "+(path.length-1)+" moves.");else if(path.length>1)feedback("Your ladder was restored.","");
    }
    function angle(){
      const target=daily?10+seeded(dayNumber(),341):10+seeded(seed,341);let guesses=Array.isArray(saved.guesses)?saved.guesses:[];let finished=!!saved.finished;
      shell("Estimate the angle shown. You have six guesses; use higher/lower clues to narrow it down.",'<div class="angle-card"><svg id="angleSvg" viewBox="0 0 260 220" role="img" aria-label="Angle illustration"><line x1="130" y1="160" x2="230" y2="160" class="angle-ray"/><line id="angleRay" x1="130" y1="160" x2="205" y2="60" class="angle-ray"/><path id="angleArc" d="" class="angle-arc"/><circle cx="130" cy="160" r="4" class="angle-dot"/></svg><div class="angle-label">What is this angle?</div></div><div class="word-input-row"><input id="angleInput" type="number" min="0" max="360" placeholder="Degrees" inputmode="numeric"><button class="primary-button" id="angleSubmit">Guess</button></div><div class="angle-guesses" id="angleGuesses"></div><button class="text-button play-reset" id="angleReset">New practice angle</button>');
      const rad=target*Math.PI/180,x=130+100*Math.cos(-rad),y=160+100*Math.sin(-rad);
      root.querySelector("#angleRay").setAttribute("x2",x);root.querySelector("#angleRay").setAttribute("y2",y);
      const a=target*Math.PI/180,ax=130+42,ay=160,bx=130+42*Math.cos(-a),by=160+42*Math.sin(-a);
      root.querySelector("#angleArc").setAttribute("d","M "+ax+" "+ay+" A 42 42 0 "+(target>180?1:0)+" 0 "+bx+" "+by);
      const input=root.querySelector("#angleInput"),list=root.querySelector("#angleGuesses");
      const paint=()=>{list.innerHTML=guesses.map(g=>'<div class="angle-guess '+(g===target?"exact":Math.abs(g-target)<=5?"close":"")+'"><strong>'+g+'°</strong><span>'+(g===target?"Exact":g<target?"↑ Higher":"↓ Lower")+' · '+Math.abs(g-target)+'° away</span></div>').join("");};
      const submit=()=>{const n=Number(input.value);if(input.value===""||!Number.isInteger(n)||n<0||n>360)return feedback("Enter a whole number from 0 to 360.","error");guesses.push(n);input.value="";finished=n===target||guesses.length===6;state.guesses=guesses;state.finished=finished;save();paint();if(n===target)done("Exactly right! The angle was "+target+"°.");else if(finished)done("Out of guesses. The angle was "+target+"°.");else feedback((n<target?"Go higher. ":"Go lower. ")+(Math.abs(n-target)<=5?"Very close!":Math.abs(n-target)<=15?"Warm!":"Keep narrowing it down."),"");};
      root.querySelector("#angleSubmit").onclick=submit;input.addEventListener("keydown",e=>{if(e.key==="Enter")submit();});root.querySelector("#angleReset").onclick=()=>{if(daily)return feedback("Daily puzzle is saved. Use Practice for a new angle.","");localStorage.removeItem(storeKey);mount(id,mode,root,onStart);};paint();if(finished)done("Puzzle complete. The angle was "+target+"°.");
    }
    function costcodle(){
      const item=ITEMS[daily?seeded(dayNumber(),ITEMS.length):seeded(seed,ITEMS.length)];let guesses=Array.isArray(saved.guesses)?saved.guesses:[];let finished=!!saved.finished;
      shell("Guess the mystery item's price in six attempts. Arrows tell you whether to go higher or lower.",'<div class="mystery-item"><div class="mystery-emoji">'+item.emoji+'</div><strong>'+esc(item.name)+'</strong><span>Warehouse deal · USD</span></div><div class="word-input-row price-row"><span class="currency">$</span><input id="priceInput" type="number" min="0.01" step="0.01" placeholder="Your price" inputmode="decimal"><button class="primary-button" id="priceSubmit">Guess</button></div><div class="price-guesses" id="priceGuesses"></div><div class="ladder-hint">Green = within 5% · Yellow = within 25% · Red = further away</div><button class="text-button play-reset" id="priceReset">New practice item</button>');
      const input=root.querySelector("#priceInput"),list=root.querySelector("#priceGuesses");
      const paint=()=>{list.innerHTML=guesses.map(n=>{const d=Math.abs(n-item.price)/item.price;return '<div class="price-guess '+(d<=.05?"exact":d<=.25?"close":"far")+'"><strong>$'+n.toFixed(2)+'</strong><span>'+(n===item.price?"Exact":n<item.price?"↑ Price is higher":"↓ Price is lower")+' · '+Math.round(d*100)+'% off</span></div>';}).join("");};
      const submit=()=>{const n=Number(input.value);if(!input.value||!Number.isFinite(n)||n<=0)return feedback("Enter a valid price greater than zero.","error");if(guesses.includes(n))return feedback("You already tried that price.","error");guesses.push(n);input.value="";const d=Math.abs(n-item.price)/item.price;finished=d<=.05||guesses.length===6;state.guesses=guesses;state.finished=finished;save();paint();if(d<=.05)done("Great guess! The price was $"+item.price.toFixed(2)+".");else if(finished)done("Out of guesses. The price was $"+item.price.toFixed(2)+".");else feedback((n<item.price?"Too low — go higher. ":"Too high — go lower. ")+(d<=.25?"You're in the yellow zone!":"Keep narrowing it down."),"");};
      root.querySelector("#priceSubmit").onclick=submit;input.addEventListener("keydown",e=>{if(e.key==="Enter")submit();});root.querySelector("#priceReset").onclick=()=>{if(daily)return feedback("Daily puzzle is saved. Practice gives you another item.","");localStorage.removeItem(storeKey);mount(id,mode,root,onStart);};paint();if(finished)done("Puzzle complete. The price was $"+item.price.toFixed(2)+".");
    }
    function minecraftle(){
      const recipe=RECIPES[daily?seeded(dayNumber(),RECIPES.length):seeded(seed,RECIPES.length)];let guesses=Array.isArray(saved.guesses)?saved.guesses:[];let finished=!!saved.finished;let grid=Array(9).fill("empty");
      const names=Object.fromEntries(MATERIALS);
      shell("Fill the 3×3 crafting grid and discover the hidden recipe. Green = correct slot, yellow = item belongs elsewhere, gray = not used. Ten guesses.",'<div class="craft-inventory" id="craftInventory"></div><div class="craft-grid" id="craftGrid"></div><div class="craft-actions"><button class="secondary-button" id="craftClear">Clear grid</button><button class="primary-button" id="craftCheck">Check recipe</button></div><div class="craft-tries" id="craftTries"></div><button class="text-button play-reset" id="craftReset">New practice recipe</button>');
      const inv=root.querySelector("#craftInventory"),board=root.querySelector("#craftGrid"),tries=root.querySelector("#craftTries");
      inv.innerHTML=MATERIALS.map(([key,label])=>'<button class="material-button" data-material="'+key+'">'+(key==="empty"?"∅":key==="plank"?"🪵":key==="cobble"?"🪨":key==="stick"?"🪄":key==="coal"?"⚫":key==="iron"?"🔩":key==="wheat"?"🌾":key==="gunpowder"?"💥":"🟨")+'<span>'+label+'</span></button>').join("");
      let selected=0;
      const paint=()=>{board.innerHTML=grid.map((m,i)=>'<button class="craft-cell" data-cell="'+i+'">'+(m==="empty"?"＋":names[m])+'</button>').join("");board.querySelectorAll("[data-cell]").forEach(b=>b.onclick=()=>{selected=Number(b.dataset.cell);board.querySelectorAll(".craft-cell").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");});};
      inv.querySelectorAll("[data-material]").forEach(b=>b.onclick=()=>{grid[selected]=b.dataset.material;selected=(selected+1)%9;paint();const next=board.querySelector('[data-cell="'+selected+'"]');if(next)next.classList.add("selected");});
      root.querySelector("#craftClear").onclick=()=>{grid=Array(9).fill("empty");paint();};
      const paintTries=()=>{tries.innerHTML=guesses.map(g=>'<div class="craft-result"><div class="craft-result-grid">'+g.map((m,i)=>'<span class="'+(m===recipe.grid[i]?"correct":m!=="empty"&&recipe.grid.includes(m)?"present":"absent")+'">'+(m==="empty"?"·":names[m])+'</span>').join("")+'</div></div>').join("");};
      root.querySelector("#craftCheck").onclick=()=>{if(finished)return;guesses.push(grid.slice());const won=grid.every((m,i)=>m===recipe.grid[i]);finished=won||guesses.length>=10;state.guesses=guesses;state.finished=finished;save();paintTries();if(won)done("Crafted successfully! You found "+recipe.name+" in "+guesses.length+" guesses.");else if(finished)done("Out of guesses. The recipe was "+recipe.name+".");else{feedback("Recipe not quite right. Green = right slot, yellow = right item in another slot.","");grid=Array(9).fill("empty");paint();}};
      root.querySelector("#craftReset").onclick=()=>{if(daily)return feedback("Daily recipe is saved. Switch to Practice for another one.","");localStorage.removeItem(storeKey);mount(id,mode,root,onStart);};
      paint();paintTries();if(finished)done("Puzzle complete. The recipe was "+recipe.name+".");
    }
    const state=saved;
    if(typeof onStart==="function")onStart();
  }
  window.PuzzleGames={mount};
})();