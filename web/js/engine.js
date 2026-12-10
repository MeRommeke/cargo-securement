/* StowWise – calculation engine (0.1, built on the Securement Calculator v4.0 engine).
   IMO/ILO/UNECE CTU Code 2014, Annex 7. No page code here: the engine reads DATA
   (data/stowwise-data.js) and a plain input object, and returns the result object that js/ui.js draws.
   Main entry: compute(input) → result (or null while the input is incomplete). Runs in the browser and in Node
   (tests/run-tests.js loads data + engine without a page). */
/* ---------- data layer: every table below comes from data/stowwise-data.js (const DATA) ---------- */
// one rule set: the CTU Code 2014 (other codes and the US rail check were taken out in v4.0 – see later/rule-sets)
const RULESET = DATA.ruleSets[DATA.meta.activeRuleSet];
const RS = () => RULESET;
const CTU = DATA.units.containers;
const CTU_MIGRATE = DATA.units.migrate || {};
function migrateState(st){ if (st && CTU_MIGRATE[st.ctu]){ st.ctu = CTU_MIGRATE[st.ctu]; st.floor = 0; } return st; }
const PALLETS = DATA.pallets.types;
const G = 0.980665; // kg of cargo -> daN per g
// CTU Code chapter 5 acceleration coefficients. rear/fwd = cx, cy = transverse, czL / czT = vertical down with longitudinal / transverse securing
const LEGS = RULESET.legs.values;
const MODES = { "ROAD":["ROAD"], "RAIL":["RAIL"], "SEA":["SEA"], "ROAD + SEA":["ROAD","SEA"], "ROAD + RAIL":["ROAD","RAIL"], "RAIL + SEA":["RAIL","SEA"], "ROAD + RAIL + SEA":["ROAD","RAIL","SEA"] };
const SEA_AREAS = RULESET.seaAreas.labels;
const SEA_LIST = RULESET.seaAreas.lists;
function routeLegs(s){
  const R = RULESET, V = R.legs.values;
  return (MODES[s.mode] || MODES.ROAD).flatMap(m=>{ const k = m==="SEA" ? "SEA "+(s.sea||"C") : m, v = V[k] || LEGS[k];
    return (Array.isArray(v) ? v : [v]).map(l=>({...l, mode:m, sf:{fwd:1, rear:1, side:1}, muF: l.noFriction ? 0 : 1, rules: R.short})); });
}
// CTU Code Annex 7 Appendix 2 – static friction [dry, wet]; null wet = no wet value in the Code
const FRICTION = RULESET.friction.pairs;
const FLOOR_COND = RULESET.friction.floorConditions;
function effMu(s){
  const F = RULESET.friction;
  let base, src;
  if (!FRICTION[s.friction]){
    const t = +s.tilt;
    if (t > 0){ base = F.tiltFactor*Math.tan(t*Math.PI/180); src = `tilt test ${t}° (μ = 0.925 · tan α)`; }
    else if (+s.mucustom > 0){ base = +s.mucustom; src = "certified value"; }
    else { base = F.untestedMu; src = `no value entered, ${F.untestedMu} used`; }
  } else {
    const f = FRICTION[s.friction];
    base = s.floorcond==="CLEAN WET" ? (f[1] ?? Math.min(f[0], F.untestedMu)) : f[0];
    src = s.floorcond==="CLEAN WET" && f[1]===null ? "no wet value in the Code, max 0.3" : "CTU Code App. 2";
  }
  let mu = base;
  if (s.floorcond==="NOT CLEAN") mu = Math.min(mu, (s.mode==="SEA" && F.notCleanMaxMuSea) || F.notCleanMaxMu);
  if (s.floorcond==="FROST") mu = Math.min(mu, F.frostMaxMu);
  if (s.floorcond==="OILY") mu = F.oilyMu;
  return { mu: Math.round(mu*1000)/1000, src };
}
// friction between the tiers of a double stack (upper pallet on the lower pallet or its load): its own pair, dry or wet, capped on frost
function effMuUp(s){
  const F = RULESET.friction, key = FRICTION[s.fricup] ? s.fricup : DEFAULTS.fricup, f = FRICTION[key];
  let mu = s.floorcond==="CLEAN WET" ? (f[1] ?? Math.min(f[0], F.untestedMu)) : f[0];
  if (s.floorcond==="FROST") mu = Math.min(mu, F.frostMaxMu);
  return { mu: Math.round(mu*1000)/1000, key, src: "CTU Code App. 2" };
}
// boundary strength as a fraction of the permitted payload P (CTU Code 6.2.4, 6.6.7, Annex 4 fig. 4.6)
const WALLS = RULESET.walls.values;
// typical tare (kg) for the VGM estimate; the CSC plate / door marking always prevails
const TARE = DATA.units.tare;
const MSL_OPTS = RULESET.msl.options;
const LL_VERSION = `${DATA.meta.calculator} · data ${DATA.meta.dataVersion}`;
const BAGTYPE = RULESET.dunnageBag.types;
// Annex 7 Appendix 5: test angle α where sin α − γ·cos α = c − γ·cz (cz = 1 gives the Code's table)
function testAngle(c, cz, gamma){
  const k = c - gamma*cz; if (k <= 0) return 0;
  const r = Math.sqrt(1 + gamma*gamma);
  return (Math.atan(gamma) + Math.asin(Math.min(1, k/r)))*180/Math.PI;
}
const AIRBAGS = DATA.airbags.sizes;
// TY-GARD classes, lightest first. t = daN per band, w = band width (cm), sku – from the Gardian SKU list in the data file.
const BANDS = DATA.products.bands;
const REVS = DATA.products.reverses.slice().sort((a,b)=>a.t-b.t);
let TG_REV = REVS[REVS.length-1];      // the REVERSE band of the current calculation (set by computeCore / compute)
// reverse band for a band class: the lightest reverse band at least as strong as the band
const revFor = p => (p && REVS.find(x=>x.t >= p.t)) || REVS[REVS.length-1];
// Strips: every normal band = 2 strips (adhesive end bonded to the wall beside the cargo ahead of the face, free tail across the face), joined on the face by one patch.
const STRIPS = DATA.products.strips;
const PATCH_LEN = DATA.products.patchLenCm;            // cm – the patch must land on both tails over its full length
const REV_FREE_WALL = DATA.products.revFreeWallCm;     // cm of free wall needed behind the face for each adhesive end of a REVERSE band
const ROLL_LEN = DATA.products.rollLenM;               // m per roll
// Floor loaded: units with the same dimensions are kept together and stacked floor to ceiling
// (stackable units: as many tiers as the inside height allows; non-stackable units: one high).
// Stacks stand side by side across the width and row after row from the front wall, as one block.
function floorPack(rows, ctu, opt){
  // Floor loaded: units are stacked (stackable units as high as the inside height allows), then laid in lanes that run
  // along the length, side by side across the width. The lane widths are chosen to fill the width between the side
  // walls as tightly as possible. Every lane starts at the closed end and is filled without gaps; lanes may only end
  // at different lengths at the door end.
  const CL = ctu.L*100, CW = ctu.W*100, CH = ctu.H*100, e = 1e-6;
  const groups = [];
  for (const r of rows){
    const drop = r.drop || 1, key = [r.len, r.wid, r.h, r.stack, drop].join("x");
    let g = groups.find(x=>x.key===key);
    if (!g){ g = {key, len:r.len, wid:r.wid, h:r.h, stack:r.stack, drop, units:[]}; groups.push(g); }
    for (let i=0;i<r.qty;i++) g.units.push({id:r.id, wt:r.wt, h:r.h, len:r.len, wid:r.wid, stack:r.stack, drop});
  }
  groups.forEach(g=>g.units.sort((a,b)=>b.wt-a.wt));
  // multi-drop: the last drop is loaded first (closed end), drop 1 last (doors); within a drop the heaviest group first
  groups.sort((a,b)=>(b.drop - a.drop) || (Math.max(...b.units.map(u=>u.wt)) - Math.max(...a.units.map(u=>u.wt))));
  if (opt && opt.order) { const g2 = opt.order.map(i=>groups[i]).filter(Boolean); groups.length = 0; groups.push(...g2); }
  const fitsOn = (u, p)=> (u.len <= p.a+e && u.wid <= p.b+e) || (u.wid <= p.a+e && u.len <= p.b+e);
  const topUp = (u, list)=>{
    if (u.h > CH + e) return false;
    for (let i=list.length-1;i>=0;i--){
      const p = list[i], top = p.st[p.st.length-1], used = p.st.reduce((a,v)=>a+v.h,0);
      if (top.stack && fitsOn(u, p) && used + u.h <= CH + e && (u.drop || 1) <= (top.drop || 1)){ p.st.push(u); return true; }
    }
    return false;
  };
  // 1. stacks in loading order (closed end first); non-stackable units go on top of existing stacks first
  const tierCap = (opt && opt.tierCap) ? opt.tierCap : Infinity;
  let dbl = (opt && opt.doubleCount != null) ? opt.doubleCount : Infinity;   // custom pallets: only this many stacks may be two high (the first ones, at the front)
  const stacks = [], unplaced = [];
  for (const g of groups){
    let units = g.units;
    if (!g.stack) units = units.filter(u => !topUp(u, stacks));
    if (!units.length) continue;
    if (g.h > CH + e || Math.min(g.len, g.wid) > CW + e){ unplaced.push(...units); continue; }
    const tiersMax = g.stack ? Math.max(1, Math.min(tierCap, Math.floor((CH + e)/g.h))) : 1;
    if (opt && opt.doubleCount != null){
      for (let i=0;i<units.length;){ let t = Math.min(tiersMax, units.length - i); if (t > 1){ if (dbl > 0) dbl--; else t = 1; } stacks.push({a:g.len, b:g.wid, st:units.slice(i, i+t), part: t < tiersMax}); i += t; }
    } else {
      // floor loaded (10 Dec 2026): the units are spread evenly over the stacks the group needs, so no stack is more than one unit
      // lower than the others – never a lone box or a half stack left over
      const nSt = Math.ceil(units.length/tiersMax), base = Math.floor(units.length/nSt), extra = units.length - base*nSt;
      for (let k = 0, i = 0; k < nSt; k++){ const t = base + (k < extra ? 1 : 0); stacks.push({a:g.len, b:g.wid, st:units.slice(i, i+t), part: t < tiersMax}); i += t; }
    }
  }
  // custom pallets: the double stacks are the first stacks (front of the block), whatever group a single one came from
  // lowest stacks at the front wall, highest toward the doors (6 Dec 2026), within each drop (multi-drop order stays first)
  const sH = x => x.st.reduce((a,u)=>a+u.h,0), sD = x => Math.max(...x.st.map(u=>u.drop || 1)), byH = (p,q)=>(sD(q) - sD(p)) || (sH(p) - sH(q));
  if (opt && opt.doubleCount != null){ const d = stacks.filter(x=>x.st.length > 1).sort(byH), sgl = stacks.filter(x=>x.st.length === 1).sort(byH); stacks.length = 0; stacks.push(...d, ...sgl); }
  else {
    // floor loaded (10 Dec 2026): full stacks first, lowest at the front wall; a stack that is not full height (the remainder of
    // a group) never goes to the front wall – it goes to the door end, where the last row is made flat or centred
    const hFull = x => (x.part ? CH : 0) + sH(x);
    stacks.sort((p,q)=>(sD(q) - sD(p)) || ((p.part?1:0) - (q.part?1:0)) || (hFull(p) - hFull(q)));
  }
  const stackLoads = stacks.map(x=>x.st.reduce((a,u)=>a+u.wt,0));
  let list = (opt && opt.stackOrder && opt.stackOrder.length === stacks.length) ? opt.stackOrder.map(i=>stacks[i]) : stacks;
  if (!(opt && opt.doubleCount != null)) list = [...list.filter(x=>!x.part), ...list.filter(x=>x.part)];   // part stacks always at the door end
  // 2. skyline fill: each stack goes to the position closest to the closed end where it fits, turned the way that
  //    leaves no unusable sliver beside it, so every row is filled from side wall to side wall.
  const minDim = list.length ? Math.min(...list.map(x=>Math.min(x.a, x.b))) : 0;
  // Which way round should a unit go? Compare the transverse void each orientation leaves when the row is filled
  // side wall to side wall: the orientation with the smaller void wins (tie: the one that puts more units in the row).
  const acrossVoid = d => d > CW + e ? Infinity : CW - Math.floor((CW + e)/d)*d;
  const preferred = st => { const va = acrossVoid(st.a), vb = acrossVoid(st.b); if (va === vb) return st.a <= st.b ? st.a : st.b; return va < vb ? st.a : st.b; };
  let sky = [{y0:0, y1:CW, x:0}];
  const plan = [], leftSt = [];
  const lexLess = (p, q)=>{ for (let i=0;i<p.length;i++){ if (p[i] < q[i]) return true; if (p[i] > q[i]) return false; } return false; };
  for (const st of list){
    let best = null;
    for (const [across, along] of [[st.a, st.b],[st.b, st.a]]){
      if (across > CW + e) continue;
      const ys = new Set(); for (const sg of sky){ ys.add(sg.y0); ys.add(sg.y1 - across); }
      for (const y of ys){
        if (y < -e || y + across > CW + e) continue;
        let x = 0, hole = 0;
        for (const sg of sky){ const o = Math.min(sg.y1, y + across) - Math.max(sg.y0, y); if (o > e) x = Math.max(x, sg.x); }
        if (x + along > CL + e) continue;
        for (const sg of sky){ const o = Math.min(sg.y1, y + across) - Math.max(sg.y0, y); if (o > e) hole += o*(x - sg.x); }
        let lw = 0, rw = CW;
        for (const sg of sky) if (sg.x > x + e){ if (sg.y1 <= y + e) lw = Math.max(lw, sg.y1); if (sg.y0 >= y + across - e) rw = Math.min(rw, sg.y0); }
        const gl = y - lw, gr = rw - (y + across);
        const sliver = (gl > e && gl < minDim - e ? gl : 0) + (gr > e && gr < minDim - e ? gr : 0);
        const cost = [Math.round(x), across === preferred(st) ? 0 : 1, Math.round(sliver), Math.round(hole/100), Math.round(y)];
        if (!best || lexLess(cost, best.cost)) best = {x, y, across, along, cost};
      }
    }
    if (!best){ leftSt.push(st); continue; }
    plan.push({x:best.x, y:best.y, l:best.along, w:best.across, a:best.along, b:best.across, st:st.st});
    const ny0 = best.y, ny1 = best.y + best.across, nx = best.x + best.along, ns = [];
    for (const sg of sky){
      if (sg.y1 <= ny0 + e || sg.y0 >= ny1 - e){ ns.push(sg); continue; }
      if (sg.y0 < ny0 - e) ns.push({y0:sg.y0, y1:ny0, x:sg.x});
      if (sg.y1 > ny1 + e) ns.push({y0:ny1, y1:sg.y1, x:sg.x});
    }
    ns.push({y0:ny0, y1:ny1, x:nx}); ns.sort((p,q)=>p.y0-q.y0);
    sky = ns.reduce((acc,sg)=>{ const l = acc[acc.length-1]; if (l && Math.abs(l.x - sg.x) < e && Math.abs(l.y1 - sg.y0) < e) l.y1 = sg.y1; else acc.push({...sg}); return acc; }, []);
  }
  leftSt.forEach(x=>unplaced.push(...x.st));
  const wide = sky.filter(sg=>sg.y1 - sg.y0 >= minDim - e);
  let fullEndCm = plan.length ? (wide.length ? Math.min(...wide.map(sg=>sg.x)) : Math.max(...sky.map(sg=>sg.x))) : 0;
  // Floor loaded – the door end (10 Dec 2026, same rule as for pallets): the end of the load must be flat for the TY-GARD. The stacks
  // that stick out beyond the last row that is full from side wall to side wall are laid again as full rows across the width;
  // what is left for an incomplete last row goes in the middle of the width, so the TY-GARD and TY-PATCH wrap it like a single pallet.
  let tail = null;
  if (!(opt && opt.doubleCount != null) && plan.length > 1){
    const cut = plan.filter(p=>p.x + p.l > fullEndCm + e);
    if (cut.length){
      // the row start: the end of the last full row (the stacks that stick out are taken back from there)
      let x0 = Math.max(0, ...plan.filter(p=>p.x + p.l <= fullEndCm + e).map(p=>p.x + p.l));
      const keep = plan.filter(p=>p.x + p.l <= fullEndCm + e);
      // the stacks that stick out are laid again in rows across the width: first-fit decreasing on the width each stack takes
      // (each turned the way that fills the width best), so the rows are as full as the sizes allow; the fullest rows go first,
      // the least full row last – that one is centred in the width when the patch can cover its face (as for a single pallet)
      const items = cut.map(p=>{ const across = preferred(p), along = across === p.a ? p.b : p.a; return {st:p.st, across, along, h:p.st.reduce((a2,u)=>a2 + u.h, 0)}; });
      items.sort((p,q)=>(q.across - p.across) || (q.h - p.h));
      const rowsR = [];
      for (const it of items){
        const r = rowsR.find(r=>r.used + it.across <= CW + e && Math.abs(r.along - it.along) <= 10 + e);   // stacks of about the same length in one row
        if (r){ r.items.push(it); r.used += it.across; r.along = Math.max(r.along, it.along); } else rowsR.push({items:[it], used:it.across, along:it.along});
      }
      rowsR.sort((p,q)=>q.used - p.used);
      // an incomplete last row: first try to tuck its stacks into a void inside the block (beside a lane that ends short),
      // so the door face stays flat
      if (rowsR.length && rowsR[rowsR.length-1].used < CW - minDim + e){
        const lastR = rowsR[rowsR.length-1], placed = [], occ = keep.map(p=>({x:p.x, y:p.y, l:p.l, w:p.w}));
        const free = (x, y, l, w)=> x >= -e && y >= -e && x + l <= x0 + e && y + w <= CW + e && !occ.some(o=>x < o.x + o.l - e && o.x < x + l - e && y < o.y + o.w - e && o.y < y + w - e);
        for (const it of lastR.items){
          let spot = null;
          const xs = [...new Set(occ.map(o=>o.x).concat(occ.map(o=>o.x + o.l)))].sort((a2,b2)=>a2 - b2);
          for (const xx of xs){ const ys = [0, ...occ.map(o=>o.y + o.w), ...occ.map(o=>o.y - it.across)];
            for (const yy of ys) if (free(xx, yy, it.along, it.across)){ spot = {x:xx, y:yy}; break; }
            if (spot) break; }
          if (!spot) break;
          placed.push({it, spot}); occ.push({x:spot.x, y:spot.y, l:it.along, w:it.across});
        }
        if (placed.length === lastR.items.length){
          rowsR.pop();
          for (const {it, spot} of placed) keep.push({x:spot.x, y:spot.y, l:it.along, w:it.across, a:it.along, b:it.across, st:it.st});
        }
      }
      const rowsOut = []; let x = x0, ok = true;
      rowsR.forEach((row, ri)=>{
        if (x + row.along > CL + e){ ok = false; return; }
        const lastRow = ri === rowsR.length - 1, wrapIt = lastRow && row.used < CW - minDim + e && row.used < PATCH_LEN - e;
        let y = wrapIt ? (CW - row.used)/2 : 0;
        row.items.sort((p,q)=>q.h - p.h).forEach(it=>{ rowsOut.push({x, y, l:it.along, w:it.across, a:it.along, b:it.across, st:it.st, centred:wrapIt}); y += it.across; });
        x += row.along;
      });
      if (ok){
        plan.length = 0; plan.push(...keep, ...rowsOut);
        const last = rowsOut.filter(p=>p.centred);
        fullEndCm = last.length ? last[0].x : x;
        if (last.length){
          const xf = last[0].x;
          tail = {xf, x1: xf + last[0].l, y0: Math.min(...last.map(p=>p.y)), y1: Math.max(...last.map(p=>p.y + p.w)), n: last.length,
            h: Math.max(...last.map(p=>p.st.reduce((a2,u)=>a2 + u.h, 0)))};   // cm: bands above the last row cross the face of the last full row
        }
      }
    }
  }
  const row0 = plan.filter(p=>p.x < e).sort((p,q)=>p.y-q.y).map(p=>p.w);
  // fill the space above the stacks with units that did not fit on the floor
  const left = (opt && opt.doubleCount != null) ? unplaced.slice() : unplaced.filter(u => !topUp(u, plan));   // custom pallets: no topping-up at the rear, the double stacks are planned at the front
  unplaced.length = 0; unplaced.push(...left);
  const out = plan.map((p,i)=>{
    const up = p.st.slice(1);
    const upper = up.length ? {id:up[0].id, wt:up.reduce((a,u)=>a+u.wt,0), h:up.reduce((a,u)=>a+u.h,0), n:up.length} : null;
    return {x:p.x/100, y:p.y/100, l:p.l/100, w:p.w/100, lower:p.st[0], upper, tiers:p.st.length, st:p.st,
      stackH:p.st.reduce((a,u)=>a+u.h,0), load:p.st.reduce((a,u)=>a+u.wt,0), no:i+1};
  });
  // orientation comparison for the main group (largest number of units): pure a-across, pure b-across, best mixed row
  const main = groups.reduce((m,g)=>!m || g.units.length > m.units.length ? g : m, null);
  let orient = null;
  if (main){
    const a = Math.max(main.len, main.wid), b = Math.min(main.len, main.wid), opts = [];
    for (const [d, other, nm] of [[b, a, `${Math.round(b)} cm across (${Math.round(a)} cm along)`],[a, b, `${Math.round(a)} cm across (${Math.round(b)} cm along)`]]){
      const n = Math.floor((CW + e)/d); if (n > 0) opts.push({name:nm, parts:`${n} × ${Math.round(d)}`, n, fill:n*d, void:CW - n*d, mixed:false});
    }
    let best = null;
    for (let i=0; i*a <= CW + e; i++) for (let j=0; i*a + j*b <= CW + e; j++) if (i > 0 && j > 0){ const fill = i*a + j*b; if (!best || fill > best.fill) best = {i, j, fill}; }
    if (best) opts.push({name:"mixed row", parts:`${best.i} × ${Math.round(a)} + ${best.j} × ${Math.round(b)}`, n:best.i+best.j, fill:best.fill, void:CW - best.fill, mixed:true});
    opts.sort((p,q)=>p.void - q.void || q.n - p.n);
    const chosen = opts.find(o=>!o.mixed);   // rows are packed one way round; the mixed row is shown for comparison only
    orient = {id:[...new Set(main.units.map(u=>u.id))].join("/"), width:CW, opts, chosen};
  }
  return {plan:out, unplaced, orient, groupNames:groups.map(g=>[...new Set(g.units.map(u=>u.id))].join("/")), stackLoads, doubles: stacks.filter(x=>x.st.length > 1).length,
    fullEnd: fullEndCm/100, lanes: row0, tail: tail ? {xf:tail.xf/100, x1:tail.x1/100, y0:tail.y0/100, y1:tail.y1/100, n:tail.n, h:tail.h} : null};
}

// blanks in the data input fall back to the CTU Code defaults; ctu, pallet, route and friction pair must be chosen
const DEFAULTS = { fricup:"WOODEN PALLET / SHRINK FILM", sea:"C", floorcond:"CLEAN DRY", bagtype:"SINGLE", baglevel:"0", product:"AUTO", msl:RULESET.msl.default, striplen:"366", dg:"NO", temp:"NO", pos:"FRONT", body:"CODE L" };
function withDefaults(s0){ const s = {...s0}; for (const k in DEFAULTS) if (!s[k]) s[k] = DEFAULTS[k]; return s; }
function inputComplete(s){ return !!(CTU[s.ctu] && PALLETS[s.pallet] && MODES[s.mode] && s.friction in FRICTION); }
function computeCore(s0, opt){
  const s = withDefaults(s0);
  const ctu = CTU[s.ctu], pal = PALLETS[s.pallet] && PALLETS[s.pallet].key === "IBC" ? {...PALLETS.BLOCKPALLET, label:"IBC", ibc:true} : PALLETS[s.pallet];   // IBCs (120 x 100) load like block pallets
  if (["EP","BP","CP"].includes(pal.key)) s.floor = +s.floor > 0 ? +s.floor : cfgMax(s.ctu, s.pallet);
  const R = RULESET, legs = routeLegs(s), M = effMu(s), mu = M.mu, muD = R.friction.dynamicFactor*mu, SF = R.safetyFactor;
  const MU = effMuUp(s), muU = MU.mu, muDU = R.friction.dynamicFactor*muU;   // friction between the upper and the lower tier
  const MSL_FACTOR = +s.msl || 1;
  const aF = Math.max(...legs.map(l=>l.fwd)), aR = Math.max(...legs.map(l=>l.rear)), aT = Math.max(...legs.map(l=>l.cy));
  const isTrailer = /TRAILER/.test(s.ctu), kind = ctu.kind || (isTrailer ? "trailer" : "container"), walls = WALLS[isTrailer ? (s.body || "CODE L") : (ctu.walls || "CONTAINER")];
  // FL = floor-loaded block (secured as one block); CP = custom pallet sizes (packed like floor-loaded cargo, max 2 tiers, secured per tier like pallets); PK = either
  const FL = pal.key === "FL" || pal.key === "DRUM", CP = ["CUSTOM","MIX","FIBC"].includes(pal.key), PK = FL || CP;
  const rowDims = r => { if (pal.key !== "MIX") return [+r.len||0, +r.wid||0]; const t = PALLETS[r.type]; return t && t.L > 0 && !["MIX","CUSTOM"].includes(t.key) ? [t.L, t.W] : [+r.len||0, +r.wid||0]; };
  const rows = s.rows.map((r,i)=>{ const [len, wid] = rowDims(r); return {...r, len, wid, drop:s.multidrop ? Math.max(1, +r.drop || 1) : 1, id:(FL?"C":"P")+(i+1)}; })
    .filter(r=>r.qty>0 && r.wt>0 && (!PK || (r.len>0 && r.wid>0 && r.h>0)));
  const totalQty = rows.reduce((a,r)=>a+r.qty,0);
  const totalWt = rows.reduce((a,r)=>a+r.qty*r.wt,0);
  const warnings = [], infos = [];

  // ---- stacking
  let lowerGroups = [], upperGroups = [], lowerCount, lowerWt, upperCount, upperWt, floorAvail = 0, fp = null, shiftAuto = 0, shift = 0, shiftSteps = null;
  const unitCbm = ctu.L*ctu.W*ctu.H; let cargoCbm = 0;
  const ctuP = +s.frontgap > 0 ? {...ctu, L: Math.max(0.5, ctu.L - (+s.frontgap)/100)} : ctu;   // packing length left after the front gap
  if (PK){
    if (CP){   // custom pallets fill the floor first; only what does not fit goes on top, as the first (front) stacks
      const total = rows.reduce((a,r)=>a+r.qty,0);
      let best = null;
      for (let U = 0; U <= Math.ceil(total/2); U++){
        const t = floorPack(rows, ctuP, {...(opt||{}), tierCap:2, doubleCount:U});
        if (!best || t.unplaced.length < best.unplaced.length) best = t;
        if (!t.unplaced.length) break;
      }
      // the double stacks are the first stacks (front wall); the slider moves them `shift` single stacks toward the doors
      const U = best.doubles || 0, nSt = best.stackLoads.length;
      // the slider moves the double stacks in whole pallet rows (6 Dec 2026): a REVERSE band needs a full row across the
      // width at the front face of the upper stack, never a single pallet. Allowed steps = stacks ahead of a row boundary.
      const rowStarts = [0]; best.plan.forEach((q,i)=>{ if (i && Math.abs(q.x - best.plan[i-1].x) > 1e-6) rowStarts.push(i); });
      shiftSteps = U > 0 ? rowStarts.filter(k=>k <= nSt - U) : [0];
      shiftAuto = shiftSteps[shiftSteps.length-1] || 0;
      shift = U > 0 ? Math.max(0, ...shiftSteps.filter(k=>k <= Math.max(0, +s.shift||0))) : 0;
      if (shift > 0){
        const order = [...Array.from({length:shift}, (_,i)=>U + i), ...Array.from({length:U}, (_,i)=>i), ...Array.from({length:nSt - U - shift}, (_,i)=>U + shift + i)];
        fp = floorPack(rows, ctuP, {...(opt||{}), tierCap:2, doubleCount:U, stackOrder:order});
      } else fp = best;
    } else fp = floorPack(rows, ctuP, opt);
    lowerCount = fp.plan.length; lowerWt = fp.plan.reduce((a,p)=>a+p.lower.wt,0);
    upperCount = fp.plan.reduce((a,p)=>a+(p.upper?p.upper.n:0),0); upperWt = fp.plan.reduce((a,p)=>a+(p.upper?p.upper.wt:0),0);
    if (CP){   // tiers for the securing: group the packed units by pallet type
      const grp = (units)=>{ const m = new Map(); for (const u of units){ const g = m.get(u.id) || {id:u.id, wt:u.wt, h:u.h, stack:u.stack, len:u.len, wid:u.wid, q:0, qty:0}; g.q++; g.qty++; m.set(u.id, g); } return [...m.values()]; };
      lowerGroups = grp(fp.plan.map(p=>p.st[0])); upperGroups = grp(fp.plan.flatMap(p=>p.st.slice(1)));
      floorAvail = fp.plan.filter(p=>p.st[0].stack).length;
    }
    if (fp.unplaced.length){
      const ids = [...new Set(fp.unplaced.map(u=>u.id))].join(", ");
      warnings.push(`${fp.unplaced.length} unit${fp.unplaced.length>1?"s":""} (${ids}) do not fit in the ${s.ctu}: the block of stacks is longer than the ${ctu.L.toFixed(2)} m inside length, or the unit is wider or taller than the unit allows.`);
    }
    cargoCbm = rows.reduce((a,r)=>a + r.qty*r.len*r.wid*r.h/1e6, 0);
    if (cargoCbm > unitCbm + 1e-9) warnings.push(`Cargo volume ${cargoCbm.toFixed(1)} m³ is more than the ${s.ctu} volume of ${unitCbm.toFixed(1)} m³.`);
  } else {
    const byWt = (a,b)=>b.wt-a.wt;
    const NS = rows.filter(r=>!r.stack).sort(byWt), S = rows.filter(r=>r.stack).sort(byWt);
    const nsQty = NS.reduce((a,r)=>a+r.qty,0);
    floorAvail = s.floor - nsQty;
    let rem = Math.max(floorAvail,0);
  
    for (const r of S){ const b = Math.min(rem, r.qty); rem -= b;
      if (b>0) lowerGroups.push({...r, q:b}); if (r.qty-b>0) upperGroups.push({...r, q:r.qty-b}); }
    for (const r of NS) lowerGroups.push({...r, q:r.qty});
    lowerCount = lowerGroups.reduce((a,g)=>a+g.q,0), lowerWt = lowerGroups.reduce((a,g)=>a+g.q*g.wt,0);
    upperCount = upperGroups.reduce((a,g)=>a+g.q,0), upperWt = upperGroups.reduce((a,g)=>a+g.q*g.wt,0);
    const tooTall = rows.filter(r=>r.h > ctu.H*100 + 1e-6);
    if (tooTall.length) warnings.push(`${tooTall.map(r=>r.id).join(", ")}: pallet height exceeds the inside height of the ${s.ctu} (${Math.round(ctu.H*100)} cm).`);
    if (nsQty > s.floor) warnings.push(`${nsQty} non-stackable pallets need more than the ${s.floor} floor positions.`);
    else if (upperCount > floorAvail) warnings.push(`This configuration of ${pal.label.toLowerCase()}s does not fit a ${s.ctu}: maximum ${floorAvail} stackable pallets on top (currently ${upperCount}).`);
  }
  if (totalWt > ctu.pay) warnings.push(`Cargo weight exceeds the ${s.ctu} payload of ${ctu.pay.toLocaleString("en-GB")} kg.`);

  // ---- longitudinal securing (per layer) – CTU Code Annex 7 §4.1.3 direct securing
  // F = m·g·(cx − 0.75·μ·cz) per leg (dynamic friction §2.2.2.2, friction with cz §2.2.2), worst leg of the route (§4.4.1)
  // toward the doors (rearward, taken by the bands) and toward the front wall (forward, taken by the wall or by reverse bands)
  // Wt / mdT: the tier standing on this one and the dynamic friction between the two tiers. The upper tier drags on the lower one
  // with at most 0.75·μ_tier·cz (less when its own inertia is smaller), the floor holds the lower tier with 0.75·μ_floor·cz on both tiers.
  const layer = (W, md, Wt = 0, mdT = 0)=>{
    let best = null, bestF = null; const all = [];
    for (const lg of legs){
      const k = lg.bs ? MSL_FACTOR : 1;                                       // breaking-strength tier: F ≤ n·break ⇔ F·MSL% ≤ n·MSL
      const drag = c => Wt*G*Math.min(mdT*lg.czL*lg.muF, c);
      const rear = W*G*lg.rear, fric = (W + Wt)*G*md*lg.czL*lg.muF - drag(lg.rear), req = Math.max(0, rear - fric), reqS = req*lg.sf.rear*k;
      if (!best || reqS > best.reqS + 1e-9) best = {rear, fric, req, reqS, leg:lg};
      all.push({leg:lg, reqS});
      const fwd = W*G*lg.fwd, fricF = (W + Wt)*G*md*lg.czL*lg.muF - drag(lg.fwd), reqF = Math.max(0, fwd - fricF), reqFS = reqF*lg.sf.fwd*k;
      if (!bestF || reqFS > bestF.reqFS + 1e-9) bestF = {fwd, fricF, reqF, reqFS, legF:lg};
    }
    return { W, rear:best.rear, fric:best.fric, req:best.req, leg:best.leg, fs:best.reqS*SF, sf:best.leg.sf.rear, bsTier:!!best.leg.bs, minOnly: W>0 && best.req<=0, legsAll: all.map(a=>({leg:a.leg, fs:a.reqS*SF})),
             fwd:bestF.fwd, fricF:bestF.fricF, reqF:bestF.reqF, legF:bestF.legF, fsF:bestF.reqFS*SF };
  };
  // Floor loaded: the whole block is secured as ONE stack (no bottom / upper split) with at least two bands,
  // placed on the vertical centre of gravity of the block: the lower band centred midway between the floor and the CoG,
  // the upper band centred midway between the CoG and the top of the cargo.
  const bottom = FL ? layer(lowerWt + upperWt, muD) : layer(lowerWt, muD, upperWt, muDU), upper = FL ? layer(0, muD) : layer(upperWt, muDU);
  let blockCog = null, blockH = 0;
  if (FL && fp.plan.length){
    let mz = 0, m = 0;
    for (const p of fp.plan){ let z = 0; for (const u of p.st){ mz += u.wt*(z + u.h/2); m += u.wt; z += u.h; } blockH = Math.max(blockH, z); }
    blockCog = m ? mz/m : 0;
  }
  // layer heights (cm): the bands of a layer must fit within its height
  const lowerH = PK ? (fp.plan.length ? Math.min(...fp.plan.map(p=>p.lower.h)) : 0) : (lowerGroups.length ? Math.min(...lowerGroups.map(g=>g.h)) : 0);
  const upperH = PK ? (fp.plan.some(p=>p.upper) ? Math.min(...fp.plan.filter(p=>p.upper).map(p=>p.upper.h)) : 0) : (upperGroups.length ? Math.min(...upperGroups.map(g=>g.h)) : 0);
  // band capacity = MSL = chosen fraction of the breaking strength per band
  const caps = BANDS.map(p=>({...p, msl:p.t*MSL_FACTOR}));
  TG_REV = REVS[REVS.length-1]; let revMsl = TG_REV.t*MSL_FACTOR;
  const strip = STRIPS[String(s.striplen)] || STRIPS["366"], isFibc = pal.key === "FIBC" || /^FIBC/.test(s.commodity || ""), bulkhead = !!s.bulkhead || FL || isFibc,
    bulkType = isFibc || pal.key === "DRUM" ? "ibeam" : "board";   // floor loaded: always a bulkhead over the width of the cargo (10 Dec 2026)   // a bulkhead (plywood or I-beam) on the banded face, ticked on the Cargo tab
  let cfgSheet = null, maxFloor = null, layoutN = null, layoutLen = 0, plan = [];
  if (PK){
    plan = fp.plan;
    layoutLen = plan.length ? Math.max(...plan.map(p=>p.x+p.l)) : 0;
  } else {
    // ---- load plan: pallet layout from the pallet-configuration workbook
    cfgSheet = cfgSheetFor(ctu, pal.key);
    maxFloor = cfgMax(s.ctu, s.pallet);
    const scale = pal.key==="CP" ? 0.2*114/120 : 0.2;                     // grid cell = 20 cm (114 cm container pallet drawn as 6 cells)
    layoutN = lowerCount;                                                     // the pattern is generated for the exact count
    let slots = [];
    const BP = pal.key === "BP";
    // Blockpallets are always loaded in blocks of 4 (pinwheel, 2.20 m deep): two pallets lengthwise and two crosswise. A count
    // that is not a multiple of 4 ends with the leftover pallets turned (100 cm deep, 120 cm across) at the doors – or at the
    // front wall when the double stack is moved an odd number of steps, so that the upper block still sits on a whole block.
    // The upper stack has its own layout (blocks of 4, leftover turned toward the doors) and the bottom layer mirrors it underneath:
    // a block under an upper block, a turned pair under upper turned pallets. Odd slider steps add a turned pair at the front wall.
    const upperN = BP ? upperGroups.reduce((a,g)=>a+g.q,0) : 0, uBlocks = Math.floor(upperN/4), uRem = upperN % 4, uTurn = Math.ceil(uRem/2)*2, uNeed = 4*uBlocks + uTurn;
    const blockLayout = (sh)=>{
      const out = [], W = ctu.W, pl = pal.L/100, pw = pal.W/100;
      let x = 0, used = 0;
      const turned = (k, under)=>{ for (let i=0;i<k;i++){ const row = Math.floor(i/2), side = i%2; out.push({x:x + row*pl, y: side ? W - pw : 0, l:pl, w:pw, blk:-1, turned:true, under, ux:x + row*pl}); } x += Math.ceil(k/2)*pl; used += k; };
      const block = (under)=>{ const b = out.length; out.push({x, y:0, l:pw, w:pl, blk:b, under, ux:x}, {x, y:W - pw, l:pl, w:pw, blk:b, under, ux:x}, {x:x + pw, y:0, l:pl, w:pw, blk:b, under, ux:x}, {x:x + pl, y:W - pl, l:pw, w:pl, blk:b, under, ux:x}); x += pw + pl; used += 4; };
      if (sh % 2) turned(2, false);
      for (let b=0;b<Math.floor(sh/2);b++) block(false);
      for (let b=0;b<uBlocks;b++) block(true);
      if (uTurn) turned(uTurn, true);
      const rest = lowerCount - used;
      for (let b=0;b<Math.floor(rest/4);b++) block(false);
      if (rest % 4) turned(rest % 4, false);
      return out.slice(0, lowerCount);
    };
    if (BP && lowerCount>0){ layoutN = lowerCount; slots = blockLayout(0); }
    else if (lowerCount>0 && layoutN){
      slots = getPattern(cfgSheet, layoutN).map(([x,y,l,w])=>({x:x*scale, y:y*scale, l:l*scale, w:w*scale}))
        .sort((a,b)=>a.x-b.x || a.y-b.y).slice(0, lowerCount);
    } else if (lowerCount>0) warnings.push(`No pallet configuration exists for ${lowerCount} ${pal.label.toLowerCase()}s on the floor.`);
    if (lowerCount > maxFloor) warnings.push(`The configuration allows max ${maxFloor} ${pal.label.toLowerCase()}s per layer in a ${s.ctu} (currently ${lowerCount}).`);
    layoutLen = slots.length ? Math.max(...slots.map(p=>p.x+p.l)) : 0;

    const byDrop = (a,b)=>(b.drop||1) - (a.drop||1);                      // multi-drop: last drop at the front wall, drop 1 at the doors
    const byDropH = (a,b)=>byDrop(a,b) || ((+a.h||0) - (+b.h||0));      // lowest pallets at the front wall, highest toward the doors (6 Dec 2026)
    const lowerSeq = lowerGroups.slice().sort(byDropH).flatMap(g=>Array(g.q).fill({wt:g.wt, id:g.id, stack:g.stack, h:g.h, drop:g.drop||1}));
    const upperSeq = upperGroups.slice().sort(byDrop).flatMap(g=>Array(g.q).fill({wt:g.wt, id:g.id, h:g.h, drop:g.drop||1}));
    let seq = lowerSeq.slice(0, slots.length).map(p=>({lower:p, upper:null}));
    if (BP && slots.length){
      const maxH = ctu.H * 100;
      shiftAuto = 0;
      if (upperN) for (let k=1;k<2*lowerCount;k++){ if (2*(k%2) + 4*Math.floor(k/2) + uNeed <= lowerCount) shiftAuto = k; }
      shift = Math.min(shiftAuto, Math.max(0, +s.shift||0));
      if (shift){ slots = blockLayout(shift); seq = lowerSeq.slice(0, slots.length).map(p=>({lower:p, upper:null})); }
      let ups = upperSeq.slice();
      const carriers = slots.map((p,i)=>i).filter(i=>slots[i].under);
      for (const i of carriers){ if (!ups.length) break; const x = seq[i]; const j = ups.findIndex(u=>x.lower.stack && x.lower.h + u.h <= maxH + 1e-6 && (u.drop||1) <= (x.lower.drop||1)); if (j >= 0){ x.upper = ups[j]; ups.splice(j,1); } }
      if (ups.length && lowerCount <= slots.length){
        const ids = [...new Set(ups.map(p=>p.id))].join(", ");
        warnings.push(`${ups.length} upper-stack pallet${ups.length>1?"s":""} (${ids}) cannot be double-stacked: ${uNeed > lowerCount ? "not enough pallets on the floor for the upper layout" : "no stackable pallet underneath leaves enough height in the " + s.ctu}.`);
      }
      layoutLen = Math.max(...slots.map(p=>p.x+p.l));
      plan = slots.map((p,i)=>({...p, lower:seq[i].lower, upper:seq[i].upper, load:seq[i].lower.wt + (seq[i].upper?seq[i].upper.wt:0), no:i+1}));
    } else {
    // The double stack is one contiguous block that starts against the front wall (slider 0). Each slider step moves the
    // whole block one pallet row toward the doors; the single-tier rows left in front of it get their own face band and the
    // block's open front face a REVERSE band. A pallet goes on top only where the lower pallet is stackable and both fit under the roof.
    const maxH = ctu.H * 100;
    const rowsX = [...new Set(slots.map(p=>p.x.toFixed(3)))].map(Number).sort((a,b)=>a-b);
    const canCarry = (x, up)=> x.lower.stack && x.lower.h + up.h <= maxH + 1e-6 && (up.drop||1) <= (x.lower.drop||1);   // an upper pallet never sits on a pallet that leaves earlier
    const place = (startRow)=>{                         // upper pallets on the carriers from row startRow onward, in order
      const out = seq.map(x=>({...x, upper:null})), left = [];
      const from = rowsX[Math.min(startRow, rowsX.length-1)] ?? 0;
      let ups = upperSeq.slice();
      for (let i=0;i<out.length && ups.length;i++){ const x = out[i]; if (slots[i].x + 1e-6 < from) continue; const j = ups.findIndex(u=>canCarry(x, u)); if (j >= 0){ x.upper = ups[j]; ups.splice(j,1); } }
      return {out, left:ups};
    };
    const base = place(0);
    // the block can slide only as far as every upper pallet still finds a carrier behind the new start row
    shiftAuto = 0;
    for (let k=1;k<rowsX.length;k++){ if (place(k).left.length === base.left.length) shiftAuto = k; else break; }
    shift = Math.min(shiftAuto, Math.max(0, +s.shift||0));
    const chosen = shift ? place(shift) : base;
    if (chosen.left.length && lowerCount <= slots.length){
      const ids = [...new Set(chosen.left.map(p=>p.id))].join(", ");
      warnings.push(`${chosen.left.length} upper-stack pallet${chosen.left.length>1?"s":""} (${ids}) cannot be double-stacked: no stackable pallet underneath leaves enough height in the ${s.ctu} (inside height ${ctu.H.toFixed(2)} m).`);
    }
    plan = slots.map((p,i)=>({...p, lower:chosen.out[i].lower, upper:chosen.out[i].upper, load:chosen.out[i].lower.wt + (chosen.out[i].upper?chosen.out[i].upper.wt:0), no:i+1}));
    }
  }
  // front gap (cargo away from the front wall): the whole plan moves toward the doors; the forward direction is then held by REVERSE bands
  // a lone pallet (or stack) in the last row at the doors goes in the middle of the width, so the TY-GARD can wrap it from both
  // walls (6 Dec 2026, user drawing: strips bonded beside the last full row, tails angled in around the single pallet)
  if (!FL && plan.length > 2){
    const byX = new Map(); for (const p of plan){ const k = p.x.toFixed(3); if (!byX.has(k)) byX.set(k, []); byX.get(k).push(p); }
    const rs = [...byX.entries()].sort((a,b)=>+a[0] - +b[0]).map(e=>e[1]);
    const last = rs[rs.length-1], prev = rs[rs.length-2];
    if (last.length === 1 && prev && prev.length >= 2 && !last[0].turned && last[0].x + 1e-6 >= Math.max(...prev.map(p=>p.x + p.l)) - 0.05) last[0].y = Math.max(0, (ctu.W - last[0].w)/2);
  }
  const frontGap = Math.max(0, +s.frontgap || 0)/100;
  if (frontGap > 0 && plan.length){ for (const p of plan){ p.x += frontGap; if (p.ux != null) p.ux += frontGap; } layoutLen += frontGap; }
  const bpTol = !PK && pal.key === "BP" ? (DATA.pallets.bpOverrunM || 0) : 0;
  if (!PK && layoutLen > ctu.L + bpTol + 1e-6) warnings.push(`The layout for ${layoutN} pallets is ${layoutLen.toFixed(2)} m long${frontGap ? ` (with the ${Math.round(frontGap*100)} cm front gap)` : ""}, longer than the ${s.ctu} (${ctu.L} m).`);
  else if (!PK && layoutLen > ctu.L + 1e-6) infos.push(`${layoutN} block pallets: ${layoutLen.toFixed(2)} m nominal in the ${ctu.L} m ${s.ctu} – accepted practice; load the pallets tight.`);
  const planWt = plan.reduce((a,r)=>a+r.load,0);
  const cog = planWt ? plan.reduce((a,r)=>a+r.load*(r.x+r.l/2),0)/planWt : 0;
  const share = (p,a,b)=>Math.max(0, Math.min(p.x+p.l,b)-Math.max(p.x,a))/p.l;   // part of a pallet between a and b (m)
  const nb = Math.max(1, Math.ceil(Math.max(ctu.L, layoutLen)));
  const bins = Array.from({length:nb},(_,b)=>({no:b+1, x:b+0.5,
    lower: plan.reduce((a,p)=>a+p.lower.wt*share(p,b,b+1),0),
    upper: plan.reduce((a,p)=>a+(p.upper?p.upper.wt:0)*share(p,b,b+1),0)})).map(b=>({...b, load:b.lower+b.upper}));
  const blockStart = plan.length ? Math.min(...plan.map(p=>p.x)) : 0;
  const mid = (blockStart + layoutLen)/2;
  const front = plan.reduce((a,p)=>a+p.load*share(p,0,mid),0);
  const split = totalWt ? {front:front/totalWt, rear:(totalWt-front)/totalWt} : {front:0, rear:0};
  // multi-drop stages: what is left after each drop, its centre of gravity and the share in the front half of the unit
  const unitsOf = p => PK ? (p.st || [p.lower]) : [p.lower, ...(p.upper ? [p.upper] : [])];
  const maxDrop = Math.max(1, ...plan.flatMap(p=>unitsOf(p).map(u=>u.drop || 1)));
  const stages = [];
  for (let k = 1; k < maxDrop; k++){
    let m = 0, mx = 0, mf = 0;
    for (const p of plan) for (const u of unitsOf(p)) if ((u.drop || 1) > k){ m += u.wt; mx += u.wt*(p.x + p.l/2); mf += u.wt*share(p, 0, ctu.L/2); }
    if (m > 0) stages.push({after:k, kg:m, cog:mx/m, front:mf/m, end:Math.max(...plan.filter(p=>unitsOf(p).some(u=>(u.drop||1) > k)).map(p=>p.x + p.l))});
  }
  const LIM = RULESET.limits;
  const bridgeOK = bins.every(b=>b.load <= LIM.lineLoadKgPerM + 1e-6);
  // upper stack uses the bottom-stack type; when the double stack is moved, it is secured REV + normal

  // ---- one block per tier (decided 6 Dec 2026). All pallets (or the floor-loaded block) of a tier form ONE block; the bands on its
  // door face hold the whole tier. The strips are bonded to the walls beside the block, ahead of the face; the tails cross the face
  // and are joined with the patch. One band class per load: when the tiers would need different types, the stronger type is
  // used for both. Tier forces come from layer(): bottom F = g·(m_b·cx + 0.75·μ_tier·m_u·cz − 0.75·μ_floor·(m_b + m_u)·cz),
  // upper F = g·m_u·(cx − 0.75·μ_tier·cz), worst leg of the route.
  const kRear = Math.max(0, ...legs.map(l=>(l.rear - muD*l.czL*l.muF)*l.sf.rear*(l.bs ? MSL_FACTOR : 1)));           // floor pair, per kg: F = m·g·(cx − 0.75·μ·cz)
  const tierRows = which => {                                              // rows of the plan carrying mass in this tier (for the block extent)
    const m = new Map();
    for (const p of plan){
      const mass = FL ? p.load : which==="upper" ? (p.upper ? p.upper.wt : 0) : p.lower.wt;
      if (!(mass > 0)) continue;
      const ux = p.ux != null ? p.ux : p.x, key = ux.toFixed(3), row = m.get(key) || {x0:ux, x1:p.x + p.l, m:0, drop:1};
      const d = FL ? Math.max(...(p.st || [p.lower]).map(u=>u.drop || 1)) : which==="upper" ? (p.upper.drop || 1) : (p.lower.drop || 1);
      row.m += mass; row.x1 = Math.max(row.x1, p.x + p.l); row.drop = Math.max(row.drop, d); m.set(key, row);
    }
    return [...m.values()].sort((a,b)=>a.x0-b.x0);
  };
  const rowsB = tierRows("lower"), rowsU = FL ? [] : tierRows("upper");
  // bands one above the other on the face: as many as fit the face height (max 3) – the approved drawings stack two 60 cm DS bands on a
  // 122 cm face (TRT 009) and on 120 cm pallets; floor-loaded blocks always get two
  const maxOnFace = (H, w)=> Math.max(1, Math.min(3, Math.floor((H + 1e-6)/w)));
  const faceHB = FL ? blockH : lowerH, faceHU = upperH;
  const tierBlock = (rs, F)=> rs.length ? {x0:rs[0].x0, x1:Math.max(...rs.map(r=>r.x1)), m:rs.reduce((a,r)=>a+r.m,0), rows:rs.length, depth:Math.max(...rs.map(r=>r.x1)) - rs[0].x0, F} : null;
  const blkB = tierBlock(rowsB, bottom.W ? bottom.fs : 0), blkU = tierBlock(rowsU, upper.W ? upper.fs : 0);
  // geometry of a normal band on a block: the adhesive run (152 cm) must lie beside cargo ahead of the face
  const setback = Math.max(0, +s.setback || 0);                            // cm between the end of the adhesive run and the load face (0 = bonded up to the face)
  const adhOK = b => b.depth*100 + 1e-6 >= strip.adh + setback;
  const tailOverlap = 2*(strip.tail - setback) - ctu.W*100;                            // cm of overlap of the two tails on the face
  const overlapOK = tailOverlap >= PATCH_LEN;
  // A tier that ends at the doors with ONE pallet behind a full row: the TY-GARD wraps it (6 Dec 2026, user drawing). The adhesive
  // runs are bonded beside the last full row; each tail runs from the wall at the end of that row to the door-side corner of the
  // single pallet and across its door face, where the tails are joined with the patch. The angled tails hold with cos θ of their
  // tension, so the tier force on that face is divided by k = (cos θ1 + cos θ2)/2.
  const wrapOf = which => {
    let q, xf;
    if (FL){
      // floor loaded (10 Dec 2026): an incomplete last row is centred in the width and wrapped like a single pallet
      const t = fp && fp.tail; if (!t || which === "upper") return null;
      q = {x:t.xf + frontGap, l:t.x1 - t.xf, y:t.y0, w:t.y1 - t.y0, h:t.h, n:t.n}; xf = t.xf + frontGap;
    } else {
    const items = plan.filter(p => which === "upper" ? !!p.upper : true);
    if (items.length < 3) return null;
    const byX = new Map(); for (const p of items){ const k = p.x.toFixed(3); if (!byX.has(k)) byX.set(k, []); byX.get(k).push(p); }
    const rs = [...byX.entries()].sort((a,b)=>+a[0] - +b[0]).map(e=>e[1]);
    if (rs.length < 2) return null;
    const last = rs[rs.length-1], prev = rs[rs.length-2];
    if (last.length !== 1 || prev.length < 2) return null;
    q = last[0]; xf = Math.max(...prev.map(p=>p.x + p.l));
    if (q.x + 1e-6 < xf - 0.05) return null;
    }
    const l = Math.max(1, (q.x + q.l - xf)*100), gL = Math.max(0, q.y*100), gR = Math.max(0, ctu.W*100 - (q.y + q.w)*100);
    const d1 = Math.hypot(l, gL), d2 = Math.hypot(l, gR), k = (l/d1 + l/d2)/2;
    const overlap = (strip.tail - setback - d1) + (strip.tail - setback - d2) - q.w*100;
    // the patch goes across the whole door face of the single pallet and laps round both corners onto the angled tails
    // (user drawing 6 Dec 2026): the tails must meet on the face, and the patch must be longer than the face is wide
    return {tier:which, xf, x1:q.x + q.l, y0:q.y, y1:q.y + q.w, h:q.h != null ? q.h : null, n:q.n || 1, gapL:gL, gapR:gR, d1, d2, k, overlap, lap:(PATCH_LEN - q.w*100)/2, ok:overlap >= -1e-6 && PATCH_LEN > q.w*100,
      angle:Math.round(Math.max(Math.atan2(gL, l), Math.atan2(gR, l))*180/Math.PI)};
  };
  const wrapB = wrapOf("lower"), wrapU = FL ? null : wrapOf("upper"), kWB = wrapB ? wrapB.k : 1, kWU = wrapU ? wrapU.k : 1;
  const minPerFace = () => 1;                                             // CTU Code: one band per face minimum (more where the force needs it)
  // A tier is one block. Exception (decided 6 Dec 2026): a heavy SINGLE-tier load whose block the face cannot hold is split into two
  // blocks of about equal mass, each with its own band(s) at its door face (Axalta UK 40' / 20 pallets drawing).
  // The tier force is shared in proportion to the mass of each block.
  const splitRows = (rows, n)=>{                                         // n contiguous blocks of (nearly) equal mass
    const total = rows.reduce((a,r)=>a+r.m,0), out = []; let cur = [], cum = 0, kk = 1;
    rows.forEach((r,ii)=>{ cur.push(r); cum += r.m; const left = rows.length - ii - 1;
      if ((kk < n && cum >= total*kk/n - 1e-9 && left >= n - kk) || left === n - kk){ out.push(cur); cur = []; kk++; } });
    if (cur.length) out.push(cur);
    return out;
  };
  const dropsOn = rows.some(r=>r.drop > 1);
  const tierFor = (rows, F, c, H, minN, maxBlocks, minBlocks, preferSplit)=>{
    const total = rows.reduce((a,r)=>a+r.m,0);
    if (!rows.length || !(total > 0)) return {pf:0, use:0, over:false, blocks:[]};
    if (dropsOn){   // multi-drop: one block per drop – its band holds it at full load and stays its door barrier after the earlier drops are unloaded
      const groups = []; for (const r of rows){ const g = groups[groups.length-1]; if (g && g.drop === r.drop) g.rs.push(r); else groups.push({drop:r.drop, rs:[r]}); }
      const blocks = groups.map(g=>Object.assign(tierBlock(g.rs, F*g.rs.reduce((a,r)=>a+r.m,0)/total), {drop:g.drop}));
      const maxN = maxOnFace(H, c.w);
      const pf = Math.min(maxN, Math.max(minN, 1, ...blocks.map(b=>Math.max(b.F > 0 ? Math.ceil(b.F/c.msl - 1e-9) : 0,
        (GM_TWO_KG && !(upperWt > 0) && !FL && b.m > GM_TWO_KG) ? 2 : 0))));
      blocks.forEach(b=>{ b.use = b.F/(pf*c.msl); });
      const use = Math.max(...blocks.map(b=>b.use));
      return {pf, use, over: use > 1 + 1e-9, blocks};
    }
    let maxN = maxOnFace(H, c.w);
    const tryN = n => {
      const blocks = (n === 1 ? [rows] : splitRows(rows, n)).map(rs=>tierBlock(rs, F*rs.reduce((a,r)=>a+r.m,0)/total));
      const pf = Math.min(maxN, Math.max(minN, 1, ...blocks.map(b=>Math.max(b.F > 0 ? Math.ceil(b.F/c.msl - 1e-9) : 0))));
      blocks.forEach(b=>{ b.use = b.F/(pf*c.msl); });
      const use = Math.max(...blocks.map(b=>b.use));
      return {pf, use, over: use > 1 + 1e-9, blocks};
    };
    let res = null;
    // the block count that needs the fewest bands (at equal count: the fewer blocks); the strongest attempt when none holds
    const loop = ()=>{ let best = null, last = null;
      for (let n = Math.min(Math.max(1, minBlocks), rows.length); n <= Math.min(maxBlocks, rows.length, 8); n++){ const t = tryN(n); last = t; if (!t.over && (!best || t.pf*t.blocks.length < best.pf*best.blocks.length)) best = t; }
      res = best || last; return !!best; };
    let split = null;
    if (preferSplit && minN <= 1){ const full = maxN; maxN = 1; if (loop()) split = res; maxN = full; }   // single tier: one band per block first
    loop();
    // two blocks before stacked bands – unless the split needs more bands than stacking them on the face
    if (split && !(res && !res.over && res.pf*res.blocks.length < split.pf*split.blocks.length)) return split;
    return res;
  };
  const minHz = 1;
  var GM_TWO_KG = 0;
  const singleTier = !(upperWt > 0);
  const maxBlkB = singleTier ? 2 : 1, maxBlkU = 1;
  // no product-specific minimums: the CTU Code result is used as it is
  const GM = {}, rankOf = c => caps.findIndex(x=>x.name===c.name), heavyTier = Math.max(blkB ? blkB.m : 0, blkU ? blkU.m : 0), gmMinRank = 0, gmTwo = false;
  const bottomFor = c => {
    const minN = Math.max(FL ? 2 : 1, minPerFace(c));
    if (!gmTwo) return tierFor(rowsB, blkB ? blkB.F/kWB : 0, c, faceHB, minN, maxBlkB, minHz, singleTier && !FL);
    const two = tierFor(rowsB, blkB.F, c, faceHB, minN, Math.max(2, maxBlkB), Math.max(2, minHz), true);        // two blocks, a band on each
    if (two.blocks.length >= 2 && two.blocks.every(b=>adhOK(b))) return two;
    return tierFor(rowsB, blkB.F, c, faceHB, Math.max(2, minN), 1, 1, false);                                          // blocks too short: two bands stacked on the door face
  };
  const compare = caps.map(c=>{
    const B = bottomFor(c), U = tierFor(rowsU, blkU ? blkU.F/kWU : 0, c, faceHU, minPerFace(c), maxBlkU, minHz);
    const nb = B.blocks.length, nu = U.blocks.length;
    return {c, B, U, pfB:B.pf || 1, pfU:U.pf || 1, nB:B.pf*nb, nU:U.pf*nu, useB:B.use, useU:U.use, over:B.over || U.over};
  });
  let product = null, productNote = "", pick = null;
  if (bottom.W > 0 && rowsB.length){
    if (s.product !== "AUTO" && caps.some(c=>c.name===s.product)){ pick = compare.find(x=>x.c.name===s.product); productNote = "selected by the user"; }
    else {
      // one type for both tiers: the type must hold both tiers on their faces. Fewest bands per container wins; at equal count the lightest band.
      const gmOK = x => rankOf(x.c) >= gmMinRank;
      const ok = compare.filter(x=>!x.over && gmOK(x)), ok2 = ok.length ? ok : compare.filter(x=>!x.over);
      const stacked = x => (x.B.pf > 1 && !FL ? 1 : 0) + (x.U.pf > 1 ? 1 : 0);   // at equal band count: bands side by side on separate block faces before bands stacked on one face (Axalta drawing)
      const feasible = ok2.slice().sort((p,q)=>(p.nB+p.nU)-(q.nB+q.nU) || stacked(p) - stacked(q))[0];
      pick = feasible || compare[compare.length-1];
      productNote = feasible ? (feasible.B.blocks.length > 1 || feasible.U.blocks.length > 1 ? "lightest band that holds the heavy single tier split into two blocks, a band on each block face" : FL ? "lightest band that holds the whole block on its face" : "lightest single type that holds each tier as one block on its face (the stronger type is used for both tiers)")
        : "strongest band; a tier still exceeds the bands that fit on its face";
    }
    product = pick.c; TG_REV = revFor(product); revMsl = TG_REV.t*MSL_FACTOR;
  }
  for (const [L, blk, F] of [[bottom, blkB, pick ? pick.B : null], [upper, blkU, pick ? pick.U : null]]){
    if (!product || L.W === 0 || !blk || !F || !F.pf){ L.n = 0; L.use = 0; L.nF = 0; L.blocks = []; L.over = false; L.faces = 0; continue; }
    L.blocks = F.blocks.map(b=>({...b, adhOK:adhOK(b)}));
    const wr = L === bottom ? wrapB : wrapU;
    if (wr && L.blocks.length){ const lb = L.blocks[L.blocks.length-1]; lb.wrap = wr; lb.adhOK = (wr.xf - lb.x0)*100 + 1e-6 >= strip.adh + setback; }
    L.wrap = wr || null;
    L.faces = L.blocks.length; L.perFace = F.pf; L.n = F.pf*L.faces; L.over = F.over; L.use = F.use;
    L.nF = L.fsF <= 0 ? 0 : Math.ceil(L.fsF / revMsl);                      // forward direction: the matching REVERSE band, only when the front wall is overloaded
  }
  // upper stack uses the bottom-stack type; when the double stack is moved rearward its front face is open and gets a REVERSE band
  bottom.rev = false; upper.rev = shift > 0 && upper.n > 0; upper.nRev = upper.rev ? upper.faces : 0; bottom.nRev = 0;
  // A REVERSE band bonds its two 183 cm ends on the walls beside the block it holds, on the door side of its front face (Ford B /
  // DECK / 28, STEPS): the block behind the face must be at least 183 cm deep, and the strips go on the wall before that block is loaded.
  const doorGapM = Math.max(0, ctu.L - layoutLen);
  const revCheck = [];
  if (upper.rev && upper.blocks.length) revCheck.push({tier:"upper", where:"front face of the moved double stack", free:upper.blocks[0].depth*100, ok:upper.blocks[0].depth*100 + 1e-6 >= REV_FREE_WALL});
  // band heights on a stack: lower band centred midway floor – CoG, upper band centred midway CoG – top of the stack; one band → on the CoG
  const heightsFor = (cog, top, w, n, base = 0)=>{
    if (!(top > 0) || n <= 0) return null;
    let note = "";
    if (base > 0){                                       // upper tier: heights from the container floor, bands kept on the upper pallet
      const h = heightsFor(cog - base, top - base, w, n, 0); if (!h) return null;
      const up = a => a ? a.map(v=>v + base) : null;
      return {...h, cog, base, blockH:top, lowMid:h.lowMid + base, upMid:h.upMid != null ? h.upMid + base : null, lower:up(h.lower), upper:up(h.upper), bands:(h.bands||[]).map(up), edge:h.lower[0] + base};
    }
    if (n >= 3){                                         // three bands: spread evenly over the face height
      const gap = (top - n*w)/(n + 1), bands = Array.from({length:n}, (_,k)=>{ const lo = gap*(k+1) + w*k; return [lo, lo + w]; });
      return {cog, blockH:top, w, n, lowMid:(bands[0][0]+bands[0][1])/2, upMid:(bands[n-1][0]+bands[n-1][1])/2, lower:bands[0], upper:bands[n-1], bands, note:gap < 5 ? "bands nearly touch" : ""};
    }
    if (n === 1){ let mid = Math.min(Math.max(cog, w/2), top - w/2); return {cog, blockH:top, w, n, lowMid:mid, upMid:null, lower:[mid - w/2, mid + w/2], upper:null, bands:[[mid - w/2, mid + w/2]], note}; }
    let lowMid = cog/2, upMid = (cog + top)/2;
    if (lowMid - w/2 < 0){ lowMid = w/2; note = "lower band raised to keep it on the cargo"; }
    if (upMid + w/2 > top){ upMid = top - w/2; note = (note ? note + "; " : "") + "upper band lowered to stay on the cargo"; }
    if (upMid - lowMid < w){ note = (note ? note + "; " : "") + "stack too low for two separate bands: they touch"; upMid = Math.min(top - w/2, lowMid + w); }
    return {cog, blockH:top, w, n, lowMid, upMid, lower:[lowMid - w/2, lowMid + w/2], upper:[upMid - w/2, upMid + w/2], bands:[[lowMid - w/2, lowMid + w/2],[upMid - w/2, upMid + w/2]], note};
  };
  let bandHeights = null, bandHeightsUpper = null;
  if (product){
    if (FL && blockCog != null) bandHeights = heightsFor(blockCog, blockH, product.w, bottom.perFace || 2);
    else if (!FL){
      // per tier: vertical CoG of the pallets in that tier (each pallet's mass at half its height), top = lowest pallet of the tier so the band sits on every pallet of the face
      const cogOf = gs => { const m = gs.reduce((a,g)=>a+g.q*g.wt,0); return m ? gs.reduce((a,g)=>a+g.q*g.wt*g.h/2,0)/m : 0; };
      if (bottom.W) bandHeights = heightsFor(cogOf(lowerGroups), lowerH, product.w, bottom.perFace || 1);
      // upper tier: CoG measured from the container floor (height of the pallet underneath + half the upper pallet); the band is centred on it
      if (upper.W){
        const carriers = plan.filter(p=>p.upper).map(p=>p.lower.h), base = carriers.length ? carriers.reduce((a,h)=>a+h,0)/carriers.length : lowerH;
        bandHeightsUpper = heightsFor(base + cogOf(upperGroups), base + upperH, product.w, upper.perFace || 1, base);
      }
    }
  }

  // ---- CTU Code checks that need the load plan
  const stackH = p => PK ? p.stackH/100 : (p.lower.h + (p.upper ? p.upper.h : 0))/100;
  const stacks = plan.map(p=>({h:stackH(p), l:p.l, w:p.w, no:p.no}));
  // voids (Annex 7 §2.3.6): sum of void space in any horizontal direction should not exceed 15 cm
  let voidT = 0, voidTx = null, voidL = 0;
  if (plan.length){
    const tEnd = Math.min(PK && fp.fullEnd > 0 ? fp.fullEnd + frontGap : layoutLen, wrapB ? wrapB.xf : Infinity);   // a wrapped single pallet at the doors leaves no void to fill: the TY-GARD holds it
    const tv = [];
    for (let xs = blockStart + 0.03; xs < tEnd; xs += 0.05){
      const at = plan.filter(p=>p.x <= xs && xs < p.x + p.l);
      tv.push({xs, v: at.length ? Math.max(0, ctu.W - at.reduce((a,p)=>a+p.w,0)) : 0});
    }
    for (let i=0;i<tv.length;i++){ const v = Math.min(...tv.slice(i, i+3).map(t=>t.v)); if (v > voidT + 1e-9){ voidT = v; voidTx = tv[i].xs; } }
    const lv = [];
    for (let ys = 0.03; ys < ctu.W; ys += 0.05){
      const at = plan.filter(p=>p.y <= ys && ys < p.y + p.w).sort((a,b)=>a.x-b.x); if (!at.length){ lv.push(0); continue; }
      let gsum = Math.max(0, at[0].x - blockStart), end = at[0].x + at[0].l;
      for (const p of at.slice(1)){ gsum += Math.max(0, p.x - end); end = Math.max(end, p.x + p.l); }
      lv.push(gsum);
    }
    for (let i=0;i<lv.length;i++) voidL = Math.max(voidL, Math.min(...lv.slice(i, i+3)));
  }
  const doorGap = Math.max(0, ctu.L - layoutLen);
  const fullEnd = PK ? (fp.fullEnd ? fp.fullEnd + frontGap : 0) : layoutLen;
  // dunnage bag in the largest transverse gap (Annex 7 Appendix 4 §4)
  // dunnage bags (decided 6 Dec 2026): EVERY lateral gap over 15 cm gets a bag – each row of stacks is checked, every gap in it
  // (Annex 7 Appendix 4). One bag size is used for the whole stow: the lowest level that holds at every gap.
  let bagRes = null;
  if (plan.length && !(opt && opt.noBag)){          // noBag: arrangement search in computeBest (bags do not change its score)
    const sfB = (BAGTYPE[s.bagtype] || BAGTYPE.SINGLE).sf, mass = arr => arr.reduce((a,p)=>a+p.load,0);
    // cross-sections between every start and end of a stack along the length; consecutive sections with the same gap form one site
    const xs = [...new Set(plan.flatMap(p=>[p.x, p.x + p.l]).map(v=>+v.toFixed(3)))].sort((a,b)=>a-b);
    const rowGaps = ps => { const at = ps.slice().sort((a,b)=>a.y-b.y), gaps = []; let prev = 0;
      at.forEach((p,i)=>{ gaps.push({gap:p.y - prev, y0:prev, i}); prev = Math.max(prev, p.y + p.w); }); gaps.push({gap:ctu.W - prev, y0:prev, i:at.length}); return {at, gaps}; };
    const runs = [];
    for (let k = 0; k + 1 < xs.length; k++){
      const xm = (xs[k] + xs[k+1])/2, at = plan.filter(p=>p.x < xm && xm < p.x + p.l); if (!at.length) continue;
      if (wrapB && xm > wrapB.xf - 1e-6) continue;                     // the single pallet wrapped by the TY-GARD gets no airbag beside it
      const {at:a2, gaps} = rowGaps(at), tot = Math.max(0, ctu.W - a2.reduce((s,p)=>s + p.w, 0));   // pattern grid can overshoot the inside width by a few cm
      for (const g0 of gaps){
        const g = {...g0, gap:Math.min(g0.gap, tot)};
        if (!(g.gap > LIM.maxVoidM + 1e-9)) continue;
        const L = a2.slice(0, g.i), Rr = a2.slice(g.i);
        const run = runs.find(u=>Math.abs(u.x1 - xs[k]) < 1e-6 && Math.abs(u.y0 - g.y0) < 0.02 && Math.abs(u.gap - g.gap) < 0.02);
        if (run){ run.x1 = xs[k+1]; L.forEach(p=>run.left.add(p)); Rr.forEach(p=>run.right.add(p)); }
        else runs.push({x0:xs[k], x1:xs[k+1], y0:g.y0, gap:g.gap, left:new Set(L), right:new Set(Rr)});
      }
    }
    // one bag per 1.2 m of gap (about one pallet length), never more than the stacks along it, spread evenly along the site
    const BAG_PITCH = 1.2, sites = [];
    for (const u of runs){
      if (u.x1 - u.x0 < 0.4 - 1e-9) continue;                        // a sliver where stacks of different length meet
      const left = [...u.left], right = [...u.right], n = Math.max(1, Math.min(Math.ceil((u.x1 - u.x0)/BAG_PITCH - 1e-9), Math.max(left.length, right.length)));
      const seg = (u.x1 - u.x0)/n;
      for (let b = 0; b < n; b++) sites.push({x0:u.x0 + b*seg, x1:u.x0 + (b+1)*seg, y0:u.y0, gap:u.gap, left, right, share:1/n});
    }
    if (!sites.length && voidT > LIM.maxVoidM + 1e-9){        // several small gaps that add up to more than 15 cm: one bag in the largest of them
      const at = plan.filter(p=>p.x <= voidTx && voidTx < p.x + p.l), {at:a2, gaps} = rowGaps(at), g = gaps.reduce((m,e)=>e.gap > m.gap ? e : m, gaps[0]);
      sites.push({x0:Math.min(...a2.map(p=>p.x)), x1:Math.max(...a2.map(p=>p.x + p.l)), y0:g.y0, gap:g.gap, left:a2.slice(0, g.i), right:a2.slice(g.i), share:1, sum:true});
    }
    for (const st of sites){
      const side = mass(st.left) >= mass(st.right) ? st.left : st.right;
      if (!side.length){ st.skip = true; continue; }
      const m = mass(side)*st.share, hs = side.map(stackH), ratio = Math.min(...side.map((p,i)=>p.w/Math.max(0.01, hs[i])));
      let Fc = 0, legC = legs[0], how = "sliding";
      for (const lg of legs){
        const k = lg.sf.side*(lg.bs ? sfB : 1);
        const fsl = m*G*(lg.cy - muD*lg.czT*lg.muF)*k, ftp = m*G*((lg.cyTip ?? lg.cy) - ratio*(lg.czTTip ?? lg.czT))*k, f = Math.max(fsl, ftp, 0);
        if (f > Fc){ Fc = f; legC = lg; how = ftp > fsl ? "tipping" : "sliding"; }
      }
      Object.assign(st, {m, Fc, leg:legC, how, d:st.sum ? Math.min(st.gap, voidT) : st.gap, ratio, hMin:Math.min(...hs), rowL:Math.min(...side.map(p=>p.l)), n:side.length, x:(st.x0 + st.x1)/2});
    }
    const live = sites.filter(st=>!st.skip);
    if (live.length){
      // Contact area of an inflated bag in a gap d (CTU Code Annex 7 §4.4.1): A = (b − π·d/2)·(h − π·d/2), the flat face of the bag.
      // Rule: the pallet side must back at least 70 % of that face – limited by the stack depth (row length) and the lowest stack height on that side.
      const fit = (bg, st)=>{ const bw = Math.max(0, bg[1] - Math.PI*st.d/2), bh = Math.max(0, bg[2] - Math.PI*st.d/2), A = bw*bh;
        const cPal = Math.min(bw, st.rowL)*Math.min(bh, st.hMin), share = A > 0 ? cPal/A : 0;
        return {bg, A, F: A*10*9.81*bg[4]*sfB*100, cFull:A, cPal, share, geo: A > 0 && bg[5] >= st.d*100 - 1e-6 && share >= 0.7 - 1e-9}; };   // F_DB = A·10·g·P_B·SF [kN] → daN
      const lvlPick = +s.baglevel || 0;                                         // 0 = automatic (lowest level that holds)
      const types = AIRBAGS.filter(bg=>!lvlPick || bg[7] === lvlPick);
      const evalT = bg => { const fs = live.map(st=>fit(bg, st)), geo = fs.every(f=>f.geo), util = Math.max(...fs.map((f,i)=>f.F > 0 ? live[i].Fc/f.F : Infinity)), w = fs.reduce((a,f,i)=>(live[i].Fc/(f.F||1e-9)) > (live[a].Fc/(fs[a].F||1e-9)) ? i : a, 0); return {bg, fs, geo, util, w}; };
      const all = types.map(evalT);
      const pass = all.filter(t=>t.geo && t.util <= 1 + 1e-9).sort((a,b)=>a.bg[7] - b.bg[7] || a.fs[a.w].A - b.fs[b.w].A);
      const best = pass[0] || all.filter(t=>t.geo).sort((a,b)=>a.util - b.util)[0]
        || all.slice().sort((a,b)=>b.bg[5] - a.bg[5] || a.util - b.util)[0];   // always a bag: the strongest that fits, flagged when it does not hold
      const w = live[best.w], pk = best.fs[best.w];
      bagRes = {m:w.m, Fc:w.Fc, leg:w.leg, how:w.how, d:Math.max(...live.map(st=>st.d)), ratio:w.ratio, hMin:w.hMin, rowL:w.rowL, pick:pk, ok: !!pass[0], geoOK: best.geo, sfB, n:w.n, x:w.x,
        count: live.length, sites: live.map((st,i)=>({x0:st.x0, x1:st.x1, y0:st.y0, gap:st.gap, Fc:st.Fc, use:best.fs[i].F > 0 ? st.Fc/best.fs[i].F : Infinity}))};
      const VF = DATA.voidFillers[s.voidfill];
      if (VF && !VF.check){ bagRes.filler = VF; bagRes.ok = true; bagRes.geoOK = true; }   // gaps filled with honeycomb or timber: no bag-force check
      // a gap that no dunnage bag fits: pack the cargo across the width first; what is left wide is blocked with timber (user's rule, 6 Dec 2026)
      else if (!bagRes.geoOK && DATA.voidFillers.TIMBER){ bagRes.filler = {...DATA.voidFillers.TIMBER, label:"Timber blocking in the wide gaps", auto:true,
        msg:`Gaps up to ${Math.round(bagRes.d*100)} cm are too wide for a dunnage bag: put as much cargo side by side as possible, then block the remaining gaps with timber, built tight against both stacks and braced across the gap.`};
        bagRes.ok = true; bagRes.geoOK = true; }
    }
  }
  // tipping (Annex 7 §4.3.1): securing against tipping needed if cx·d ≥ cz·b
  let tipL = null, tipT = null, tipF = null;
  if (stacks.length){
    const worst = (dim)=>stacks.reduce((m,x)=> x.h/x[dim] > m.h/m[dim] ? x : m, stacks[0]);
    const evalTip = (st, base, cKey, czKey)=>{
      let leg = null;
      for (const lg of legs) if ((lg[cKey+"Tip"] ?? lg[cKey])*st.h/2 >= (lg[czKey+"Tip"] ?? lg[czKey])*base/2 - 1e-9){ leg = lg; break; }
      return {crit: !!leg, leg, h:st.h, base, cog:st.h/2};
    };
    const wl = worst("l"), wt = worst("w");
    tipL = evalTip(wl, wl.l, "rear", "czL"); tipT = evalTip(wt, wt.w, "cy", "czT"); tipF = evalTip(wl, wl.l, "fwd", "czL");   // toward the doors, sideways, toward the front wall
  }
  // inclination test angles (Annex 7 Appendix 5)
  const gL = stacks.length ? Math.min(...stacks.map(x=>x.l/x.h)) : 1, gT = stacks.length ? Math.min(...stacks.map(x=>x.w/x.h)) : 1;
  const angles = legs.map(lg=>({leg:lg,
    long: Math.max(testAngle(lg.rear, lg.czL, mu), testAngle(lg.rear, lg.czL, gL)),
    trans: Math.max(testAngle(lg.cy, lg.czT, mu), testAngle(lg.cy, lg.czT, gT))}));
  // boundary strength for a tight stow (Annex 7 §4.2.3, static friction)
  const wallCheck = (cKey, czKey, rr, capMax)=>{
    let need = 0, leg = legs[0];
    const dir = cKey === "cy" ? "side" : cKey === "rear" ? "rear" : "fwd";
    for (const lg of legs){ const f = Math.max(0, totalWt*G*(lg[cKey] - mu*lg[czKey]*lg.muF))*lg.sf[dir]; if (f > need){ need = f; leg = lg; } }
    if (rr == null) return {need, cap:null, leg, ok:true, r:null, unrated:true, capped:false};
    let cap = rr*ctu.pay*G; if (capMax) cap = Math.min(cap, capMax);
    return {need, cap, leg, ok: need <= cap, r: rr, capped: !!capMax && rr*ctu.pay*G > capMax};
  };
  const wallFront = wallCheck("fwd", "czL", walls.front, walls.frontMax);
  const frontOpen = frontGap > 0.005 && plan.length > 0;
  if (frontOpen){ wallFront.open = true; wallFront.ok = false; }   // the cargo does not touch the front wall: REVERSE bands hold the forward direction
  const wallSide = wallCheck("cy", "czT", walls.side);
  // total rearward load secured by the bands
  const totFs = (bottom.W ? bottom.fs : 0) + (upper.W ? upper.fs : 0);
  const tare = TARE[s.ctu] || null;
  const ctuWarn = [];
  if (bagRes && !bagRes.ok) ctuWarn.push(bagRes.geoOK === false
    ? `${bagRes.count > 1 ? `${bagRes.count} transverse gaps, widest` : "Transverse gap of"} ${Math.round(bagRes.d*100)} cm: no ${+s.baglevel ? `Level ${s.baglevel}` : "standard"} dunnage bag fits every gap (maximum gap of the bag, or less than 70 % of its face backed by the stack). Fill the widest gaps with void fillers, honeycomb or timber blocking, or choose another gap filler.`
    : `${bagRes.count > 1 ? `${bagRes.count} transverse gaps, widest` : "Transverse gap of"} ${Math.round(bagRes.d*100)} cm: no ${+s.baglevel ? `Level ${s.baglevel}` : "standard"} dunnage bag that fits the stack holds the ${kg(bagRes.Fc)} daN force. Use a stronger bag or fill the gap with blocking.`);
  if (!wallFront.ok && !wallFront.open) ctuWarn.push(`Front wall overloaded on ${wallFront.leg.name.replace(/^(Road|Rail)$/, m=>m.toLowerCase())}: ${kg(wallFront.need)} daN against ${kg(wallFront.cap)} daN. Secure the forward direction with ${TG_REV.name}: ${product ? `bottom ${bottom.nF}${upper.W ? `, upper ${upper.nF}` : ""}` : "see the forward-direction panel"}, or reduce the weight (Annex 7 §4.2.4, §4.2.7).`);
  // forward-direction REVERSE bands: bonded behind the face (door side) – free wall needed at the doors / behind the upper block
  if (!wallFront.ok && product){
    if (bottom.nF && bottom.blocks.length) revCheck.push({tier:"bottom", where:"front face of the first block (forward direction)", free:bottom.blocks[0].depth*100, ok:bottom.blocks[0].depth*100 + 1e-6 >= REV_FREE_WALL});
    if (upper.W && upper.nF && upper.blocks.length) revCheck.push({tier:"upper", where:"front face of the upper tier (forward direction)", free:upper.blocks[0].depth*100, ok:upper.blocks[0].depth*100 + 1e-6 >= REV_FREE_WALL});
  }
  if (frontOpen && product){ for (const L of [bottom, upper]) if (L.W > 0 && L.n > 0 && !(L.nF > 0)) L.nF = 1; }   // at least one REVERSE band on each open front face
  const revBands = wallFront.ok ? (upper.rev ? upper.nRev : 0) : (bottom.nF||0) + (upper.rev ? Math.max(upper.nRev, upper.nF||0) : (upper.nF||0));
  const stdBands = (bottom.n||0) + (upper.n||0);
  if (product){
    for (const [nm, L] of [["bottom", bottom], ["upper", upper]]){
      if (L.over) ctuWarn.push(`${nm === "bottom" ? (FL ? "Cargo block" : singleTier ? "Single tier" : "Bottom tier") : "Upper tier"}: ${L.faces > 1 ? `even in ${L.faces} blocks each block needs` : "the whole tier needs"} more ${product.name} bands than fit one above the other on its face (${L.perFace} × ${kg(product.msl)} daN MSL for ${kg(Math.max(...L.blocks.map(b=>b.F)))} daN). Reduce the weight or support the face with a bulkhead.`);
      const bad = (L.blocks||[]).filter(b=>!b.adhOK);
      if (bad.length) ctuWarn.push(`${nm === "bottom" ? (FL ? "Cargo block" : "Bottom stack") : "Upper stack"}: ${bad.length === 1 ? "a block" : bad.length + " blocks"} only ${bad.map(b=>Math.round(b.depth*100)).join(" / ")} cm deep – the ${strip.adh} cm adhesive run of a ${strip.len} cm strip cannot be bonded beside the cargo ahead of the face. Make the tier deeper (at least ${strip.adh + setback} cm of cargo behind the band${setback ? `, including the ${setback} cm set-back` : ""}).`);
    }
    if (isFibc && bottom.n) infos.push("FIBC / big bags: an I-beam bulkhead (122 × 249 cm) upright in the middle of the banded face of every tier, under the TY-GARD bands, so the band bears on the bulkhead and not on the soft bags.");
    else if (pal.key === "DRUM" && bottom.n) infos.push("Loose drums: an I-beam bulkhead over the width of the drums on the door face, under the TY-GARD bands, so the band force is spread over every drum of the face row.");
    else if (FL && bottom.n) infos.push("Floor-loaded cargo: a bulkhead (board) over the width of the cargo on the door face, under the TY-GARD bands, so the band force is spread over all the boxes of the face.");
    for (const L of [bottom, upper]) if (L.wrap && L.n){ const w = L.wrap, tn = L === upper ? "Upper stack" : "Bottom stack";
      if (FL) infos.push(`The last row at the doors cannot be made flat: its ${w.n} stack${w.n > 1 ? "s stand" : " stands"} in the middle of the width and the TY-GARD wraps ${w.n > 1 ? "them" : "it"} – strips bonded beside the last full row, tails angled in (up to ${w.angle}°), the patch across the face and round both corners${w.h ? `; bands above ${Math.round(w.h)} cm cross the face of the last full row` : ""}. The angle leaves ${Math.round(w.k*100)} % of the band hold, taken into account.`);
      else infos.push(`${tn} ends at the doors with one pallet: the TY-GARD wraps it – strips bonded beside the last full row, tails angled in (up to ${w.angle}°) around the single pallet, the patch across its face and round both corners; the angle leaves ${Math.round(w.k*100)} % of the band hold, taken into account.`);
      if (!w.ok) ctuWarn.push(`${tn}: wrapping the single pallet at the doors, ${w.overlap < 0 ? `the two ${strip.tail} cm tails do not meet on its face (${Math.round(-w.overlap)} cm short)` : `the ${PATCH_LEN} cm patch is shorter than the ${Math.round((w.y1 - w.y0)*100)} cm face`} – load the last pallet in a full row.`); }
    if (stdBands && !overlapOK) ctuWarn.push(`${strip.len} cm strips in a ${(ctu.W*100).toFixed(0)} cm wide unit: the two ${strip.tail} cm tails overlap only ${Math.round(tailOverlap)} cm on the face, less than the ${PATCH_LEN} cm patch${strip.len === 305 ? " – choose 366 cm strips" : ""} (before any slack for the corners and the bulkhead).`);
    for (const rc of revCheck) if (!rc.ok) ctuWarn.push(`${TG_REV.name} on the ${rc.tier} tier, ${rc.where}: the block behind the face is only ${Math.round(rc.free)} cm deep, ${REV_FREE_WALL} cm is needed for each adhesive end bonded beside it. Make the block deeper (two pallet rows) or move the double stack one row less.`);
  }

  if (!wallSide.ok) ctuWarn.push(`Side walls overloaded on ${wallSide.leg.name.replace(/^(Road|Rail)$/, m=>m.toLowerCase())}: ${kg(wallSide.need)} daN against ${kg(wallSide.cap)} daN. Add securing to the cargo itself.`);
  if (s.dg==="YES" && bagRes && !bagRes.filler && legs.some(l=>l.mode==="RAIL")) ctuWarn.push("Dangerous goods on rail: the CTU Code notes that dunnage bags are not accepted for dangerous goods on North American railways (Annex 7 §2.3.8); in Europe check the railway undertaking's RID loading guidelines before using bags. Timber or empty pallets are always accepted.");
  const TSL_MIN = {"1":1.0, "2":0.8, "3":0.5, "4":0.35, "5":0.18}, tslA = TSL_MIN[s.tsl], routeA = Math.max(aF, aR, aT);
  if (tslA != null && tslA + 1e-9 < routeA) ctuWarn.push(`Unit load stability: the pallets are marked TSL ${s.tsl} (tested to ${tslA} g) but this route reaches ${routeA} g. The unit loads can deform or collapse behind the band: improve the wrapping / strapping, or support the whole face with a bulkhead (revised CTU Code Annex 10 §4.2).`);
  if (!FRICTION[s.friction] && !(+s.tilt>0) && !(+s.mucustom>0)) ctuWarn.push("Custom friction selected but no certified μ or tilt angle entered: μ 0.3 is used.");

  // ---- commodity rules (DATA.commodities.rules): suitability for TY-GARD and the extra checks for this kind of cargo
  const comChecks = commodityChecks(s, {pal, FL, plan, upperWt, bulkhead});
  // ---- application conditions (spec sheet): wall surface, wall condition, temperature at application
  const APP = DATA.application, appChecks = [];
  const surfKey = APP.surfaces[s.wallsurf] ? s.wallsurf : (/\bRF\b/.test(s.ctu) ? "REEFER LINING" : isTrailer ? "TRAILER PANEL" : "PAINTED STEEL");
  const surf = APP.surfaces[surfKey], cond = APP.conditions[s.wallcond] || APP.conditions["CLEAN DRY"];
  appChecks.push({status:surf.status, txt:surf.msg + (APP.surfaces[s.wallsurf] ? "" : " (taken from the unit type – set the wall surface on the Route tab)"), key:surfKey});
  appChecks.push({status:cond.status, txt:cond.msg});
  const tC = s.apptemp === "" || s.apptemp == null || isNaN(+s.apptemp) ? null : +s.apptemp;
  if (tC == null) appChecks.push({status:"inf", txt:`Application temperature not stated – the band can be applied down to ${APP.minApplyC} °C.`});
  else if (tC < APP.minApplyC) appChecks.push({status:"nok", txt:`Application at ${tC} °C is below the minimum application temperature of ${APP.minApplyC} °C: warm the bond area or apply in a heated area.`});
  else if (tC > APP.maxServiceC) appChecks.push({status:"nok", txt:`${tC} °C is above the service temperature of the band (${APP.maxServiceC} °C).`});
  else if (tC < APP.coldApplyC) appChecks.push({status:"chk", txt:`Cold application (${tC} °C, min. ${APP.minApplyC} °C): store the rolls at room temperature before use, keep the wall free of frost and press the adhesive run firmly with a roller.`});
  else appChecks.push({status:"ok", txt:`Application at ${tC} °C – within the application range (min. ${APP.minApplyC} °C).`});
  return { kind, rules:R, ctu, pal, aF, aR, aT, mu, muSrc:M.src, muU, muUKey:MU.key, gm:{minRank:gmMinRank, two:gmTwo, heavyTier}, legs, SF, walls, isTrailer, rows, totalQty, totalWt, capPct: totalWt/ctu.pay, warnings, ctuWarn, infos, frontGap, frontOpen, stages, maxDrop,
    floorAvail, lowerCount, lowerWt, upperCount, upperWt, lowerGroups, upperGroups,
    bottom, upper, caps, product, voidT, voidL, doorGap, fullEnd, bagRes, tipL, tipT, tipF, angles, appChecks, wallSurf:surf.label, wallCond:cond.label, appTemp:tC, wallFront, wallSide, totFs, tare, stacks,
    plan, bins, cog, split, bridgeOK, shift, shiftAuto, shiftSteps, lowerH, upperH, compare, productNote, blockCog, blockH, bandHeights, bandHeightsUpper, MSL_FACTOR, rowsX: FL ? null : [...new Set(plan.map(p=>p.x.toFixed(3)))].map(Number).sort((a,b)=>a-b), cfgSheet, maxFloor, layoutN, layoutLen, FL, CP, PK, cargoCbm, unitCbm, blockStart, groupNames: fp ? fp.groupNames : null, stackLoads: fp ? fp.stackLoads : null, fullEnd: fp ? fp.fullEnd : null, lanes: fp ? fp.lanes : null, orient: fp ? fp.orient : null,
    temp: s.temp, sIn: s, comChecks,
    strip, stripLen: strip.len, adhLen: strip.adh, tailLen: strip.tail, bulkhead, bulkType, isFibc, tailOverlap, overlapOK, revCheck, revMsl, revProd: TG_REV, doorGapM, revBands, stdBands, kRear, setback };
}


/* ---------- method formulas (StowWise): EN 12195-1 and CTU Code, plain functions with mass in kg and forces in daN ----------
   Each one is tested against a worked example in the source (tests/run-tests.js). g = 9.81 m/s² → G daN per kg. */
const rad = d => d*Math.PI/180;
const FORMULAS = {
  // EN 12195-1 eq. 10: top-over lashings against sliding – number needed / mass held by n lashings
  topOverN: ({m, c, cz=1, mu, alpha=75, FT, fs}) => Math.max(0, (c - mu*cz)*m*G/(2*mu*Math.sin(rad(alpha))*FT)*fs),
  topOverMass: ({n, c, cz=1, mu, alpha=75, FT, fs}) => c - mu*cz <= 0 ? Infinity : n*2*mu*Math.sin(rad(alpha))*FT/((c - mu*cz)*G*fs),
  // EN 12195-1 eq. 22: diagonal / cross lashing – LC needed per lashing (two act in each direction), fμ = 0.75
  diagonalLC: ({m, c, cz=1, mu, alpha=60, beta=30, fmu=0.75}) => Math.max(0, m*G*(c - mu*fmu*cz)/(2*(Math.cos(rad(alpha))*Math.cos(rad(beta)) + mu*fmu*Math.sin(rad(alpha))))),
  // EN 12195-1 eq. 35: spring lashing – mass held by q lashing lines (one spring lashing = 2 lines)
  springMass: ({q=2, LC, c, cz=1, mu, alpha, beta=0, fmu=0.75}) => c - fmu*mu*cz <= 0 ? Infinity : q*LC*(Math.cos(rad(alpha))*Math.cos(rad(beta)) + fmu*mu*Math.sin(rad(alpha)))/(G*(c - fmu*mu*cz)),
  // EN 12195-1 eq. 30: half-loop lashing sideways – same structure, q = 2 per loop
  loopMass: ({loops, LC, c, cz=1, mu, alpha, fmu=0.75}) => c - fmu*mu*cz <= 0 ? Infinity : 2*loops*LC*(Math.cos(rad(alpha)) + fmu*mu*Math.sin(rad(alpha)))/(G*(c - fmu*mu*cz)),
  // EN 12195-1 eq. 12/16: top-over against tipping, N rows; b, d lever arms, w width (m)
  topOverTipN: ({m, c, cz=1, b, d, w, alpha=75, FT, fs=1.1, rows=1}) => Math.max(0, m*G*(c*d - cz*b)/((Math.sin(rad(alpha)) + 0.25*(rows-1))*w*FT)*fs),
  // CTU Code: top-over lashing holds μ·1.8·pre-tension; Quick Lashing Guide angle credit
  ctuAngleCredit: alpha => alpha >= 75 ? 1 : alpha >= 30 ? 0.5 : 0,
  ctuTopOverHold: ({n, mu, pretension, alpha=90}) => n*mu*1.8*pretension*FORMULAS.ctuAngleCredit(alpha),
  // CTU Code 2025 App. 10.4 eq. 9: fence of n battens across a void; w thickness, h height (cm), L free length (m) → kN
  battenFence: ({n, w, h, L}) => n*w*w*h/(28*L),
  // CTU Code Table 10-2: lateral capacity of one nail (daN) by diameter (mm)
  nailCap: d => ({3:90, 4:120, 5:150})[d] || 0,
  // shore buckling: free length / least thickness must not exceed 25
  shoreOK: ({L, t}) => L*100/t <= 25,
  // CTU Code Quick Lashing Guide (2025 Section 8): cargo mass held per lashing, mass in kg, MSL / pre-tension in daN.
  // Sliding is impossible when μ · c_z ≥ c (static friction) – returns Infinity ("no slide").
  noSlide: ({mu, c, cz=1}) => mu*cz >= c - 1e-12,
  // top-over: F_V = 1.8 × pre-tension, tables valid 75–90° (worked at 75°), half value at 30–75°, none below 30°; static μ
  ctuTopOverMass: ({n=1, mu, PT, c, cz=1, alpha=90}) => FORMULAS.noSlide({mu, c, cz}) ? Infinity
    : n*mu*1.8*PT*Math.sin(rad(75))*FORMULAS.ctuAngleCredit(alpha)/((c - mu*cz)*G),
  // a pair of half-loops sideways: one horizontal part pulls, the vertical part presses (0.75 μ); per pair
  ctuHalfLoopMass: ({pairs=1, MSL, mu, c, cz=1}) => FORMULAS.noSlide({mu, c, cz}) ? Infinity : pairs*MSL*(1 + 0.75*mu)/((c - 0.75*mu*cz)*G),
  // straight lashing, 30–60° vertical and horizontal (worked at 60° / 60°), per lashing
  ctuStraightMass: ({n=1, MSL, mu, c, cz=1, alpha=60, beta=60}) => FORMULAS.noSlide({mu, c, cz}) ? Infinity
    : n*MSL*(Math.cos(rad(alpha))*Math.cos(rad(beta)) + 0.75*mu*Math.sin(rad(alpha)))/((c - 0.75*mu*cz)*G),
  // spring lashing, both parts acting, legs close to parallel to the sides, at most 45° to the floor; per spring lashing
  ctuSpringMass: ({n=1, MSL, mu, c, cz=1, alpha=45}) => FORMULAS.noSlide({mu, c, cz}) ? Infinity
    : n*2*MSL*(Math.cos(rad(alpha)) + 0.75*mu*Math.sin(rad(alpha)))/((c - 0.75*mu*cz)*G),
  // ---- tipping (EN 12195-1 §5.4.3 and §5.5.4.3; CTU Code Quick Lashing Guide). HB = stack height / width of one row, N = rows side by side,
  //      HL = stack height / length of the section. Infinity = no tipping risk.
  // top-over, road: EN eq. 17 (rows in close contact, 0.25 friction between rows), mass held by n lashings
  enTopOverTipMass: ({n=1, FT, c, cz=1, HB, N=1, alpha=75, fs=1.1}) => { const d = c*HB*N - cz; return d <= 1e-12 ? Infinity : 2*n*FT*(Math.sin(rad(alpha)) + 0.25*(N - 1))/(fs*G*d); },
  // top-over, rail and sea: the same balance with the CTU vertical effect 0.9 × pre-tension per side (QLG tables at 75°)
  ctuTopOverTipMass: ({n=1, PT, c, cz=1, HB, N=1, alpha=90}) => { const d = c*HB*N - cz, k = FORMULAS.ctuAngleCredit(alpha); return d <= 1e-12 || !k ? (d <= 1e-12 ? Infinity : 0) : 2*n*0.9*PT*k*(Math.sin(rad(75)) + 0.25*(N - 1))/(G*d); },
  // top-over against tipping forward or backward, one lashing centred on the section (EN eq. 15 / QLG)
  ctuTopOverTipLongMass: ({n=1, PT, c, cz=1, HL, alpha=90}) => { const d = c*HL - cz, k = FORMULAS.ctuAngleCredit(alpha); return d <= 1e-12 ? Infinity : 2*n*0.9*PT*k*Math.sin(rad(75))/(G*d); },
  enTopOverTipLongMass: ({n=1, FT, c, cz=1, HL, alpha=75, fs=1.25}) => { const d = c*HL - cz; return d <= 1e-12 ? Infinity : 2*n*FT*Math.sin(rad(alpha))/(fs*G*d); },
  // a pair of half-loops against tipping sideways: EN eq. 33 with F_R = 0.5 MSL, vertical leg (QLG 1.3)
  ctuHalfLoopTipMass: ({pairs=1, MSL, c, cz=1, HB, N=1}) => { const d = c*HB*N - cz; return d <= 1e-12 ? Infinity : 2*pairs*0.5*MSL*(1 + 0.25*(N - 1))/(G*d); },
  // tipping moment of a section about its edge, daN·m (h, l in m; CoG at half height and half length)
  tipMoment: ({m, c, cz=1, h, l}) => Math.max(0, m*G*(c*h/2 - cz*l/2)),
  // EN 12195-1 required restraint, any direction: m·g·(c − fμ·μ·cz)
  required: ({m, c, cz=1, mu, fmu=0.75}) => Math.max(0, m*G*(c - fmu*mu*cz)),
};

/* ---------- lashing points: what the unit offers (public data: CTU Code 2025 Annex 4 §1.1.4, ISO 1496-1, EN 12640) ---------- */
const RINGS_PER_RAIL = {20:5, 40:10, 45:11};
function lashingPoints(ctu, code){
  if (!ctu) return null;
  if (ctu.kind === "container"){
    if (/\bRF\b|reefer/i.test((code||"") + " " + (ctu.label||""))) return {kind:"container", per:0, bottom:0, top:0, note:"Reefer: no lashing rings – straps need other anchors"};
    const ft = ctu.L > 13 ? 45 : ctu.L > 9 ? 40 : 20, per = RINGS_PER_RAIL[ft];
    return {kind:"container", per, bottom:1000, top:500, rails:2, note:`${per} rings per bottom rail and per top rail, each side: bottom 1,000 daN, top 500 daN (CTU Code Annex 4 minimums)`};
  }
  const pairs = Math.max(Math.ceil(ctu.L/1.0), Math.ceil(0.75*ctu.pay/2000));
  return {kind:"trailer", per:pairs, bottom:2000, top:0, rails:2, note:`${pairs} points per side along the floor, 2,000 daN each (EN 12640 for payloads above 12 t, spacing ≤ 1.0 m)`};
}

/* ---------- securement methods: each gives one row of the comparison table ---------- */
const METHODS = [
  {id:"adhesive", name:"TY-GARD", short:"Bands bonded to the side walls across the load face", step:1},
  {id:"blocking", name:"Blocking & bracing (timber)", short:"Battens, shores and fences against the walls", step:2},
  {id:"topover", name:"Ratchet straps – top-over", short:"Pre-tension presses the cargo on the floor (friction)", step:3},
  {id:"direct", name:"Ratchet straps – direct", short:"Spring, loop and diagonal lashings to the lashing points", step:3},
  {id:"cord", name:"Composite cord strap", short:"Single-use cord lashings with buckles, direct lashing", step:3},
];
function requiredByDir(r){
  const out = {fwd:{need:0, leg:null}, rear:{need:0, leg:null}, side:{need:0, leg:null}};
  for (const lg of r.legs){
    for (const [d, cK, zK] of [["fwd","fwd","czL"],["rear","rear","czL"],["side","cy","czT"]]){
      const f = FORMULAS.required({m:r.totalWt, c:lg[cK], cz:lg[zK], mu:r.mu*(lg.muF ?? 1)});
      if (f > out[d].need){ out[d].need = f; out[d].leg = lg.name; }
    }
  }
  return out;
}
// tall units (frames, racks, tall crates): secured at the top as well – a restraint at ≥ 75 % of the height, and struts at the top across side gaps
function tallInfo(r){
  if (r._tall) return r._tall;
  const T = DATA.timber.tall, W = r.ctu.W, units = p => r.PK ? (p.st || []) : [p.lower, ...(p.upper ? [p.upper] : [])];
  const unitH = Math.max(0, ...r.plan.flatMap(p=>units(p).map(u=>+u.h || 0)));
  const out = {unitH, tall: unitH >= T.unitCm, struts:[], topBands:0, topRev:0};
  if (!out.tall) return (r._tall = out);
  // bands: does the highest band of a tier with tall units reach 75 % of that tier's height?
  const tierTop = (L, bh, h) => { if (!L || !L.W || !bh) return 0; const top = Math.max(...(bh.bands && bh.bands.length ? bh.bands : [bh.lower]).filter(Boolean).map(b=>b[1])); return top < T.topShare*h - 1e-6 ? (L.faces || 1) : 0; };
  out.topBands = tierTop(r.bottom, r.bandHeights, r.lowerH || r.blockH || 0) + tierTop(r.upper, r.bandHeightsUpper, r.upperH || 0);
  out.topRev = r.revBands > 0 && (r.bandHeights && r.bandHeights.lower && r.bandHeights.lower[1] < T.topShare*(r.lowerH || r.blockH || 0)) ? 1 : 0;
  // struts at the top across the side gaps next to every tall unit
  for (const p of r.plan){
    if (!units(p).some(u=>(+u.h || 0) >= T.unitCm)) continue;
    const occ = r.plan.filter(q=>q.x < p.x + p.l - 1e-6 && q.x + q.l > p.x + 1e-6).map(q=>[q.y, q.y + q.w]).sort((a, b)=>a[0] - b[0]);
    let prev = 0; const gaps = [];
    for (const [a0, a1] of occ){ if (a0 - prev > 0.15) gaps.push([prev, a0]); prev = Math.max(prev, a1); }
    if (W - prev > 0.15) gaps.push([prev, W]);
    for (const g of gaps) if (g[1] - g[0] > 0.15 && (Math.abs(g[0] - p.y - p.w) < 0.02 || Math.abs(g[1] - p.y) < 0.02))
      out.struts.push({x0:p.x, x1:p.x + p.l, y0:g[0], y1:g[1], z:Math.round(units(p).reduce((a, u)=>a + (+u.h || 0), 0)*0.85)});
  }
  return (r._tall = out);
}
// what fills the gaps across the width, as it reads after "side walls"
const gapText = r => !r.bagRes ? "" : r.bagRes.filler ? (r.bagRes.filler.auto || /timber/i.test(r.bagRes.filler.label) ? " + timber in the gaps" : " + honeycomb in the gaps") : " + dunnage bags";
function adhesiveRow(r){
  const ok = !!r.product, warn = (r.ctuWarn||[]).length;
  const fwd = r.wallFront.open ? {hold: ok && r.revBands > 0, by:`${r.revBands} × ${TG_REV.name}`}
    : r.wallFront.ok ? {hold:true, by:"front wall"} : {hold: ok && r.revBands > 0, by:`front wall + ${r.revBands} × ${TG_REV.name}`};
  const tl = tallInfo(r), nStd = r.stdBands + tl.topBands, nRev = r.revBands + (r.revBands ? tl.topRev : 0);
  const rear = {hold: ok && !(r.bottom && r.bottom.over) && !(r.upper && r.upper.over), by: ok ? `${nStd} × TY-GARD at the door face${tl.topBands ? " (one at the top)" : ""}` : "no TY-GARD class strong enough"};
  const side = {hold: r.wallSide.ok && (!r.bagRes || r.bagRes.ok), by: (r.wallSide.unrated ? "side walls (not rated)" : "side walls") + gapText(r)};
  if (tl.topRev && r.revBands){ fwd.by = fwd.by.replace(`${r.revBands} × ${TG_REV.name}`, `${nRev} × ${TG_REV.name}`) + " (one at the top)"; }
  const notes = tl.tall ? [`Tall unit (${tl.unitH} cm): ${tl.topBands || tl.topRev ? "a second band at the top of the face, " : ""}bands stacked over the face height and, on open frames or racks, a plywood bulkhead across the face so the bands bear on it.`] : [];
  return {id:"adhesive", available:true, dirs:{fwd, rear, side},
    material: ok ? `${nStd} × ${r.product.name}${nRev ? ` + ${nRev} reverse` : ""}` : "–",
    points:"none needed", warnings:warn, limiting: warn ? r.ctuWarn[0] : (notes[0] || ""), notes, topBands:tl.topBands, topRev:tl.topRev};
}

/* ---------- blocking & bracing with timber (StowWise step 2) ----------
   Each load face is held by the wall it touches, or – when a gap of more than 15 cm lies in between – by a fence of battens
   in the side-wall corrugations or by horizontal shores to the wall / door-end fence. The door end of a container is always
   closed by a batten fence in the corner-post slots; the doors are never counted. Forces: m · g · (c − 0.75 · μ · c_z). */
const TIMBER = DATA.timber;
function tierForce(W, mu, cKey, zKey, legs){
  let F = 0, leg = null;
  for (const lg of legs){ const f = Math.max(0, W*G*(lg[cKey] - 0.75*mu*(lg.muF ?? 1)*lg[zKey])); if (f > F){ F = f; leg = lg.name; } }
  return {F, leg};
}
function corrugationFence(F, heightCm, atFloor){
  const C = TIMBER.corrugation, nMax = Math.floor(heightCm / C.h);
  let n = 0, cap = 0;
  while (cap + 1e-9 < F && n < 60){ cap += (n === 0 && atFloor) ? C.floorDaN : C.otherDaN; n++; }
  return {kind:"corrugation", n, cap, nMax, ok: n <= nMax && n > 0, section:C.label};
}
function shores(F, gapM, quality){
  const Q = TIMBER.qualities[quality] || TIMBER.qualities.LOW;
  for (const S of TIMBER.shores){
    if (gapM*100/S.t > TIMBER.shoreRatio) continue;
    const A = S.t*S.t, capOne = Math.min(A*Q.along, A*Q.across)*100;   // kN/cm² × cm² → daN; bearing across the grain decides
    const n = Math.max(TIMBER.minShores, Math.ceil(F/capOne));
    return {kind:"shores", n, capOne, cap:n*capOne, ok:true, section:S.label, t:S.t, len:gapM};
  }
  return {kind:"shores", ok:false, len:gapM, note:`a ${(gapM*100).toFixed(0)} cm gap is longer than ${TIMBER.shoreRatio} × the thickest shore (${TIMBER.shores[TIMBER.shores.length-1].label})`};
}
function doorFence(F, heightCm, Lm, pick){
  const list = pick && pick !== "AUTO" ? TIMBER.fenceBattens.filter(b=>b.key === pick) : TIMBER.fenceBattens;
  let best = null;
  for (const b of list){
    const per = FORMULAS.battenFence({n:1, w:b.w, h:b.h, L:Lm})*100;         // daN per batten
    const n = Math.max(2, Math.ceil(F/per)), nMax = Math.floor(heightCm/b.h);
    const res = {kind:"fence", n, per, cap:n*per, nMax, ok:n <= nMax, section:b.label, key:b.key, L:Lm};
    if (res.ok) return res;
    best = res;
  }
  return best;
}
function blockingDesign(r){
  const s = r.sIn || {}, quality = TIMBER.qualities[s.bbTimber] ? s.bbTimber : "LOW", V = TIMBER.voidM;
  const ctu = r.ctu, legs = r.legs, isRF = /\bRF\b/.test(s.ctu || "") || /reefer/i.test(ctu.label || "");
  const corrOK = ctu.kind === "container" && !isRF;
  const Wb = r.bottom.W || 0, Wu = r.upper.W || 0;
  const bx = (r.bottom.blocks || []), ux = (r.upper.blocks || []);
  const bx0 = bx.length ? Math.min(...bx.map(b=>b.x0)) : 0, bx1 = bx.length ? Math.max(...bx.map(b=>b.x1)) : 0;
  const ux0 = ux.length ? Math.min(...ux.map(b=>b.x0)) : 0, ux1 = ux.length ? Math.max(...ux.map(b=>b.x1)) : 0;
  const hb = r.lowerH || 0, hu = r.upperH || 0, faces = [], warn = [], fails = [];
  const away = (F, gap, height, atFloor, boundary, prefer) => {
    // a face that does not touch its boundary: battens in the corrugations, else shores to the boundary
    const cf = corrOK ? corrugationFence(F, height, atFloor) : null;
    if (cf && cf.ok && prefer !== "shores") return cf;
    const sh = shores(F, gap, quality);
    if (sh.ok) return {...sh, to:boundary};
    return cf || sh;
  };
  // ---- forward: front wall
  const fwdB = tierForce(Wb + Wu, r.mu, "fwd", "czL", legs), fwdU = Wu ? tierForce(Wu, r.muU, "fwd", "czL", legs) : {F:0};
  const fwFront = r.wallFront, fwOK = fwFront.unrated || fwFront.cap == null || fwFront.need <= fwFront.cap + 1e-6;   // wall check with static μ (Annex 7 §4.2.3), as for every method
  if (Wu && ux0 - bx0 > V){
    const sol = away(fwdU.F, ux0 - bx0, hu, false, "front wall");
    faces.push({dir:"fwd", tier:"upper", F:fwdU.F, leg:fwdU.leg, gap:ux0 - bx0, sol});
  }
  const fB = Wu && ux0 - bx0 > V ? Math.max(0, fwdB.F - fwdU.F) : fwdB.F;
  if (bx0 > V) faces.push({dir:"fwd", tier:"bottom", F:fB, leg:fwdB.leg, gap:bx0, sol:away(fB, bx0, hb, true, "front wall")});
  else faces.push({dir:"fwd", tier:Wu && ux0 - bx0 <= V ? "all" : "bottom", F:fB, leg:fwdB.leg, gap:bx0, sol:{kind:"wall", ok:fwOK, by:"front wall"}});
  if (!fwOK) fails.push(`Front wall: ${Math.round(fwFront.need)} daN against ${Math.round(fwFront.cap)} daN – too much for the wall; add lashings or reduce the load.`);
  // ---- rearward: door end, always a batten fence in the corner-post slots (doors never count)
  const Lend = ctu.L, rearB = tierForce(Wb + Wu, r.mu, "rear", "czL", legs), rearU = Wu ? tierForce(Wu, r.muU, "rear", "czL", legs) : {F:0};
  let fenceF = 0, fenceH = 0;
  const uGap = Wu ? Lend - ux1 : 0, bGap = Lend - bx1;
  let fU = 0;
  if (Wu && ux1 + V < bx1 + 1e-9 + 0 && uGap > V){
    // upper tier ends inside the unit: its own fence in the corrugations, else shores to the door fence
    const sol = away(rearU.F, uGap, hu, false, "door-end fence", corrOK ? "corrugation" : "shores");
    faces.push({dir:"rear", tier:"upper", F:rearU.F, leg:rearU.leg, gap:uGap, sol});
    fU = rearU.F;
    if (sol.kind === "shores" && sol.ok){ fenceF += rearU.F; fenceH = Math.max(fenceH, hb + hu); }
  }
  const fBr = Math.max(0, rearB.F - fU), tierLbl = Wu && !(uGap > V && ux1 + V < bx1 + 1e-9) ? "all" : "bottom";
  if (bGap > V){
    const sol = away(fBr, bGap, tierLbl === "all" ? hb + hu : hb, true, "door-end fence", "shores");
    faces.push({dir:"rear", tier:tierLbl, F:fBr, leg:rearB.leg, gap:bGap, sol});
    if (sol.kind === "shores" && sol.ok){ fenceF += fBr; fenceH = Math.max(fenceH, tierLbl === "all" ? hb + hu : hb); }
    else fenceH = Math.max(fenceH, hb);   // the door end is closed in any case
  } else {
    faces.push({dir:"rear", tier:tierLbl, F:fBr, leg:rearB.leg, gap:bGap, sol:{kind:"fenceDirect", ok:true, by:"door-end fence"}});
    fenceF += fBr; fenceH = Math.max(fenceH, tierLbl === "all" ? hb + hu : hb);
  }
  const doorW = ctu.doorW || ctu.W;
  const fence = doorFence(Math.max(fenceF, 1), fenceH || hb || 100, doorW, s.bbBatten);
  fence.F = fenceF;
  if (ctu.kind !== "container") warn.push("Trailer: the door-end fence needs a rear frame, posts or stake pockets to hold the batten ends – check the trailer.");
  // ---- sideways: side walls, transverse gaps filled
  const sideF = tierForce(Wb + Wu, r.mu, "cy", "czT", legs);
  const bagOK = !r.bagRes || r.bagRes.ok;
  const side = {hold: r.wallSide.ok && bagOK, by: `side walls${gapText(r)}`};
  if ((r.bottom.faces || 1) > 1 || (r.upper.faces || 1) > 1) warn.push("Blocks in a row are stowed tight against each other (voids of at most 15 cm in total, else filled with timber).");
  // tall units: a second set of shores and cross-beam at the top of the face
  const TL = tallInfo(r);
  for (const f of faces){ const h = f.tier === "upper" ? hu : f.tier === "all" ? hb + hu : hb;
    if (TL.tall && f.sol.kind === "shores" && f.sol.ok && h >= DATA.timber.tall.unitCm){ f.topSet = true; warn.push(`${f.dir === "fwd" ? "Forward" : "Rearward"}: tall unit (${h} cm) – a second cross-beam with shores at the top of the face.`); } }
  // tipping: shores and a cross-beam hold a face that could tip only when they bear above the centre of gravity
  for (const f of faces){
    if (f.sol.kind !== "shores" || !f.sol.ok) continue;
    const x = f.dir === "rear" ? ctu.L - f.gap : f.gap, sec = faceSection(r, f.dir, f.tier === "all" ? "all" : f.tier, x);
    f.tipRisk = !!sec && legs.some(lg=>FORMULAS.tipMoment({m:sec.m, c:f.dir === "rear" ? lg.rear : lg.fwd, cz:lg.czL, h:sec.h, l:sec.l}) > 0);
    if (f.tipRisk) warn.push(`${f.dir === "fwd" ? "Forward" : "Rearward"}, ${f.tier === "all" ? "whole load" : f.tier + " tier"}: the stacks at this face could tip (${Math.round(sec.h*100)} cm on ${Math.round(sec.l*100)} cm) – the cross-beam and shores bear at about ⅔ of the face height, above the centre of gravity.`);
  }
  if (faces.some(f=>f.sol.kind === "shores")) warn.push("Shores lie horizontal on a cross-beam across the load face; inclined shores need fixed joints and diagonal braces (CTU Code Annex 7 §2.3.3).");
  // ---- material
  const mat = [], add = (q, what, len, dir) => { if (q > 0) mat.push({q, what, len, dir}); };
  for (const f of faces){
    const o = f.sol;
    if (o.kind === "corrugation") add(o.n, `battens ${o.section} in the corrugations`, ctu.W, f.dir);
    if (o.kind === "shores" && o.ok){ const k = f.topSet ? 2 : 1; add(o.n*k, `shores ${o.section}`, o.len, f.dir); add(k, `cross-beam ${o.section}`, ctu.W, f.dir); }
  }
  add(fence.n, `battens ${fence.section} in the corner-post slots`, doorW, "rear");
  const vol = mat.reduce((a,m)=>{ const sec = /(\d+(?:\.\d+)?) × (\d+)/.exec(m.what); return a + (sec ? m.q*(+sec[1])*(+sec[2])/1e4*m.len : 0); }, 0);
  const fwd = faces.filter(f=>f.dir === "fwd"), rear = faces.filter(f=>f.dir === "rear");
  const byTxt = list => list.map(f=>f.sol.kind === "wall" ? "front wall" : f.sol.kind === "fenceDirect" ? `door fence ${fence.n} × ${fence.section}` : f.sol.kind === "corrugation" ? `${f.sol.n} corrugation battens` : f.sol.ok ? `${f.sol.n} shores ${f.sol.section}` : "no timber solution").join(" + ");
  const rearOK = rear.every(f=>f.sol.ok) && fence.ok;
  return {quality, faces, fence, side, mat, vol, warn, fails,
    dirs:{fwd:{hold: fwd.every(f=>f.sol.ok) && fwOK, by:byTxt(fwd)}, rear:{hold: rearOK, by: byTxt(rear) + (rear.some(f=>f.sol.kind === "fenceDirect") ? "" : rear.some(f=>f.sol.kind === "shores") ? ` → door fence ${fence.n} × ${fence.section}` : ` + door fence ${fence.n} × ${fence.section}`)}, side},
    need:{fwd:fwdB, rear:rearB, side:sideF}};
}
function blockingRow(r){
  const b = blockingDesign(r), bad = [...b.fails];
  for (const f of b.faces) if (!f.sol.ok && f.sol.kind !== "wall") bad.push(`${f.dir === "fwd" ? "Forward" : "Rearward"}, ${f.tier === "all" ? "whole load" : f.tier + " tier"}: ${f.sol.note || (f.sol.kind === "corrugation" ? `${f.sol.n} corrugation battens needed, ${f.sol.nMax} fit on the face` : "no timber solution")}`);
  if (!b.fence.ok) bad.push(`Door-end fence: ${b.fence.n} battens ${b.fence.section} needed, only ${b.fence.nMax} fit the load height`);
  if (!b.side.hold) bad.push(r.wallSide.ok ? "Transverse gaps: the dunnage bag check fails" : "Side walls overloaded");
  const all = [...bad, ...b.warn];
  const q = {}; for (const m of b.mat){ const k = m.what.replace(/ in the .*$/, ""); q[k] = (q[k] || 0) + m.q; }
  return {id:"blocking", available:true, dirs:b.dirs, design:b,
    material: Object.entries(q).map(([k,n])=>`${n} ${k}`).join(", ") + ` · ${b.vol.toFixed(2)} m³`,
    points:"none needed", warnings:bad.length, limiting: all[0] || "", notes:all};
}

/* ---------- strap methods (StowWise step 3): top-over, direct (spring / half-loop) and composite cord strap ----------
   Road legs follow EN 12195-1 (LC, STF, f_s); rail and sea legs follow the CTU Code / Quick Lashing Guide with MSL = LC
   when no MSL is labelled (QLG 5.2.2). A lashing is never stronger than the point it is fixed to. */
const LASH = DATA.lashing;
function ringLayout(r){
  const s = r.sIn || {}, lp = lashingPoints(r.ctu, s.ctu);
  if (!lp) return null;
  const bottom = +s.ptBottom > 0 ? +s.ptBottom : lp.bottom, top = lp.kind === "container" && lp.per ? (+s.ptTop > 0 ? +s.ptTop : lp.top) : 0;
  const L = r.ctu.L, xs = Array.from({length:lp.per}, (_, i)=>+(L*(i + 0.5)/lp.per).toFixed(2));
  return {...lp, bottom, top, xs, user: +s.ptBottom > 0 || +s.ptTop > 0};
}
// rings on one side within reach of a face: ahead of a rear face (toward the front), behind a forward face
function ringsNear(R, x, dir){
  const reach = LASH.ringReachM, list = R.xs.filter(v => dir === "rear" ? v <= x + 1e-6 && v >= x - reach : v >= x - 1e-6 && v <= x + reach);
  return Math.min(list.length, LASH.ringPositionsAhead);
}
function stackFaces(r){
  const V = DATA.timber.voidM, bx = r.bottom.blocks || [], ux = r.upper.blocks || [];
  const Wb = r.bottom.W || 0, Wu = r.upper.W || 0;
  const g = {Wb, Wu, hb:r.lowerH || 0, hu:r.upperH || 0,
    bx0: bx.length ? Math.min(...bx.map(b=>b.x0)) : 0, bx1: bx.length ? Math.max(...bx.map(b=>b.x1)) : 0,
    ux0: ux.length ? Math.min(...ux.map(b=>b.x0)) : 0, ux1: ux.length ? Math.max(...ux.map(b=>b.x1)) : 0};
  g.bx1 = Math.min(g.bx1, r.ctu.L); g.ux1 = Math.min(g.ux1, r.ctu.L);
  g.upperRear = Wu > 0 && g.ux1 + V < g.bx1;          // upper tier ends inside: its own rear face
  g.upperFwd = Wu > 0 && g.ux0 - g.bx0 > V;            // upper tier starts back from the front
  g.frontGap = g.bx0 > V;
  return g;
}
// per leg: force still to be restrained after friction (direct methods, 0.75 μ); 0 when static friction alone holds
function legForce(W, mu, lg, cKey, zKey){
  const m = mu*(lg.muF ?? 1);
  if (FORMULAS.noSlide({mu:m, c:lg[cKey], cz:lg[zKey]})) return 0;
  return Math.max(0, W*G*(lg[cKey] - 0.75*m*lg[zKey]));
}
// effective MSL / LC of one lashing leg: the weaker of the lashing and the point
const effLeg = (msl, point) => point > 0 ? Math.min(msl, point) : 0;

function topOverDesign(r){
  const s = r.sIn || {}, R = ringLayout(r), g = stackFaces(r), legs = r.legs, a = LASH.angles.topOver;
  const STF = +s.rsSTF > 0 ? +s.rsSTF : LASH.ratchet.STF, LC = +s.rsLC > 0 ? +s.rsLC : LASH.ratchet.LC;
  const fails = [], notes = [], need = {};
  const nFor = (W, mu, cKey, zKey, fs) => {          // straps needed against sliding, worst leg
    let n = 0, leg = null;
    for (const lg of legs){
      const m = mu*(lg.muF ?? 1), c = lg[cKey], cz = lg[zKey];
      if (FORMULAS.noSlide({mu:m, c, cz})) continue;
      const k = m <= 0 ? Infinity : lg.mode === "ROAD" ? FORMULAS.topOverN({m:W, c, cz, mu:m, alpha:a, FT:STF, fs})
        : W/FORMULAS.ctuTopOverMass({mu:m, PT:STF, c, cz, alpha:a});
      if (k > n){ n = k; leg = lg.name; }
    }
    return {n, leg};
  };
  // tipping: sideways over N rows in close contact (H/B of one row), forward / backward per section (H/L) – EN eq. 15–17, QLG
  const tipFor = (d, Wt, fs) => {
    const t = d === "side" ? r.tipT : d === "fwd" ? r.tipF : r.tipL; if (!t || !(t.base > 0)) return {n:0};
    const ratio = t.h/t.base, N = d === "side" ? Math.max(1, Math.round((r.ctu.W - (r.voidT || 0))/t.base)) : 1;
    let n = 0, leg = null;
    for (const lg of legs){
      const c = d === "side" ? lg.cy : lg[d], cz = d === "side" ? lg.czT : lg.czL;
      const per = lg.mode === "ROAD" ? (d === "side" ? FORMULAS.enTopOverTipMass({FT:STF, c, cz, HB:ratio, N, alpha:a, fs}) : FORMULAS.enTopOverTipLongMass({FT:STF, c, cz, HL:ratio, alpha:a, fs}))
        : (d === "side" ? FORMULAS.ctuTopOverTipMass({PT:STF, c, cz, HB:ratio, N, alpha:a}) : FORMULAS.ctuTopOverTipLongMass({PT:STF, c, cz, HL:ratio, alpha:a}));
      const k = per <= 0 ? Infinity : Wt/per; if (k > n){ n = k; leg = lg.name + " (tipping)"; }
    }
    return {n, leg, ratio, N};
  };
  const W = g.Wb + g.Wu, dirs = {};
  const fwOK = r.wallFront.unrated || r.wallFront.cap == null || r.wallFront.need <= r.wallFront.cap + 1e-6;
  for (const [d, cKey, zKey, fs] of [["fwd","fwd","czL",1.25],["rear","rear","czL",1.1],["side","cy","czT",1.1]]){
    const held = d === "fwd" ? (!g.frontGap && !g.upperFwd && fwOK) : d === "side" ? (r.wallSide.ok && (!r.bagRes || r.bagRes.ok)) : false;
    if (held){ dirs[d] = {held:true, by: d === "fwd" ? "front wall" : "side walls"}; continue; }
    const all = nFor(W, r.mu, cKey, zKey, fs), up = g.Wu ? nFor(g.Wu, r.muU, cKey, zKey, fs) : {n:0}, tp = tipFor(d, W, fs);
    const n = Math.max(all.n, up.n, tp.n);
    need[d] = {n, leg: tp.n > Math.max(all.n, up.n) ? tp.leg : all.n >= up.n ? all.leg : up.leg, upper: up.n > all.n && up.n >= tp.n, slide: Math.max(all.n, up.n), tip: tp.n, tipBy: tp.n > Math.max(all.n, up.n)};
    dirs[d] = {held:false, n};
  }
  let n = Math.max(0, ...Object.values(need).map(x=>x.n));
  const nInt = isFinite(n) ? Math.max(Math.ceil(n - 1e-9), Math.ceil(W/1000/LASH.topOverPerTonnes), 1) : Infinity;
  const lenM = Math.max(g.bx1 - g.bx0, 0.1), rows = r.rowsX ? r.rowsX.length : Math.ceil(lenM/1.2);
  const avail = R && R.per ? R.xs.filter(x => x >= g.bx0 - 0.3 && x <= g.bx1 + 0.3).length : 0;
  const ok = isFinite(nInt) && nInt <= avail && (!R || R.bottom >= STF);
  if (!isFinite(nInt)) fails.push("Friction μ = 0: top-over lashings cannot hold the cargo.");
  else if (!R || !R.per) fails.push("No lashing points in this unit for the top-over lashings.");
  else if (nInt > avail) fails.push(`${nInt} top-over lashings needed, only ${avail} floor-ring pairs along the cargo.`);
  if (STF < 0.1*LC || STF > 0.5*LC) notes.push(`STF ${STF} daN is outside 0.1 – 0.5 × LC (${LC} daN) – EN 12195-1 §5.5.2.`);
  if (["fwd","rear"].some(d=>!dirs[d].held)) notes.push("The CTU Code discourages top-over lashings against sliding lengthwise unless the cargo mass is limited (Annex 10 §4.3); they suit light loads or are combined with blocking.");
  if (rows > nInt && isFinite(nInt)) notes.push(`${rows} pallet rows and ${nInt} lashings: every row needs at least one lashing or an edge beam spreading the load (Quick Lashing Guide 2.4).`);
  const by = d => dirs[d].held ? dirs[d].by : isFinite(dirs[d].n) ? `${Math.ceil(dirs[d].n - 1e-9)} top-over` : "μ = 0";
  const len = 2*((g.hb + g.hu)/100) + r.ctu.W + 0.5;
  return {kind:"topover", STF, LC, angle:a, need, dirs, n:nInt, avail, R, fails, notes, g,
    hold:{fwd:{hold: dirs.fwd.held || ok, by:by("fwd")}, rear:{hold: ok, by:by("rear")}, side:{hold: dirs.side.held || ok, by:by("side")}},
    mat: isFinite(nInt) ? [{q:nInt, what:`ratchet straps LC ${kg(LC)} daN, STF ${STF} daN (top-over)`, len}] : [], ringsUsed: isFinite(nInt) ? 2*nInt : 0};
}

// direct (spring lashings over a face) and cord straps (across the face, legs tied to rings ahead): one design routine
// height of lashing i of n across a face, as a share of the face height: springs at ¾ and ½; cord straps spread evenly,
// on a tall face (≥ 180 cm) from 20 % up to 85 % so the top one is near the top
function strapHeight(isCord, i, n, tall){
  if (!isCord) return i === 0 ? 0.75 : 0.45;
  if (tall) return n === 1 ? 0.85 : 0.2 + 0.65*i/(n - 1);
  return (i + 1)/(n + 1);
}
// the outer section at a load face: the stacks whose face lies at x (door side for "rear", front side for "fwd")
function faceSection(r, dir, tier, x){
  const ps = r.plan.filter(p => Math.abs((dir === "rear" ? p.x + p.l : p.x) - x) < 0.06);
  if (!ps.length) return null;
  const units = p => r.PK ? (p.st || []) : [p.lower, ...(p.upper ? [p.upper] : [])];
  const pick = p => tier === "upper" ? (r.PK ? units(p).slice(1) : (p.upper ? [p.upper] : [])) : tier === "bottom" && !r.PK ? [p.lower] : units(p);
  const m = ps.reduce((a, p)=>a + pick(p).reduce((b, u)=>b + (+u.wt || 0), 0), 0);
  const h = Math.max(...ps.map(p=>pick(p).reduce((b, u)=>b + (+u.h || 0), 0)))/100, l = Math.min(...ps.map(p=>p.l));
  return m > 0 && h > 0 ? {m, h, l} : null;
}
function faceStrapDesign(r, kind){
  const s = r.sIn || {}, R = ringLayout(r), g = stackFaces(r), legs = r.legs, fails = [], notes = [], faces = [];
  const isCord = kind === "cord";
  const LC = +s.rsLC > 0 ? +s.rsLC : LASH.ratchet.LC;
  const pickClasses = isCord ? (+s.csBS > 0 ? [+s.csBS] : LASH.cord.classes) : [LC];
  const cosB = LASH.cord.cosBeta, aS = rad(LASH.angles.spring);
  const fwOK = r.wallFront.unrated || r.wallFront.cap == null || r.wallFront.need <= r.wallFront.cap + 1e-6;
  const run = (strength) => {
    const msl = isCord ? strength*LASH.cord.mslShare : strength;
    const out = [], bad = [], byLeg = {};
    // capacity of one lashing at a face for a given μ, with the ring rating it is tied to
    const capOne = (mu, point) => isCord ? 2*effLeg(msl, point)*cosB : 2*effLeg(msl, point)*(Math.cos(aS) + 0.75*mu*Math.sin(aS));
    const design = (dir, tier, W, mu, x, cKey, zKey, Fless = 0) => {
      const nb = R && R.per ? ringsNear(R, x, dir) : 0, nt = R && R.top ? nb : 0;
      // the upper tier is tied to the top rings first, the rest to the bottom rings first
      const bot = Array(nb).fill(R ? R.bottom : 0), topR = Array(nt).fill(R ? R.top : 0);
      const slots = tier === "upper" ? [...topR, ...bot] : [...bot, ...topR];
      const maxN = isCord ? slots.length : Math.min(LASH.maxSpringsPerFace, slots.length);
      let worst = null;
      for (const lg of legs){
        const F = Math.max(0, legForce(W, mu, lg, cKey, zKey) - (Fless[lg.name] || 0)), m = mu*(lg.muF ?? 1);
        let n = 0, cap = 0;
        while (cap + 1e-6 < F && n < maxN){ cap += capOne(m, slots[n]); n++; }
        const res = {F, leg:lg.name, n, cap, ok: cap + 1e-6 >= F, short: F - cap};
        if (!worst || (!res.ok && worst.ok) || (res.ok === worst.ok && (res.ok ? res.n > worst.n || (res.n === worst.n && res.F > worst.F) : res.short > worst.short))) worst = res;
        byLeg[lg.name] = res.F;
      }
      // tipping of the outer section at this face (CTU QLG 1.5.8): its moment about the edge against the lashings' horizontal pull × height
      const sec = faceSection(r, dir, tier, x), hcap = slot => 2*effLeg(msl, slot)*(isCord ? cosB : Math.cos(aS));
      const tallFace = !!sec && sec.h*100 >= DATA.timber.tall.unitCm, zf = (i, n) => strapHeight(isCord, i, n, tallFace);
      const tipOK = n => { let M = 0, leg = null; for (const lg of legs){ const v = sec ? FORMULAS.tipMoment({m:sec.m, c:lg[cKey], cz:lg[zKey], h:sec.h, l:sec.l}) : 0; if (v > M){ M = v; leg = lg.name; } }
        let Rm = 0; for (let i = 0; i < n; i++) Rm += hcap(slots[i])*zf(i, n)*(sec ? sec.h : 0); return {M, R:Rm, ok: M <= Rm + 1e-6, leg}; };
      if (tallFace && isCord && worst.n < 2 && maxN >= 2){ while (worst.n < 2){ worst.n++; worst.cap += capOne(mu, slots[worst.n - 1]); } }   // a tall face: one strap low, one at the top
      let tip = tipOK(worst.n);
      if (tip.M > 0) while (!tip.ok && worst.n < maxN){ worst.n++; worst.cap += capOne(mu, slots[worst.n - 1]); tip = tipOK(worst.n); }
      worst.tip = {...tip, ...(sec || {})};
      if (!tip.ok){ worst.ok = false; bad.push(`${dir === "fwd" ? "Forward" : "Rearward"}, ${tier === "all" ? "whole load" : tier + " tier"}: tipping – the outer section (${kg(sec.m)} kg, ${Math.round(sec.h*100)} cm on ${Math.round(sec.l*100)} cm) needs ${kg(tip.M)} daN·m, the lashings give ${kg(tip.R)} daN·m (${tip.leg})`); }
      out.push({dir, tier, ...worst, x, ringsNear:nb, top:nt, maxN});
      if (worst.cap + 1e-6 < worst.F) bad.push(`${dir === "fwd" ? "Forward" : "Rearward"}, ${tier === "all" ? "whole load" : tier + " tier"}: ${kg(worst.F)} daN needed (${worst.leg}), ${maxN ? `${maxN} lashing${maxN > 1 ? "s" : ""} hold ${kg(worst.cap)} daN` : "no lashing points within reach"}`);
      return {...byLeg};
    };
    // forward
    let fU = {};
    if (g.upperFwd) fU = design("fwd", "upper", g.Wu, r.muU, g.ux0, "fwd", "czL");
    if (g.frontGap) design("fwd", g.upperFwd ? "bottom" : (g.Wu ? "all" : "bottom"), g.Wb + g.Wu, r.mu, g.bx0, "fwd", "czL", fU);
    // rearward – the doors never count
    let rU = {};
    if (g.upperRear) rU = design("rear", "upper", g.Wu, r.muU, g.ux1, "rear", "czL");
    design("rear", g.Wu && !g.upperRear ? "all" : "bottom", g.Wb + g.Wu, r.mu, g.bx1, "rear", "czL", rU);
    return {out, bad, msl};
  };
  let best = null;
  for (const st of pickClasses){ const res = run(st); res.strength = st; best = res; if (!res.bad.length) break; }
  faces.push(...best.out); fails.push(...best.bad);
  // forward against the front wall
  const frontHeld = !g.frontGap && !g.upperFwd;
  if (frontHeld && !fwOK) fails.push(`Front wall: ${kg(r.wallFront.need)} daN against ${kg(r.wallFront.cap)} daN – too much for the wall.`);
  // sideways: walls, else pairs of half-loops
  let side = {hold: r.wallSide.ok && (!r.bagRes || r.bagRes.ok), by:`side walls${gapText(r)}`, pairs:0};
  if (!r.wallSide.ok && R && R.per){
    let F = 0; for (const lg of legs) F = Math.max(F, legForce(g.Wb + g.Wu, r.mu, lg, "cy", "czT"));
    const per = effLeg(best.msl, R.bottom/LASH.halfLoopEyeFactor)*(1 + 0.75*r.mu);
    // tipping sideways: a pair of half-loops holds with half its MSL over N rows (EN eq. 33, QLG 1.3)
    const t = r.tipT; let pTip = 0;
    if (t && t.base > 0){ const N = Math.max(1, Math.round((r.ctu.W - (r.voidT || 0))/t.base));
      for (const lg of legs){ const m1 = FORMULAS.ctuHalfLoopTipMass({MSL:effLeg(best.msl, R.bottom/LASH.halfLoopEyeFactor), c:lg.cy, cz:lg.czT, HB:t.h/t.base, N}); if (m1 > 0) pTip = Math.max(pTip, (g.Wb + g.Wu)/m1); } }
    const pairs = Math.max(Math.ceil(F/per - 1e-9), Math.ceil(pTip - 1e-9)), avail = R.xs.filter(x => x >= g.bx0 - 0.3 && x <= g.bx1 + 0.3).length;
    side = {hold: pairs <= avail, by:`${pairs} pairs of half-loops`, pairs, F};
    if (pairs > avail) fails.push(`Sideways: ${pairs} pairs of half-loops needed, ${avail} lashing points per side along the cargo.`);
  }
  if (!R || !R.per) fails.unshift("No lashing points in this unit: direct lashings need fixed points (reefers: T-floor fittings, not covered).");
  if (R && !R.user && R.kind === "container") notes.push(`Lashing rings taken at the CTU Code minimum: ${kg(R.bottom)} daN bottom, ${kg(R.top)} daN top. Enter the plate values of the actual container if they are higher.`);
  if (!isCord && faces.some(f=>f.n >= 2)) notes.push("Two spring lashings act on one face: more than two lashing lines in one direction need special consideration (EN 12195-1 §5.5.1).");
  if (isCord) notes.push(`Cord strap: MSL = ${Math.round(LASH.cord.mslShare*100)} % of the system strength (single-use web lashing, CTU Code Annex 10 §2.5.2); legs tied to rings 1–3 positions ahead of the face, cos β ≈ ${cosB}. Use the buckle of the same class.`);
  const nTot = faces.reduce((a,f)=>a + f.n, 0) + side.pairs*2;
  const W = r.ctu.W, mat = [];
  for (const dir of ["fwd", "rear"]){
    const q = faces.filter(f=>f.dir === dir).reduce((a,f)=>a + f.n, 0);
    if (!q) continue;
    mat.push({q, what: isCord ? `cord straps ${kg(best.strength)} daN system strength` : `ratchet straps LC ${kg(LC)} daN (spring lashings)`, len: W + 2*(isCord ? 2.5 : 1.8), dir});
    if (isCord) mat.push({q:q*LASH.cord.bucklesPerStrap, what:"buckles of the same class", len:0, dir});
  }
  if (side.pairs) mat.push({q:side.pairs*2, what:`ratchet straps LC ${kg(LC)} daN (half-loops)`, len: W + 1.5, dir:"side"});
  const fwdFaces = faces.filter(f=>f.dir === "fwd"), rearFaces = faces.filter(f=>f.dir === "rear");
  const nm = isCord ? "cord strap" : "spring lashing", byF = list => list.map(f=>`${f.n} ${nm}${f.n === 1 ? "" : "s"}${f.tier === "upper" ? " (upper)" : ""}`).join(" + ");
  return {kind, LC, strength:best.strength, msl:best.msl, R, faces, side, fails, notes, mat, nTot,
    hold:{fwd:{hold: fwdFaces.every(f=>f.ok) && (frontHeld ? fwOK : true), by: frontHeld ? `front wall${fwdFaces.length ? " + " + byF(fwdFaces) : ""}` : byF(fwdFaces)},
      rear:{hold: rearFaces.every(f=>f.ok) && !!(R && R.per), by: byF(rearFaces) || "–"}, side:{hold: side.hold, by: side.by}},
    ringsUsed: faces.reduce((a,f)=>a + f.n, 0)*2 + side.pairs*2};
}
function strapRow(r, id){
  if (id === "topover" && r.ctu.kind === "container")
    return {id, available:false, dirs:null, material:"–", points:"–", warnings:0, notes:[],
      limiting:"Not used in containers: top-over lashings hold by friction only and cannot secure the cargo in a container (CTU Code Annex 10 §4.3)."};
  const d = id === "topover" ? topOverDesign(r) : faceStrapDesign(r, id === "cord" ? "cord" : "direct");
  const q = {}; for (const m of d.mat) q[m.what] = (q[m.what] || 0) + m.q;
  const R = d.R;
  return {id, available:true, dirs:d.hold, design:d,
    material: Object.entries(q).filter(([k])=>!/^buckles/.test(k)).map(([k,n])=>`${n} × ${k.replace(/ \((top-over|spring lashings|half-loops)\)$/, "")}`).join(", ") || "–",
    points: !R || !R.per ? "none in this unit" : d.ringsUsed > R.per*2 ? `${d.ringsUsed} needed, ${R.per*2} floor points` : `${d.ringsUsed} of ${R.per*2} floor points${R.top ? ` (+ ${R.per*2} top)` : ""}`,
    warnings:d.fails.length, limiting:(d.fails[0] || d.notes[0] || ""), notes:[...d.fails, ...d.notes]};
}

/* ---------- choice per direction (StowWise step 4) ----------
   The user picks one method for each direction (forward, rearward, sideways); never two in one direction. Without a pick,
   the first method in the table that holds the direction with no open check is taken, else the first that holds it. */
const DIRS = ["fwd", "rear", "side"];
function resolveChoice(rows, s){
  // TY-GARD is the lead method: it is taken for every direction it holds. Only where it cannot hold
  // does the user choose an alternative from the comparison (user's rule, 6 Dec 2026)
  // Compare tab "Select" (8 Dec 2026): a method ticked there is used for every direction it holds, so the load plan shows
  // how that system is built (to show a customer TY-GARD against the alternatives); TY-GARD keeps the other directions.
  const pick = (s && s.choice) || {}, out = {}, auto = {}, lead = rows.find(x=>x.id === "adhesive");
  const sel = s && s.secMethod && s.secMethod !== "adhesive" ? rows.find(x=>x.id === s.secMethod && x.available) : null;
  for (const d of DIRS){
    if (sel && sel.dirs && sel.dirs[d] && sel.dirs[d].hold){ out[d] = sel.id; auto[d] = false; continue; }
    if (lead && lead.available && lead.dirs && lead.dirs[d].hold){ out[d] = "adhesive"; auto[d] = true; continue; }
    const row = rows.find(x=>x.id === pick[d] && x.id !== "adhesive" && x.available);
    out[d] = row ? row.id : null; auto[d] = false;
  }
  return {dir:out, auto};
}
// material of one method for the directions it was chosen for
function methodMaterial(row, dirs){
  const d = row.design, out = [];
  if (row.id === "adhesive"){
    const r = row.r, p = r.product;
    const tl = tallInfo(r);
    // each band = 2 strips of 366 cm joined by one patch; the patch is listed on its own line (8 Dec 2026)
    if (p && dirs.includes("rear") && r.stdBands){ const q = r.stdBands + tl.topBands;
      out.push({q, what:p.name, sku:p.sku, note:`2 × ${r.stripLen} cm strips per band`, dir:"rear"}, {q, what:p.patch, sku:p.patchSku, dir:"rear"}); }
    if (p && dirs.includes("fwd") && r.revBands){ const rp = r.revProd || TG_REV; out.push({q:r.revBands + tl.topRev, what:rp.name, sku:rp.sku, note:"610 cm, no patch", dir:"fwd"}); }
    return out;
  }
  if (row.id === "topover"){
    const need = dirs.filter(x=>!d.dirs[x].held).map(x=>d.need[x] ? d.need[x].n : 0);
    if (!need.length) return out;
    const n = Math.max(...need), W = d.g.Wb + d.g.Wu;
    const q = isFinite(n) ? Math.max(Math.ceil(n - 1e-9), Math.ceil(W/1000/LASH.topOverPerTonnes), 1) : 0;
    if (q) out.push({q, what:`ratchet straps LC ${kg(d.LC)} daN, STF ${d.STF} daN (top-over)`, len:d.mat[0] ? d.mat[0].len : 0, dir:dirs.filter(x=>!d.dirs[x].held).join("/")});
    return out;
  }
  return (d.mat || []).filter(m=>dirs.includes(m.dir));
}
function chosenSecurement(r, rows){
  const ch = resolveChoice(rows, r.sIn), byM = {};
  for (const dd of DIRS) if (ch.dir[dd]) (byM[ch.dir[dd]] = byM[ch.dir[dd]] || []).push(dd);
  const mat = [], notes = [], fails = [];
  for (const [id, dirs] of Object.entries(byM)){
    const row = rows.find(x=>x.id === id);
    for (const m of methodMaterial({...row, r}, dirs)){
      const k = mat.find(x=>x.what === m.what); if (k) k.q += m.q; else mat.push({...m, method:row.name});
    }
    for (const n of (row.notes || [])) if (!notes.includes(n)) notes.push(n);
  }
  // the transverse gaps are filled whatever holds the load sideways against the walls
  const sideRow = rows.find(x=>x.id === ch.dir.side);
  if (r.bagRes && (r.bagRes.pick || r.bagRes.filler) && sideRow && sideRow.dirs && /side walls/.test((sideRow.dirs.side || {}).by || ""))
    mat.push({q:r.bagRes.count || 1, what: r.bagRes.filler ? r.bagRes.filler.label : `dunnage bags L${r.bagRes.pick.bg[7]} – ${r.bagRes.pick.bg[0]} mm`, dir:"side", method:"gap filling"});
  const tl = tallInfo(r);
  if (tl.struts.length && sideRow && sideRow.dirs && /side walls/.test((sideRow.dirs.side || {}).by || ""))
    mat.push({q:tl.struts.length*2, what:`timber struts ${DATA.timber.tall.strut} at the top, unit to side wall`, len:Math.max(...tl.struts.map(g=>g.y1 - g.y0)), dir:"side", method:"top bracing"});
  const status = Object.fromEntries(DIRS.map(dd=>{ const row = rows.find(x=>x.id === ch.dir[dd]);
    return [dd, row ? {id:row.id, name:row.name, hold:!!(row.dirs && row.dirs[dd].hold), by:row.dirs ? row.dirs[dd].by : "–", lead:row.id === "adhesive", auto:!!ch.auto[dd]} : {id:null, name:"Not chosen", hold:false, by:"TY-GARD cannot hold this direction – choose an alternative under Compare", auto:false, none:true}]; }));
  const complete = DIRS.every(dd=>!!ch.dir[dd]);
  const minutes = installMinutes(mat);
  return {dir:ch.dir, auto:ch.auto, status, complete, minutes, time: fmtMinutes(minutes), ok: complete && DIRS.every(dd=>status[dd].hold), mat, notes, byMethod:byM,
    bands:{rear: ch.dir.rear === "adhesive", fwd: ch.dir.fwd === "adhesive", any: ch.dir.rear === "adhesive" || ch.dir.fwd === "adhesive"}};   // sideways the band method is only the walls
}
// installation time of a material list, person-minutes (DATA.install); no prices anywhere
function installMinutes(mat){
  let t = 0;
  for (const m of mat || []){ const it = DATA.install.items.find(([re])=>new RegExp(re).test(m.what)); if (it) t += it[1]*(m.q || 0); }
  return Math.round(t);
}
const fmtMinutes = t => !t ? "–" : t < 60 ? `${t} min` : `${Math.floor(t/60)} h ${String(t % 60).padStart(2, "0")} min`;
function compareMethods(r){
  if (!r) return null;
  const need = requiredByDir(r), pts = lashingPoints(r.ctu, r.sIn && r.sIn.ctu);
  const rows = METHODS.map(M => M.id === "adhesive" ? {...M, ...adhesiveRow(r)} : M.id === "blocking" ? {...M, ...blockingRow(r)}
    : ["topover","direct","cord"].includes(M.id) ? {...M, ...strapRow(r, M.id)}
    : {...M, available:false, dirs:null, material:"", points: M.id === "blocking" ? "none needed" : pts && pts.per ? `${pts.per} per rail` : "none in this unit", limiting:`Calculation follows in build step ${M.step}.`});
  const tl = tallInfo(r);
  if (tl.struts.length) for (const row of rows) if (row.dirs && /side walls/.test(row.dirs.side.by)) row.dirs.side = {...row.dirs.side, by: row.dirs.side.by + " + struts at the top"};
  // each method on its own for the whole load: its material for the directions it holds, and the time to put it in
  for (const row of rows){ if (!row.available || !row.dirs) continue;
    row.cmpMat = methodMaterial({...row, r}, DIRS.filter(d=>row.dirs[d].hold)); row.minutes = installMinutes(row.cmpMat); row.time = fmtMinutes(row.minutes); }
  return {need, points:pts, rows, chosen: chosenSecurement(r, rows), tall:tl};
}

// commodity rules: what the chosen commodity adds to the checks (suitability, tier separator, bulkhead, rolling, ...)
const COM_RULES = DATA.commodities.rules || {types:{}, checkText:{}};
function commodityChecks(s, c){
  const R = COM_RULES.types[s.commodity]; if (!R) return [];
  const T = COM_RULES.checkText, out = [];
  const tiers = c.FL ? Math.max(1, ...c.plan.map(p=>p.tiers || 1)) : (c.upperWt > 0 ? 2 : 1);
  if (R.fit === "no") out.push({status:"nok", txt:`${s.commodity}: not for TY-GARD – ${R.why}`});
  else if (R.fit === "check") out.push({status:"chk", txt:`${s.commodity}: TY-GARD only together with other securing – ${R.why}`});
  else out.push({status:"ok", txt:`${s.commodity}: suited to TY-GARD`});
  if (R.load && PALLETS[R.load] && PALLETS[s.pallet] !== PALLETS[R.load] && !(s.pallet === "MIXED PALLETS"))
    out.push({status:"inf", txt:`Usual load type for ${s.commodity.toLowerCase()}: ${PALLETS[R.load].label} (now ${PALLETS[s.pallet] ? PALLETS[s.pallet].label : "–"})`});
  for (const id of R.checks || []){
    const t = T[id]; if (!t) continue;
    if (id === "faceBoard") out.push(c.bulkhead ? {status:"ok", txt:t.ok} : {status:t.status, txt:t.txt});
    else if (id === "tierSeparator"){ if (tiers > 1) out.push(s.tiersep ? {status:"ok", txt:t.ok} : {status:t.status, txt:t.txt}); }
    else if (id === "maxTwoTiers"){ if (tiers > 2) out.push({status:t.status, txt:t.txt}); }
    else if (id === "stackRating"){ if (tiers > 1) out.push({status:t.status, txt:t.txt}); }
    else if (id === "tsl") out.push(s.tsl ? {status:"ok", txt:`${t.ok}: TSL ${s.tsl}`} : {status:t.status, txt:t.txt});
    else out.push({status:t.status, txt:t.txt});
  }
  return out;
}
// ---- floor loaded: when a check fails, try other group orders (and moving the block rearward)
function checkScore(r, voids = true){
  let sc = 0;
  if (r.split.front > .6) sc += 1 + (r.split.front - .6)*10;
  if (r.split.rear > .6) sc += 1 + (r.split.rear - .6)*10;
  if (!r.bridgeOK) sc += 1 + (Math.max(...r.bins.map(b=>b.load)) - RULESET.limits.lineLoadKgPerM)/RULESET.limits.lineLoadKgPerM;
  sc += r.warnings.length * 5;
  if (r.FL) sc += (r.ctuWarn || []).length * 5 + (r.bottom && r.bottom.wrap ? (1 - r.bottom.wrap.k)*3 : 0);   // floor loaded: prefer a flat door face the bands can hold
  // floor loaded: keep the rows filled from side wall to side wall (voids above 15 cm only at the door end)
  if (voids && r.PK){ if (r.voidT > 0.15 + 1e-9) sc += 1 + (r.voidT - 0.15)*20; }
  return sc;
}
function compute(s){ const r = computeBest(s); if (r && r.revProd) TG_REV = r.revProd; if (r) r.methods = compareMethods(r); return r; }
// Floor-loaded cargo whose first plan fails the 60:50, 5 t/m or void check: a short local search instead of trying every order.
// 1. group order: start heavy first (the packer's own order) and swap two groups while that improves the score;
// 2. rows of stacks: heavy and light rows alternated, then random swaps of two rows (fixed seed: same input, same plan),
//    first with full stacks, then with fewer tiers per stack so the weight spreads along the floor.
// At most OPT_BUDGET plans are evaluated (v3.4 tried up to 5,040 group orders plus 600 shuffles per tier option).
const OPT_BUDGET = 240;
function computeBest(s){
  if (!inputComplete(s)) return null;
  const base = computeCore(s);
  if (!base.FL || !base.rows.length || base.rows.some(r=>r.drop > 1)) return base;   // multi-drop: the loading order is fixed by the drops
  let best = base, bestSc = checkScore(base), evals = 0;
  if (bestSc === 0) return base;
  const tryPlan = opt => { evals++; const r = computeCore(s, {...opt, noBag:true}), sc = checkScore(r);
    if (sc < bestSc - 1e-9){ best = r; bestSc = sc; best._order = opt.order; best._rows = opt.stackOrder; best._tiers = opt.tierCap; return true; } return false; };
  const nG = base.groupNames ? base.groupNames.length : 0;
  let order = [...Array(nG).keys()];
  for (let improved = true; improved && bestSc > 0 && evals < OPT_BUDGET/3;){
    improved = false;
    for (let i = 0; i < nG && !improved && evals < OPT_BUDGET/3; i++) for (let j = i + 1; j < nG && !improved && evals < OPT_BUDGET/3; j++){
      const o = order.slice(); [o[i], o[j]] = [o[j], o[i]];
      if (tryPlan({order:o})){ order = o; improved = true; }
    }
  }
  // the cargo block always starts against the closed end wall: no void is ever left there
  if (bestSc > 0){
    const ord = best._order;
    let seed = 12345; const rnd = ()=>{ seed = (seed*1103515245 + 12345) & 0x7fffffff; return seed/0x7fffffff; };
    const maxT = Math.max(1, ...base.plan.map(p=>p.tiers||1));
    const caps = [undefined]; for (let t = maxT-1; t >= 1; t--) caps.push(t);
    for (const tierCap of caps){
      if (bestSc === 0 || evals >= OPT_BUDGET) break;
      const r0 = computeCore(s, {order:ord||undefined, tierCap, noBag:true}); evals++;
      if (r0.warnings.length && tierCap) break;               // fewer tiers no longer fits: stop
      const m = r0.stackLoads || [], n = m.length, idx = [...Array(n).keys()];
      const byMass = idx.slice().sort((a,b)=>m[b]-m[a]);
      const alt = []; let lo = 0, hi = n-1; while (lo <= hi){ alt.push(byMass[lo++]); if (lo <= hi) alt.push(byMass[hi--]); }
      let cur = idx;
      for (const rowOrder of [idx, alt, alt.slice().reverse(), byMass, byMass.slice().reverse()]){
        if (bestSc === 0 || evals >= OPT_BUDGET) break;
        if (tryPlan({order:ord||undefined, tierCap, stackOrder:rowOrder})) cur = rowOrder;
      }
      const share = Math.floor((OPT_BUDGET - evals)/Math.max(1, caps.length - caps.indexOf(tierCap)));
      for (let k = 0; k < share && bestSc > 0 && n > 1; k++){
        const a = cur.slice(), i = Math.floor(rnd()*n), j = Math.floor(rnd()*n); if (i === j) continue;
        [a[i], a[j]] = [a[j], a[i]];
        if (tryPlan({order:ord||undefined, tierCap, stackOrder:a})) cur = a;
      }
    }
  }
  if (best !== base){ const keep = {_order:best._order, _rows:best._rows, _tiers:best._tiers}; best = Object.assign(computeCore(s, {order:keep._order, tierCap:keep._tiers, stackOrder:keep._rows}), keep); }   // full result, bags included
  const loadOK = checkScore(best, false) === 0;
  if (!loadOK && best === base){
    best.rearrangeNote = "No floor arrangement starting at the closed end passes all checks with this cargo: reduce or redistribute the weight.";
  } else if (best !== base){
    best.rearranged = true; best.allOK = loadOK;
    const seqTxt = best._rows ? "heavy and light stacks alternated from the closed end" : `loading order from the closed end to the doors ${best.groupNames.join(" → ")}`;
    best.rearrangeNote = (loadOK ? "Load plan rearranged so the 60:50 and 5 t/m checks pass: " : "Load plan rearranged to come as close as possible: ") +
      seqTxt + (best._tiers ? ", with fewer tiers per stack to spread the weight along the floor" : "") + ". The cargo starts against the closed end.";
  }
  return best;
}

/* ---------- configuration helpers ---------- */
// Pallet floor patterns, generated (v4.0; the v3 pattern tables are kept as test fixtures in tests/fixtures).
// Grid of 20 cm cells across a 240 cm wide unit (12 cells); a container pallet is 6 × 6 cells (114 cm, drawn at 114/120 scale).
// Each slot is [x along, y across, length along, width across] in cells, sorted front wall first.
//  EUROPALLET DC (inside width under 2.40 m): blocks of 5 over 2.40 m – three pallets crosswise (80 cm along) on one side,
//    two lengthwise on the other; a remainder of 1–4 ends the block: crosswise pallets centred, then a lengthwise pair.
//  EUROPALLET PW (pallet-wide, 2.40 m or more): rows of three lengthwise; one extra pallet goes crosswise and centred,
//    two extra go lengthwise as a centred pair, in both cases one row before the doors.
//  CONTAINERPALLET: rows of two; an odd pallet is centred, one row before the doors.
//  BLOCKPALLET: laid out by the block-of-four layout in computeCore, not by a pattern.
function getPattern(sheet, n){
  if (!(n > 0)) return [];
  const out = [];
  if (sheet === "EUROPALLET DC"){
    const k = Math.floor(n/5), rem = n % 5;
    for (let b = 0; b < k; b++){ const x = 12*b; out.push([x,0,4,6],[x+4,0,4,6],[x+8,0,4,6],[x,8,6,4],[x+6,8,6,4]); }
    const x = 12*k, cross = rem === 2 ? 0 : rem === 4 ? 2 : rem ? 1 : 0;
    for (let i = 0; i < cross; i++) out.push([x + 4*i, 3, 4, 6]);
    if (rem >= 2) out.push([x + 4*cross, 0, 6, 4], [x + 4*cross, 8, 6, 4]);
  } else if (sheet === "EUROPALLET PW" || sheet === "CONTAINERPALLET"){
    const cp = sheet === "CONTAINERPALLET", per = cp ? 2 : 3, full = Math.floor(n/per), rem = n % per;
    let x = 0;
    const row = ()=>{ for (let i = 0; i < per; i++) out.push(cp ? [x, 6*i, 6, 6] : [x, 4*i, 6, 4]); x += 6; };
    for (let i = 0; i < (rem ? full - 1 : full); i++) row();
    if (rem === 1){ if (cp){ out.push([x, 3, 6, 6]); x += 6; } else { out.push([x, 3, 4, 6]); x += 4; } }
    if (rem === 2){ out.push([x, 2, 6, 4], [x, 6, 6, 4]); x += 6; }
    if (rem && full > 0) row();
  } else return null;
  return out.sort((a,b)=>a[0]-b[0] || a[1]-b[1]);
}
function cfgSheetFor(c, key){ const pw = /PW/.test(c.code||"") || c.W >= 2.40; return key==="EP" ? (pw?"EUROPALLET PW":"EUROPALLET DC") : key==="BP" ? (pw?"BLOCKPALLET PW":"BLOCKPALLET DC") : "CONTAINERPALLET"; }
function layoutFits(c, pal, n){
  if (pal.key === "BP"){ const L = Math.floor(n/4)*(pal.L + pal.W)/100 + Math.ceil((n%4)/2)*pal.L/100; return L <= c.L + (DATA.pallets.bpOverrunM || 0) + 1e-6 && (pal.L + pal.W)/100 <= c.W + 1e-6; }
  const p = getPattern(cfgSheetFor(c, pal.key), n); if (!p) return false;
  const k = pal.key==="CP" ? 0.2*114/120 : 0.2;
  return Math.max(...p.map(q=>(q[0]+q[2])*k)) <= c.L + 1e-6;   // pattern widths follow the established configuration sheets (DC / PW)
}
function cfgMax(ctu, pallet){
  const c = CTU[ctu], pal = PALLETS[pallet] && PALLETS[pallet].key === "IBC" ? PALLETS.BLOCKPALLET : PALLETS[pallet]; if (!c || !pal || !(pal.key in {EP:1,BP:1,CP:1})) return 0;
  for (let n = +c[pal.key] || 0; n > 0; n--) if (layoutFits(c, pal, n)) return n;
  return 0;
}
/* ---------- input: a saved calculation or the page state, made safe for the calculation ---------- */
// Old saves are accepted: the CTU Code is the only rule set (v4.0), axle-weight and PoL / PoD fields are dropped.
const COMMODITIES = Object.fromEntries(DATA.commodities.types.map(t=>[t.name, t]));
function prepareInput(st){
  migrateState(st);
  st.setback = "0"; st.opts = {};                                                // fixed strip set-back; no optional products
  st.temp = /\bRF\b/.test(st.ctu || "") ? "YES" : "NO";
  for (const k of ["tractor","trailer","bogie","pos","lift","rules","usrail","pol","pod","routeAuto"]) delete st[k];
  if (typeof st.commodity !== "string" || !COMMODITIES[st.commodity]) st.commodity = "";
  if (!FRICTION[st.fricup]) st.fricup = DEFAULTS.fricup;                         // saves made before 3.2 have no tier friction
  if (!DATA.application.conditions[st.wallcond]) st.wallcond = "CLEAN DRY";
  if (st.wallsurf && !DATA.application.surfaces[st.wallsurf]) st.wallsurf = "";
  if (st.apptemp == null) st.apptemp = "";
  if (st.frontgap == null) st.frontgap = "";
  st.rows = (st.rows || []).map(r=>({qty:0, len:0, wid:0, h:0, wt:0, stack:false, type:"EUROPALLET", drop:1, ...r}));
  if (!DATA.timber.qualities[st.bbTimber]) st.bbTimber = "LOW";
  if (!DATA.timber.fenceBattens.some(b=>b.key === st.bbBatten)) st.bbBatten = "AUTO";
  if (!st.choice || typeof st.choice !== "object") st.choice = {};
  for (const d of ["fwd","rear","side"]) if (st.choice[d] && !METHODS.some(m=>m.id === st.choice[d])) delete st.choice[d];
  delete st.method;                                                              // an old setting, no longer used
  if (st.secMethod && !METHODS.some(m=>m.id === st.secMethod)) st.secMethod = "";
  st.multidrop = !!st.multidrop; st.tiersep = !!st.tiersep; if (!DATA.voidFillers[st.voidfill]) st.voidfill = "AIRBAG";
  return st;
}

/* ---------- helpers the engine shares with the page ---------- */
const kg = v=>Math.round(v).toLocaleString("en-GB");
if (typeof module !== "undefined" && module.exports) module.exports = {installMinutes, fmtMinutes, tallInfo, strapHeight, FORMULAS, METHODS, resolveChoice, chosenSecurement, topOverDesign, faceStrapDesign, ringLayout, blockingDesign, doorFence, corrugationFence, shores, compareMethods, lashingPoints, requiredByDir, compute, computeCore, computeBest, prepareInput, getPattern, cfgMax, commodityChecks, DEFAULTS};
