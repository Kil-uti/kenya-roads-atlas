"use strict";
const $ = id => document.getElementById(id);
const ns = "http://www.w3.org/2000/svg";
const palette = ["#486679","#618998","#77ada7","#9bc8ab","#c9dd92","#f0d170"];
const groups = {central:["018","019","020","021","022"],ukambani:["015","016","017"]};
const blocs = {
  "Mt. Kenya and Aberdares": [12,13,14,18,19,20,21,22,31,32],
  "Lake Region": [26,29,35,36,37,38,39,40,41,42,43,44,45,46],
  "North Rift": [23,24,25,26,27,28,29,30],
  "Coast": [1,2,3,4,5,6],
  "South Eastern": [15,16,17],
  "Frontier Counties": [4,5,7,8,9,10,11,23,24,25],
  "Narok–Kajiado": [33,34]
};
const mountName = "Mt. Kenya and Aberdares";
// Burgess et al., Harvard Dataverse file 2828691. Annual amounts are constant 2000 US dollars.
const investmentCensuses = [ // census year, regional population, national population
  [1962,2256800,8633700],
  [1969,2809000,10943000],
  [1979,4095000,15327000],
  [1989,5699000,21445000],
  [1999,7018580,28126958],
  [2009,8619839,37724850]
];
const investmentExpenditure = [ // source year, regional road spending, national road spending
  [1963,1722251.583984375,8089378.2001953125],
  [1964,2507260.125,23545099.87890625],
  [1965,2185413.42578125,22673634.2578125],
  [1966,6033971.48046875,49331540.0703125],
  [1967,10515315.0078125,35767741.0234375],
  [1968,12073923.515625,61269485.24609375],
  [1969,16989390.42578125,72761163.71679688],
  [1970,21540095.75,79487548.8359375],
  [1971,36195198.65625,120350287.85546875],
  [1972,46679977.09375,126584080.24023438],
  [1973,46146199.1875,128186677.6875],
  [1974,71272374.78125,139501366.6484375],
  [1975,38762146.15625,104496819.1796875],
  [1976,26852929.26171875,64922022.42578125],
  [1977,37336300.8125,79257943.52539062],
  [1978,28493318.125,61693342.03125],
  [1979,39319338.0625,86109680.36523438],
  [1980,45018843.6875,87552513.1875],
  [1981,39116552.03125,78818257.3359375],
  [1982,45951209.6875,111475156.5625],
  [1983,46669025.171875,107562910.55078125],
  [1984,47427830.125,109560991.65625],
  [1985,33912021.4375,86081016.015625],
  [1986,26564231.5,74575806.3125],
  [1987,13899075.8125,73494260.59375],
  [1988,15811548.28125,58460405.59375],
  [1989,16368522.859375,89028695.45507812],
  [1990,23038350.8125,80734551.95458984],
  [1991,17515149.90625,67200790.953125],
  [1992,10744278.328125,57528580.24719238],
  [1993,7384179.05859375,32492453.904296875],
  [1994,8573818.671875,50817476.1171875],
  [1995,11757766.275390625,53936607.88562012],
  [1996,10586481.703125,72496644.56958008],
  [1997,11343457.015625,62502488.6953125],
  [1998,10680995.633789062,64056192.64746094],
  [1999,4645778.625,40550161.681640625],
  [2000,4049893.983154297,55646973.829833984],
  [2001,1873971.9296875,37223280.9609375],
  [2002,1866152.71875,62532801.40625],
  [2003,49491.859375,49665084.609375],
  [2004,1255248.375,61401763.884277344],
  [2005,25526956.34375,80671576.859375],
  [2006,94538720,162468351.421875],
  [2007,145105047.109375,321719012.7265625],
  [2008,97073099.5,345321368.953125],
  [2009,211155232,456659924.7588043],
  [2010,185445964.5,492534546.40625],
  [2011,249449615,848874137.875]
];
const investment = {benchmark:"census",period:"independence"};
const investmentCoverageEnd = 2026; // last year considered in this edition's coverage audit
const economy = {network:"class_c",groups:"province",benchmark:"all"};
// County codes outside the atlas's ten-county Mt. Kenya bloc, grouped by former province.
const outsideProvinces = {
  "Coast":[1,2,3,4,5,6], "Eastern (outside Mt. Kenya)":[10,11,15,16,17],
  "Nairobi":[47], "North Eastern":[7,8,9], "Nyanza":[41,42,43,44,45,46],
  "Rift Valley (outside Mt. Kenya)":[23,24,25,26,27,28,29,30,33,34,35,36],
  "Western":[37,38,39,40]
};
const regional = {network:"class_c",metric:"index",peers:5,section:""};
const peerCounts = [3,5,7];
const measures = {
  capita:{name:"Paved km per 10,000 residents",short:"km / 10k residents",method:"Paved kilometres divided by total residents, multiplied by 10,000.",calc:(r,k)=>10000*r[k]/r.population_2025},
  area:{name:"Paved km per 100 km²",short:"km / 100 km²",method:"Paved kilometres divided by census land area, multiplied by 100.",calc:(r,k)=>100*r[k]/r.land_km2},
  share:{name:"Share of Class C network paved",short:"% paved",method:"Paved rural Class C kilometres divided by total rural Class C kilometres, multiplied by 100.",calc:r=>100*r.class_c_paved_km/r.class_c_total_km},
  index:{name:"Population and land index",short:"× Kenya",method:"Divide paved kilometres by the square root of residents times land area. Divide again by Kenya’s pooled index. Kenya equals 1.",calc:(r,k)=>r[k]/Math.sqrt(r.population_2025*r.land_km2)/(national[k]/Math.sqrt(national.population_2025*national.land_km2))},
  gcp:{name:"Paved km per KSh billion of GCP",short:"km / KSh bn",method:"Paved kilometres divided by 2024 gross county product, expressed in billions of Kenyan shillings.",calc:(r,k)=>1000*r[k]/r.gcp_2024_ksh_million},
  km:{name:"Total paved kilometres",short:"km",method:"Sum of the paved kilometres recorded or estimated for the chosen network.",calc:(r,k)=>r[k]}
};
const schema = {county:"County name",county_code:"Three-digit county code, stored as text",population_2025:"Projected total residents",land_km2:"Census land area in km²",gcp_2024_ksh_million:"Nominal 2024 GCP in KSh millions",class_c_total_km:"All rural Class C kilometres",class_c_paved_km:"Paved rural Class C kilometres",mapped_paved_km:"Estimated paved kilometres in the 2023 mapped network"};
const nums = Object.keys(schema).slice(2);
const examples = {
  rank:"SELECT county, class_c_paved_km,\n       class_c_total_km,\n       ROUND(100.0 * class_c_paved_km /\n             class_c_total_km, 1) AS paved_pct\nFROM counties\nWHERE class_c_total_km >= 100\nORDER BY paved_pct DESC;",
  groups:"WITH regions AS (\n  SELECT CASE\n    WHEN county_code BETWEEN '018' AND '022' THEN 'Former Central Province'\n    WHEN county_code BETWEEN '015' AND '017' THEN 'Ukambani'\n    ELSE 'Other counties' END AS region, *\n  FROM counties\n)\nSELECT region, COUNT(*) AS counties,\n       ROUND(10000.0 * SUM(class_c_paved_km) /\n             SUM(population_2025), 2) AS km_per_10000\nFROM regions\nGROUP BY region\nORDER BY km_per_10000 DESC;",
  density:"SELECT county, population_2025,\n       ROUND(land_km2, 0) AS land_km2,\n       class_c_paved_km, class_c_total_km\nFROM counties\nWHERE population_2025 BETWEEN 1000000 AND 1400000\nORDER BY population_2025;"
};
const s={tab:"explore",network:"class_c",metric:"capita",bench:"kenya",ids:new Set(),sort:"value",desc:true,find:"",only:false,sql:examples.rank};
let features=[],rows=[],national={},byCode=new Map(),visible=[],lastSQL=null,worker=null,timeLimit=null,zoom=1,toastTimer;
const textEl=(tag,content)=>{const e=document.createElement(tag);e.textContent=content;return e};
const keyText=v=>v.toLowerCase().replace(/[^a-z0-9]/g,"");
const fmt=(v,n=2)=>Number(v).toLocaleString("en-KE",{maximumFractionDigits:n});
const kmKey=()=>s.network+"_paved_km";
const value=r=>measures[s.metric].calc(r,kmKey());
function pool(set){
  const result=Object.fromEntries(nums.map(k=>[k,0]));
  for(const r of set)for(const k of nums)result[k]+=r[k];
  return result;
}
function number(v){return fmt(v,s.metric==="km"||s.metric==="share"?1:2)}
function cuts(){
  if(s.metric==="index")return [.25,.5,1,2,4];
  if(s.metric==="share")return [5,15,30,45,60];
  if(s.metric==="km")return s.network==="mapped"?[150,350,650,1000,1600]:[25,75,125,200,300];
  if(s.metric==="area")return s.network==="mapped"?[1,3,10,25,50]:[.1,.5,2,5,10];
  if(s.metric==="gcp")return s.network==="mapped"?[1,2,3,4,5]:[.1,.25,.5,.75,1];
  return s.network==="mapped"?[3,5,7,10,15]:[.25,.5,1,2,3];
}
function groupTitle(){
  if(!s.ids.size||s.ids.size===47)return "All Kenya";
  if(s.ids.size===1)return byCode.get([...s.ids][0]).county;
  for(const [k,ids] of Object.entries(groups))if(ids.length===s.ids.size&&ids.every(id=>s.ids.has(id)))return k==="central"?"Former Central Province":"Ukambani";
  return s.ids.size+" selected counties";
}
function stateURL(){
  const u=new URL(location.href),p=new URLSearchParams();
  if(s.tab==="history"){
    p.set("benchmark",investment.benchmark);p.set("period",investment.period);
  }
  if(s.tab==="economy"){
    p.set("network",economy.network);p.set("groups",economy.groups);
    if(economy.benchmark!=="all")p.set("benchmark",economy.benchmark);
  }
  if(s.tab==="regions"){
    p.set("network",regional.network);p.set("measure",regional.metric);
    if(regional.section)p.set("section",regional.section);
    if(regional.peers!==5)p.set("peers",regional.peers);
  }
  if(s.tab==="query")p.set("sql",s.sql);
  if(s.tab==="explore"){
    p.set("network",s.network);p.set("measure",s.metric);p.set("benchmark",s.bench);
    if(s.ids.size)p.set("counties",[...s.ids].sort().join(","));
    if(s.find)p.set("find",s.find);
    if(s.only)p.set("selected","1");
    p.set("order",s.sort+"."+ (s.desc?"desc":"asc"));
  }
  u.hash=s.tab+(p.size?"?"+p.toString():"");return u.href;
}
function track(){history.replaceState(null,"",stateURL())}
function readURL(){
  const hash=location.hash.slice(1),pos=hash.indexOf("?");
  const tab=pos<0?hash:hash.slice(0,pos);s.tab=["findings","explore","query","sources","regions","economy","history"].includes(tab)?tab:"findings";
  regional.section="";
  if(s.tab==="history"){
    const params=new URLSearchParams(pos<0?"":hash.slice(pos+1));
    investment.benchmark=params.get("benchmark")==="fixed"?"fixed":"census";
    investment.period=params.get("period")==="calendar"?"calendar":"independence";
  }
  if(s.tab==="economy"){
    const params=new URLSearchParams(pos<0?"":hash.slice(pos+1));
    economy.network=params.get("network")==="mapped"?"mapped":"class_c";
    economy.groups=params.get("groups")==="bloc"?"bloc":"province";
    economy.benchmark=params.get("benchmark")==="outside-capital"?"outside-capital":"all";
  }
  if(pos<0)return;
  const p=new URLSearchParams(hash.slice(pos+1));
  if(s.tab==="regions"){
    regional.network=p.get("network")==="mapped"?"mapped":"class_c";
    regional.metric=regionMetricKeys().includes(p.get("measure"))?p.get("measure"):"index";
    const peers=Number(p.get("peers"));
    regional.peers=peerCounts.includes(peers)?peers:5;
    regional.section=p.get("section")==="density"?"density":"";
  }
  if(s.tab==="query"&&p.has("sql"))s.sql=p.get("sql").slice(0,16000);
  if(s.tab!=="explore")return;
  s.network=p.get("network")==="mapped"?"mapped":"class_c";
  s.metric=Object.hasOwn(measures,p.get("measure"))?p.get("measure"):"capita";
  if(s.metric==="share"&&s.network==="mapped")s.metric="capita";
  s.bench=p.get("benchmark")==="rest"?"rest":"kenya";
  s.ids=new Set((p.get("counties")||"").split(",").filter(id=>byCode.has(id)));
  s.find=(p.get("find")||"").slice(0,100);s.only=p.get("selected")==="1";
  const [sort,dir]=(p.get("order")||"value.desc").split(".");
  s.sort=["value","km","county","people"].includes(sort)?sort:"value";s.desc=dir!=="asc";
}
function page(){
  readURL();
  document.querySelectorAll(".view").forEach(v=>{v.hidden=v.id!==s.tab});
  document.querySelectorAll("[data-tab]").forEach(a=>{if(a.dataset.tab===s.tab)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  if($("sql").value!==s.sql){$("sql").value=s.sql;invalidateSQL();}
  if(s.tab==="explore")render();
  if(s.tab==="history")renderInvestment();
  if(s.tab==="economy")renderEconomy();
  if(s.tab==="regions"){
    renderRegions();
    if(regional.section==="density")requestAnimationFrame(focusDensity);
  }
}
function annualInvestment() {
  return investmentExpenditure.map(([year, actual, nationalSpend]) => {
    const census = investment.benchmark === "fixed" ? investmentCensuses[0] :
      investmentCensuses.findLast(([censusYear]) => censusYear <= year);
    const [censusYear, regionPopulation, nationalPopulation] = census;
    const expected = nationalSpend * regionPopulation / nationalPopulation;
    return {year, actual, nationalSpend, expected, gap:actual-expected,
      censusYear, regionPopulation, nationalPopulation};
  });
}

function investmentPeriods(annual) {
  const first = investment.period === "calendar" ? 1960 : 1963;
  const periods = [];
  for (let decade = first; decade <= investmentCoverageEnd; decade += 10) {
    const start = Math.max(decade, 1963);
    const end = Math.min(decade+9, investmentCoverageEnd);
    const entries = annual.filter(row => row.year >= start && row.year <= end);
    const sum = key => entries.reduce((total, row) => total+row[key], 0);
    const actual = sum("actual"), expected = sum("expected"), gap = actual-expected;
    const years = entries.length;
    periods.push({start, end, years, elapsed:end-start+1, actual, expected, gap,
      nationalSpend:sum("nationalSpend"), average:years ? gap/years : null,
      percent:expected ? 100*gap/expected : null,
      observed:entries.map(row => row.year).join(" ")});
  }
  return periods;
}

function renderInvestment() {
  $("history-period").value = investment.period;
  $("history-benchmark").value = investment.benchmark;
  const annual = annualInvestment(), periods = investmentPeriods(annual);
  const complete = periods.filter(row => row.years === 10);
  const average = complete.reduce((sum, row) => sum+row.gap, 0)/complete.length;
  const money = amount => fmt(amount/1000000, 2);
  const gapMoney = amount => signed(amount/1000000, 2);
  $("history-average").textContent = "US$"+money(Math.abs(average))+"m "+(average >= 0 ? "above" : "below");
  $("history-average-note").textContent = "Mean difference from the population benchmark across "+complete.length+
    " complete decades ("+complete[0].start+"–"+complete.at(-1).end+"), in constant 2000 dollars. "+
    complete.filter(row => row.gap>0).length+" of those decades were above the benchmark.";
  const allGap = annual.reduce((sum, row) => sum+row.gap, 0);
  const allExpected = annual.reduce((sum, row) => sum+row.expected, 0);
  const direction = allGap >= 0 ? "above" : "below";
  $("history-all-years").textContent = "Across all "+annual.length+" observed years (1963–2011), spending averaged US$"+
    money(Math.abs(allGap)/annual.length)+"m per year "+direction+" expectation. The cumulative amount was "+
    fmt(100*Math.abs(allGap)/allExpected,1)+"% "+direction+" the benchmark.";
  const peak = Math.max(...periods.map(row => Math.abs(row.percent ?? 0)));
  const chart = $("history-chart"), body = $("history-rows");
  chart.replaceChildren();
  body.replaceChildren();
  for (const row of periods) {
    const label = row.start+"–"+row.end;
    const cells = [label,row.years+" / "+row.elapsed];
    if (row.years) {
      cells.push(money(row.nationalSpend),money(row.actual),money(row.expected),
        gapMoney(row.gap),gapMoney(row.average),signed(row.percent)+"%");
      const line = document.createElement("div");
      line.className = "history-bar";
      const track = document.createElement("span"), bar = document.createElement("i");
      track.className = "history-track";
      bar.className = row.gap < 0 ? "below" : "above";
      bar.style.width = (50*Math.abs(row.percent)/peak)+"%";
      track.setAttribute("aria-hidden","true");
      track.append(bar);
      line.append(textEl("span",row.years < row.elapsed ? label+"*" : label),track,textEl("b",signed(row.percent)+"%"));
      chart.append(line);
    } else {
      cells.push("—","—","—","—","—","—");
    }
    const tr = document.createElement("tr");
    const th = textEl("th",cells.shift()); th.scope = "row"; tr.append(th);
    for (const value of cells) tr.append(textEl("td",value));
    body.append(tr);
  }
  const partial = periods.find(row => row.years && row.years < row.elapsed);
  $("history-coverage").textContent = (partial ? "* "+partial.start+"–"+partial.end+" uses "+partial.years+
    " observed years ("+partial.start+"–2011). " : "")+
    "Dashes mark years without comparable expenditure data. Missing years contribute to neither the sums nor the averages.";
  $("history-decades-csv").onclick = () => downloadCSV("Mt_Kenya_Road_Investment_Decades_2026-12-13.csv",
    ["benchmark","grouping","start","end","years_observed","years_elapsed","observed_years","kenya_2000_usd",
     "regional_2000_usd","expected_2000_usd","gap_2000_usd","mean_annual_gap_2000_usd","gap_pct_of_expected"],
    periods.map(r => [investment.benchmark,investment.period,r.start,r.end,r.years,r.elapsed,r.observed,
      ...(r.years ? [r.nationalSpend,r.actual,r.expected,r.gap,r.average,r.percent] : ["","","","","",""])]));
  $("history-years-csv").onclick = () => downloadCSV("Mt_Kenya_Road_Investment_Annual_2026-12-13.csv",
    ["year","benchmark","census_year","regional_population","national_population","kenya_2000_usd",
      "regional_2000_usd","expected_2000_usd","gap_2000_usd"],
    annual.map(r => [r.year,investment.benchmark,r.censusYear,r.regionPopulation,r.nationalPopulation,
      r.nationalSpend,r.actual,r.expected,r.gap]));
}
function focusDensity(){
  $("density-title").focus({preventScroll:true});
  $("density-panel").scrollIntoView({block:"start"});
}
function economicResult(name,members,col,base){
  const totals=pool(members);
  const outputShare=100*totals.gcp_2024_ksh_million/base.gcp_2024_ksh_million;
  const actual=totals[col],expected=base[col]*outputShare/100;
  return {name,members,outputBn:totals.gcp_2024_ksh_million/1000,outputShare,actual,
    roadShare:100*actual/base[col],expected,gap:actual-expected,difference:100*(actual-expected)/expected};
}
function signed(v,precision=1){
  return (v>0?"+":v<0?"−":"")+fmt(Math.abs(v),precision);
}
function economicTable(id,caption,results){
  const table=document.createElement("table");
  table.createCaption().textContent=caption;
  table.caption.className="sr";
  const header=table.createTHead().insertRow();
  const otherHeader=economy.benchmark==="all"?"Gap excl. Nairobi (%)":"Gap incl. Nairobi (%)";
  for(const label of ["Area","Counties","GCP (KSh bn)","Output share","Road share","Actual km","Expected km","Gap (km)","Gap (%)",otherHeader]){
    const cell=textEl("th",label);cell.scope="col";header.append(cell);
  }
  const body=table.createTBody();
  for(const r of results){
    const line=body.insertRow();
    const name=textEl("th",r.name);name.scope="row";line.append(name);
    const values=[r.members.length,fmt(r.outputBn,1),fmt(r.outputShare,1)+"%",fmt(r.roadShare,1)+"%",
      fmt(r.actual,1),fmt(r.expected,1),signed(r.gap),displayGap(r.difference),r.other?displayGap(r.other.difference):"—"];
    for(const v of values)line.insertCell().textContent=v;
  }
  $(id).replaceChildren(table);
}
function displayGap(v){
  return signed(v,Math.abs(v)>99.9&&Math.abs(v)<100?2:1)+"%";
}
function economicBars(results){
  const box=$("econ-bars");box.replaceChildren();
  for(const r of results){
    box.append(textEl("h3",r.name));
    for(const [label,value,kind] of [["Economic output",r.outputShare,"output"],["Paved roads",r.roadShare,"roads"]]){
      const row=document.createElement("div");row.className="econ-bar";
      const track=document.createElement("div"),fill=document.createElement("div");
      track.className="bar-track";track.setAttribute("aria-hidden","true");
      fill.className="bar-fill "+kind;fill.style.width=value+"%";track.append(fill);
      row.append(textEl("span",label),track,textEl("b",fmt(value,2)+"%"));box.append(row);
    }
  }
}
function renderEconomy(){
  const col=economy.network+"_paved_km";
  const mountIds=blocs[mountName];
  const mount=rows.filter(r=>mountIds.includes(Number(r.county_code)));
  const rest=rows.filter(r=>!mountIds.includes(Number(r.county_code)));
  const noCapital=pool(rows.filter(r=>r.county_code!=="047"));
  const exclude=economy.benchmark==="outside-capital";
  const base=exclude?noCapital:national;
  function compare(name,members){
    const all=economicResult(name,members,col,national);
    const subset=members.filter(r=>r.county_code!=="047");
    const reduced=subset.length?economicResult(name,subset,col,noCapital):null;
    const selected=exclude?reduced:all;
    return selected&&{...selected,all,reduced,other:exclude?all:reduced};
  }
  const mt=compare(mountName,mount),outside=compare("Rest of Kenya",rest);
  const pair=[mt,outside];
  const ordered=(a,b)=>b.gap-a.gap||a.name.localeCompare(b.name);
  const counties=mount.map(r=>compare(r.county,[r])).sort(ordered);
  const byBloc=economy.groups==="bloc";
  $("econ-north-rift").hidden=!(byBloc && economy.network==="class_c");
  const memberships=byBloc?Object.fromEntries(Object.entries(blocs).filter(([name])=>name!==mountName)):outsideProvinces;
  const regions=Object.entries(memberships).map(([name,ids])=>
    compare(name,rest.filter(r=>ids.includes(Number(r.county_code))))).filter(Boolean);
  if(byBloc){
    const covered=new Set(regions.flatMap(r=>r.members));
    const ungrouped=outside.members.filter(r=>!covered.has(r));
    if(ungrouped.length)regions.push(compare("Nairobi (outside the listed blocs)",ungrouped));
  }
  regions.sort(ordered);
  $("econ-network").value=economy.network;$("econ-groups").value=economy.groups;
  $("econ-benchmark").value=economy.benchmark;
  $("econ-chart-title").textContent=exclude?"Shares across the 46 counties excluding Nairobi":"Share of the national total";
  $("econ-comparison-title").textContent="Mt. Kenya and the other "+outside.members.length+" counties combined";
  economicBars(pair);
  const points=mt.roadShare-mt.outputShare;
  $("econ-headline").textContent=signed(points,2)+" percentage points";
  $("econ-takeaway").textContent="For every 100 km of this paved network, "+fmt(mt.roadShare,2)+" km lie in Mt. Kenya. Its output share would imply "+fmt(mt.outputShare,2)+" km. Across the network that amounts to "+fmt(mt.gap,0)+" additional kilometres, or "+fmt(mt.difference,1)+"% above the output benchmark.";
  const nairobi=byCode.get("047");
  $("econ-sensitivity").textContent="Across the rest of Kenya, "+fmt(outside.roadShare,1)+"% of the paved kilometres sit alongside "+fmt(outside.outputShare,1)+"% of economic output. That amounts to "+fmt(-outside.gap,0)+" km below the benchmark ("+displayGap(outside.difference)+").";
  $("econ-base").textContent="The "+(exclude?"46 counties outside Nairobi":"47 counties")+" produced KSh "+fmt(base.gcp_2024_ksh_million/1000000,2)+" trillion in 2024 and account for "+fmt(base[col],1)+" paved km in this inventory.";
  const city=economicResult("Nairobi",[nairobi],col,national);
  const {all,reduced}=mt;
  $("econ-nairobi-scope").textContent="Nairobi produced KSh "+fmt(city.outputBn/1000,2)+" trillion ("+fmt(city.outputShare,1)+"% of county output). It accounts for "+fmt(city.actual,1)+" of "+fmt(national[col],1)+" paved km ("+fmt(city.roadShare,2)+"%) in this inventory. "+(economy.network==="class_c"?"The rural Class C inventory omits the city’s urban street network.":"The broader mapped inventory includes urban roads.");
  $("econ-nairobi-result").textContent="Removing Nairobi from both totals raises Mt. Kenya’s output share from "+fmt(all.outputShare,2)+"% to "+fmt(reduced.outputShare,2)+"%. Its road share goes from "+fmt(all.roadShare,2)+"% to "+fmt(reduced.roadShare,2)+"%. The same "+fmt(mt.actual,1)+" actual km are compared with "+fmt(all.expected,1)+" km including Nairobi and "+fmt(reduced.expected,1)+" km excluding it. The gap falls from "+fmt(all.gap,1)+" to "+fmt(reduced.gap,1)+" km, a "+fmt(100*(1-reduced.gap/all.gap),1)+"% reduction. Mt. Kenya is "+fmt(reduced.difference,1)+"% above the revised expectation.";
  const crossed=counties.filter(r=>r.all.gap>0&&r.reduced.gap<0);
  const listNames=new Intl.ListFormat("en",{style:"long",type:"conjunction"});
  $("econ-nairobi-flips").textContent=counties.filter(r=>r.reduced.gap>0).length+" of ten Mt. Kenya counties still exceed the benchmark without Nairobi. "+listNames.format(crossed.map(r=>r.name))+" move below it. The other 36 counties together record "+fmt(outside.reduced.actual,1)+" km against "+fmt(outside.reduced.expected,1)+" expected ("+displayGap(outside.reduced.difference)+").";
  const rankedByPercent=[...counties].sort((a,b)=>b.difference-a.difference);
  const below=counties.filter(r=>r.gap<0);
  $("econ-county-note").textContent=counties.filter(r=>r.gap>0).length+" of the ten counties exceed the selected benchmark. "+listNames.format(below.map(r=>r.name+" ("+signed(r.gap)+" km)"))+" "+(below.length===1?"falls":"fall")+" below it. The table orders the counties by their gap in kilometres.";
  const leaders=counties.slice(0,3);
  const leadingGap=leaders.reduce((total,r)=>total+r.gap,0);
  $("econ-concentration").textContent=listNames.format(leaders.map(r=>r.name))+" together account for "+fmt(leadingGap,1)+" km of the bloc’s "+fmt(mt.gap,1)+" km net gap ("+fmt(100*leadingGap/mt.gap,1)+"%). Relative to its own output, "+rankedByPercent[0].name+" is furthest above expectation at "+displayGap(rankedByPercent[0].difference)+".";
  $("econ-region-note").textContent=byBloc?
    "The Regions tab uses these economic blocs. Seven counties belong to two blocs, so adding the rows would count them twice. The combined benchmark above counts each once.":
    "Each of the "+outside.members.length+" counties appears once. Eastern and Rift Valley exclude their Mt. Kenya members. These "+regions.length+" rows sum to the rest-of-Kenya total before rounding.";
  const regionalRates=[...regions].sort((a,b)=>b.difference-a.difference);
  const reading=(subset,direction)=>subset.length?listNames.format(subset.map(r=>r.name+" ("+displayGap(r.difference)+")"))+" "+(subset.length===1?"is":"are")+" "+direction+" the selected benchmark.":"";
  $("econ-region-reading").textContent=[reading(regionalRates.filter(r=>r.gap>0),"above"),reading(regionalRates.filter(r=>r.gap<0),"below")].join(" ").trim();
  const changed=regions.filter(r=>r.reduced&&r.all.gap>0&&r.reduced.gap<0);
  $("econ-region-crossing").textContent=changed.length?listNames.format(changed.map(r=>r.name+" ("+displayGap(r.all.difference)+" to "+displayGap(r.reduced.difference)+")"))+" "+(changed.length===1?"moves":"move")+" from above to below expectation when Nairobi is excluded.":"Every region shown in both benchmarks stays on the same side of its expected road length when Nairobi is excluded.";
  economicTable("econ-summary-table","Mt. Kenya versus the rest of Kenya",pair);
  economicTable("econ-mount-table","Ten Mt. Kenya counties, ranked by the gap in kilometres",counties);
  economicTable("econ-region-table","Regions outside Mt. Kenya, ranked by the gap in kilometres",regions);
  const members=$("econ-members");members.replaceChildren();
  for(const r of regions){
    members.append(textEl("dt",r.name),textEl("dd",r.members.map(m=>m.county).sort().join(", ")));
  }
  $("econ-csv").onclick=()=>{
    const records=[];
    for(const [scope,results] of [["national comparison",pair],["Mt. Kenya county",counties],[economy.groups,regions]]){
      for(const r of results)records.push([economy.network,scope,r.name,r.members.length,
        r.members.map(m=>m.county_code).sort().join(" "),r.outputBn,100*r.outputBn*1000/national.gcp_2024_ksh_million,100*r.actual/national[col],r.actual,r.expected,r.gap,r.difference,
        economy.benchmark,r.outputShare,r.roadShare,r.all.difference,r.reduced?.difference??null]);
    }
    downloadCSV("Kenya_Roads_Economic_Output_Comparison_2026-12-12.csv",
      ["network","group_type","area","counties","county_codes","gcp_2024_ksh_bn","national_output_pct","national_paved_pct","actual_paved_km","expected_paved_km","gap_km","gap_pct_of_expected",
        "benchmark","benchmark_output_share_pct","benchmark_road_share_pct","gap_pct_including_nairobi","gap_pct_excluding_nairobi"],records);
  };
}
function regionMetricKeys(){
  return regional.network==="class_c"?["index","capita","area","share"]:["index","capita","area"];
}
function regionExplorerLink(members){
  const params=new URLSearchParams({network:regional.network,measure:regional.metric,benchmark:"rest",
    counties:members.map(r=>r.county_code).sort().join(","),selected:"1",order:"value.desc"});
  return "#explore?"+params;
}
function blocQuery(){
  const col=regional.network+"_paved_km";
  const memberships=Object.entries(blocs).flatMap(([name,ids])=>
    ids.map(id=>"  ('"+name+"','"+String(id).padStart(3,"0")+"')")).join(",\n");
  const order={index:"service_index",capita:"km_per_10k",area:"km_per_100_km2",share:"paved_pct"}[regional.metric];
  const share=regional.network==="class_c"?",\n       100.0 * SUM("+col+") / SUM(class_c_total_km) AS paved_pct":"";
  return "WITH membership(bloc, county_code) AS (VALUES\n"+memberships+"\n),\n"+
    "national AS (SELECT SUM("+col+") AS km, SUM(population_2025) AS people, SUM(land_km2) AS land FROM counties)\n"+
    "SELECT bloc, COUNT(*) AS counties, SUM("+col+") AS paved_km,\n"+
    "       10000.0 * SUM("+col+") / SUM(population_2025) AS km_per_10k,\n"+
    "       100.0 * SUM("+col+") / SUM(land_km2) AS km_per_100_km2,\n"+
    "       (SUM("+col+") / km) * sqrt((1.0 * people / SUM(population_2025)) * (land / SUM(land_km2))) AS service_index"+share+"\n"+
    "FROM counties JOIN membership USING (county_code) CROSS JOIN national\nGROUP BY bloc ORDER BY "+order+" DESC, bloc;";
}
function renderRegions(){
  const col=regional.network+"_paved_km",metric=measures[regional.metric];
  const rate=r=>metric.calc(r,col);
  const pack=(name,members)=>({name,members,totals:pool(members)});
  const ranked=Object.entries(blocs).map(([name,ids])=>pack(name,rows.filter(r=>ids.includes(Number(r.county_code)))))
    .sort((a,b)=>rate(b.totals)-rate(a.totals)||a.name.localeCompare(b.name));
  const mount=ranked.find(g=>g.name===mountName);
  const peer=ranked.find(g=>g!==mount);
  const rest=pack("Rest of Kenya",rows.filter(r=>!mount.members.includes(r)));
  const strongest=pack("Top 10 individual counties outside Mt. Kenya",[...rest.members]
    .sort((a,b)=>rate(b)-rate(a)||a.county_code.localeCompare(b.county_code)).slice(0,10));
  const display=v=>fmt(v,regional.metric==="share"?1:2);
  $("region-network").value=regional.network;
  $("region-metric").replaceChildren(...regionMetricKeys().map(k=>new Option(measures[k].name,k)));
  $("region-metric").value=regional.metric;
  $("region-chart-title").textContent=metric.name;
  $("region-unit").textContent=regional.metric==="index"?"Kenya = 1 · paved kilometres adjusted for population and land area":metric.short;
  const series=[mount,rest,peer,strongest],max=Math.max(...series.map(g=>rate(g.totals)));
  $("region-bars").replaceChildren(...series.map((g,i)=>{
    const row=document.createElement("div"),name=textEl("a",g.name+" · "+g.members.length),track=document.createElement("div"),fill=document.createElement("div");
    name.href=regionExplorerLink(g.members);track.className="bar-track";fill.className="bar-fill bar-"+i;fill.style.width=100*rate(g.totals)/max+"%";
    track.append(fill);row.append(name,textEl("strong",display(rate(g.totals))),track);return row;
  }));
  $("region-finding").textContent="Mt. Kenya has "+fmt(rate(mount.totals)/rate(rest.totals))+"× the rate in the other 37 counties and "+
    fmt(rate(mount.totals)/rate(peer.totals))+"× the rate in "+peer.name+", the highest-ranked other bloc on this measure.";
  $("memberships").replaceChildren(...[mount,peer,strongest].map((g,i)=>{
    const d=document.createElement("details"),label=[mountName,"Strongest other bloc · "+peer.name,"Top 10 outside Mt. Kenya"][i];
    d.append(textEl("summary",label),textEl("p",g.members.map(r=>r.county).sort().join(", ")+"."));
    return d;
  }));
  const keys=["capita","area","index"];if(regional.network==="class_c")keys.push("share");
  $("bloc-share").hidden=regional.network!=="class_c";
  $("bloc-rows").replaceChildren(...ranked.map(g=>{
    const tr=document.createElement("tr"),td=document.createElement("td"),link=textEl("a",g.name);
    link.href=regionExplorerLink(g.members);td.append(link);tr.append(td,textEl("td",g.members.length),textEl("td",fmt(g.totals[col],1)));
    for(const k of keys)tr.append(textEl("td",fmt(measures[k].calc(g.totals,col),k==="share"?1:2)));
    return tr;
  }));
  $("bloc-query").href="#query?"+new URLSearchParams({sql:blocQuery()});
  const note=regional.network==="class_c"?"2025 provisional KeRRA rural Class C inventory. Nairobi records just 0.5 km of rural Class C road.":"January 2023 mapped road network with estimated paved surfaces.";
  $("region-note").textContent=note+" The top ten are selected individually on the chosen measure and then pooled as a same-size comparison. The Lake and North Rift blocs share Nandi and Trans Nzoia. Road supply alone cannot establish household access or explain investment decisions.";
  renderDensity(mount,rest,col);
}
const popDensity = r => r.population_2025 / r.land_km2;
function renderDensity(mount,rest,col){
  const actual=mount.totals[col],outside=rest.totals[col];
  const share=km=>100*km/(km+outside);
  const rankedPeers=mount.members.map(county=>{
    const density=popDensity(county);
    const candidates=rest.members.map(peer=>({peer,distance:Math.abs(Math.log(popDensity(peer)/density))}));
    candidates.sort((a,b)=>a.distance-b.distance || a.peer.county_code.localeCompare(b.peer.county_code));
    return {county,density,peers:candidates.map(c=>c.peer)};
  }).sort((a,b)=>a.county.county.localeCompare(b.county.county));
  const scenarios=peerCounts.map(count=>{
    const matches=rankedPeers.map(({county,density,peers})=>{
      const closest=peers.slice(0,count), totals=pool(closest);
      return {county,density,closest,peerLand:totals.land_km2,peerKm:totals[col],
        expected:county.land_km2*totals[col]/totals.land_km2};
    });
    const expected=matches.reduce((sum,m)=>sum+m.expected,0);
    return {count,matches,expected,gap:share(actual)-share(expected)};
  });
  const current=scenarios.find(value=>value.count===regional.peers);
  const roadName=regional.network==="class_c"?"paved rural Class C road kilometres in the provisional 2025 inventory":"estimated paved kilometres in the 2023 mapped network";
  $("density-scope").textContent="Share of Kenya’s "+roadName+". The ten Mt. Kenya counties contain "+
    fmt(100*mount.totals.population_2025/national.population_2025,1)+"% of residents on "+fmt(100*mount.totals.land_km2/national.land_km2,1)+"% of national land area.";
  $("density-actual").textContent=fmt(share(actual),1)+"%";
  $("density-expected").textContent=fmt(share(current.expected),1)+"%";
  $("density-gap").textContent=(current.gap>0?"+":"")+current.gap.toFixed(1)+" percentage points";
  const kmGap=actual-current.expected;
  $("density-finding").textContent="Mt. Kenya has "+fmt(actual,0)+" paved km. Counties of similar population density elsewhere imply "+
    fmt(current.expected,0)+" km across the same land area. That leaves "+fmt(Math.abs(kmGap),0)+" km "+
    (kmGap>=0?"above":"below")+" the benchmark ("+fmt(100*Math.abs(kmGap)/current.expected,1)+"% "+(kmGap>=0?"more":"less")+").";
  const gaps=scenarios.map(scenario=>scenario.gap);
  $("density-sensitivity").textContent="With 3, 5 or 7 peers, the gap ranges from "+Math.min(...gaps).toFixed(1)+" to "+Math.max(...gaps).toFixed(1)+" percentage points.";
  $("density-denominator").textContent="Both shares hold the other 37 counties at their observed "+fmt(outside,1)+" km. The observed national total is "+
    fmt(outside+actual,1)+" km. Replacing Mt. Kenya’s observed kilometres with its matched estimate gives a national total of "+
    fmt(outside+current.expected,1)+" km for the expected share. The peer-count range shows sensitivity to the comparison group.";
  $("density-k").value=regional.peers;
  $("density-jump").href="#regions?"+new URLSearchParams({network:regional.network,measure:regional.metric,section:"density",peers:regional.peers});
  $("density-rows").replaceChildren(...current.matches.map(m=>{
    const tr=document.createElement("tr");
    const densities=m.closest.map(popDensity);
    const values=[m.county.county,fmt(m.density,0),fmt(Math.min(...densities),0)+"–"+fmt(Math.max(...densities),0),
      fmt(m.county[col],1),fmt(m.expected,1),m.closest.map(r=>r.county).join(", ")];
    tr.append(...values.map(v=>textEl("td",v)));
    return tr;
  }));
  $("density-csv").onclick=()=>downloadCSV("Kenya_Density_Matched_Road_Comparison_2026-12-12.csv",
    ["county","network","population_2025","land_km2","residents_per_km2","observed_paved_km","expected_paved_km","peer_count","pooled_peer_paved_km","pooled_peer_land_km2","peers"],
    current.matches.map(m=>[m.county.county,regional.network,m.county.population_2025,m.county.land_km2,m.density,m.county[col],m.expected,current.count,m.peerKm,m.peerLand,m.closest.map(r=>r.county).join(", ")]));
}
function selectCounty(id){
  if(s.ids.has(id))s.ids.delete(id);else s.ids.add(id);
  render();syncChoices();track();
}
function setGroup(ids){s.ids=new Set(ids);render();syncChoices();track()}
function svgEl(name,attrs){const e=document.createElementNS(ns,name);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));return e}
function xy(lon,lat){return [(lon-37.8)*41.5+346,(.4-lat)*41.5+235]}
function drawMap(){
  const project=ring=>ring.map(([lon,lat],i)=>(i?"L":"M")+xy(lon,lat).map(v=>v.toFixed(2)).join(",")).join("")+"Z";
  for(const f of features){
    const r=f.properties, polys=f.geometry.type==="Polygon"?[f.geometry.coordinates]:f.geometry.coordinates;
    const path=svgEl("path",{d:polys.flatMap(poly=>poly.map(project)).join(""),"fill-rule":"evenodd",tabindex:"0",role:"button",class:"county","data-id":r.county_code});
    path.addEventListener("click",()=>selectCounty(r.county_code));
    path.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();selectCounty(r.county_code)}});
    for(const ev of ["pointerenter","focus"])path.addEventListener(ev,()=>{const t=$("tip");t.textContent=r.county+" · "+number(value(r))+" "+measures[s.metric].short;t.hidden=false});
    for(const ev of ["pointerleave","blur"])path.addEventListener(ev,()=>{$("tip").hidden=true});
    $("paths").append(path);
  }
  for(const [name,x,y] of [["ETHIOPIA",382,28],["UGANDA",66,216],["SOMALIA",562,245],["TANZANIA",179,408],["Indian Ocean",505,423]]){
    const t=svgEl("text",{x,y,class:"neighbour","text-anchor":"middle"});t.textContent=name;$("countries").append(t);
  }
}
function drawZoom(){const v=$("kenya-map");const w=(window.matchMedia("(max-width:700px)").matches?500:690)/zoom,h=472/zoom;v.setAttribute("viewBox",[(690-w)/2,(472-h)/2,w,h].join(" "));$("zoom-in").disabled=zoom>=2;$("zoom-out").disabled=zoom<=1;$("zoom-reset").disabled=zoom===1}
function render(){
  $("network").value=s.network;$("benchmark").value=s.bench;
  const metric=$("metric");metric.replaceChildren();
  for(const [k,m] of Object.entries(measures))if(k!=="share"||s.network==="class_c")metric.add(new Option(m.name,k));
  metric.value=s.metric;$("map-title").textContent=measures[s.metric].name;
  $("map-sub").textContent=s.network==="class_c"?"KeRRA rural Class C inventory · 2025 provisional":"OpenStreetMap network · January 2023 · estimated surface";
  const bounds=cuts();
  for(const p of $("paths").children){const r=byCode.get(p.dataset.id),v=value(r);p.style.fill=palette[bounds.filter(b=>v>=b).length];p.classList.toggle("picked",s.ids.has(r.county_code));p.setAttribute("aria-pressed",String(s.ids.has(r.county_code)));p.setAttribute("aria-label",r.county+", "+number(v)+" "+measures[s.metric].short)}
  $("legend").replaceChildren(...palette.map((c,i)=>{const label=i===0?"< "+bounds[0]:i===bounds.length?"≥ "+bounds[i-1]:bounds[i-1]+"–<"+bounds[i];const el=textEl("span",label);el.style.borderTopColor=c;return el}));
  const focus=s.ids.size?rows.filter(r=>s.ids.has(r.county_code)):rows;
  const rest=rows.filter(r=>!s.ids.has(r.county_code));
  const b=s.bench==="kenya"?national:s.ids.size>0&&rest.length?pool(rest):null;
  const v=value(pool(focus));$("group-name").textContent=groupTitle()+" · "+focus.length+" "+(focus.length===1?"county":"counties");
  $("group-value").textContent=number(v);$("group-unit").textContent=measures[s.metric].short;
  const bn=s.bench==="kenya"?"Kenya":"the other "+rest.length+" counties";
  $("comparison").textContent=!b?"Select between 1 and 46 counties to compare with the rest.":value(b)===0?"The benchmark is zero. A ratio is undefined.":s.ids.size===0?"Select a county or group to compare with Kenya.":fmt(v/value(b))+"× "+bn+" ("+number(value(b))+" "+measures[s.metric].short+").";
  $("pick").firstChild.textContent=s.ids.size?s.ids.size+" selected ":"Choose counties ";$("clear").disabled=!s.ids.size;
  $("search").value=s.find;$("only").checked=s.only;renderTable();
}
function renderTable(){
  visible=rows.filter(r=>keyText(r.county).includes(keyText(s.find))&&(!s.only||s.ids.has(r.county_code)));
  const sortValue={county:r=>r.county,km:r=>r[kmKey()],people:r=>r.population_2025,value};
  visible.sort((a,b)=>{const x=sortValue[s.sort](a),y=sortValue[s.sort](b);return (typeof x==="string"?x.localeCompare(y):x-y)*(s.desc?-1:1)||a.county.localeCompare(b.county)});
  $("value-header").textContent=measures[s.metric].short;
  for(const btn of document.querySelectorAll("[data-sort]")){const th=btn.closest("th");if(btn.dataset.sort===s.sort)th.setAttribute("aria-sort",s.desc?"descending":"ascending");else th.removeAttribute("aria-sort")}
  $("table-caption").textContent=visible.length+" of 47 counties · "+(s.network==="class_c"?"Rural Class C network":"Mapped paved network");
  const body=$("rows");body.replaceChildren();
  for(const r of visible){
    const tr=document.createElement("tr"),td=document.createElement("td"),lab=document.createElement("label"),check=document.createElement("input");
    lab.className="rowcounty";check.type="checkbox";check.checked=s.ids.has(r.county_code);tr.classList.toggle("pickedrow",check.checked);
    check.addEventListener("change",()=>{selectCounty(r.county_code);const newCheck=body.querySelector('[data-code="'+r.county_code+'"]');if(newCheck)newCheck.focus({preventScroll:true});else $("only").focus()});
    check.dataset.code=r.county_code;lab.append(check,r.county);td.append(lab);tr.append(td,textEl("td",fmt(r[kmKey()],1)),textEl("td",fmt(r.population_2025,0)),textEl("td",number(value(r))));body.append(tr);
  }
  if(!visible.length){const tr=document.createElement("tr"),td=textEl("td","No counties match these filters.");td.colSpan=4;tr.append(td);body.append(tr)}
  $("csv").disabled=!visible.length;
}
function syncChoices(){
  for(const input of $("choices").querySelectorAll("input"))input.checked=s.ids.has(input.value);
}
function fillChoices(){
  const box=$("choices");box.replaceChildren();const filter=keyText($("county-find").value);
  for(const r of [...rows].sort((a,b)=>a.county.localeCompare(b.county))){
    if(!keyText(r.county).includes(filter))continue;
    const lab=document.createElement("label"),input=document.createElement("input");input.type="checkbox";input.value=r.county_code;input.checked=s.ids.has(input.value);input.addEventListener("change",()=>selectCounty(input.value));lab.append(input,r.county);box.append(lab);
  }
  if(!box.children.length)box.append(textEl("p","No matching counties."));
}
function downloadCSV(filename,cols,records){
  const quote=v=>{let t=v==null?"":String(v);if(typeof v==="string"&&/^[\s]*[=+@\-\t\r]/.test(t))t="'"+t;return '"'+t.replaceAll('"','""')+'"'};
  const csv=[cols,...records].map(r=>r.map(quote).join(",")).join("\r\n");
  const url=URL.createObjectURL(new Blob(["\ufeff",csv],{type:"text/csv;charset=utf-8"})),a=document.createElement("a");
  a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
function stopWorker(){clearTimeout(timeLimit);if(worker)worker.terminate();worker=null;$("run").disabled=false}
function invalidateSQL(){stopWorker();lastSQL=null;$("sql-csv").disabled=true;$("sql-status").textContent="";$("sql-output").replaceChildren(textEl("p","Run a query to see its results."))}
function runQuery(){
  invalidateSQL();if(!s.sql.trim()){ $("sql-status").textContent="Enter a SELECT query first.";return }
  $("run").disabled=true;$("sql-status").textContent="Running query…";
  const error=msg=>{stopWorker();$("sql-status").textContent=msg;$("sql-output").replaceChildren()};
  worker=new Worker("query-worker.js");
  worker.onerror=()=>error("The SQL engine could not start. Reload the page and try again.");
  worker.onmessage=({data})=>{
    if(data.error){error(data.error);return}stopWorker();lastSQL=data;$("sql-csv").disabled=!data.columns.length;
    $("sql-status").textContent=data.truncated?"Showing the first 2,000 rows. Narrow your query to see a smaller result.":data.values.length+" result "+(data.values.length===1?"row.":"rows.");
    const table=document.createElement("table"),head=document.createElement("thead"),tr=document.createElement("tr"),body=document.createElement("tbody");
    for(const c of data.columns)tr.append(textEl("th",c));head.append(tr);
    for(const row of data.values){const line=document.createElement("tr");for(const cell of row)line.append(textEl("td",cell==null?"NULL":String(cell)));body.append(line)}
    table.append(head,body);$("sql-output").replaceChildren(table);
  };
  timeLimit=setTimeout(()=>error("Query stopped after 10 seconds. Add a filter or reduce the size of the join."),10000);
  worker.postMessage({rows,sql:s.sql,columns:Object.keys(schema)});
}
async function share(){
  const url=stateURL();
  try{await navigator.clipboard.writeText(url);clearTimeout(toastTimer);$("toast").textContent="Link copied";$("toast").hidden=false;toastTimer=setTimeout(()=>{$("toast").hidden=true},2200)}
  catch{$("share-url").value=url;$("linkbox").showModal();$("share-url").select()}
}
function bind(){
  $("history-period").onchange=e=>{investment.period=e.target.value;renderInvestment();track()};
  $("history-benchmark").onchange=e=>{investment.benchmark=e.target.value;renderInvestment();track()};
  $("econ-network").onchange=e=>{economy.network=e.target.value;renderEconomy();track()};
  $("econ-groups").onchange=e=>{economy.groups=e.target.value;renderEconomy();track()};
  $("econ-benchmark").onchange=e=>{economy.benchmark=e.target.value;renderEconomy();track()};
  $("density-k").onchange=e=>{regional.peers=Number(e.target.value);regional.section="density";renderRegions();track()};
  $("density-jump").onclick=e=>{if(e.currentTarget.hash===location.hash)focusDensity()};
  $("region-metric").onchange=e=>{regional.metric=e.target.value;renderRegions();track()};
  $("region-network").onchange=e=>{regional.network=e.target.value;if(!regionMetricKeys().includes(regional.metric))regional.metric="index";renderRegions();track()};
  $("network").onchange=e=>{s.network=e.target.value;if(s.metric==="share"&&s.network==="mapped")s.metric="capita";render();track()};
  $("metric").onchange=e=>{s.metric=e.target.value;render();track()};$("benchmark").onchange=e=>{s.bench=e.target.value;render();track()};
  document.querySelectorAll("[data-preset]").forEach(b=>b.onclick=()=>setGroup(groups[b.dataset.preset]));
  $("clear").onclick=()=>setGroup([]);$("pick").onclick=()=>{$("county-find").value="";fillChoices();$("chooser").showModal();$("county-find").focus()};
  $("done").onclick=()=>$("chooser").close();$("county-find").oninput=fillChoices;$("close-link").onclick=()=>$("linkbox").close();
  $("search").oninput=e=>{s.find=e.target.value;renderTable();track()};$("only").onchange=e=>{s.only=e.target.checked;renderTable();track()};
  document.querySelectorAll("[data-sort]").forEach(b=>b.onclick=()=>{s.desc=b.dataset.sort===s.sort?!s.desc:b.dataset.sort!=="county";s.sort=b.dataset.sort;renderTable();track()});
  $("csv").onclick=()=>downloadCSV("Kenya_County_Road_Comparison_2026-12-12.csv",["county","county_code",...nums,"network","measure","measure_value","in_selected_group"],visible.map(r=>[r.county,r.county_code,...nums.map(k=>r[k]),s.network,s.metric,value(r),s.ids.has(r.county_code)?1:0]));
  document.querySelectorAll("[data-share]").forEach(b=>b.onclick=share);
  $("zoom-in").onclick=()=>{zoom=Math.min(2,zoom+.25);drawZoom()};$("zoom-out").onclick=()=>{zoom=Math.max(1,zoom-.25);drawZoom()};$("zoom-reset").onclick=()=>{zoom=1;drawZoom()};
  $("sql").maxLength=16000;$("sql").oninput=e=>{s.sql=e.target.value;invalidateSQL();track()};
  $("sql").onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){e.preventDefault();runQuery()}};
  $("example").onchange=e=>{if(!examples[e.target.value])return;s.sql=examples[e.target.value];$("sql").value=s.sql;e.target.value="";invalidateSQL();track()};
  $("run").onclick=runQuery;$("sql-csv").onclick=()=>{if(lastSQL)downloadCSV("Kenya_Road_Query_Results_2026-12-12.csv",lastSQL.columns,lastSQL.values)};
  for(const [k,v] of Object.entries(schema)){const d=document.createElement("div");d.append(textEl("dt",k),textEl("dd",v));$("fields").append(d)}
  for(const m of Object.values(measures))$("method-list").append(textEl("dt",m.name),textEl("dd",m.method));
  window.addEventListener("hashchange",page);
  window.matchMedia("(max-width:700px)").addEventListener("change",drawZoom);
}
async function start(){
  try{const response=await fetch("counties.geojson");if(!response.ok)throw Error();features=(await response.json()).features;rows=features.map(f=>f.properties);byCode=new Map(rows.map(r=>[r.county_code,r]));if(byCode.size!==47)throw Error();national=pool(rows);drawMap();drawZoom();bind();$("loading").hidden=true;page()}
  catch{$("loading").hidden=false;$("loading").textContent="The county data could not be loaded. Refresh the page to try again."}
}
start();
