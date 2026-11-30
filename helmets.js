// abbr, nickname, city (blank when ambiguous), primary colour. Helmet art: public/helmets/<abbr>.png
export const TEAMS=[['ARI','Cardinals','Arizona','#97233f'],['ATL','Falcons','Atlanta','#a71930'],['BAL','Ravens','Baltimore','#4b2fa8'],['BUF','Bills','Buffalo','#1c5fd6'],['CAR','Panthers','Carolina','#0085ca'],['CHI','Bears','Chicago','#1f3a73'],['CIN','Bengals','Cincinnati','#fb4f14'],['CLE','Browns','Cleveland','#ff3c00'],['DAL','Cowboys','Dallas','#2a4aa0'],['DEN','Broncos','Denver','#fb4f14'],['DET','Lions','Detroit','#1a8fd8'],['GB','Packers','Green Bay','#2d7a47'],['HOU','Texans','Houston','#2a4d7a'],['IND','Colts','Indianapolis','#2563c4'],['JAX','Jaguars','Jacksonville','#007c8a'],['KC','Chiefs','Kansas City','#e31837'],['LV','Raiders','Las Vegas','#8d9399'],['LAC','Chargers','','#0080c6'],['LAR','Rams','','#1b4fa8'],['MIA','Dolphins','Miami','#0aa5a8'],['MIN','Vikings','Minnesota','#5a2a9a'],['NE','Patriots','New England','#1c3a7a'],['NO','Saints','New Orleans','#b89a52'],['NYG','Giants','','#1f4fb0'],['NYJ','Jets','','#1f7a52'],['PHI','Eagles','Philadelphia','#0b7a66'],['PIT','Steelers','Pittsburgh','#ffb612'],['SF','49ers','San Francisco','#b3121b'],['SEA','Seahawks','Seattle','#3d8c40'],['TB','Buccaneers','Tampa Bay','#d50a0a'],['TEN','Titans','Tennessee','#4b92db'],['WAS','Commanders','Washington','#8a1f2b']];
const ALIAS={niners:'SF',redskins:'WAS',bucs:'TB',pats:'NE'};
// Source art: left-half helmets face right, the rest face left.
const FR=new Set('BAL IND HOU CIN DEN LAC JAX MIA TEN LV CLE NYJ BUF PIT NE KC'.split(' '));
export function findTeam(name){const s=String(name??'').toLowerCase().trim();if(!s)return null;
 for(const t of TEAMS)if(s===t[0].toLowerCase()||s.includes(t[1].toLowerCase()))return t;
 for(const [a,k] of Object.entries(ALIAS))if(s.includes(a))return TEAMS.find(t=>t[0]===k);
 for(const t of TEAMS)if(t[2]&&s.includes(t[2].toLowerCase()))return t;return null}
export const teamColor=n=>findTeam(n)?.[3]||'#3a4a6a';
export function helmetEl(name,side='l',cls='hm'){const t=findTeam(name);
 if(!t){const d=document.createElement('div');d.className=cls+' fb';d.textContent=String(name||'?').slice(0,3).toUpperCase();return d}
 const i=document.createElement('img');i.className=cls;i.alt=t[1];i.loading='lazy';i.decoding='async';const generic=t[0]==='WAS'||localStorage.getItem('fhq-generic-helmets')==='yes';i.src=import.meta.env.BASE_URL+'helmets/'+(generic?'generic.svg':t[0]+'.png');i.onerror=()=>{i.onerror=null;i.src=import.meta.env.BASE_URL+'helmets/generic.svg'};
 if(generic?side==='r':(side==='l'?!FR.has(t[0]):FR.has(t[0])))i.style.transform='scaleX(-1)';return i}
