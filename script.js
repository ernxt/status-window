
/* Data */
const orgs = [
  { name: "Akatsuki", file: "akatsuki.png", alignment:"Villain", color:"#a80000" },
  { name: "Phantom Troupe", file: "phantomtroupe.png", alignment:"Villain", color:"#6e1b9a" },
  { name: "Espada", file: "espada.png", alignment:"Villain", color:"#0f61a0" },
  { name: "Homunculi", file: "homunculi.png", alignment:"Villain", color:"#aa7a00" },
  { name: "League of Villains", file: "leagueofvillains.png", alignment:"Villain", color:"#7a0000" },
  { name: "Gotei 13 Traitors", file: "gotei13traitors.png", alignment:"Villain", color:"#222222" },
  { name: "Shie Hassaikai", file: "shiehassaikai.png", alignment:"Villain", color:"#4b2f7b" },
  { name: "Shadow Dragons", file: "shadowdragons.png", alignment:"Villain", color:"#2e2e6b" },
  { name: "Marines", file: "teamtoguro.png", alignment:"Villain", color:"#5a1a18" },
  { name: "Noah Family", file: "noahfamily.png", alignment:"Villain", color:"#3a3a3a" },
  { name: "Straw Hat Pirates", file: "strawhats.png", alignment:"Hero", color:"#ffcc00" },
  { name: "Survey Corps", file: "surveycorps.png", alignment:"Hero", color:"#2e8b57" },
  { name: "Z Fighters", file: "zfighters.png", alignment:"Hero", color:"#ff5a00" },
  { name: "Shinobi", file: "shinobi.png", alignment:"Hero", color:"#00b8c7" },
  { name: "Gotei 13", file: "gotei13.png", alignment:"Hero", color:"#3357d1" },
  { name: "Fairy Tail", file: "fairytail.png", alignment:"Hero", color:"#ff4b4b" },
  { name: "Black Bulls", file: "blackbulls.png", alignment:"Hero", color:"#111111" },
  { name: "Night Raid", file: "nightraid.png", alignment:"Hero", color:"#8a2be2" },
  { name: "Soul Reapers", file: "soulreapers.png", alignment:"Hero", color:"#3b82c4" },
  { name: "UA Class 1-A", file: "ua1a.png", alignment:"Hero", color:"#2fa84f" }
];

const unaffiliated = { name: "Unaffiliated (Solo Ranker)", file: "", alignment:"Solo", color:"#777777" };

const titles = [
"Crimson Phantom","Stormbringer","Juggernaut Slayer","Shadow Monarch","King of Corpses","Eternal Wanderer","Lightning Knight","Soul Reaver","Ashen Wolf","Dragon’s Bane",
"Iron Fist Saint","Bloodmoon Reaper","Silent Tempest","Scarlet Warlord","Duskblade","Phantom Samurai","Oblivion Harbinger","Blackfang","Frost Revenant","Inferno Tyrant",
"Heaven’s Wrath","The Hollow King","Demonbane","Celestial Ronin","Stormforged","Cursed Paladin","Blade of Eternity","Howling Revenant","Voidstalker","Twilight Ronin",
"The Ashborn","Chains of Ruin","Spear of Dawn","Moonlit Slayer","The Abyssal Fang","Shattered Crown","The Crimson Omen","Whispering Shade","Titan’s End","Nether Warden",
"Scourge of Shadows","The Eternal Flame","Skybreaker","Hellforged","Dreadfang","Specter Knight","Nightmare Herald","Serpent of the Void","The Wandering Tyrant","Sword of Oblivion",
"Stormwolf","Gravekeeper","Immortal Tempest","The Fallen Seraph","Warlord of Ashes","Stormclaw","The Silver Phantom","Crownless King","Breaker of Chains","Iron Revenant",
"Dragon’s Wrath","Chaos Bringer","Vortex Reaver","Silent Executioner","Soulbound Marauder","Obsidian Wraith","The Crimson Eclipse","Bonecrusher","Harbinger of Frost","The Living Calamity",
"Storm Emperor","Ashwalker","Lone Fang","The Phantom Flame","The Hollow Wanderer","The Eternal Blade","Requiem Knight","Bloodfang","The Last Ronin","Stormheart",
"Spectral Slayer","Iron Tempest","The Fallen King","Wrath of Heaven","The Dark Titan","Duskreaver","Shadowblade","The Ashen Monarch","Moonfang","Infernal Knight",
"The Lost Revenant","Thunderlord","Stormborn Warlord","Keeper of Night","Wraithcaller","The Hollow Flame","Emperor of Shadows","Dragonhunter","The Forsaken King","Endbringer"
];

/* State */
let current = { name:"", stats:null, race:"", ability:"", alignment:"", chosenOrg:null };

/* Helpers */
function randInt(max){ return Math.floor(Math.random()*max); }
function generateStats(){ return { STR: randInt(30)+1, DEX: randInt(30)+1, INT: randInt(30)+1, VIT: randInt(30)+1, LUCK: randInt(30)+1, CHARM: randInt(30)+1 }; }

function calcLevel(stats){
  const total = Object.values(stats).reduce((a,b)=>a+b,0);
  if(total < 100) return Math.max(1, Math.floor(total/10));
  if(total < 200) return 10 + Math.floor((total - 100)/10);
  if(total < 400) return 20 + Math.floor((total - 200)/20);
  return 30 + Math.floor((total - 400)/30);
}

function getLogoPath(orgName){
  const found = orgs.find(o=>o.name === orgName);
  if(found) return `logos/${found.file}`;
  if(orgName === unaffiliated.name) return "";
  const slug = orgName.replace(/\s+/g,"").replace(/[^a-zA-Z0-9]/g,"").toLowerCase();
  return `logos/${slug}.png`;
}

function hexToRgba(hex,alpha=1){
  hex = hex.replace('#','');
  let r = parseInt(hex.substring(0,2),16);
  let g = parseInt(hex.substring(2,4),16);
  let b = parseInt(hex.substring(4,6),16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function setCardTheme(cardEl,color){
  cardEl.style.setProperty("--theme-color", color);
  const idRight = document.getElementById("idRight");
  idRight.style.color = color;
  const badge = document.getElementById("diamondBadge");
  badge.style.background = `linear-gradient(135deg, ${color}, ${lighten(color,0.15)})`;
  badge.style.boxShadow = `0 8px 28px ${hexToRgba(color,0.24)}`;
  document.getElementById("idCard").style.boxShadow = `0 10px 40px ${hexToRgba(color,0.16)}`;
}

function lighten(hex, amount){
  hex = hex.replace('#','');
  let r = Math.min(255, parseInt(hex.substring(0,2),16) + Math.round(255*amount));
  let g = Math.min(255, parseInt(hex.substring(2,4),16) + Math.round(255*amount));
  let b = Math.min(255, parseInt(hex.substring(4,6),16) + Math.round(255*amount));
  return '#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('');
}

function loadLogo(orgName){
  const img = document.getElementById("orgLogo");
  const box = document.getElementById("orgBox");
  img.style.display = "none";
  const placeholder = box.querySelector(".logo-placeholder");
  if(placeholder) placeholder.remove();
  const path = getLogoPath(orgName);
  if(!path){ makePlaceholder(box, orgName); return; }
  img.src = path;
  img.onload = ()=> img.style.display = "block";
  img.onerror = ()=> { img.style.display = "none"; makePlaceholder(box, orgName); }
}

function makePlaceholder(box, orgName){
  const initials = orgName.split(/\s+/).map(s=>s[0]).slice(0,3).join('').toUpperCase();
  const ph = document.createElement("div"); ph.className="logo-placeholder"; ph.style.background="linear-gradient(180deg, rgba(255,255,255,0.02), rgba(0,0,0,0.12))"; ph.innerText=initials; box.appendChild(ph);
}

/* UI wiring */
const genBtn = document.getElementById("genBtn");
const nameInput = document.getElementById("nameInput");
const statusWindow = document.getElementById("statusWindow");
const statusName = document.getElementById("statusName");
const statusSub = document.getElementById("statusSub");
const statusLevelBadge = document.getElementById("statusLevelBadge");
const statRows = document.getElementById("statRows");
const statusMeta = document.getElementById("statusMeta");
const modal = document.getElementById("choiceModal");
const joinBtn = document.getElementById("joinBtn");
const soloBtn = document.getElementById("soloBtn");

genBtn.addEventListener('click', ()=> generateStatus());
nameInput.addEventListener('keypress',(e)=>{ if(e.key==='Enter') generateStatus(); });

function generateStatus(){
  const name = nameInput.value.trim();
  if(!name){ alert("Enter a name first"); return; }
  const stats = generateStats();
  const races = ["Human","Elf","Demon","Dragonborn","Cyborg","Spirit","Beastkin","Vampire"];
  const abilities = ["Fire Control","Ice Manipulation","Shadow Step","Lightning Strike","Healing Light","Illusions","Gravity Bend","Sword Mastery"];
  const race = races[randInt(races.length)];
  const ability = abilities[randInt(abilities.length)];
  const alignment = Math.random()>0.5? "Hero":"Villain";
  current.name = name; current.stats = stats; current.race = race; current.ability = ability; current.alignment = alignment; current.chosenOrg=null;
  statusName.innerText = name; statusSub.innerText = `${race} • ${ability}`;
  const level = calcLevel(stats); statusLevelBadge.innerText = `Level: ${level}`;
  statRows.innerHTML = "";
  for(const key of Object.keys(stats)){
    const val = stats[key];
    const row = document.createElement("div"); row.className="stat-row";
    row.innerHTML = `<div style="font-weight:700">${key}</div><div style="width:55%"><div class="stat-bar"><div class="stat-fill" style="width:${(val/30)*100}%"></div></div></div><div style="width:38px;text-align:right;font-weight:700">${val}</div>`;
    statRows.appendChild(row);
  }
  statusMeta.innerHTML = `<div><strong>Ability:</strong> ${ability}</div>`;
  statusWindow.style.display="block";
  requestAnimationFrame(()=>{ const fills=document.querySelectorAll('.stat-fill'); fills.forEach(f=>{ f.style.width=f.style.width; }); });
  openModal();
}

/* modal */
function openModal(){ modal.style.display='flex'; modal.setAttribute('aria-hidden','false'); }
function closeModal(){ modal.style.display='none'; modal.setAttribute('aria-hidden','true'); }

joinBtn.addEventListener('click', ()=>{ const pick = orgs[randInt(orgs.length)]; current.chosenOrg = pick; buildIDCard(pick); closeModal(); });
soloBtn.addEventListener('click', ()=>{ current.chosenOrg = unaffiliated; buildIDCard(unaffiliated); closeModal(); });

function buildIDCard(org){
  const idCard = document.getElementById("idCard");
  const aliasText = document.getElementById("aliasText");
  const orgName = document.getElementById("orgName");
  const titleText = document.getElementById("titleText");
  const diamond = document.getElementById("diamondBadge");
  const raceText = document.getElementById("raceText");
  const alignText = document.getElementById("alignText");
  const statList = document.getElementById("statList");
  setCardTheme(idCard, org.color);
  aliasText.innerText = current.name; orgName.innerText = org.name; titleText.innerText = titles[randInt(titles.length)];
  const level = calcLevel(current.stats); diamond.innerText = level; raceText.innerText = `Race: ${current.race}`; alignText.innerText = `Affiliation: ${org.alignment}`;
  statList.innerHTML = ""; for(const key of Object.keys(current.stats)){ const val=current.stats[key]; const item=document.createElement('div'); item.className='stat-item'; item.innerHTML = `<div style="display:flex;justify-content:space-between;"><div style="opacity:0.85">${key}</div><div class="stat-num">${val}</div></div><div class="stat-bar" style="height:8px;border-radius:6px;"><div class="stat-fill" style="width:${(val/30)*100}%; background: linear-gradient(90deg, ${org.color}, ${lighten(org.color,0.25)});"></div></div>`; statList.appendChild(item); }
  loadLogo(org.name);
  idCard.style.display='grid'; idCard.style.background = `linear-gradient(135deg, rgba(255,255,255,0.03), ${hexToRgba(org.color,0.06)})`; idCard.style.transform='translateY(6px)'; setTimeout(()=> idCard.style.transform='translateY(0)',50);
}
