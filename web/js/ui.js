/* Cargo Securement (StowWise) – page (0.1): inputs, tabs, method comparison, drawings, report and files.
   All calculation is in js/engine.js (compute); all reference data in data/stowwise-data.js (DATA). */
// Securement calculator – calculation model per IMO/ILO/UNECE CTU Code (2014), Annex 7.
const ICON = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAACJCAYAAACrbDPTAAASXklEQVR42u2deXTUVZbHv/e936/WVCVhX8O+idggYCu4NIL2jAstR4XGsZvp0ZbR6Rlnehx7xm6PTTtO28e97ZluOTIKKm6tonhwA1s8uLGogA4oOyFhCUkqe6rq93t3/vhVQiCpEA5UBVL3e05OOMXJqV+9+rzl3vfe9xKOETMTEREAw8wFqz/7cvbKDzdcs6d4//Rtu/b5Sg8eRiKRBIggErUgBz7bRt/ePTBiyIDEoIF9V02fOnHZtCnjXyKiGABiZhARt/wrOgY+RURGK8LylZ/Oe+PdNXd/suHrYcX7D6G6uhaWpaGVkrYWpZVrDBzHQTQSwYB+vXD+uWftuHrGlHuvu/LixfGEg3vuYbVgAZlWAL700kt69uzZLjMXPLbolceefW3ljzd+9Q0IbPx+H7TWipmbaReJWsvDiYjguq6JxxNgUmrc6OGYe820d+6Y/8MbiKiiiTUAsFqMfC4z913w6OKXFz3/1tSS0v3JaCRkMUMxM4wx0r6i407DKZ5ARCoYDIAIvPHrrW7JwcPfP1Qe+4CZryCifU2zreWt+WYTMxcseOTpP//PkuVTqmKVifxo2Oe6Ap3oJHBkBjMoGglbVbFYctELb41zXfMaM19GRNXMTBqA9fFHC91gzxFPPvHciivLyw8ngsGAT0Y80akE0bZt3VDfkNy25+BAx0lOXLNy+ZJNo0drAoC3/vLp3HseWrJ0/Rebk/n5ebaMfKJMSCuFqpq65IRxZ9kL7vjRDVdNn/q8YubwaytW3//FV1s5Gg1rgU+UyQg5GgnpTVu28asrVt/PzGFr1Ucb5q7d+G0R2BgwjptjUUpJClCUZqrF8YNVhiJ2zYZN24ve+2DtXGvVms/nFJceYr/PZsPtp1eICHX1DUgmHUlEi1rRZ9sWQsEAuB2ODDP8fh8X7y/jlR9/Pscq2X/woqrqGsoLB3V79DIz4vEkxo8djt49unmkC4SiFHxKKRw8XIlNW3bAZ1ugdtjQWuvq6hqU7i+7yNq+q9RvWapdaokI8UQS/3LL9fjl7fOQFwpKo4taqa6+Eff9fgkeXvgiAn5fWqaYGZalsWNPqZ8GnXcdl1XEYFtWm3+glEJdXQMmnjMKq199HD7bhusaKEWyHyJq3v8whqG1QjLp4JLr/hHrvtyKvHCwzTUhESHpuOhRGIWVSCRBoHZHv6TjYEC/Xin4XGitW28kn/CobbxVay5N400dvMVnJlCXaAOtCa7rwrYtDOzXC5+s2wyiUNpIhAAkEklvK65DIbRrUrzQKfkSiNTJEXzmbpW23Rmb2uRM/nhEYAZcp+OpPOtE2o7oSCc+iacEAFSVfIHKvetgkg0AqZw44GAHCqB9IfjzesEO5sMKRBEqHNwCPPaa4QweEekEB3QLWd6oTtRXYteaP+DglrfhxmtzagpmNiAiaF8YygqASCGv5wgUFE1Gt8FTEOk9BiCA2QWRzok2sbK5/CECtq/6HfZvfh3+SE+oUGFuZi2MC+MkADao3LseFbs/Q/Haxegz7gcYcO5cBKL9ADapmUEAPEU9X6Fyz2co2/4B/JFeYDBg3NyNHEkBSsHSNgACs4u9a59Gxa6PMeLSO1E46Ls50Q5Z7WLVpRvBbuLoiBA5fHaOGcwGzC4Agi/UDY2xEmz68z9g90d/AhvXGwkFwFPU67VPdk/aAZKNC2X5oOwgdn703yj54gWAVHOULACepMI9h3tvmQNrm5MNVCx/BHvXPo368p3edN1FIVTZyg8BjIIBkxDtcxYSdWUgZYGUBpHKuZ/jzQLMBkpZSNRXYus7v0GivvwU5cByNgr2Gk/bAQy9+HbsWP0Iag583XR3ALmSkSalm3+T9jWFxGkhtPx5iBWvx74Nz2PoRT8Dw7S7ayUAHi9DyYyCgRPxnev+iINb30bNga+QrK/09qBzgEGnoQrMBsmGGBqrSkFKQ9mBtCMbswvLH8GhLW9hwMQb4At163Lbl1a20+TMBlYggv7jrwdwfYskddcn0InXAuzCSdSj9sD/4cCWFSjb9j5sf6TtQIMZpC3Eaw+hev9m9Bh2CRjcpUZB1Sn5r+b0g2l/k7SrrXf8ebAC+QhE+6LHyOkYc8V96DfuGjjxmrT7wAQCGxeVe9dKIvpEb0IZYzqww+uesrQaUdOVAWr/mbI14KbeRxFBKXXUVMtsoO0Ahk+7A3Xlu1Bz4GtoO5g25dJQvhtIJfQFwA7AR0TNx7Y643o0pYnGO+2ZmgOupmfRYHahfWH0GP49VJV8Ae0LtTqTwWAo7UNDVQnitWXwR3p3qXWglZEvnwh7Sg7ihWUrUVNbB6VURs+6UOq42JCifrhh1mUIBf1HfUdNX348nsDSZSuxfec+aCvzz2QMIxwOYs7Vl2LooH5tcOOlp8Ldh0LbIXC6KxGk4Cbq4TqNMgV3pJfv2FOCWTf9Eps3fQMoys5Jq1SU/f7Hn2PRg79IHQk/sr6MJ5K49T8ewlNLlzenhbJy/o8ZS15+G68tug+jhw9qNRICBF9eT2hfCG6yIXUKho8ORJSCE6/2jq6lRsWuEoicUgC9Y9mEJ5e+ic2bvkGPPj2y5ilDILjG4MVlK/Hja7+Pv5r2XbiuAYihlcLH67/CM6+8g4LCfGitvcMQyM5l7K1bduBPz7yORxf8EwwzdArAJoh84R7QvhCceC3I0m10WC8QceK1MgJ2RGXlMZDWMMbAcbJ34sWyNIzroryyqsWGv/clV8Sq4CQdKK2QdJzstbAGyLJQVh5rZ/DW7Y9o5H2WZGMVZCuuQ/cDdLu37DJ95ULr1h/LSr3WOc/Fxwl+uOMpLAGwYw2O0+Duz/FeyzaEotMgES0SCYAiAVAkEgBFAqBIABSJBECRACgSCYAiAVAkEgBFAqBIJACKBECRSAAUCYAikQAoEgBFIgFQJACKRAKgSAAUiU4vAKmTjXPaevvO9vIhMWfPHoCu63ZKg1OLunZt1brrLBCJvEJ+ImTHmqNbQRTsutBKZdGD1XNfJa1RmB9pZXyZH41AWxrGwCtNm0VvGHYddCuICm2ZBpCU94XfNPdKvPHeGnyzdWf2ChESAa7BtdfMwCUXTACzZ1bpGWExpkw6G3NmTsfSl98CjjGLzKw5u8HQYYMw/8aZRxkSiTIAoCICM2PUsCK8ufh3ePaVd1Fd0+QPyJl1xnJdDB3UH387+68RDgWOskFjEIIBPxY+cCemTh6HbTuKoS2d8WcyxiAvHMQNsy7H6OFFYGYoJQBmdAqmFITDBw/Ar//179BpDqlHuZF6v8PBAG6bN+u0cEgVZXANSEQwzGDDWa4DTFCKjuMRzVmvTUxKQQl82TUpV0QwCs3+fNkrlkztdgxv+UdZDc0Fvk5yyVdEWa/AYEz6dZYxJuWi3wnWbCThR1YBJCKUHjyMxngi42ufJkPwgvwIuhVE2nTJb4qKY1W1qIhVQynK+ETMzPD7bPTv01NIy4pJORhgL+n7n48txsLnliPeGAcpymjWgwhgw+jVsxvu/bebcd1V3zs6Ck79+4131+Cu3y7E/oOHs/NMzPD5fPjJnCvw65//BLZtezG5TMkZNClXCkuXvYcFDy5CKC/kJWKdzC/6lVLYtqsYt931MMaMHIyxIwenAg5AKcK2Xftw678/hANl5cgLh2Ack5UdkHiiHr995CkMHtAHt9w4E645YlIuOtVTcIqzDz/dCAIhFPCnDMFVVnx5C/IjKCsrx8avt2HsyMGpqkNeNc7NW3ag9EAZuncvgOM4WSpYw/DZNuotC6s//RK3pJLRogyvAZVSXsqDOTXNcdYCEEqz8a8UpdaKJqvPxKl0lFJy8CgnjmMxTtaLXiQAigRAkUgAFAmAIpEAKBIARSIBUCQAikQCoEgAFIkEQJEAKBIJgCIBUCQSAEUCoEgkAIoEQJFIABQJgCKRACgSAEUiAVAkACJLRuVd86lZnBE67AaqCIoUiEz2epNSYLRt/8wpyyylVLNnTHaeiVJGSOnfk43TAbtgAilbAOxIfY4ZF07Ek88tR21dPbTWKX88ZNQOQSlCdU0t+vXthUnnjEo9j2p+3/FjR2DQgL7Ys+8A8vJCMK7J+DMRERKJJNgYzLhoUquxjsEgEJL15XAT9SCl2x7kUq/5goUCYEdGoOtnXori/Yfwx8XL0JCyZ0OGrdCMMRg5dCDuvfOnGDls4FGG4MyMIUV98eSDv8Bd9y/EvpKDUFpl1ig/ZRnn9/vw07+5Gj+69vIjzv2tPXyP534IbQdBtl8A7Mhqhohwx9/PxU1zr0I8kcyKHx4bRjQSQigYAPOxJuXeFDjjokmYOnkcqqprQVkwC2Jm+GyrnRohDDCjvnIPnMYqaDuUcvQ6BmTHgb+gN3yBgi5X6iFjDqmGuUXBGGTRote0OcoQeWUTggE/ggH/aeCQ75l5QhFixeth3CS0TW2Xe2ADbQegLBkBT7hmSLu+yRmYl73RzrQzVWe/ZBYd0xaUehhSGpW7P0HZt6tg+fPSPjcbF3aoO7Qv3LS4FABPpkAfs+k0v7zT5btj46Ds21XY/sFDcOI13uiWtsMyCgeeB1LaK0cmAJ4sBApOYzVqy76Fm6jvUj06HUBECm4yjsbqUjRWlaLu8DbUHNwCdh0oKwCkG/3YhRWIorBo8hmc5zxNAPTWQsCBr99E8bolqK/YnWrS3LGOZDYebKS8yNbypYXPg7YehYMmINxz+Ok1hJ9pAHpTh8LuT57Azg8fh/aFoewAck0tI1gPRk5f/dO4IGVhyNRbQcpqBlcAPPEFD4gU6sp3Yt+GpbACUShtg03u1dDtaIFEIgUnWYfBF9yCSJ+xHqikZC/4ZHyby3d8iGRjVc7C1/HacjaS8Wrk9xuPQeffnIIPchjhVER+RDpLtXrPRPIIRArJhgqECosw8vJfgZSV6sAkZRpOVoH8/t66h1TahXcug2fcJIybQN+zf4DBU+YjkN8f6OJlXq1sLrwLi85DML8/GqsPwArk5eg03DIMITC7ME4C7Cag7RCGTbsD/Sf88MgRni6eorKy1cOZDXzh7hg4eR52fvgonIYqkPblVN00Zm/vF2zAqR9tBxGI9kF+//HoP362F3Ck9oi7YtDRaVMwpabd/uOvR6T3aJR8/jxqDn0DN1GXMwAq7YOyg7BDhfCFuiGv5wiEuw9DtP93YAfyjx71cqRjWlkO7wAwon3HIXrlOJhkIxINlan1IHX5BIwdKABZNkhpLxg75sQsp3ZMILXijr+hfnIH5by0grIDCNh9czb2aDp8QKBUQWvqEsuME1lWWaSoQ1m8pOOd63Ndk/bUxqmr6pY7AcmRtuAuAZ9lKa9CagcgJEWwCqIRVFbVANBpK1CGQ0Gs27gVa7/cgvPGjxFuRGm1fpPHSTgUhDEmbcczzCiIRmANLeqL7bv3gew01xGYYdsaFZXVmHf7ffj5/DkYNqifVxpV6i6LUnGTUoSde/fj4SdeQHlFFYJBf9rLXwTAdV0MKeoL69xxI7HiL59683aaNZ4xjEDAjz37DmD+nQ9AZbjcveiMzKV7nPh9CAT87d48JCI4josJZ4+ANf3CifjD068ikXCgdXqwmBk+n42A3yerN1H661PM7QarREDSdVEQzcOMCyfBmjJpHM4bPwbvrl6H/EgYbjsBBjPDlaFPhJO5qqFQU1+HKRdNwtTzxkFZlsZt82ZBq1OVZhGJ2o+UtSLcNm8WbMuCMsy4asYUzJ11GWKxatiWllYSZUSWpRGrqsG1V03DzMunene3mwLZB+6+DRdMPgcVsRpYAqHoFMu2NGJVtZg0fgweuednzRkURURgAL26F2LJ73+F8WNHoCJWDcvSOXVQQJS5m5GWpVERq8HYkYPx7ON3o0+v7jDG+z/VdIfXGIPhg/tj2f/+Fy6/eDIqDsfgOC601lBKCYyiE4JOKQWtNRzHRcXhGKZNmYDXn7ofo4YVpcwDPJ6IW0QeTa4C9fWNeGjhi3jimWUoOXAYtm3DZ1uwrCYYpZFFbSekjTFwHBeJpINkMoF+fXpi/o0z8c83z0Y0Em7lXHEUgE1J5yY6v91ZjBffeB8r3v8EO/eWorqmDo31ccDIaWZRm+5UCAT9iEbCGFLUD1dOPx+zr74Uo4YVtWIrLYBNobLnLuWRmkgksXXHXny7sxhl5TEkk0lpbFHrQMO20bNbAUYOHYhRw4vg99nNMysRtbmMaxPAlqMhwJ1moyE6s+UdRqBWo16HATx6RDxiKCTpalH6w2WUGu3QocC1QwCKRGJSLhIARSJk4E6IeGSIOhVA2fgVdSqAT0gziDpL/w+s+dbdm1z66wAAAABJRU5ErkJggg==", ICON_AR = 137/160;   // the box-and-band drawing; the title is written as text: "Cargo Securement" (8 Dec 2026)
const DISCLAIMER = "Indicative calculation according to the IMO/ILO/UNECE Code of Practice for Packing of Cargo Transport Units (CTU Code, 2014), Annex 7. It is based on the data entered and on generic product values; it is not a certificate. Check the values against the labels and data sheets of the products actually used. The packer remains responsible for the packing and securing of the cargo, for the condition of the transport unit and for compliance with the rules that apply to the transport.";
// The unit is chosen as a length class plus three toggles (high cube / reefer / pallet-wide); only the inside L × W × H
// and the wall-strength rule matter for the securing calculation, so every toggle combination maps onto one CTU entry.
const CTU_LEN = { "20'":"20' container", "40'":"40' container", "45'":"45' container", "TRAILER":"Trailer (13.6 m)" };
/* ---------- metric / imperial: calculations stay metric; inputs and every displayed figure are converted ---------- */
const IMP = ()=>state && state.units === "IMPERIAL";
const LBKG = 0.45359237;
const UCONV = { "kg/m":[1/(LBKG/0.3048),"lb/ft"], "t/m":[1000/(LBKG/0.3048),"lb/ft"], "kg":[1/LBKG,"lb"], "daN":[2.2480894,"lbf"], "kN":[224.80894,"lbf"], "t":[1000/LBKG,"lb"],
  "mm":[1/25.4,"in"], "cm":[1/2.54,"in"], "m³":[35.3147,"ft³"], "m²":[10.7639,"ft²"], "m":[3.28084,"ft"], "bar":[14.5038,"psi"], "kPa":[0.145038,"psi"] };
const NUMRE = "(-?\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?|-?\\d+(?:\\.\\d+)?)";
const UNITRE = "(kg\\/m|t\\/m|kg|daN|kN|mm|cm|m³|m²|m|t|bar|kPa)(?![A-Za-z0-9²³\\/])";
function convNum(str, unit){
  const v = +str.replace(/,/g, ""), [f] = UCONV[unit], out = v*f, dec = (str.split(".")[1] || "").length;
  const d = unit === "m" ? Math.min(2, dec) : (unit === "mm" || unit === "cm") ? (Math.abs(out) < 10 && dec ? 1 : 0) : (unit === "bar" || unit === "kPa") ? 1 : (unit === "m²" ? 1 : 0);
  return out.toLocaleString("en-GB", {minimumFractionDigits:d, maximumFractionDigits:d});
}
function convertText(t){
  if (!IMP() || !t || !/\d|\(/.test(t)) return t;
  const keep = []; t = t.replace(/\((?:366|305|610) cm\)/g, m=>{ keep.push(m); return `\u0001${keep.length-1}\u0001`; });
  t = t.replace(new RegExp(`${NUMRE}\\s?[×x]\\s?${NUMRE}(?:\\s?[×x]\\s?${NUMRE})?\\s?(mm|cm|m)(?![A-Za-z0-9²³])`, "g"), (m,a,b,c,u)=>[a,b,c].filter(x=>x!=null).map(x=>convNum(x,u)).join(" × ") + " " + UCONV[u][1]);
  t = t.replace(new RegExp(`${NUMRE}\\s?[–-]\\s?${NUMRE}\\s?${UNITRE}`, "g"), (m,a,b,u)=>`${convNum(a,u)}–${convNum(b,u)} ${UCONV[u][1]}`);
  t = t.replace(new RegExp(`${NUMRE}\\s?${UNITRE}`, "g"), (m,a,u)=>`${convNum(a,u)} ${UCONV[u][1]}`);
  t = t.replace(/\((kg\/m|kg|cm|mm|m|daN)\)/gi, (m,u)=>`(${(UCONV[u.toLowerCase()] || UCONV[u] || [0,u])[1]})`);
  t = t.replace(/([\d,]+) lb \(([\d,]+) lb\)/g, "$1 lb");                        // "8,800 lb (3,992 kg)" after conversion
  return t.replace(/\u0001(\d+)\u0001/g, (m,i)=>keep[+i]);
}
function applyUnits(root){
  if (!IMP() || !root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
  for (const n of nodes){ const t = convertText(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; }
  root.querySelectorAll("[data-tip]").forEach(e=>{ const t = convertText(e.getAttribute("data-tip")); if (t !== e.getAttribute("data-tip")) e.setAttribute("data-tip", t); });
  if (root.matches && root.matches("[data-tip]")){ const t = convertText(root.getAttribute("data-tip")); root.setAttribute("data-tip", t); }
}
const WU = v => IMP() ? Math.round(v/LBKG) : v;
const FU = v => kg(IMP() ? v*2.2480894 : v), FUN = () => IMP() ? "lbf" : "daN";           // pallet weights printed in the drawings
// cargo-table inputs: shown in the chosen unit, stored in cm / kg
const CARGO_U = { len:2.54, wid:2.54, h:2.54, wt:LBKG };
const cShow = (k, v) => !(v > 0) ? "" : IMP() ? String(Math.round(v / CARGO_U[k])) : String(v);
function cRead(k, el, old){ const raw = el.value; if (raw === cShow(k, old)) return old; const v = Math.max(0, +raw || 0); return IMP() ? Math.round(v * CARGO_U[k] * 100)/100 : v; }
// which toggle combinations exist (Container_inner_dimensions table): RF, PW and OT exclude each other; HC "fixed" = always high cube
const CTU_TOGGLES = { "20'":{hc:true, rf:true, pw:true, ot:true}, "40'":{hc:true, rf:true, pw:true, ot:true}, "45'":{hc:"fixed", rf:false, pw:true, ot:false}, "TRAILER":{hc:false, rf:true, pw:false, ot:false} };
function ctuKey(len, hc, rf, pw, ot){
  if (!CTU_LEN[len]) return "";
  if (len==="TRAILER") return rf ? "RF TRAILER" : "BOX TRAILER";
  if (len==="45'") return pw ? "45' HC PW" : "45' HC S";
  if (len==="20'") return rf ? "20' RF" : pw ? "20' PW" : ot ? "20' OT" : hc ? "20' HC" : "20' DC";
  return rf ? "40' HC RF" : pw ? "40' HC PW" : ot ? "40' OT" : hc ? "40' HC" : "40' DC S";
}
function ctuForm(key){   // inverse: form settings for a CTU key
  if (!CTU[key]) return {len:"", hc:false, rf:false, pw:false, ot:false};
  if (CTU_LEN[key]) return {len:key, hc:false, rf:false, pw:false, ot:false};
  const len = /TRAILER/.test(key) ? "TRAILER" : key.slice(0,3);
  return {len, hc:/HC/.test(key), rf:/RF/.test(key), pw:/PW/.test(key), ot:/OT/.test(key)};
}
const PRODUCT_OPTS = { "AUTO":"Automatic (lightest band that secures the load)", ...Object.fromEntries(BANDS.map(p=>[p.name, p.name])) };

// the calculator always opens empty, on the Route tab; earlier work is reached through Open File
function routeLabel(mode){ return mode ? mode.split(" + ").map(m=>m.charAt(0) + m.slice(1).toLowerCase()).join(" + ") : "–"; }

/* ---------- commodity: load / packaging types from the user's table (container_load_types_1.xlsx, 22 Nov 2026) ---------- */
const COMMODITY = Object.fromEntries(DATA.commodities.types.map(t=>[t.name, t]));
const EMPTY = {units:"METRIC", ctu:"", pallet:"", mode:"", sea:"", body:"CODE L", friction:"", fricup:"WOODEN PALLET / SHRINK FILM", wallsurf:"", wallcond:"CLEAN DRY", apptemp:"", frontgap:"", floorcond:"", mucustom:"", tilt:"", product:"AUTO", secMethod:"", msl:"0.75", striplen:"366", setback:"0", tsl:"", bagtype:"", baglevel:"0", dg:"NO", temp:"NO", tractor:"",
  floor:0, shift:0, split:true, showp:false, customer:"", reference:"", commodity:"", tab:"route",
  bulkhead:false, choice:{}, bbTimber:"LOW", bbBatten:"AUTO", rsLC:"", rsSTF:"", csBS:"", ptBottom:"", ptTop:"",
  rows:Array.from({length:10},()=>({qty:0,len:0,wid:0,h:0,wt:0,stack:false,type:"EUROPALLET",drop:1})), multidrop:false, voidfill:"AIRBAG", tiersep:false};
// kept only for the open tab within a session
// saved calculations (customer + reference)
let state = JSON.parse(JSON.stringify(EMPTY));
function decodeShare(h){ try{ const j = migrateState(JSON.parse(decodeURIComponent(escape(atob(h.replace(/^#s=/, "")))))); return j && j.rows && CTU[j.ctu] ? j : null; }catch(e){ return null; } }
const shared = /^#s=/.test(location.hash) ? decodeShare(location.hash) : null;
if (shared) state = {...JSON.parse(JSON.stringify(EMPTY)), ...shared, tab:"route"};
if (!PRODUCT_OPTS[state.product]) state.product = "AUTO";

const $ = id=>document.getElementById(id);
const pct = v=>Math.round(v*100)+"%";
const esc = s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const title = s=>s.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()).replace(/'(\w)/g,(m,c)=>"'"+c.toLowerCase());
const pill = (ok, t)=>`<span class="pill ${ok?"ok":"nok"}">${t ?? (ok?"OK":"NOK")}</span>`;

function fillSelect(id, opts, fmt, blank){ $(id).innerHTML = (blank ? `<option value="">${esc(blank)}</option>` : "") + opts.map(o=>`<option value="${esc(o)}">${esc(fmt?fmt(o):o)}</option>`).join(""); }
const PICK = "– select –";
fillSelect("ctulen", Object.keys(CTU_LEN), k=>CTU_LEN[k], PICK);
fillSelect("pallet", Object.keys(PALLETS), k=>PALLETS[k].label, PICK);
fillSelect("mode", Object.keys(MODES), title, PICK);
fillSelect("sea", Object.keys(SEA_AREAS), k=>SEA_AREAS[k], PICK);
fillSelect("body", ["CODE L","CODE XL"], k=>k==="CODE L" ? "Code L (standard)" : "Code XL (reinforced)");
fillSelect("friction", Object.keys(FRICTION), k=>FRICTION[k] ? title(k)+"  μ "+FRICTION[k][0] : "Custom (certified or tilt test)", PICK);
fillSelect("fricup", Object.keys(FRICTION).filter(k=>FRICTION[k]), k=>title(k)+"  μ "+FRICTION[k][0]);
fillSelect("floorcond", Object.keys(FLOOR_COND), k=>FLOOR_COND[k], PICK);
fillSelect("voidfill", Object.keys(DATA.voidFillers).filter(k=>k!=="source"), k=>DATA.voidFillers[k].label);
fillSelect("wallsurf", Object.keys(DATA.application.surfaces), k=>DATA.application.surfaces[k].label, "Automatic (from the unit)");
fillSelect("wallcond", Object.keys(DATA.application.conditions), k=>DATA.application.conditions[k].label);
fillSelect("msl", Object.keys(MSL_OPTS), k=>`${Math.round(k*100)} % MSL`);
fillSelect("bagtype", Object.keys(BAGTYPE), k=>BAGTYPE[k].label, PICK);
fillSelect("tsl", ["1","2","3","4","5"], k=>`TSL ${k} · ${({"1":"≥ 1.0 g", "2":"0.8 – 1.0 g", "3":"0.5 – 0.8 g", "4":"0.35 – 0.5 g", "5":"0.18 – 0.35 g"})[k]}`, "Not stated");

$("cargo").innerHTML = state.rows.map((r,i)=>`<tr><td>P${i+1}</td>
  <td><input type="number" min="0" step="1" id="q${i}" aria-label="Pallet ${i+1} quantity"></td>
  <td class="fl-col"><input type="number" min="0" step="1" id="len${i}" aria-label="Row ${i+1} length cm"></td>
  <td class="fl-col"><input type="number" min="0" step="1" id="wid${i}" aria-label="Row ${i+1} width cm"></td>
  <td><input type="number" min="0" step="1" id="h${i}" aria-label="Pallet ${i+1} height cm"></td>
  <td><input type="number" min="0" step="1" id="w${i}" aria-label="Pallet ${i+1} weight kg"></td>
  <td class="mix-col"><select id="pt${i}" aria-label="Row ${i+1} pallet type"><option value="">– Select –</option>${["EUROPALLET","BLOCKPALLET","CONTAINERPALLET","IBC","FIBC / BIG BAG","CUSTOM PALLET"].map(k=>`<option value="${k}">${PALLETS[k].label}</option>`).join("")}</select></td>
  <td class="drop-col"><select id="dr${i}" aria-label="Row ${i+1} drop">${[1,2,3,4].map(n=>`<option value="${n}">${n}</option>`).join("")}</select></td>
  <td><input type="checkbox" id="s${i}" aria-label="Pallet ${i+1} stackable"></td>
  <td class="del-col"><button class="rowdel" type="button" data-del="${i}" title="Delete this row" aria-label="Delete row ${i+1}">×</button></td></tr>`).join("");

const SELECTS = ["voidfill","pallet","mode","sea","body","friction","fricup","wallsurf","wallcond","floorcond","msl","bagtype","tsl"];
function fillFloor(){
  const ok = CTU[state.ctu] && PALLETS[state.pallet] && !isFL();
  const mx = ok ? (cfgMax(state.ctu, state.pallet) || 0) : 0;
  $("floor").innerHTML = mx ? Array.from({length:mx}, (_,i)=>mx - i).map(n=>`<option value="${n}">${n}${n===mx ? " (max)" : ""}</option>`).join("") : `<option value="">–</option>`;
  if (mx){ if (!(+state.floor > 0) || +state.floor > mx) state.floor = mx; $("floor").value = String(state.floor); }
}
function syncModes(){
  const keep = $("mode").value, opts = Object.keys(MODES);
  fillSelect("mode", opts, title, PICK); $("mode").value = state.mode || (opts.includes(keep) ? keep : "");
}
function syncVis(){ syncModes(); $("sea-f").hidden = !(MODES[state.mode]||[]).includes("SEA"); $("body-f").hidden = !/TRAILER/.test(state.ctu); $("custom-f").hidden = state.friction !== "CUSTOM (CERTIFIED OR TILT TEST)"; }
function ctuToForm(){
  const f = ctuForm(state.ctu);
  $("ctulen").value = f.len; $("ctu-hc").checked = f.hc; $("ctu-rf").checked = f.rf; $("ctu-pw").checked = f.pw; $("ctu-ot").checked = f.ot;
  const t = CTU_TOGGLES[f.len] || {hc:false, rf:false, pw:false, ot:false};
  const hcLocked = t.hc==="fixed" || (f.len==="40'" && (f.rf || f.pw)) || ((f.len==="20'") && (f.rf || f.pw || f.ot)) || (f.len==="40'" && f.ot);
  $("ctu-hc").disabled = !t.hc || hcLocked; $("ctu-rf").disabled = !t.rf; $("ctu-pw").disabled = !t.pw; $("ctu-ot").disabled = !t.ot;
  $("ctu-toggles").hidden = !f.len;
  for (const k of ["hc","rf","pw","ot"]) $("ctu-"+k).closest(".toggle").hidden = !CTU_TOGGLES[f.len];
  const c = CTU[state.ctu];
  $("ctu-name").textContent = c ? convertText(`${state.ctu} · ${c.L} × ${c.W} × ${c.H} m`) : "";
  $("ctu-name").title = c && c.label ? `${c.label}${c.iso ? " (" + c.iso + ")" : ""} · payload ${kg(c.pay)} kg${c.tare ? " · tare " + kg(c.tare) + " kg" : ""}` : "";
}
function ctuFromForm(e){
  const len = $("ctulen").value, t = CTU_TOGGLES[len] || {hc:false, rf:false, pw:false, ot:false}, id = e && e.target ? e.target.id : "";
  // RF, PW and OT exclude each other: the one just ticked wins
  for (const k of ["rf","pw","ot"]) if (id === "ctu-"+k && $("ctu-"+k).checked) for (const o of ["rf","pw","ot"]) if (o !== k) $("ctu-"+o).checked = false;
  const rf = !!t.rf && $("ctu-rf").checked, pw = !!t.pw && $("ctu-pw").checked, ot = !!t.ot && $("ctu-ot").checked;
  const hc = t.hc==="fixed" ? true : (!!t.hc && $("ctu-hc").checked);
  state.ctu = ctuKey(len, hc, rf, pw, ot);
  ctuToForm();
}
function unitHeads(){
  const i = IMP(); $("th-l").textContent = i ? "L (in)" : "L (cm)"; $("th-w").textContent = i ? "W (in)" : "W (cm)"; $("th-h").textContent = i ? "H (in)" : "H (cm)"; $("th-wt").textContent = i ? "WT (lb)" : "WT (kg)";
  $(i ? "units-i" : "units-m").checked = true;
}
const isFL = ()=>!!PALLETS[state.pallet] && !["EP","BP","CP","IBC"].includes(PALLETS[state.pallet].key);   // floor-loaded, custom, mixed, IBC, FIBC, drums: L and W per row
// L and W are typed for floor-loaded and custom cargo; for a standard pallet type the pallet's own size is filled in (read-only) as soon as the row has a quantity
function syncCargoDims(){
  const fl = isFL(), p = PALLETS[state.pallet], mix = p && p.key === "MIX";
  state.rows.forEach((r,i)=>{
    const rp = mix ? PALLETS[r.type] : p, fixed = !fl || (mix && rp && rp.key !== "CUSTOM" && rp.L > 0);   // standard footprint: shown, not typed
    if (fl && !mix && p && p.L > 0 && r.qty > 0 && !(r.len > 0)){ r.len = p.L; r.wid = p.W; }        // IBC, FIBC, drums: typical footprint as a start, editable
    for (const [k, id, d] of [["len","len","L"],["wid","wid","W"]]){ const el = $(id+i), was = el.disabled; el.disabled = fixed;
      if (fixed) el.value = rp && rp[d] && r.qty > 0 ? cShow(k, rp[d]) : ""; else if (was || document.activeElement !== el) el.value = cShow(k, r[k]); }
    $("pt"+i).value = PALLETS[state.pallet] && PALLETS[state.pallet].key === "MIX" ? (r.type || "EUROPALLET") : ""; $("dr"+i).value = String(r.drop || 1);
    const del = document.querySelector(`#cargo [data-del="${i}"]`); if (del) del.disabled = !rowUsed(r); });
  $("cargo-clear").disabled = !state.rows.some(rowUsed);
}
// settings that left the page with the 3.0 layout: fixed strip set-back, no optional products, temperature control follows the reefer toggle
function normalise(st){
  prepareInput(st);                                                              // engine: everything the calculation reads
  st.bagSku = ""; st.bagQty = null; st.optSel = "";
  for (const k of ["customer","reference"]) if (typeof st[k] !== "string") st[k] = "";
  return st;
}
function toForm(){
  normalise(state);
  unitHeads();
  ctuToForm();
  for (const k of SELECTS) $(k).value = state[k] ?? "";
  $("showp").checked = !!state.showp; $("split").disabled = !!state.showp;
  fillFloor(); $("split").checked = !!state.split || !!state.showp;
  $("shift").innerHTML = `<option value="${+state.shift||0}"></option>`; $("shift").value = String(+state.shift||0);
  $("dg").checked = state.dg === "YES"; $("multidrop").checked = !!state.multidrop; $("bulkhead").checked = !!state.bulkhead; $("tiersep").checked = !!state.tiersep;
  $("mucustom").value = state.mucustom || ""; $("tilt").value = state.tilt || ""; $("apptemp").value = state.apptemp ?? ""; $("frontgap").value = state.frontgap ?? "";
  $("shipper").value = state.customer || ""; $("commodity").value = state.commodity || "";
  syncVis();
  state.rows.forEach((r,i)=>{ $("q"+i).value = r.qty||""; $("len"+i).value = cShow("len", r.len); $("wid"+i).value = cShow("wid", r.wid); $("h"+i).value = cShow("h", r.h); $("w"+i).value = cShow("wt", r.wt);
    $("len"+i).disabled = $("wid"+i).disabled = false;
    $("s"+i).checked = r.qty>0 && r.stack; $("s"+i).disabled = !(r.qty>0); });
  syncCargoDims();
}
function fromForm(e){
  const prevCtu = state.ctu, prevPal = state.pallet;
  ctuFromForm(e);
  for (const k of SELECTS) state[k] = $(k).value;
  state.floor = Math.max(0, parseInt($("floor").value)||0);
  state.showp = $("showp").checked;
  if (state.showp) $("split").checked = true;
  $("split").disabled = state.showp;
  state.split = $("split").checked;
  state.dg = $("dg").checked ? "YES" : "NO"; state.multidrop = $("multidrop").checked; state.bulkhead = $("bulkhead").checked; state.tiersep = $("tiersep").checked;
  state.temp = /\bRF\b/.test(state.ctu || "") ? "YES" : "NO";
  state.mucustom = $("mucustom").value; state.tilt = $("tilt").value; state.apptemp = $("apptemp").value; state.frontgap = $("frontgap").value;
  state.customer = $("shipper").value; state.commodity = $("commodity").value;
  syncVis();
  state.shift = Math.max(0, parseInt($("shift").value)||0);
  state.rows = state.rows.map((r,i)=>{
    const qty = Math.max(0, +$("q"+i).value||0);
    let stack = $("s"+i).checked;
    if (e && e.target.id==="q"+i){ if (qty>0 && !(r.qty>0)) stack = true; }   // new quantity: stackable by default
    if (!(qty>0)) stack = false;                                                // empty quantity: never stacked
    $("s"+i).checked = stack; $("s"+i).disabled = !(qty>0);
    const typed = !$("len"+i).disabled;                                         // standard pallets show their own size; nothing to read
    return {qty, len: typed ? cRead("len", $("len"+i), r.len) : r.len, wid: typed ? cRead("wid", $("wid"+i), r.wid) : r.wid, h:cRead("h", $("h"+i), r.h), wt:cRead("wt", $("w"+i), r.wt), stack, type:(PALLETS[state.pallet] && PALLETS[state.pallet].key === "MIX" && $("pt"+i).value) || r.type, drop:+$("dr"+i).value || 1};
  });
  if (e && e.target.id === "commodity" && !state.pallet){                       // the commodity proposes its usual load type
    const R = COM_RULES.types[state.commodity];
    if (R && R.load && PALLETS[R.load]){ state.pallet = R.load; $("pallet").value = R.load; toast(`Load type set to ${PALLETS[R.load].label} for ${state.commodity.toLowerCase()}.`); }
  }
  if (e && (/^ctu/.test(e.target.id)||e.target.id==="pallet"||e.target.id==="commodity") && (prevCtu!==state.ctu || prevPal!==state.pallet)){
    if (CTU[state.ctu] && PALLETS[state.pallet] && !isFL()){ state.floor = cfgMax(state.ctu, state.pallet); }
    fillFloor();
  }
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  syncCargoDims();                                                              // L and W appear with the first digit of the quantity, not after the recalculation
  scheduleRender();
}
// inputs are debounced (150 ms): a floor-loaded plan can need up to OPT_BUDGET packer runs
let renderTimer = null;
function scheduleRender(){ clearTimeout(renderTimer); renderTimer = setTimeout(render, 150); }
function toast(msg, bad){ const t = $("toast"); t.textContent = msg; t.classList.toggle("bad", !!bad); t.classList.add("show"); clearTimeout(t._t); t._t = setTimeout(()=>t.classList.remove("show"), 2600); }
fillSelect("commodity", Object.keys(COMMODITY), null, PICK);

document.querySelector(".stage").addEventListener("input", e=>{ if (e.target.closest(".inp")) fromForm(e); });
document.querySelector(".stage").addEventListener("change", e=>{ if (e.target.closest(".inp")) fromForm(e); });
$("split").addEventListener("change", fromForm);
$("showp").addEventListener("change", fromForm);
$("shift").addEventListener("change", fromForm);
for (const id of ["units-m","units-i"]) $(id).addEventListener("change", e=>{ state.units = e.target.value; toForm(); fromForm(); });
$("brand-icon").src = ICON;
/* ---------- phone: the summary column folds into one bar above the tab content ---------- */
function mobileBar(){
  const heads = [...document.querySelectorAll("#side .sum .sr.sh")].map(e=>[...e.children].map(c=>c.textContent.trim()));
  const val = i => heads[i] && heads[i][1] && heads[i][1] !== "–" ? heads[i][1] : "";
  const unit = val(0), wt = val(1), sec = val(3);
  $("mbar").innerHTML = `<span>${esc(unit || "Summary")}</span>${wt ? `<span>· ${esc(wt)}</span>` : ""}${sec ? `<span class="st">Securement ${esc(sec)}</span>` : ""}`;
}
$("mbar").addEventListener("click", ()=>{ const on = document.body.classList.toggle("sum-open"); $("mbar").setAttribute("aria-expanded", on); });
/* ---------- delete cargo: one row (the rows below move up) or all rows ---------- */
const emptyRow = ()=>({qty:0,len:0,wid:0,h:0,wt:0,stack:false,type:"EUROPALLET",drop:1});
function rowUsed(r){ return !!r && (r.qty>0 || r.len>0 || r.wid>0 || r.h>0 || r.wt>0); }
$("cargo").addEventListener("click", e=>{
  const b = e.target.closest("[data-del]"); if (!b || b.disabled) return;
  const i = +b.dataset.del, n = state.rows.length;
  state.rows.splice(i, 1); while (state.rows.length < n) state.rows.push(emptyRow());
  toForm(); fromForm(); toast(`Row P${i+1} deleted.`);
});
$("cargo-clear").addEventListener("click", async ()=>{
  if (!state.rows.some(rowUsed)) return;
  if (!(await confirmDialog("Delete all cargo", "All cargo rows will be cleared. The other inputs stay as they are.", "Delete all"))) return;
  state.rows = state.rows.map(emptyRow);
  toForm(); fromForm(); toast("All cargo deleted.");
});

/* ---------- dialogs (confirm, report details) share the modal ---------- */
function openDialog(titleTxt, html){ $("modal-title").textContent = titleTxt; $("modal-body").innerHTML = html; lastFocus = document.activeElement; $("modal").hidden = false; }
function confirmDialog(titleTxt, msg, okLabel){
  return new Promise(res=>{
    openDialog(titleTxt, `<div class="rform"><p style="margin:0">${esc(msg)}</p><div class="actions"><button class="btn" type="button" id="dlg-no">Cancel</button><button class="btn primary" type="button" id="dlg-yes">${esc(okLabel)}</button></div></div>`);
    $("dlg-yes").onclick = ()=>{ closeInfo(); res(true); }; $("dlg-no").onclick = ()=>{ closeInfo(); res(false); }; $("dlg-no").focus();
  });
}
/* ---------- tabs: one job per tab; Report builds the PDF; New / Open File / Save on the right ---------- */
const TABS = [["route","Route"],["cargo","Cargo"],["sec","Securement"],["plan","Load Plan"],["check","Check"],["compare","Compare"]];   // layout of 8 Dec 2026
const tabBtn = ([k,l])=>`<button class="tabbtn" type="button" data-tab="${k}">${l}</button>`;
// navigation (tabs) on the left; actions (report, new, open, save) on the right, styled as buttons (polish pass 6 Dec 2026)
$("tabs").innerHTML = TABS.map(tabBtn).join("");
$("tabs-right").innerHTML = `<button class="act" type="button" id="new-calc" title="Start a new calculation">New</button><button class="act" type="button" id="import-saved" title="Open a calculation file saved on your computer">Open</button><button class="act" type="button" id="save-calc" title="Save this calculation as a file on your computer">Save</button><button class="act primary" type="button" id="dl-pdf" title="Create the PDF report">PDF report</button>`;
function showTab(){
  if (state.tab === "diagram") state.tab = "plan";   // the diagram is the Load Plan tab since 6 Dec 2026
  if (state.tab === "long" || state.tab === "trans") state.tab = "sec";   // both are the Securement tab since 8 Dec 2026
  if (!TABS.some(([k])=>k===state.tab)) state.tab = "route";
  document.querySelectorAll(".tabbtn[data-tab]").forEach(b=>b.classList.toggle("on", b.dataset.tab===state.tab));
  document.querySelectorAll(".tabpane").forEach(sec=>{ sec.hidden = sec.id !== "tab-"+state.tab; });
  document.body.dataset.tab = state.tab;
}
document.querySelector(".tabbar").addEventListener("click", e=>{ const b = e.target.closest(".tabbtn[data-tab]"); if (!b) return; state.tab = b.dataset.tab; showTab(); window.scrollTo({top:0}); });
state.tab = "route"; showTab();

$("new-calc").onclick = async ()=>{
  if (!await confirmDialog("New calculation", "Start a new calculation? All input of the current one is cleared.", "Clear everything")) return;
  state = {...JSON.parse(JSON.stringify(EMPTY)), tab:"route"}; toForm(); fromForm(); showTab(); toast("All input cleared.");
};

/* ---------- files on the user's computer: one calculation per file ---------- */
async function writeFile(fn, blob, msg){
  const dl = window.claude && window.claude.use ? await window.claude.use("downloads") : null;
  if (dl){
    try{ await dl.save({filename: fn, data: blob}); toast(msg); return true; }
    catch(e){ if (e && e.code === "declined") return false; toast("Saving failed: " + (e && e.message ? e.message : e), true); return false; }
  }
  if (await localSave(fn, blob)) toast(msg); return true;
}
// outside claude.ai: a phone shares the file (Save to Files, mail, WhatsApp…); a computer downloads it (the desktop app asks where)
async function localSave(fn, blob){
  const phone = matchMedia("(pointer:coarse)").matches && /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  if (phone && navigator.canShare){
    try{ const f = new File([blob], fn, {type: blob.type || "application/octet-stream"});
      if (navigator.canShare({files:[f]})){ await navigator.share({files:[f], title:fn}); return true; } }
    catch(e){ if (e && e.name === "AbortError") return false; }
  }
  const u = URL.createObjectURL(blob), l = document.createElement("a"); l.href = u; l.download = fn; document.body.appendChild(l); l.click(); l.remove(); setTimeout(()=>URL.revokeObjectURL(u), 4000); return true;
}
// everything the tool told the user, saved with the inputs so the advice can be shown later exactly as given
function resultsSnapshot(r){
  if (!r) return null;
  const T = L => L && L.W ? {massKg:Math.round(L.W), forceDaN:Math.round(L.fs), bands:L.n, blocks:(L.blocks||[]).map(b=>({fromM:+b.x0.toFixed(2), faceM:+b.x1.toFixed(2), massKg:Math.round(b.m), forceDaN:Math.round(b.F), mslUse:+b.use.toFixed(3), drop:b.drop || 1})), perFace:L.perFace || 0, mslUse:+(L.use||0).toFixed(3), reverseBands:L.nF || L.nRev || 0, governingLeg:L.leg ? L.leg.name : null} : null;
  const lab = {ok:"OK", nok:"NOT OK", chk:"CHECK", inf:"note", off:"-"};
  return {
    calculator: DATA.meta.calculator, dataVersion: DATA.meta.dataVersion, ruleSet: r.rules.label, msl: r.MSL_FACTOR,
    route: r.legs.map(l=>({leg:l.name, fwd:l.fwd, rear:l.rear, cy:l.cy, czL:l.czL, czT:l.czT})),
    friction: {floor:r.mu, floorSource:r.muSrc, tiers:r.muU, tierPair:r.muUKey, floorCondition:FLOOR_COND[r.sIn.floorcond]},
    application: {wallSurface:r.wallSurf, wallCondition:r.wallCond, temperatureC:r.appTemp, checks:(r.appChecks||[]).map(x=>({status:lab[x.status]||x.status, text:x.txt}))},
    cargo: {units:r.totalQty, massKg:Math.round(r.totalWt), payloadShare:+r.capPct.toFixed(3), frontGapCm:Math.round((r.frontGap||0)*100), drops:r.maxDrop || 1},
    product: r.product ? r.product.name : null, productNote: r.productNote, bottom: T(r.bottom), upper: T(r.upper),
    reverseProduct: TG_REV.name, reverseBands: r.revBands, standardBands: r.stdBands,
    gaps: r.bagRes ? {count:r.bagRes.count || 1, widestCm:Math.round(r.bagRes.d*100), filler:r.bagRes.filler ? r.bagRes.filler.label : (r.bagRes.pick ? `Dunnage bag L${r.bagRes.pick.bg[7]} ${r.bagRes.pick.bg[0]} mm` : null), forceDaN:Math.round(r.bagRes.Fc || 0), ok:!!r.bagRes.ok} : null,
    frontWall: {needDaN:Math.round(r.wallFront.need), capacityDaN:r.wallFront.cap ? Math.round(r.wallFront.cap) : null, ok:r.wallFront.ok, open:!!r.wallFront.open},
    sideWalls: {needDaN:Math.round(r.wallSide.need), capacityDaN:r.wallSide.cap ? Math.round(r.wallSide.cap) : null, ok:r.wallSide.ok},
    tipping: {towardDoors:!!(r.tipL && r.tipL.crit), towardFrontWall:!!(r.tipF && r.tipF.crit), sideways:!!(r.tipT && r.tipT.crit)},
    axleInput: {ctu:r.sIn.ctu, cargoMassKg:Math.round(r.totalWt), cogFromFrontWallM:+r.cog.toFixed(3), loadLengthM:+r.layoutLen.toFixed(3), containerTareKg:r.tare || null},   // for a separate axle-weight tool (later/axle-module)
    weightSplit: r.split, peakLoadPerMetreKg: Math.round(Math.max(0, ...r.bins.map(b=>b.load))), stages: (r.stages||[]).map(s=>({afterDrop:s.after, massKg:Math.round(s.kg), frontHalfShare:+s.front.toFixed(3)})),
    securement: r.methods ? {perDirection: Object.fromEntries(Object.entries(r.methods.chosen.status).map(([d,x])=>[d, {method:x.name, heldBy:x.by, ok:x.hold, auto:x.auto}])), material: r.methods.chosen.mat.map(m=>({item:m.what, qty:m.q, for:m.dir}))} : null,
    checks: checkGroups(r).flatMap(g=>g.items.map(([s,t])=>({group:g.title, status:lab[s]||s, text:t}))),
    warnings: [...r.warnings, ...r.ctuWarn],
    disclaimer: DISCLAIMER
  };
}
async function saveCalcFile(){
  if (!state.customer.trim() || !state.reference.trim()){ toast("Enter a shipper and a reference before saving.", true); return false; }
  const entry = {id:`${state.customer.trim()}|${state.reference.trim()}`.toLowerCase(), customer:state.customer.trim(), reference:state.reference.trim(), date:new Date().toISOString(), state:{...state, tab:undefined}};
  const fn = `CargoSecurement_${entry.customer}_${entry.reference}`.replace(/[^\w-]+/g,"_").slice(0,90) + ".json";
  let config = null, results = null; try{ config = calcConfig(lastResult); results = resultsSnapshot(lastResult); }catch(e){ config = config || null; }
  const blob = new Blob([JSON.stringify({format:"loadlogic-calc", calculator:DATA.meta.calculator, dataVersion:DATA.meta.dataVersion, ...entry, config, results}, null, 1)], {type:"application/json"});
  return await writeFile(fn, blob, `Saved to ${fn}.`);
}
function loadEntry(j){
  migrateState(j.state);
  if (!CTU[j.state.ctu] && j.state.ctu) throw new Error("unknown container type in this file");
  state = {...JSON.parse(JSON.stringify(EMPTY)), ...j.state, customer:j.state.customer || j.customer || "", reference:j.state.reference || j.reference || "", tab:"route"};
  if (!PRODUCT_OPTS[state.product]) state.product = "AUTO";
  toForm(); fromForm(); showTab();
  toast(`Opened ${state.customer || "calculation"}${state.reference ? " – " + state.reference : ""}.`);
}
// calculations that version 2.x kept in this browser stay reachable: Open File lists them next to the file picker
function browserSaves(){ try{ const a = JSON.parse(localStorage.getItem("securement-calculator-saves") || "[]"); return Array.isArray(a) ? a.filter(x=>x && x.state) : []; }catch(e){ return []; } }
function pickEntry(ok, withFile){
  openDialog("Open calculation", `<div class="pick-list">${withFile ? `<button class="btn primary" type="button" data-pick="file">Open a file from this computer…</button>` : ""}${ok.map((x,i)=>`<button class="btn" type="button" data-pick="${i}">${esc(x.customer || "–")} – ${esc(x.reference || "–")}${x.date ? " · " + esc(String(x.date).slice(0,10)) : ""}</button>`).join("")}</div>`);
  $("modal-body").querySelector(".pick-list").onclick = e=>{ const b = e.target.closest("[data-pick]"); if (!b) return; closeInfo();
    if (b.dataset.pick === "file"){ $("import-file").value = ""; $("import-file").click(); return; }
    try{ loadEntry(JSON.parse(JSON.stringify(ok[+b.dataset.pick]))); }catch(err){ toast("Could not open this calculation: " + err.message, true); } };
}
$("import-saved").onclick = ()=>{ const a = browserSaves(); if (a.length){ pickEntry(a.sort((x,y)=>String(y.date || "").localeCompare(String(x.date || ""))), true); return; } $("import-file").value = ""; $("import-file").click(); };
$("import-file").onchange = async ()=>{
  const f = $("import-file").files[0]; if (!f) return;
  readCalcText(await f.text());
};
// a calculation file opened in the desktop app (double-click in Explorer / Finder, or File > Open)
if (window.desktopApp && window.desktopApp.onOpenFile) window.desktopApp.onOpenFile(txt=>readCalcText(txt));
function readCalcText(txt){
  try{
    const j = JSON.parse(txt);
    if (j && j.format === "loadlogic-calc" && j.state){ loadEntry(j); return; }
    // a file made with "Export all" in an earlier version holds several calculations: choose one
    const all = (Array.isArray(j) ? j : j && j.saves) || null;
    if (!Array.isArray(all)) throw new Error("not a Cargo Securement calculation file");
    const ok = all.filter(x=>x && x.state);
    if (!ok.length) throw new Error("no calculation in this file");
    if (ok.length === 1){ loadEntry(ok[0]); return; }
    pickEntry(ok, false);
  }catch(e){ toast("Could not read this file: " + (e && e.message ? e.message : e), true); }
};
$("save-calc").onclick = ()=>{ if (state.customer && state.customer.trim() && state.reference && state.reference.trim()) saveCalcFile(); else openReport("save"); };


const tip = $("tip");
document.addEventListener("pointermove", e=>{
  const t = e.target.closest && e.target.closest("[data-tip]");
  if (!t){ tip.hidden = true; return; }
  tip.innerHTML = t.getAttribute("data-tip"); tip.hidden = false;
  const w = tip.offsetWidth, h = tip.offsetHeight;
  let x = e.clientX + 14, y = e.clientY + 14;
  if (x + w > innerWidth - 8) x = e.clientX - w - 14;
  if (y + h > innerHeight - 8) y = e.clientY - h - 14;
  tip.style.left = x+"px"; tip.style.top = y+"px";
});

let lastResult = null;

/* ---------- longitudinal ---------- */
function bar(label, use, tipTxt){
  return `<div class="row"><span>${label}</span><span class="num">${pct(use)}</span></div>
    <div class="capbar ${use>1?"over":""}" data-tip="${esc(tipTxt)}"><i style="width:${Math.min(100,use*100)}%"></i></div>`;
}
// band-height sketch of one tier: the pallet (or block) with its bands, CoG on the left, heights (from the container floor) on the right
function tierSketch(b, H, ghost){
  const base = b.base || 0, top = b.blockH, ghostH = ghost ? ghost.h : 0;
  const z0 = ghost && ghost.where === "below" ? 0 : base, z1 = ghost && ghost.where === "above" ? top + ghostH : top;
  const S = 150, sc = S/Math.max(1, z1 - z0), y = v => 8 + S - (v - z0)*sc, x0 = 8, w = 62, xr = x0 + w, deck = 4;
  const OR = "#C55A11";
  const pallet = (zA, zB, fill)=>`<rect x="${x0}" y="${y(zB)}" width="${w}" height="${(zB - zA)*sc}" fill="${fill}" stroke="#9A9A9A" stroke-width=".8"/><rect x="${x0}" y="${y(zA) - deck}" width="${w}" height="${deck}" fill="#262626"/>`;
  let g = pallet(base, top, "#FFFFFF");
  if (ghost){ const gy0 = ghost.where === "above" ? top : 0, gy1 = ghost.where === "above" ? top + ghostH : base; g = pallet(gy0, gy1, "#E6E6E6") + g; }
  const bands = b.bands || [b.lower], ticks = new Set();
  for (const [a, c] of bands){ g += `<rect x="${x0}" y="${y(c)}" width="${w}" height="${(c - a)*sc}" fill="#A9C9E8" stroke="#7FA9D3" stroke-width=".6"/>`; ticks.add(Math.round(a)); ticks.add(Math.round(c)); }
  const cg = Math.round(b.cog); ticks.delete(cg);
  for (const t of [...ticks].sort((p,q)=>q-p)) g += `<line x1="${xr}" x2="${xr + 12}" y1="${y(t)}" y2="${y(t)}" stroke="#262626" stroke-width=".8"/><text x="${xr + 15}" y="${y(t) + 3.5}" font-size="10" style="fill:#262626">${t} cm</text>`;
  g += `<line x1="${x0}" x2="${xr + 12}" y1="${y(b.cog)}" y2="${y(b.cog)}" stroke="${OR}" stroke-width="1.2"/><text x="${x0 + w/2}" y="${y(b.cog) - 3}" text-anchor="middle" font-size="9.5" style="fill:${OR}">CoG</text><text x="${xr + 15}" y="${y(b.cog) + 3.5}" font-size="10" style="fill:${OR}">${cg} cm</text>`;
  return `<svg viewBox="0 0 132 ${S + 16}" width="132" role="img" aria-label="Band heights and centre of gravity">${g}</svg>`;
}
// where the bands go: one band (two for a floor-loaded block) at the face of every block; a band holds only the block behind it
// suggested quantity when a product is added: one bulkhead per band of its kind, else 1
function bandText(n, r, L){
  const b = r.FL ? r.bandHeights : (L === r.upper ? r.bandHeightsUpper : r.bandHeights);
  const blocks = L.blocks || [];
  const faces = blocks.length ? blocks.map(x=>x.x1.toFixed(2)).join(" / ") + " m from the front wall" : "the door face";
  const bh = r.bulkhead ? "; against a bulkhead on the face" : "";
  const faceTxt = blocks.length === 1 ? `on the face at ${faces}` : `on ${blocks.length} faces, at ${faces}`;
  const per = L.perFace || 1, perTxt = per > 1 ? (blocks.length > 1 ? `${n} bands, ${per} one above the other ` : `${per} bands one above the other `) : `${n} band${n>1?"s":""} `;
  if (b && b.upper) return `${perTxt}${faceTxt}: ${(b.bands||[b.lower,b.upper]).map((bb,i)=>`band ${i+1} ${Math.round(bb[0])}–${Math.round(bb[1])} cm`).join(", ")} (CoG ${Math.round(b.cog)} cm)${bh}.`;
  if (b) return `${n} band${n>1?"s":""} ${faceTxt}, centred on the CoG at ${Math.round(b.cog)} cm from the floor: lower edge of the band ${Math.round(b.lower[0])} cm above the floor${bh}.`;
  return `${n} band${n>1?"s":""} ${faceTxt}${bh}.`;
}
/* ---------- transversal ---------- */

/* ---------- CTU Code checks ---------- */


/* ---------- basis of calculation ---------- */
function basisRows(r){
  const legName = l=>l.name;
  return [
    ["Transport", [["Route", r.legs.map(legName).join(" + ")], ...r.legs.map(l=>[`${l.name} cx fwd / rear · cy · cz`, `${l.fwd} / ${l.rear} g · ${l.cy} g · ${l.czL} / ${l.czT} g${(l.sf.fwd!==1||l.sf.rear!==1||l.sf.side!==1) ? ` · fs ${l.sf.fwd} / ${l.sf.rear} / ${l.sf.side}` : ""}${l.cyTip ? ` · tipping ${l.cyTip} g sideways` : ""}${l.noFriction ? " · no friction credit" : ""}${l.bs ? " · against breaking strength" : ""} – ${l.rules}`]), ["Multi-leg rule", "worst leg per check (CTU Code Annex 7 §4.4.1)"], ["Source", (r.rules.legs.own ? `${r.rules.label} for ${r.rules.legs.own.map(k=>k.toLowerCase()).join(", ")} legs; ` : "") + "CTU Code 2014 chapter 5 for the other legs"]]],
    ["Calculation basis", [["Rule set", `${r.rules.label} – ${r.rules.jurisdiction}; ${r.rules.status}`], ["Rule set notes", (r.rules.notes||[]).join(" ")], ["CTU Code revision", "References follow the 2014 edition. The 2025 revision (ECE/TRANS/WP.24/2026/8, not yet published) keeps the accelerations, friction factors, MSL table and 15 cm void rule and renumbers them: chapter 5 → chapter 6; chapter 6 → Annex 4; Annex 7 → Annex 10 (MSL table §2.4.2 → §2.5.2, voids §2.3.6 → §2.3.7); Appendices 2, 4, 5 → 10.2, 10.4, 10.5. New: Transport Stability Level (Annex 10 §4.2)."], ["Calculator version", `Cargo Securement ${LL_VERSION}`], ["Data sources", Object.values(DATA.sources).map(x=>`${x.title} (${x.edition})`).join("; ")], ["Band capacity basis", (MSL_OPTS[String(r.MSL_FACTOR)]||"chosen basis")]]],
    ["Friction", [["Friction pair", `${FRICTION[state.friction] ? title(state.friction) : "custom"} · μ ${r.mu} (${r.muSrc})`], ["Floor condition", FLOOR_COND[r.sIn.floorcond]], ["Upper tier", `${title(r.muUKey)} · μ ${r.muU} (between the tiers, CTU Code App. 2)`], ["Dynamic friction", "0.75 × μ (Annex 7 §2.2.2.2)"], ["Source", "CTU Code Annex 7 Appendix 2"]]],
    ["Band capacity", [["MSL basis", `${Math.round(r.MSL_FACTOR*100)} % of the stated breaking strength – ${(MSL_OPTS[String(r.MSL_FACTOR)]||"").split(" – ")[1]||""}`], ...r.caps.map(c=>[`${c.name} (${c.sku})`, `${kg(c.t)} daN → ${kg(c.msl)} daN MSL · ${c.w} cm · ${c.patch} (${c.patchSku})`]), [`${TG_REV.name} (${TG_REV.sku})`, `${kg(TG_REV.t)} daN → ${kg(r.revMsl)} daN MSL · 610 cm one piece`], ["Product choice", r.productNote || "–"], ["Bands per tier", "one band per block face; a band holds only the block behind it"], ["Strips", `${r.stripLen} cm = ${r.adhLen} cm adhesive + ${r.tailLen} cm tail; patch ${PATCH_LEN} cm; tail overlap ${Math.round(r.tailOverlap)} cm; strip set-back from the face ${r.setback} cm`], ["Rule-of-thumb check", `IMCS trial report 2005: one band per 5 t of cargo = ${Math.ceil(r.totalWt/5000)} bands for ${kg(r.totalWt)} kg; this plan uses ${r.stdBands}`], ["Strip set-back", "0 cm – strips bonded up to the load face"], ["Source", "daN and SKU from the Gardian SKU list (Europe, Dec 2026); CTU Code Annex 7 §2.4"]]],
    ["Application", [["Wall surface", r.wallSurf], ["Wall condition", r.wallCond], ["Temperature", r.appTemp == null ? "not stated" : `${r.appTemp} °C (min. ${DATA.application.minApplyC} °C)`], ["Source", DATA.application.source]]],
    ["Boundaries", [["Unit", r.walls.label], ["Front / side / rear", `${r.walls.front} P${r.walls.frontMax ? ` (max ${kg(r.walls.frontMax)} daN)` : ""} / ${r.walls.side} P / ${r.walls.rear} P${r.walls.rearMax ? ` (max ${kg(r.walls.rearMax)} daN)` : ""}`], ["Payload P", `${kg(r.ctu.pay)} kg`], ["Doors", "never counted – the door end is always blocked or banded. The Code itself allows the doors of a plated container as a boundary when the cargo is stowed tight against them (Annex 7 §4.2.5)"], ["Voids", "≤ 15 cm in any direction (Annex 7 §2.3.6)"], ["Dunnage bag", `burst pressure × SF ${(BAGTYPE[r.sIn.bagtype]||BAGTYPE.SINGLE).sf} (Annex 7 App. 4)`]]],
    ["Load distribution", [["Load per metre", "5,000 kg/m"], ["Weight split", "max 60 % in either half (60:50 rule)"], ["Axle loads", "not part of this calculator – check them with the haulier"]]],
  ];
}

/* ---------- PDF report ---------- */
const NAVY=[0,43,85], GOLD=[184,90,0], VIOLET=[184,90,0], GREY=[106,106,106], SOFT=[220,234,244], SOFT2=[217,217,217], RED=[184,90,0], ORANGE=[184,90,0];
// jsPDF's built-in Helvetica is WinAnsi only: map the symbols the page uses to printable equivalents
const PDF_MAP = {"−":"-", "→":"->", "≤":"<=", "≥":">=", "≈":"~", "μ":"mu", "✗":" (no fit)", "–":"-", "—":"-", "’":"'", "·":"·", "½":"1/2"};
const pdfTxt = v => convertText(String(v ?? "")).replace(/[−→≤≥≈μ✗–—’½²³]/g, c=>({"²":"2","³":"3"})[c] ?? PDF_MAP[c] ?? c);
const pdfRows = rows => rows.map(r=>r.map(pdfTxt));
async function pdfReport(){
  const r = lastResult || compute(state);
  if (!r || !r.rows.length){ toast("Complete the data input and add cargo before creating a report.", true); return; }
  if (checksFail(checkGroups(r))){ toast("Report cannot be completed. Please first correct the calculations", true); return; }
  const {jsPDF} = window.jspdf; const doc = new jsPDF({unit:"pt", format:"a4"});
  const newPage = ()=>{ doc.addPage(); y = 50; };
  const PW = 595.28, PH = 841.89, PL = 40, CW = PW - 2*PL; let y = 0;
  const today = new Date().toLocaleDateString("en-GB", {day:"2-digit", month:"short", year:"numeric"});
  const prod = r.product, pf = Math.round(r.MSL_FACTOR*100), C = r.methods && r.methods.chosen, bandsAny = !C || C.bands.any, bandsLong = !C || C.bands.rear || C.bands.fwd;
  const leg = l=>l.name.replace(/^(Road|Rail)$/, m=>m.toLowerCase());
  const tbl = (head, body, opt={})=>{ doc.autoTable({startY:y, head:[head.map(pdfTxt)], body:pdfRows(body), margin:{left:PL, right:PL}, theme:"grid", styles:{font:"helvetica", fontSize:8.5, cellPadding:3.5, lineColor:[217,217,217], lineWidth:0.5, textColor:[32,32,32]}, headStyles:{fillColor:SOFT, textColor:NAVY, fontStyle:"bold"}, alternateRowStyles:{fillColor:[255,255,255]}, rowPageBreak:"avoid", ...opt}); y = doc.lastAutoTable.finalY + 14; };
  const h2 = (t)=>{ if (y > 70) y += 16; if (y > PH - 120) { doc.addPage(); y = 50; } doc.setFont("helvetica","bold").setFontSize(12).setTextColor(...NAVY); doc.text(pdfTxt(t).toUpperCase(), PL, y); doc.setDrawColor(...GOLD).setLineWidth(1).line(PL, y+4, PL+CW, y+4); y += 18; };
  const para = (t, size=8.5, color=GREY)=>{ doc.setFont("helvetica","normal").setFontSize(size).setTextColor(...color); const lines = doc.splitTextToSize(pdfTxt(t), CW); if (y + lines.length*size*1.3 > PH - 60){ doc.addPage(); y = 50; } doc.text(lines, PL, y); y += lines.length*size*1.3 + 6; };
  // header (10 Dec 2026): title, code line, then date / shipper / reference with the values aligned
  doc.setFont("helvetica","bold").setFontSize(20).setTextColor(...NAVY); doc.text("Cargo", PL, 52);
  doc.setTextColor(...GOLD); doc.text("Securement", PL + doc.getTextWidth("Cargo "), 52);
  doc.setTextColor(...NAVY); doc.text("Intelligence", PL + doc.getTextWidth("Cargo Securement "), 52);
  doc.setFont("helvetica","bold").setFontSize(9.5).setTextColor(...NAVY); doc.text("IMO-ILO-UNECE CTU CODE 2014", PL, 68);
  doc.setFont("helvetica","normal").setFontSize(9).setTextColor(32,32,32);
  [["Date", today], ["Shipper", state.customer || "–"], ["Ref.", state.reference || "–"]].forEach(([k, v], i)=>{
    doc.text(k, PL, 90 + i*13); doc.text(":", PL + 46, 90 + i*13); doc.text(pdfTxt(String(v)), PL + 56, 90 + i*13); });
  doc.setDrawColor(...NAVY).setLineWidth(1.2).line(PL, 130, PL+CW, 130);
  y = 150;
  // scenario
  h2("Scenario");
  tbl(["Input","Value"], [
    ["Transport unit", `${state.ctu} · ${r.ctu.L} × ${r.ctu.W} × ${r.ctu.H} m · payload ${kg(r.ctu.pay)} kg`],
    ["Transport type", r.pal.label + (r.PK ? "" : ` (${r.lowerCount} floor positions)`)],
    ["Route", r.legs.map(l=>l.name).join(" + ")],
    ...(COMMODITY[state.commodity] ? [["Commodity", `${state.commodity} · main securement risks: ${COMMODITY[state.commodity].risks.toLowerCase()}`]] : []),
    ["Friction", `μ ${r.mu} (${r.muSrc}) · floor ${FLOOR_COND[r.sIn.floorcond]}${r.upperWt ? ` · between the tiers μ ${r.muU} (${title(r.muUKey)})` : ""}`],
    ["Cargo", `${r.totalQty} ${r.FL ? "units" : "pallets"} · ${kg(r.totalWt)} kg (${pct(r.capPct)} of payload)${r.tare ? ` · VGM ≈ ${kg(r.totalWt + r.tare)} kg` : ""}`],
    ...r.rows.map(x=>[x.id, `${x.qty} × ${x.wt} kg · ${x.h} cm high${r.PK ? ` · ${x.len} × ${x.wid} cm` : ""}${r.pal.key === "MIX" && PALLETS[x.type] ? ` · ${PALLETS[x.type].label}` : ""}${x.stack ? " · stackable" : ""}${state.multidrop ? ` · drop ${x.drop || 1}` : ""}`]),
    ...(state.multidrop && r.maxDrop > 1 ? [["Multi-drop", `${r.maxDrop} drops – last drop at the front wall, drop 1 at the doors; one block and band per drop`]] : []),
    ...(r.frontGap > 0 ? [["Front gap", `${Math.round(r.frontGap*100)} cm between the front wall and the cargo – forward direction held by ${C ? C.status.fwd.by : `${r.revBands} × ${TG_REV.name}`}`]] : []),
    ...(bandsAny ? [["Wall surface / condition", `${r.wallSurf} · ${r.wallCond} · application temperature ${r.appTemp == null ? "not stated" : r.appTemp + " °C"}`]] : []),
    ["Gap filler", (DATA.voidFillers[state.voidfill] || DATA.voidFillers.AIRBAG).label + (state.tiersep ? " · tier separator (plywood) between the tiers" : "")],
    ["Dangerous goods", state.dg], ["Temperature controlled", r.temp], ...(bandsAny ? [["Band strips", `${r.stripLen} cm (${r.adhLen} cm adhesive + ${r.tailLen} cm tail)`], ["Strip set-back", "0 cm – strips bonded up to the load face"]] : []),
  ]);
  // page 2: securement per direction, material, comparison (10 Dec 2026: the checks are not printed – a report is only made when all pass)
  newPage();
  // securement per direction – the user's choice (Compare tab)
  if (C){
    const dn = {fwd:"Forward", rear:"Rearward", side:"Sideways"};
    h2("Securement per direction");
    tbl(["Direction","Method","Held by","Status"], ["fwd","rear","side"].map(d=>{ const x = C.status[d]; return [dn[d], x.name, x.by, x.none ? "NOT CHOSEN" : x.hold ? "OK" : "NOT OK"]; }),
      {didParseCell:d=>{ if (d.section === "body" && d.column.index === 3 && /NOT OK/.test(d.cell.raw)){ d.cell.styles.textColor = RED; d.cell.styles.fontStyle = "bold"; } }});
    h2("Material per load");
    const FM = faceMat(r).map(([w, q, d])=>[w, q, dn[d]]);
    tbl(["Item","Quantity","For"], [...(C.mat.length || FM.length ? [...C.mat.map(m=>[`${m.what}${m.sku ? ` (${m.sku})` : ""}${m.note ? ` – ${m.note}` : ""}`, m.q, String(m.dir || "").split("/").map(d=>dn[d] || d).join(", ")]), ...FM] : [["No securing material – the walls hold every direction", "–", "–"]]), ["Installation time (estimate)", timeWithFace(r, C), ""]]);
    h2("Compared with other methods");
    const mark = d=>{ if (d.section !== "body" || d.column.index < 1 || d.column.index > 3 || !/^[VX]$/.test(d.cell.raw)) return;
      const cx = d.cell.x + d.cell.width/2, cy = d.cell.y + d.cell.height/2; doc.setDrawColor(...GOLD).setLineWidth(1.6);
      if (d.cell.raw === "V"){ doc.line(cx - 4.5, cy, cx - 1.2, cy + 3.5); doc.line(cx - 1.2, cy + 3.5, cx + 5, cy - 4); }
      else { doc.line(cx - 4, cy - 4, cx + 4, cy + 4); doc.line(cx - 4, cy + 4, cx + 4, cy - 4); } };
    tbl(["Method","Forward","Rearward","Sideways","Material per load","Installation time"], r.methods.rows.map(m=>[m.name + (m.id === "adhesive" ? " (lead)" : ""),
      ...["fwd","rear","side"].map(d=>m.dirs ? (m.dirs[d].hold ? "V" : "X") : "–"),
      m.available ? ((m.cmpMat || []).filter(x=>!/^buckles/.test(x.what)).map(x=>`${x.q} × ${x.what.replace(/ \((2 × .*|610 cm.*)\)$/, "")}`).join("; ") || "no material") : "not used in this unit", m.available ? (m.time || "–") : "–"]),
      {columnStyles:{1:{halign:"center", cellWidth:52}, 2:{halign:"center", cellWidth:52}, 3:{halign:"center", cellWidth:52}, 4:{cellWidth:170}},
       didParseCell:d=>{ if (d.section === "body" && d.column.index >= 1 && d.column.index <= 3 && /^[VX]$/.test(d.cell.raw)) d.cell.styles.textColor = [255,255,255]; }, didDrawCell:mark});
    para("Material and estimated installation time per method for the same load; gap filling across the width is the same for every method and not counted. No prices are kept in the calculator.", 7.5, GREY);
    for (const id of new Set(Object.values(C.dir))){
      if (!id || id === "adhesive") continue;
      const row = r.methods.rows.find(x=>x.id === id), T = methodPdfTables(r, row, C.byMethod[id] || []);
      h2(row.name + " – design");
      for (const [hd, body] of T.tables) tbl(hd, body);
      for (const n of (row.notes || [])) para("• " + n, 8, GREY);
      if (T.basis) para(T.basis, 7.5, GREY);
    }
  }
  // page 3 (10 Dec 2026): "Cargo securement" as on the Securement tab – the TY-GARD result and the transversal securing together
  newPage();
  h2("Cargo securement");
  if (prod && bandsLong){
    doc.setFont("helvetica","bold").setFontSize(20).setTextColor(...NAVY); doc.text(prod.name, PL, y+6);
    doc.setFont("helvetica","normal").setFontSize(9).setTextColor(...GREY);
    const tg = L=> L.W===0 ? "–" : `${L.n} × ${prod.name}${L.rev ? ` + ${L.nRev} × ${TG_REV.name}` : ""}`;
    { const sub = doc.splitTextToSize(pdfTxt(`Bottom stack ${tg(r.bottom)} · upper stack ${tg(r.upper)} · ${r.productNote}`), CW); doc.text(sub, PL, y+22); y += 36 + (sub.length-1)*11; }
    tbl(["Tier","Weight","Governing leg","F rearward","Friction","F required","Bands","MSL used (heaviest block)","Band positions"], (r.FL ? [r.bottom] : [r.bottom, r.upper]).map((L,i)=>L.W ? [r.FL ? "Cargo block" : i?"Upper":"Bottom", `${kg(L.W)} kg`, leg(L.leg), `${kg(L.rear)} daN`, `− ${kg(L.fric)} daN`, `${kg(L.fs)} daN`, `${L.n} × ${kg(prod.msl)} daN`, pct(L.use), bandText(L.n, r, L)] : [i?"Upper":"Bottom","–","–","–","–","–","–","–","–"]));
    const blk = (r.FL ? [r.bottom] : [r.bottom, r.upper]).flatMap((L,i)=>(L.blocks||[]).map((b,k)=>[r.FL ? "Cargo" : i ? "Upper" : "Bottom", k+1, `${b.x0.toFixed(2)} – ${b.x1.toFixed(2)} m`, b.rows, `${kg(b.m)} kg`, `${kg(b.F)} daN`, pct(b.use), `${Math.round(b.depth*100)} cm ${b.adhOK ? "OK" : "< " + r.adhLen + " cm"}`]));
    if (blk.length) tbl(["Tier","Block","From – face","Rows","Mass","F rearward","MSL used","Depth for adhesive run"], blk);
    para(`Direct securing toward the doors (Annex 7 §4.1.3): F = m·g·(cx − 0.75·μ·cz) on the worst leg; band MSL = ${pf} % of the stated breaking strength (${kg(prod.t)} daN per ${prod.name} band). A band sits at a block face and holds only the block behind it. Strips ${r.stripLen} cm (${r.adhLen} cm adhesive + ${r.tailLen} cm tail): tail overlap on the ${Math.round(r.ctu.W*100)} cm face ${Math.round(r.tailOverlap)} cm against a ${PATCH_LEN} cm patch${r.overlapOK ? "" : " – NOT sufficient"}. ${r.wallFront.ok ? "The forward direction is taken by the front wall." : `Front wall overloaded: forward direction secured with ${r.bottom.nF} × ${TG_REV.name} (bottom)${r.upper.W ? ` and ${r.upper.nF} × (upper)` : ""} at ${kg(r.revMsl)} daN MSL.`}${r.revCheck.filter(x=>!x.ok).map(x=>` REVERSE on the ${x.tier} tier not feasible: ${Math.round(x.free)} cm free wall, ${REV_FREE_WALL} cm needed.`).join("")}`);
  }
  // transversal securing (same page)
  y += 12; if (y > PH - 200){ newPage(); }
  doc.setFont("helvetica","bold").setFontSize(10).setTextColor(...NAVY); doc.text("TRANSVERSAL SECURING AND CTU CODE CHECKS", PL, y); y += 8;
  const b = r.bagRes, vT = Math.round(r.voidT*100), vL = Math.round(Math.max(0,r.voidL)*100);
  tbl(["Check","Result","Status"], [
    ["Void across the width", `${vT} cm`, vT <= 15 ? "OK ≤ 15 cm" : b && b.ok ? `OK – ${b.filler ? "filled" : "airbag"}` : "fill"],
    ["Space at the doors", `${Math.round(r.doorGap*100)} cm – held by ${C ? C.status.rear.by : "the bands"}`, "–"],
    ["Gap fillers", b && b.filler ? `${b.count || 1} gaps over 15 cm – ${b.filler.label}` : b ? (b.pick ? `${b.count || 1} × ${b.pick.bg[8]} (Level ${b.pick.bg[7]}) ${b.pick.bg[0]} mm, one per gap over 15 cm · worst F ${kg(b.Fc)} daN of ${kg(b.pick.F)} daN` : "no dunnage bag fits") : "not required", b ? (b.ok ? "OK" : "NOK") : "OK"],
    ["Front wall", r.wallFront.open ? `cargo ${Math.round(r.frontGap*100)} cm from the front wall – forward ${kg(r.wallFront.need)} daN held by ${C ? C.status.fwd.by : `${r.revBands} × ${TG_REV.name}`}` : r.wallFront.unrated ? `${kg(r.wallFront.need)} daN – wall not rated` : `${kg(r.wallFront.need)} daN of ${kg(r.wallFront.cap)} daN (${leg(r.wallFront.leg)})`, r.wallFront.unrated ? "check" : r.wallFront.ok ? "OK" : "NOK"],
    ["Side walls", r.wallSide.unrated ? `${kg(r.wallSide.need)} daN – wall not rated` : `${kg(r.wallSide.need)} daN of ${kg(r.wallSide.cap)} daN (${leg(r.wallSide.leg)})`, r.wallSide.unrated ? "check" : r.wallSide.ok ? "OK" : "NOK"],
    ["Tipping toward the doors", r.tipL ? `${Math.round(r.tipL.h*100)} cm on ${Math.round(r.tipL.base*100)} cm base` : "–", r.tipL && r.tipL.crit ? (bandsLong ? "risk – band above CoG" : "risk – secure above the CoG") : "stable"],
    ["Tipping toward the front wall", r.tipF ? `${Math.round(r.tipF.h*100)} cm on ${Math.round(r.tipF.base*100)} cm base` : "–", r.tipF && r.tipF.crit ? "risk – tight stow at the front wall" : "stable"],
    ["Tipping sideways", r.tipT ? `${Math.round(r.tipT.h*100)} cm on ${Math.round(r.tipT.base*100)} cm base` : "–", r.tipT && r.tipT.crit ? "risk – tight stow" : "stable"],
  ]);
  para(`Footnote – inclination test (Annex 7 App. 5): ${r.angles.map(a=>`${a.leg.name} ${a.long.toFixed(1)}° lengthwise / ${a.trans.toFixed(1)}° sideways`).join("; ")}.`, 7.5, GREY);
  if (prod && !C){
    h2("Material per load");
    tbl(["Item","Quantity"], [
      [`${prod.name} (2 × ${r.stripLen} cm strips + patch)`, r.stdBands],
      ...(r.revBands ? [[`${TG_REV.name} (610 cm, no patch)`, r.revBands]] : []),
      ["Band material", `${((2*r.stripLen*r.stdBands + TG_REV.len*r.revBands)/100).toFixed(1)} m`],
      ...(r.bagRes && r.bagRes.pick ? [[fillLabel(r), r.bagRes.count || 1]] : []), ...faceMat(r).map(([w, q])=>[w, q])]);
  }
  // load plan (10 Dec 2026): the load and securement diagram of the Load Plan tab, in its own colours; no side or top views
  if (r.plan.length){
    newPage();   // page 4: load diagram and key
    const key = ldKey(r);
    const svg = `<svg viewBox="340 66 870 650" style="font-family:Arial,Helvetica,sans-serif"><rect x="340" y="66" width="870" height="650" fill="#fff"/>${ldDrawing(r, false, null, key)}</svg>`;
    const png = await svgToPng(svg, 1800);
    if (png){
      const iw = CW, ih = iw*png.h/png.w; if (y + ih + 90 > PH - 60){ doc.addPage(); y = 50; }
      h2("Load plan");
      try{ doc.addImage(png.data, "PNG", PL, y, iw, ih, undefined, "FAST"); y += ih + 8; }catch(e){}
    } else h2("Load plan");
    if (key.length) tbl(["#","Key","Qty"], key.map(([lab, q], i)=>[i+1, lab, q != null ? `× ${q}` : ""]), {columnStyles:{0:{cellWidth:22}, 2:{cellWidth:50}}});
    if (r.rearrangeNote) para(r.rearrangeNote);
  }
  // last pages: basis of calculation and disclaimer
  newPage();
  h2("Basis of calculation");
  tbl(["Topic","Item","Value"], basisRows(r).filter(([h])=>bandsAny || !/^Band|^Application/.test(h)).flatMap(([h, rows])=>rows.map(([k,v])=>[h, k, v])), {columnStyles:{0:{cellWidth:90}, 1:{cellWidth:130}}});
  h2("Disclaimer");
  para(DISCLAIMER, 8, GREY);
  // footer on every page
  const n = doc.getNumberOfPages();
  for (let i=1;i<=n;i++){ doc.setPage(i);
    doc.setDrawColor(...SOFT2).setLineWidth(0.6).line(PL, PH-46, PL+CW, PH-46);
    doc.setFont("helvetica","normal").setFontSize(7.5).setTextColor(...GREY);
    doc.text("Cargo Securement", PL, PH-22);
    doc.text(`Cargo Securement ${DATA.meta.calculator} · ${RS(state).short} · MSL ${Math.round((+state.msl||1)*100)} % · ${today} · page ${i} of ${n}`, PW-PL, PH-22, {align:"right"}); }
  const fn = `Cargo_Securement_${(state.customer||"calculation").replace(/[^\w-]+/g,"_")}_${new Date().toISOString().slice(0,10)}.pdf`;
  // claude.ai artifacts hand files to the viewer through the "downloads" capability (the viewer confirms the save);
  // outside that host, fall back to the browser download
  const dl = window.claude && window.claude.use ? await window.claude.use("downloads") : null;
  if (dl){
    try{ await dl.save({filename: fn, data: doc.output("blob")}); toast("PDF report saved."); }
    catch(e){ if (e && e.code === "declined") return; throw new Error(e && e.message ? e.message : String(e)); }
  } else if (await localSave(fn, doc.output("blob"))) toast("PDF report saved.");
}

// design tables of a chosen non-band method for the PDF report
function methodPdfTables(r, row, dirs = ["fwd","rear","side"]){
  const d = row.design, T = [], has = x => dirs.includes(x), dn = {fwd:"Forward", rear:"Rearward", side:"Sideways"}, tier = t => t === "all" ? "Whole load" : t === "upper" ? "Upper tier" : "Bottom tier";
  if (row.id === "blocking"){
    const sol = f => { const o = f.sol; return o.kind === "wall" ? (o.ok ? "Front wall" : "Front wall too weak") : o.kind === "fenceDirect" ? "Against the door-end fence" : o.kind === "corrugation" ? `${o.n} battens ${o.section} in the corrugations (${kg(o.cap)} daN)` : o.ok ? `${o.n} shores ${o.section}, ${Math.round(o.len*100)} cm, to the ${o.to}` : `No shore: ${o.note}`; };
    T.push([["Direction","Face","Force","Gap","Solution","Status"], [...d.faces.filter(f=>has(f.dir)).map(f=>[dn[f.dir], tier(f.tier), `${kg(f.F)} daN`, `${Math.round(f.gap*100)} cm`, sol(f), f.sol.ok ? "OK" : "NOT OK"]),
      ...(has("rear") ? [["Rearward", "Door end", `${kg(d.fence.F)} daN`, "–", `Fence of ${d.fence.n} battens ${d.fence.section} in the corner-post slots, ${kg(d.fence.cap)} daN`, d.fence.ok ? "OK" : "NOT OK"]] : []),
      ...(has("side") ? [["Sideways", "Whole load", `${kg(d.need.side.F)} daN`, "–", d.side.by, d.side.hold ? "OK" : "NOT OK"]] : [])]]);
    const tm = d.mat.filter(m=>has(m.dir)), vol = tm.reduce((a,m)=>{ const q = /(\d+(?:\.\d+)?) × (\d+)/.exec(m.what); return a + (q ? m.q*(+q[1])*(+q[2])/1e4*m.len : 0); }, 0);
    if (tm.length) T.push([["Timber","Quantity","Length each"], [...tm.map(m=>[m.what, m.q, `${m.len.toFixed(2)} m`]), ["Total timber", `${vol.toFixed(2)} m³`, ""]]]);
    return {tables:T, basis:`Timber quality: ${DATA.timber.qualities[d.quality].label.toLowerCase()}. Batten fence F = n·w²·h/(28·L) kN (CTU Code 2025 App. 10.4 eq. 9); battens in the corrugations about 750 daN at the floor, 500 daN higher up; shores: section × compression across the grain, length ≤ ${DATA.timber.shoreRatio} × thickness.`};
  }
  if (row.id === "topover"){
    T.push([["Direction","Held by","Lashings needed","Sliding","Tipping","Governing leg"], ["fwd","rear","side"].filter(has).map(k=>{ const x = d.dirs[k], n = d.need[k]; return [dn[k], x.held ? x.by : "top-over lashings", x.held ? "–" : isFinite(n.n) ? Math.ceil(n.n - 1e-9) : "μ = 0", x.held ? "–" : isFinite(n.slide) ? n.slide.toFixed(1) : "–", x.held ? "–" : n.tip ? n.tip.toFixed(1) : "none", x.held ? "–" : (n.leg || "no sliding")]; })]);
    T.push([["Item","Value"], [["Straps", `LC ${kg(d.LC)} daN, STF ${d.STF} daN, angle ${d.angle}°`], ["Lashings used", `${isFinite(d.n) ? d.n : "–"} (floor-point pairs along the cargo: ${d.avail})`]]]);
    return {tables:T, basis:"Road: EN 12195-1 eq. 10; rail and sea: CTU Code Quick Lashing Guide (μ·1.8·STF·sin 75° per lashing)."};
  }
  T.push([["Direction","Face","Force after friction","Lashings","Capacity","Tipping (daN·m)","Status"], [...d.faces.filter(f=>has(f.dir)).map(f=>[dn[f.dir], `${tier(f.tier)} at ${f.x.toFixed(2)} m`, `${kg(f.F)} daN (${f.leg || "–"})`, f.n, `${kg(f.cap)} daN`, f.tip && f.tip.M > 0 ? `${kg(f.tip.M)} of ${kg(f.tip.R)}` : "no risk", f.ok ? "OK" : "NOT OK"]),
    ...(has("side") ? [["Sideways", "Whole load", d.side.F ? `${kg(d.side.F)} daN` : "–", d.side.pairs ? `${d.side.pairs} pairs` : "–", d.side.by, "", d.side.hold ? "OK" : "NOT OK"]] : [])]]);
  if (d.R && d.R.per) T.push([["Lashing points","Value"], [["Per side", `${d.R.per}${d.R.top ? " at the floor and " + d.R.per + " under the roof" : ""}`], ["Positions from the front wall", d.R.xs.map(x=>x.toFixed(2)).join(" · ") + " m"], ["Rating", `${kg(d.R.bottom)} daN${d.R.top ? ` bottom, ${kg(d.R.top)} daN top` : ""}${d.R.user ? " (entered)" : ""}`]]]);
  return {tables:T, basis: d.kind === "cord" ? `Cord strap ${kg(d.strength)} daN system strength, MSL ${kg(d.msl)} daN; one strap across a face holds 2 · min(MSL, point MSL) · cos β.` : `Strap LC ${kg(d.LC)} daN; one spring lashing holds 2 · min(LC, point MSL) · (cos 45° + 0.75 · μ · sin 45°), at most ${DATA.lashing.maxSpringsPerFace} per face (EN 12195-1 eq. 35).`};
}
// SVG → PNG for the PDF (the drawing uses no external fonts or images, so it rasterises in a canvas)
function svgToPng(svg, widthPx){
  if (IMP()) svg = svg.replace(/>([^<>]+)</g, (m,t)=>">" + convertText(t) + "<");
  // a rasterised SVG does not see the page's CSS: resolve the colour tokens and the text classes first
  const cs = getComputedStyle(document.documentElement);
  svg = svg.replace(/var\(--([a-z0-9-]+)\)/g, (m, n)=>cs.getPropertyValue("--" + n).trim() || "#002B55")
           .replace(/class="muted[^"]*"/g, 'fill="#6B6B70"').replace(/<text /g, '<text font-family="Arial, Helvetica, sans-serif" ');
  return new Promise(res=>{
    try{
      const m = svg.match(/viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/); if (!m) return res(null);
      const vw = +m[3], vh = +m[4], w = widthPx, h = Math.round(widthPx*vh/vw);
      const src = svg.replace("<svg ", `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" `).replace(/width="100%"/, "");
      const img = new Image(), url = URL.createObjectURL(new Blob([src], {type:"image/svg+xml;charset=utf-8"}));
      img.onload = ()=>{ try{ const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0,0,w,h); g.drawImage(img, 0, 0, w, h); res({data:c.toDataURL("image/png"), w, h}); }catch(e){ res(null); } URL.revokeObjectURL(url); };
      img.onerror = ()=>{ URL.revokeObjectURL(url); res(null); };
      img.src = url;
    }catch(e){ res(null); }
  });
}
// the PDF libraries load from cdnjs; if that failed (blocked network, slow load) try once more before giving up
function loadScript(src){ return new Promise((res, rej)=>{ const el = document.createElement("script"); el.src = src; el.onload = res; el.onerror = ()=>rej(new Error("could not load " + src)); document.head.appendChild(el); }); }
async function ensurePdfLibs(){
  if (!window.jspdf) await loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
  if (!window.jspdf) throw new Error("the jsPDF library did not load (network blocked?)");
  if (!window.jspdf.jsPDF.API.autoTable) await loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js");
  if (!window.jspdf.jsPDF.API.autoTable) throw new Error("the jsPDF-AutoTable plugin did not load");
}
async function buildPdf(){
  const b = $("dl-pdf"); b.disabled = true; b.textContent = "Building PDF…";
  try{ await ensurePdfLibs(); await pdfReport(); }
  catch(e){ console.error(e); toast("Could not build the PDF: " + e.message, true); }
  finally{ b.disabled = false; b.textContent = "PDF report"; }
}
$("dl-pdf").onclick = ()=>{
  if (!inputComplete(state) || !state.rows.some(r=>r.qty>0 && r.wt>0)){ toast("Complete the data input and add cargo before creating a report.", true); return; }
  { const r = lastResult || compute(state);   // 10 Dec 2026: no report while a check is NOT OK
    if (r && checksFail(checkGroups(r))){ openDialog("Report", `<div class="rform"><p style="margin:0">Report cannot be completed. Please first correct the calculations</p><div class="actions"><button class="btn primary" type="button" id="dlg-yes">OK</button></div></div>`); $("dlg-yes").onclick = closeInfo; $("dlg-yes").focus(); return; } }
  openReport("pdf");
};


const PLAN_COL = { band:"#002B55", rev:"#2879B2", bag:"#FAFAFA", bulk:"#07568C", patch:"#B85A00" };

/* ---------- drawing of the chosen timber and straps (load plan, 3D views, diagram) ----------
   One list of primitives in calculator coordinates – x from the front wall (m), y across the unit (m), z height (cm) –
   that every view projects in its own way. Schematic: positions follow the design, sizes are drawn to scale where known. */
const SEC_COL = { wood:"#AC8750", woodTop:"#E2C08F", woodDoor:"#C59E68", strap:"#FF6F00", strapTop:"#FFA040", strapSide:"#C75300", cord:"#FF6F00", cordEdge:"#C75300" };   // straps and cord straps bright orange (8 Dec 2026)
const SEC_KIND = what => /^timber struts/.test(what) ? "strut" : /corner-post/.test(what) ? "fence" : /corrugation/.test(what) ? "corr" : /^shores/.test(what) ? "shore" : /cross-beam/.test(what) ? "beam"
  : /top-over/.test(what) ? "topover" : /spring/.test(what) ? "spring" : /half-loop/.test(what) ? "halfloop" : /^cord straps/.test(what) ? "cord" : /^buckles/.test(what) ? "buckle" : "mat";
function secGeometry(r){
  const C = r && r.methods && r.methods.chosen, G = [];
  if (!C || !r.plan.length) return G;
  const W = r.ctu.W, Lc = r.ctu.L, Hcm = r.ctu.H*100, hb = r.lowerH || r.blockH || 0, hu = r.upperH || 0;
  const zr = t => t === "upper" ? [hb, hb + hu] : t === "all" ? [0, hb + hu] : [0, hb];
  const stackTop = x => Math.max(10, ...r.plan.filter(p=>p.x <= x + 1e-6 && p.x + p.l >= x - 1e-6).map(p=>(r.PK ? (p.st || []) : [p.lower, ...(p.upper ? [p.upper] : [])]).reduce((a, u)=>a + (+u.h || 0), 0)));
  const box = (cls, kind, x0, x1, y0, y1, z0, z1) => G.push({type:"box", cls, kind, x0:Math.min(x0, x1), x1:Math.max(x0, x1), y0, y1, z0, z1});
  const leg = (cls, kind, p, q) => G.push({type:"leg", cls, kind, p, q});
  const row = id => r.methods.rows.find(x=>x.id === id);
  const uses = (id, d) => C.dir[d] === id;
  // ---- timber
  const B = row("blocking"), bd = B && B.design;
  if (bd && ["fwd","rear"].some(d=>uses("blocking", d))){
    for (const f of bd.faces){
      if (!uses("blocking", f.dir)) continue;
      const o = f.sol, [z0, z1] = zr(f.tier), x = f.dir === "rear" ? Lc - f.gap : f.gap;   // face position from the front wall
      if (o.kind === "corrugation"){
        const t = DATA.timber.corrugation.w/100, h = DATA.timber.corrugation.h, n = o.n;
        for (let i = 0; i < n; i++){ const zb = z0 + (i + 0.5)*(z1 - z0)/n - h/2; box("wood", "corr", f.dir === "rear" ? x : x - t, f.dir === "rear" ? x + t : x, 0, W, zb, zb + h); }
      }
      if (o.kind === "shores" && o.ok){
        const t = o.t/100, zc = f.tipRisk ? z0 + (z1 - z0)*0.67 : (z0 + z1)/2, xb = f.dir === "rear" ? x : x - t;   // cross-beam on the face, above the CoG when the stacks could tip
        box("wood", "beam", xb, xb + t, 0, W, zc - o.t/2, zc + o.t/2);
        const xs0 = f.dir === "rear" ? x + t : 0, xs1 = f.dir === "rear" ? Lc - (bd.fence.n ? (TIMBER_W(bd.fence) + 0.01) : 0) : x - t;
        for (let i = 0; i < o.n; i++){ const yc = W*(i + 1)/(o.n + 1); box("wood", "shore", xs0, xs1, yc - t/2, yc + t/2, zc - o.t/2, zc + o.t/2); }
        if (f.topSet){ const zt = z0 + (z1 - z0)*0.85; box("wood", "beam", xb, xb + t, 0, W, zt - o.t/2, zt + o.t/2);
          for (let i = 0; i < o.n; i++){ const yc = W*(i + 1)/(o.n + 1); box("wood", "shore", xs0, xs1, yc - t/2, yc + t/2, zt - o.t/2, zt + o.t/2); } }
      }
    }
    if (uses("blocking", "rear") && bd.fence && bd.fence.n){
      const F = bd.fence, b = DATA.timber.fenceBattens.find(x=>x.key === F.key) || DATA.timber.fenceBattens[0], t = b.w/100, Hf = Math.max(hb, ...bd.faces.filter(f=>f.dir === "rear").map(f=>zr(f.tier)[1]));
      for (let i = 0; i < F.n; i++){ const zb = (i + 0.5)*Hf/F.n - b.h/2; box("wood", "fence", Lc - t - 0.005, Lc - 0.005, 0, W, Math.max(0, zb), Math.max(0, zb) + b.h); }
    }
  }
  // ---- top-over straps: across the top and down both sides, spread along the cargo
  const T = row("topover"), td = T && T.design;
  if (td && ["fwd","rear","side"].some(d=>uses("topover", d) && !td.dirs[d].held)){
    const mat = methodMaterialUI(T, ["fwd","rear","side"].filter(d=>uses("topover", d)))[0], n = mat ? mat.q : 0, x0 = td.g.bx0, x1 = Math.min(td.g.bx1, Lc);
    for (let i = 0; i < n; i++){ const x = x0 + (x1 - x0)*(i + 0.5)/n, zt = stackTop(x);
      box("strap", "topover", x - 0.035, x + 0.035, -0.004, W + 0.004, zt, zt + 2.5);
      box("strap", "topover", x - 0.035, x + 0.035, -0.014, -0.004, 0, zt + 2.5);
      box("strap", "topover", x - 0.035, x + 0.035, W + 0.004, W + 0.014, 0, zt + 2.5); }
  }
  // ---- springs and cord straps: across the load face, the legs to the lashing points ahead of it
  for (const id of ["direct", "cord"]){
    const R0 = row(id), d = R0 && R0.design; if (!d || !["fwd","rear"].some(x=>uses(id, x))) continue;
    const R = d.R, cls = id === "cord" ? "cord" : "strap", kind = id === "cord" ? "cord" : "spring";
    for (const f of d.faces){
      if (!uses(id, f.dir) || !f.n) continue;
      const [z0, z1] = zr(f.tier), x = Math.min(f.x, Lc), ahead = R ? R.xs.filter(v=>f.dir === "rear" ? v <= x + 1e-6 : v >= x - 1e-6).sort((a, b)=>f.dir === "rear" ? b - a : a - b) : [];
      const th = 0.012, xa = f.dir === "rear" ? x : x - th;
      for (let i = 0; i < f.n; i++){
        const top = f.tier === "upper" ? i < f.top : i >= (f.ringsNear || 0);            // which rail this lashing is tied to
        const zc = z0 + (z1 - z0)*strapHeight(id === "cord", i, f.n, (z1 - z0) >= DATA.timber.tall.unitCm), wz = 7;
        box(cls, kind, xa, xa + th, -0.004, W + 0.004, zc - wz/2, zc + wz/2);
        const k = id === "cord" ? (i % Math.max(1, f.ringsNear || 1)) : i, xr = ahead[Math.min(k, ahead.length - 1)] ?? (f.dir === "rear" ? x - 1.2 : x + 1.2);
        const zrng = top ? Hcm - 25 : 8;
        for (const y of [0.01, W - 0.01]) leg(cls, kind, [x, y, zc], [xr, y, zrng]);
        G.push({type:"ring", x:xr, y:0.01, z:zrng}, {type:"ring", x:xr, y:W - 0.01, z:zrng});
      }
    }
  }
  // tall units: struts at the top across the gap to the side wall, fore and aft on the unit
  const tl = r.methods.tall, sideBy = C.dir.side && (row(C.dir.side).dirs || {}).side;
  if (tl && tl.struts.length && sideBy && /struts at the top/.test(sideBy.by))
    for (const g of tl.struts) for (const xf of [0.2, 0.8]){ const x = g.x0 + (g.x1 - g.x0)*xf; box("wood", "strut", x - 0.05, x + 0.05, g.y0, g.y1, g.z - 5, g.z + 5); }
  return G;
}
const TIMBER_W = F => ((DATA.timber.fenceBattens.find(x=>x.key === F.key) || DATA.timber.fenceBattens[0]).w)/100;
// the material of one chosen method for some directions (the engine's own list, read through the row's design)
function methodMaterialUI(row, dirs){
  const d = row.design; if (!d) return [];
  if (row.id === "topover"){
    const need = dirs.filter(x=>!d.dirs[x].held).map(x=>d.need[x] ? d.need[x].n : 0); if (!need.length) return [];
    const n = Math.max(...need), W = d.g.Wb + d.g.Wu, q = isFinite(n) ? Math.max(Math.ceil(n - 1e-9), Math.ceil(W/1000/DATA.lashing.topOverPerTonnes), 1) : 0;
    return q ? [{q}] : [];
  }
  return (d.mat || []).filter(m=>dirs.includes(m.dir));
}
// side view (projection on x–z) and top view (x–y) of the primitives
function secSide(r, X, Yh, keyNo){
  let s = "", done = new Set();
  for (const g of secGeometry(r)){
    if (g.type === "box"){
      if (g.cls === "strap" && g.kind === "topover" && (g.y0 < 0 || g.y1 > r.ctu.W)) continue;          // the side runs: one line is enough
      const x0 = X(g.x0), x1 = X(g.x1), yt = Yh(g.z1), yb = Yh(g.z0), w = Math.max(2.5, x1 - x0), h = Math.max(2.5, yb - yt);
      const fill = g.cls === "wood" ? SEC_COL.wood : SEC_COL.strap, st = g.cls === "cord" ? SEC_COL.cordEdge : g.cls === "wood" ? "#7A5A30" : SEC_COL.strapSide;
      s += `<rect x="${(x0 + x1)/2 - w/2}" y="${(yt + yb)/2 - h/2}" width="${w}" height="${h}" fill="${fill}" stroke="${st}" stroke-width=".7"/>`;
      const no = keyNo(g.kind); if (no && !done.has(g.kind)){ done.add(g.kind); s += keyBadge(x1, (yt + yb)/2, no, st, "door"); }
    } else if (g.type === "leg" && g.p[1] > r.ctu.W/2){
      s += `<line x1="${X(g.p[0])}" y1="${Yh(g.p[2])}" x2="${X(g.q[0])}" y2="${Yh(g.q[2])}" stroke="${SEC_COL.strap}" stroke-width="3"/>`;
    } else if (g.type === "ring" && g.y > r.ctu.W/2) s += `<circle cx="${X(g.x)}" cy="${Yh(g.z)}" r="2.6" fill="#002B55"/>`;
  }
  return s;
}
function secTop(r, X, Y, mode, keyNo){
  let s = "", done = new Set(); const hb = r.lowerH || r.blockH || 0;
  for (const g of secGeometry(r)){
    const zTop = g.type === "box" ? g.z1 : g.type === "leg" ? Math.max(g.p[2], g.q[2]) : g.z;
    const upperItem = g.type === "box" ? g.z0 >= hb - 1 : g.type === "leg" ? g.p[2] >= hb : g.z >= hb;
    if (mode === "bottom" && upperItem && r.upper.W) continue;
    if (mode === "upper" && !upperItem) continue;
    if (g.type === "box"){
      if (g.cls === "strap" && g.kind === "topover" && (g.y0 < 0 || g.y1 > r.ctu.W)) continue;
      const x0 = X(g.x0), x1 = X(g.x1), y0 = Y(Math.max(0, g.y0)), y1 = Y(Math.min(r.ctu.W, g.y1)), w = Math.max(2.5, x1 - x0), h = Math.max(2.5, y1 - y0);
      const fill = g.cls === "wood" ? SEC_COL.wood : SEC_COL.strap, st = g.cls === "cord" ? SEC_COL.cordEdge : g.cls === "wood" ? "#7A5A30" : SEC_COL.strapSide;
      s += `<rect x="${(x0 + x1)/2 - w/2}" y="${y0}" width="${w}" height="${h}" fill="${fill}" stroke="${st}" stroke-width=".7" opacity=".95"/>`;
      const no = keyNo(g.kind); if (no && !done.has(g.kind)){ done.add(g.kind); s += keyBadge(x1, (y0 + y1)/2, no, st, "door"); }
    } else if (g.type === "leg"){
      s += `<line x1="${X(g.p[0])}" y1="${Y(g.p[1])}" x2="${X(g.q[0])}" y2="${Y(g.q[1])}" stroke="${SEC_COL.strap}" stroke-width="3"/>`;
    } else if (g.type === "ring") s += `<circle cx="${X(g.x)}" cy="${Y(g.y)}" r="2.6" fill="#002B55"/>`;
  }
  return s;
}

// the band heights to draw: the calculated ones, plus a band at the top of a tall unit's face (tall-unit rule)
function bandsToDraw(r, bh, tierH){
  const list = bh ? (bh.bands && bh.bands.length ? bh.bands : [bh.lower]).filter(Boolean).map(b=>b.slice()) : [];
  const tl = r.methods && r.methods.tall, T = DATA.timber.tall;
  if (tl && tl.topBands && list.length && tierH >= T.unitCm && Math.max(...list.map(b=>b[1])) < T.topShare*tierH){
    const w = (list[0][1] - list[0][0]) || 60, top = Math.min(tierH - 5, tierH*0.9); list.push([top - w, top]); }
  return list;
}
function planKeyRows(r){
  if (!r) return [];
  const rows = [], C = r.methods && r.methods.chosen;
  if (r.product && (!C || C.bands.rear)) rows.push({kind:"band", label:`${r.product.name} barrier`, qty:`× ${r.stdBands}`, col:PLAN_COL.band});
  if (r.product && r.revBands && (!C || C.bands.fwd)) rows.push({kind:"rev", label:`${TG_REV.name} barrier`, qty:`× ${r.revBands}`, col:PLAN_COL.rev});
  if (C) for (const m of C.mat) if (m.method !== "gap filling" && !/^TY-GARD|^TY-PATCH/.test(m.what)){ const k = SEC_KIND(m.what);
    rows.push({kind:k, label:m.what, qty:`× ${m.q}`, col: /fence|corr|shore|beam|strut/.test(k) ? SEC_COL.wood : SEC_COL.strap}); }
  if (r.bagRes && r.bagRes.pick) rows.push({kind:"bag", label:fillLabel(r), qty:`× ${state.bagQty != null && state.bagQty !== "" ? state.bagQty : (r.bagRes.count || 1)}`, col:PLAN_COL.bag});
  return rows;
}
// key number of a drawing item (band / rev / bag)
function planKeyNo(r, kind){ const i = planKeyRows(r).findIndex(k=>k.kind===kind); return i >= 0 ? i + 1 : null; }
// key-number badge beside a securing mark: 6 px clear of the line, on the door side of a band and the front side of a REVERSE
function keyBadge(x, yMid, no, col, side){
  const bx = side === "front" ? x - 8 - 14 : x + 8, by = yMid - 7;
  return `<rect x="${bx}" y="${by}" width="14" height="14" rx="2.5" fill="var(--surface)" stroke="${col}" stroke-width="1.2"/><text x="${bx + 7}" y="${by + 10.5}" text-anchor="middle" font-size="10" font-weight="700" style="fill:var(--ink)">${no}</text>`;
}
// teal / blue securing marks for one tier in a loading pattern: the face lines with their key badge, drawn like the side view
function planMarks(r, L, X, yTop, yBot, labelY, mode, Ytop, secMode, Yw){
  let s = "";
  const Yf = Ytop || Yw, Wd = r.ctu.W;
  const line = (xm, col, no, dash, side)=>{ const x = X(xm); s += `<line x1="${x}" x2="${x}" y1="${yTop}" y2="${yBot}" stroke="${col}" stroke-width="3" ${dash ? `stroke-dasharray="6 3"` : ""}/>`; if (no) s += keyBadge(x, (yTop + yBot)/2, no, col, side); };
  const kb = planKeyNo(r, "band"), kr = planKeyNo(r, "rev");
  if (kb && L && L.blocks) L.blocks.forEach(b=>{
    if (b.wrap && Yf){   // single pallet at the doors: strips beside the last full row, tails angled in around the pallet
      const w = b.wrap, pts = [[w.xf, 0], [w.x1, w.y0], [w.x1, w.y1], [w.xf, Wd]].map(([x, y])=>`${X(x).toFixed(1)},${Yf(y).toFixed(1)}`).join(" ");
      s += `<polyline points="${pts}" fill="none" stroke="${PLAN_COL.band}" stroke-width="3" stroke-linejoin="round"/>`;
      // the patch: across the whole door face of the single pallet, lapping round both corners onto the tails
      const lap = Math.max(0, (152 - (w.y1 - w.y0)*100)/200), dx = 0.06, ex = (yc, wall)=>{ const d = Math.hypot(w.x1 - w.xf, wall - yc), f = Math.min(1, lap/d); return [w.x1 - (w.x1 - w.xf)*f + dx, yc + (wall - yc)*f]; };
      const pp = [ex(w.y0, 0), [w.x1 + dx, w.y0], [w.x1 + dx, w.y1], ex(w.y1, Wd)].map(([x, y])=>`${X(x).toFixed(1)},${Yf(y).toFixed(1)}`).join(" ");
      s += `<polyline points="${pp}" fill="none" stroke="${PLAN_COL.patch}" stroke-width="2.5" stroke-linejoin="round"/>`;
      s += keyBadge(X(w.x1 + dx), Yf((w.y0 + w.y1)/2), kb, PLAN_COL.band, "door");
    } else line(b.x1, PLAN_COL.band, kb, false, "door"); });
  if (kr && L && L.rev && L.blocks && L.blocks.length) line(L.blocks[0].x0, PLAN_COL.rev, kr, false, "front");
  if (kr && mode === "bottom" && !r.wallFront.ok && L && L.blocks && L.blocks.length) line(L.blocks[0].x0, PLAN_COL.rev, kr, true, "front");
  if (Ytop) s += secTop(r, X, Ytop, secMode || mode, k=>planKeyNo(r, k));
  return s;
}
// airbags: one in every pallet row whose lateral gap exceeds 15 cm (Annex 7 §2.3.6), drawn as a pill with the key number
function planBagRows(r, tier){
  // every lateral gap over 15 cm has its own bag (engine: bagRes.sites); the upper view shows the bags that reach the upper pallets
  const sites = (r.bagRes && r.bagRes.sites) || [];
  if (tier !== "upper") return sites;
  return sites.filter(g=>r.plan.some(p=>p.upper && p.x < g.x1 - 1e-6 && p.x + p.l > g.x0 + 1e-6));
}
function planBag(r, X, Y, tier){
  const b = r.bagRes; if (!b || !b.pick) return "";
  const no = planKeyNo(r, "bag"); let s = "";
  for (const g of planBagRows(r, tier)){
    const bw = Math.min(b.pick.bg[1], g.x1 - g.x0), cx = X(g.x0 + (g.x1 - g.x0)/2), cy = Y(g.y0 + g.gap/2), w = Math.max(22, X(g.x0 + bw) - X(g.x0) - 4), h = 14;
    s += `<g data-tip="Airbag ${esc(b.pick.bg[8])} (Level ${b.pick.bg[7]}) ${esc(b.pick.bg[0])} mm in the ${Math.round(g.gap*100)} cm lateral gap"><rect x="${cx - w/2}" y="${cy - h/2}" width="${w}" height="${h}" rx="7" fill="${PLAN_COL.bag}" stroke="#6B6B70"/><text x="${cx}" y="${cy + 3.8}" text-anchor="middle" font-size="10" font-weight="700" style="fill:#002B55">${no || ""}</text></g>`;
  }
  return s;
}
// side view: the load seen from the right-hand wall, heights to scale
function sideView(r, X, y0, H, L, opts = {}){
  const plan = r.plan, W = r.ctu.W, Hm = r.ctu.H*100, sc = H/Hm, floor = y0 + H, Yh = cm => floor - cm*sc;
  let s = opts.noLabel ? "" : `<text x="${X(0)}" y="${y0-8}" class="muted" font-size="11" font-weight="600" letter-spacing=".08em">SIDE VIEW</text>`;
  const cogLabel = opts.noLabel ? "" : `<text x="${X(r.cog)}" y="${y0 + H + 15}" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:var(--gold)">CoG ${r.cog.toFixed(2)} m</text>`;
  s += `<rect x="${X(0)}" y="${y0}" width="${X(r.ctu.L)-X(0)}" height="${H}" rx="3" fill="${opts.fill || "var(--surface-2)"}" stroke="var(--line)"/>`;
  const near = plan.filter(p=>p.y + p.w/2 >= W/2 - 1e-6).sort((a,b)=>a.x-b.x);      // the lane along the viewer's wall
  const box = (p, z0, hcm, fill, ink, depth, wt, tip)=>{
    const x0 = X(p.x)+1.5, w = X(p.x+p.l)-X(p.x)-3, yb = Yh(z0), yt = Yh(z0 + hcm), h = Math.max(2, yb - yt - 2);
    const fs = Math.max(7, Math.min(11, w/3.6, h/2.4));
    let t = `<g data-tip="${esc(tip)}"><rect x="${x0}" y="${yt + 1}" width="${w}" height="${h}" rx="2" fill="${fill}" stroke="var(--navy)" stroke-width=".8"/>`;
    if (h > 12 && w > 18) t += `<text x="${x0 + w/2}" y="${yt + h/2 + fs/3 + 1}" text-anchor="middle" font-size="${fs}" class="mono" style="fill:${ink}">${WU(wt)}</text>`;
    return t + `</g>`;
  };
  for (const p of near){
    const depth = Math.round(p.l*100);
    if (r.PK){ let z = 0; p.st.forEach((u,i)=>{ const upper = i > 0; s += box(p, z, u.h, p.turned && !upper ? "#FDE8D0" : upper ? "var(--upper)" : "var(--lower)", upper ? "var(--upper-ink)" : "var(--lower-ink)", depth, u.wt, `Position ${p.no} · tier ${i+1}: ${u.id}, ${u.wt} kg, ${u.h} cm high`); z += u.h; }); }
    else {
      const lo = p.lower, up = p.upper;
      s += box(p, 0, lo.h, p.turned ? "#FDE8D0" : "var(--lower)", p.turned ? "#002B55" : "var(--lower-ink)", depth, lo.wt, `Position ${p.no} · bottom: ${lo.id}, ${lo.wt} kg, ${lo.h} cm high`);
      if (up) s += box(p, lo.h, up.h, p.turned ? "#FFB74D" : "var(--upper)", "var(--upper-ink)", depth, up.wt, `Position ${p.no} · upper: ${up.id}, ${up.wt} kg, ${up.h} cm high`);
    }
  }
  // securing marks: bottom tier over its own height, upper tier over the upper pallets
  // bands drawn at their real heights (band heights panel), REVERSE in blue at the open front face
  const kb = planKeyNo(r, "band"), kr = planKeyNo(r, "rev");
  // the key number sits in a small badge right beside the band, at the band's height (door side of a band, front side of a REVERSE)
  const seg = (xm, z0, z1, col, no, side)=>{ const x = X(xm); s += `<line x1="${x}" x2="${x}" y1="${Yh(z1)}" y2="${Yh(z0)}" stroke="${col}" stroke-width="4"/>`;
    if (no != null) s += keyBadge(x, (Yh(z0) + Yh(z1))/2, no, col, side); };
  const tierMarks = (L, bh, zTop, zBot, labelY)=>{
    if (!L || !L.blocks || !bh) return;
    const bands = bandsToDraw(r, bh, L === r.upper ? (r.upperH || 0) : (r.lowerH || r.blockH || 0));
    if (kb) L.blocks.forEach(b=>bands.forEach((z,i)=>seg(b.x1, z[0], z[1], PLAN_COL.band, kb, "door")));
    if (kr && L.rev && L.blocks.length){ const mid = (zTop + zBot)/2, w = r.product ? r.product.w : 60; seg(L.blocks[0].x0, mid - w/2, mid + w/2, PLAN_COL.rev, kr, "front"); }
  };
  if (r.FL) tierMarks(r.bottom, r.bandHeights, r.blockH || 0, 0, y0 - 10);
  else { tierMarks(r.bottom, r.bandHeights, r.lowerH || 0, 0, floor + 14); if (r.upper.W) tierMarks(r.upper, r.bandHeightsUpper, (r.lowerH || 0) + (r.upperH || 0), r.lowerH || 0, y0 - 10); }
  if (kr && !r.wallFront.ok && r.bottom.blocks && r.bottom.blocks.length && r.bandHeights){ const z = r.bandHeights.lower; const x = X(r.bottom.blocks[0].x0); s += `<line x1="${x}" x2="${x}" y1="${Yh(z[1])}" y2="${Yh(z[0])}" stroke="${PLAN_COL.rev}" stroke-width="4" stroke-dasharray="6 3"/>`; }
  s += secSide(r, X, Yh, k=>planKeyNo(r, k));
  // CoG and the middle of the unit
  const xc = X(r.cog), xm = X(r.ctu.L/2);
  if (opts.noCog) return s;
  s += `<line x1="${xc}" x2="${xc}" y1="${y0 - 4}" y2="${floor + 4}" stroke="var(--gold)" stroke-width="1.5" stroke-dasharray="5 3"/>${cogLabel}`;
  s += `<line x1="${xm}" x2="${xm}" y1="${y0 - 4}" y2="${floor + 4}" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 3"/>${opts.noLabel ? "" : `<text x="${xm}" y="${y0 - 8}" text-anchor="middle" font-size="11" class="muted">Middle</text>`}`;
  return s;
}
// the whole left-hand drawing (used on the page and, at print size, in the PDF)
function planSvg(r, forPdf){
  const L = Math.max(r.ctu.L, r.layoutLen), W = 820, padL = 24, padR = 24, cw = W - padL - padR;
  const X = m => padL + m/L*cw;
  const sideH = 150, viewH = 104;
  let y = 24, s = "";
  s += sideView(r, X, y, sideH, L); y += sideH + 44;
  const split = forPdf ? (r.upperCount > 0 && !r.FL) : state.split;
  if (split){
    s += topView(r, X, y, viewH, "lower"); y += viewH + 44;
    s += topView(r, X, y, viewH, "upper"); y += viewH + 26;
  } else { s += topView(r, X, y, viewH, "combined"); y += viewH + 26; }
  return `<svg viewBox="0 0 ${W} ${y}" width="100%" role="img" aria-label="Load plan: side view and loading patterns">${s}</svg>`;
}
// load per metre chart with the 60:50 bar (right-hand column)
function chartSvg(r){
  const L = Math.max(r.ctu.L, r.layoutLen), W = 820, padL = 74, padR = 16, cw = W - padL - padR;
  const X = m => padL + m/L*cw;
  const cTop = 14, cBot = cTop + 300, H = cBot + 86, limit = 5000;
  const maxV = Math.max(limit, ...r.bins.map(b=>b.load))*1.12;
  const Yv = v => cBot - v/maxV*(cBot-cTop);
  let s = "";
  const step = maxV>8000?2000:1000;
  for (let v=0; v<=maxV; v+=step){
    s += `<line x1="${padL}" x2="${W-padR}" y1="${Yv(v)}" y2="${Yv(v)}" stroke="var(--line)" stroke-width="1"/>`;
    s += `<text x="${padL-6}" y="${Yv(v)+4}" text-anchor="end" font-size="36" class="muted mono">${IMP() ? (Math.round(v*0.671969/100)/10) + "k" : v/1000 + "t"}</text>`;
  }
  r.bins.forEach(bn=>{
    const lo = bn.lower, up = bn.upper; if (bn.load<=0) return;
    const bw = Math.min(34, (X(1)-X(0))*0.62), cx = X(bn.x), x = cx - bw/2;
    const over = bn.load > 5000;
    const tipTxt = `Metre ${bn.no} (${bn.no-1}–${bn.no} m)<br>Bottom <b>${kg(lo)} kg</b>${up?` · upper <b>${kg(up)} kg</b>`:""}<br>Total <b>${kg(bn.load)} kg/m</b> ${over?"· over 5 t/m":""}`;
    s += `<g data-tip="${esc(tipTxt)}"><rect x="${X(bn.x-0.5)}" y="${cTop}" width="${X(1)-X(0)}" height="${cBot-cTop}" fill="transparent"/>`;
    const r4 = Math.min(4, (cBot-Yv(lo))/2);
    s += `<path d="M${x},${cBot} V${Yv(lo)+r4} q0,-${r4} ${r4},-${r4} h${bw-2*r4} q${r4},0 ${r4},${r4} V${cBot} Z" fill="${over?"var(--crit)":"#002B55"}"/>`;
    if (up > 0){ const r5 = Math.min(4, (Yv(lo)-Yv(lo+up))/2);
      s += `<path d="M${x},${Yv(lo)-2} V${Yv(lo+up)+r5} q0,-${r5} ${r5},-${r5} h${bw-2*r5} q${r5},0 ${r5},${r5} V${Yv(lo)-2} Z" fill="#A9C9E8"/>`; }
    s += `<text x="${cx}" y="${cBot+34}" text-anchor="middle" font-size="36" class="muted mono">${bn.no}</text></g>`;
  });
  s += `<line x1="${padL}" x2="${W-padR}" y1="${Yv(limit)}" y2="${Yv(limit)}" stroke="var(--crit)" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  s += `<text x="${W-padR}" y="${Yv(limit)-5}" text-anchor="end" font-size="36" style="fill:var(--crit-ink)">5 t/m bridge limit</text>`;
  s += `<line x1="${padL}" x2="${W-padR}" y1="${cBot}" y2="${cBot}" stroke="var(--muted)" stroke-width="1"/>`;
  const marks = [[r.cog, `CoG ${r.cog.toFixed(2)} m`, "var(--gold)"]];
  marks.forEach(([m,lab,col],k)=>{
    if (m < 0 || m > L) return;

    const xx = X(m), isCog = k===marks.length-1;
    s += `<line x1="${xx}" x2="${xx}" y1="${cTop-4}" y2="${cBot+40}" stroke="${col}" stroke-width="${isCog?2:1.2}" ${isCog?"":`stroke-dasharray="3 3"`}/>`;
    s += `<polygon points="${xx-7},${cBot+50} ${xx+7},${cBot+50} ${xx},${cBot+40}" fill="${col}"/>`;
    const anchor = xx > W-70 ? "end" : xx < padL+50 ? "start" : "middle";
    s += `<text x="${xx}" y="${cBot+74}" text-anchor="${anchor}" font-size="34" ${isCog?`font-weight="700"`:""} style="fill:${col}">${lab}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Load per metre">${s}</svg>`;
}
/* ---------- load plan ---------- */
// one colour per pallet type (P1–P10)
const PCOLORS = [["#DCEAF4","#002B55"],["#BFD6EA","#002B55"],["#DDF3E5","#002B55"],["#FDE8D0","#002B55"],["#EDEDED","#002B55"],
                 ["#D9D9D9","#002B55"],["#2879B2","#ffffff"],["#108440","#ffffff"],["#002B55","#ffffff"],["#9A9A9A","#ffffff"]];
function pcol(id){ const c = PCOLORS[(parseInt(String(id).slice(1))-1) % PCOLORS.length] || PCOLORS[0]; return {bg:c[0], ink:c[1]}; }
function topView(r, X, y0, H, mode, opts = {}){
  // mode: "combined" | "lower" | "upper"; draws the real pallet layout from the configuration workbook
  const plan = r.plan; let s = "";
  const Wm = Math.max(r.ctu.W, 2.4), Y = m => y0 + m/Wm*H;
  const label = (mode==="lower" ? "LOADING PATTERN · BOTTOM STACK" : mode==="upper" ? "LOADING PATTERN · UPPER STACK" : "LOADING PATTERN") + (r.FL ? " · FLOOR LOADED" : r.CP ? " · CUSTOM PALLETS" : ` · ${r.layoutN} PALLETS${r.pal.key==="BP" ? ", BLOCKS OF 4" : ""}`);
  if (!opts.noLabel) s += `<text x="${X(0)}" y="${y0-14}" class="muted" font-size="11" font-weight="600" letter-spacing=".08em">${label}</text>`;
  s += `<rect x="${X(0)}" y="${y0}" width="${X(r.ctu.L)-X(0)}" height="${H}" rx="3" fill="${opts.fill || (opts.noLabel ? "#fff" : "var(--surface-2)")}" stroke="var(--line)"/>`;
  plan.forEach(p=>{
    const x0 = X(p.x)+1.5, w = X(p.x+p.l)-X(p.x)-3, y = Y(p.y)+1.5, h = Y(p.y+p.w)-Y(p.y)-3;
    const lo = p.lower, up = p.upper;
    if (mode==="upper" && !up){ s += `<rect x="${x0}" y="${y}" width="${w}" height="${h}" rx="3" fill="none" stroke="var(--line)" stroke-dasharray="3 3"/>`; return; }
    const isUp = mode==="upper" || (mode==="combined" && up);
    const pid = mode==="upper" ? up.id : lo.id;
    const fill = state.showp ? pcol(pid).bg : p.turned && !isUp ? "#FDE8D0" : isUp ? "var(--upper)" : "var(--lower)";
    const ink = state.showp ? pcol(pid).ink : p.turned && !isUp ? "#002B55" : isUp ? "var(--upper-ink)" : "var(--lower-ink)";
    const fs = Math.max(7, Math.min(11.5, w/4.2, h/2.9));
    const tipTxt = `Position ${p.no} · ${Math.round(p.l*100)} × ${Math.round(p.w*100)} cm at ${p.x.toFixed(2)} m<br>Bottom: <b>${lo.wt} kg</b> (${lo.id}${lo.stack?"":" · non-stackable"})${up?`<br>Upper: <b>${up.wt} kg</b> (${up.id})<br>Stack: <b>${lo.wt+up.wt} kg</b> · <b>${lo.h+up.h} cm</b> high (max ${Math.round(r.ctu.H*100)} cm)`:""}${r.FL ? `<br>Stack: <b>${p.tiers}</b> high · <b>${p.stackH} cm</b> (max ${Math.round(r.ctu.H*100)} cm) · <b>${kg(p.load)} kg</b>` : ""}`;
    s += `<g data-tip="${esc(tipTxt)}"><rect x="${x0}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill}" ${lo.stack||mode==="upper"?"":`stroke="var(--crit)" stroke-width="2" stroke-dasharray="4 3"`}/>`;
    const cx = x0+w/2, cy = y+h/2;
    if (r.FL){
      const t1 = mode==="upper" ? `${up.id}${up.n>1?` ×${up.n}`:""}` : mode==="lower" ? pid : `${pid}${p.tiers>1?` ×${p.tiers}`:""}`;
      const t2 = WU(mode==="upper" ? up.wt : mode==="lower" ? lo.wt : p.load);
      s += `<text x="${cx}" y="${cy-2}" text-anchor="middle" font-size="${fs}" font-weight="600" style="fill:${ink}">${t1}</text>`;
      s += `<text x="${cx}" y="${cy+fs}" text-anchor="middle" font-size="${fs-0.5}" class="mono" style="fill:${ink};opacity:.9">${t2}</text>`;
    } else {
      // pallet weight (dimensions are in the tooltip); the pallet type as well when "Show pallets" is on
      const wtxt = mode==="combined" && up ? `${WU(up.wt)}/${WU(lo.wt)}` : String(WU(mode==="upper" ? up.wt : lo.wt));
      if (state.showp){
        s += `<text x="${cx}" y="${cy-2}" text-anchor="middle" font-size="${fs}" font-weight="600" style="fill:${ink}">${pid}</text>`;
        s += `<text x="${cx}" y="${cy+fs}" text-anchor="middle" font-size="${fs-0.5}" class="mono" style="fill:${ink};opacity:.9">${wtxt}</text>`;
      } else s += `<text x="${cx}" y="${cy + fs/3}" text-anchor="middle" font-size="${fs}" class="mono" style="fill:${ink}">${wtxt}</text>`;
    }
    s += `</g>`;
  });
  const tier = mode === "upper" ? r.upper : r.bottom;
  s += planMarks(r, tier, X, y0 - 2, y0 + H + 2, y0 + H + 16, mode === "upper" ? "upper" : "bottom", Y, mode === "combined" ? "all" : mode === "upper" ? "upper" : "bottom");
  if (mode === "combined" && r.upper.W && !r.FL) s += planMarks(r, r.upper, X, y0 - 2, y0 + H + 2, y0 - 14, "upper", null, null, Y);
  s += planBag(r, X, Y, mode === "upper" ? "upper" : "lower");
  return s;
}
/* ---------- 3D load plan (isometric loading drawing) ---------- */
// a = metres from the doors (toward FRONT), b = metres from the near (right-hand) wall, z = cm above the floor.
// Length runs up-right, width up-left, height up; the viewer sees the door faces, the near side faces and the tops.
const ISO3 = { top:"#E8E8E8", face:"#D9D9D9", edge:"#6B6B70", gap:"#DCEAF4", band:"#C5D3E3", bandIn:"#002B55", patch:"#B85A00",
  wrap:"#9FB4CE", turned:"#2879B2", corner:"#DCEAF4", line:"#6B6B70", cut:"#C62828", bag:"#FFFFFF" };
function isoPlanSvg(r, opts = {}){
  if (!r || !r.plan || !r.plan.length) return "";
  const L = Math.max(r.ctu.L, r.layoutLen || 0), Wd = r.ctu.W, Hc = r.ctu.H*100;
  const split = !!opts.split && !r.FL && r.upperCount > 0;
  const C30 = Math.cos(Math.PI/6), S30 = 0.5, zk = 0.0105;            // 1 cm height = 0.0105 m on screen (slightly compressed)
  const raw = (a,b,z,dx=0,dy=0)=>[(a - b)*C30 + dx, -(a + b)*S30 - z*zk + dy];
  // second (upper-layer) drawing sits below-right of the first one, as in the loading drawings
  const off2 = split ? [Wd*C30*1.55 + 0.6, Wd*S30*1.55 + 1.15] : [0,0];
  const pts = [];
  for (const o of split ? [[0,0], off2] : [[0,0]]) for (const a of [0,L]) for (const b of [0,Wd]) for (const z of [0,Hc]) pts.push(raw(a,b,z,o[0],o[1]));
  const minX = Math.min(...pts.map(p=>p[0])), maxX = Math.max(...pts.map(p=>p[0])), minY = Math.min(...pts.map(p=>p[1])), maxY = Math.max(...pts.map(p=>p[1]));
  const VW = 1000, padL = 60, padR = 70, padT = 150, padB = 60;
  const sc = (VW - padL - padR)/(maxX - minX), VH = Math.round(padT + padB + (maxY - minY)*sc);
  const P = (a,b,z,o=[0,0])=>{ const q = raw(a,b,z,o[0],o[1]); return [padL + (q[0]-minX)*sc, padT + (q[1]-minY)*sc]; };
  const f = n => n.toFixed(1);
  const poly = (ps, fill, stroke = ISO3.edge, extra = "")=>`<polygon points="${ps.map(p=>f(p[0])+","+f(p[1])).join(" ")}" fill="${fill}" stroke="${stroke}" stroke-width=".8" stroke-linejoin="round" ${extra}/>`;
  const ln = (p, q, col = ISO3.line, w = 1, dash = "")=>`<line x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(q[0])}" y2="${f(q[1])}" stroke="${col}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ""}/>`;
  const txt = (p, t, o = {})=>`<text x="${f(p[0])}" y="${f(p[1])}" font-size="${o.fs || 15}" ${o.rot != null ? `transform="rotate(${o.rot} ${f(p[0])} ${f(p[1])})"` : ""} text-anchor="${o.anchor || "middle"}" ${o.bold ? `font-weight="700"` : ""} style="fill:${o.col || "#202020"}">${t}</text>`;
  const rotL = -30, rotW = 30;                                        // text along the length / across the width
  let defs = `<defs><pattern id="isoH" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><rect width="5" height="5" fill="${ISO3.face}"/><line x1="0" y1="0" x2="0" y2="5" stroke="#B3B3B3" stroke-width="1"/></pattern>
    <pattern id="isoHw" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><rect width="5" height="5" fill="${ISO3.wrap}"/><line x1="0" y1="0" x2="0" y2="5" stroke="#108440" stroke-width="1"/></pattern></defs>`;
  // ---- boxes (one per pallet per tier) and the parts that belong to them
  const shr = 0.012;                                                   // 1.2 cm clearance on every side so the pallets read as separate units
  const wrapRows = tier => { const blk = tier && tier.blocks || []; return blk.map(b=>b.x1); };
  const lowWrap = wrapRows(r.bottom), upWrap = wrapRows(r.upper);
  const isWrapped = (p, xs)=>xs.some(x1 => Math.abs(p.x + p.l - x1) < 0.03);
  const boxes = [];
  for (const p of r.plan){
    const units = r.PK ? (p.st || []) : [p.lower, ...(p.upper ? [p.upper] : [])];
    let z = 0;
    units.forEach((u,i)=>{
      const h = +u.h || 0, upper = i > 0;
      const layer = split && upper ? 1 : 0;
      boxes.push({a0:L - (p.x + p.l) + shr, a1:L - p.x - shr, b0:p.y + shr, b1:p.y + p.w - shr, z0:(split && upper ? 0 : z) + 0.5, z1:(split && upper ? 0 : z) + h - 0.5,
        layer, wrap:isWrapped(p, upper ? (r.upper.W ? upWrap : lowWrap) : lowWrap), turned:!!p.turned && !upper, u, no:p.no, upper});
      z += h;
    });
  }
  // painter's order: a box is drawn before every box it lies behind (larger a, larger b or lower z)
  const behind = (A, B)=> A.a0 >= B.a1 - 1e-6 || A.b0 >= B.b1 - 1e-6 || A.z1 <= B.z0 + 1e-6;
  const order = layer => {
    const bs = boxes.filter(b=>b.layer === layer), out = [], done = new Set();
    while (out.length < bs.length){
      let pick = null;
      for (const A of bs){ if (done.has(A)) continue;
        // A can go now if no other remaining box must be drawn before it
        if (bs.every(B => B === A || done.has(B) || !behind(B, A) || behind(A, B))){ pick = A; break; } }
      if (!pick) pick = bs.filter(b=>!done.has(b)).sort((x,y)=>(y.a0 + y.b0) - (x.a0 + x.b0) || x.z0 - y.z0)[0];
      done.add(pick); out.push(pick);
    }
    return out;
  };
  const tip = b => `Position ${b.no} · ${b.upper ? "upper" : "bottom"}: ${esc(String(b.u.id || ""))}, ${WU(b.u.wt)}${IMP() ? "" : " kg"}, ${b.u.h} cm high`;
  const drawBox = (b, o)=>{
    const {a0,a1,b0,b1,z0,z1} = b;
    const top = [P(a0,b0,z1,o),P(a1,b0,z1,o),P(a1,b1,z1,o),P(a0,b1,z1,o)];
    const door = [P(a0,b0,z0,o),P(a0,b1,z0,o),P(a0,b1,z1,o),P(a0,b0,z1,o)];
    const side = [P(a0,b0,z0,o),P(a1,b0,z0,o),P(a1,b0,z1,o),P(a0,b0,z1,o)];
    const show = state.showp ? pcol(b.u.id).bg : null;
    let s = `<g data-tip="${esc(tip(b))}">`;
    s += poly(door, b.wrap ? "url(#isoHw)" : "url(#isoH)");
    s += poly(side, b.wrap ? "url(#isoHw)" : "url(#isoH)");
    s += poly(top, show || (b.wrap ? ISO3.wrap : ISO3.top));
    if (b.turned){                                                     // turned pallet: dark panel on the side face
      const ia = (a1 - a0)*0.18, iz = (z1 - z0)*0.22;
      s += poly([P(a0+ia,b0,z0+iz,o),P(a1-ia,b0,z0+iz,o),P(a1-ia,b0,z1-iz,o),P(a0+ia,b0,z1-iz,o)], ISO3.turned, "none");
    }
    if (state.showp){ const c = P((a0+a1)/2,(b0+b1)/2,z1,o); s += txt([c[0], c[1]+4], esc(String(b.u.id)), {fs:11, bold:true, col:pcol(b.u.id).ink}); }
    return s + `</g>`;
  };
  // ---- securement: bands on the door face of every block, strips along both walls, patch label and corner boards
  const prod = r.product, patchName = prod ? (prod.patchSku || prod.patch) : "PATCH";
  const tail = Math.min(1.5, (prod ? 0.9 : 0.9));                      // visible strip run along the wall toward the front
  const bandSet = (tier, bh, o, zBase)=>{
    if (!tier || !tier.blocks || !bh) return {far:"", near:""};
    const bands = bh.bands && bh.bands.length ? bh.bands : [bh.lower].filter(Boolean);
    let far = "", near = "";
    tier.blocks.forEach((blk, k)=>{
      if (blk.wrap){   // single pallet at the doors: strips beside the last full row, tails angled in, patch on its face
        const w = blk.wrap, aF = L - w.xf, a = L - w.x1 - 0.004;
        bands.forEach(([zz0, zz1], j)=>{
          const z0 = zz0 - zBase, z1 = zz1 - zBase;
          far += poly([P(aF,Wd-0.02,z0,o),P(aF+tail,Wd-0.02,z0,o),P(aF+tail,Wd-0.02,z1,o),P(aF,Wd-0.02,z1,o)], ISO3.bandIn, "none");
          far += poly([P(aF,Wd-0.02,z0,o),P(a,w.y1,z0,o),P(a,w.y1,z1,o),P(aF,Wd-0.02,z1,o)], ISO3.bandIn, "#108440");
          near += poly([P(a,w.y0,z0,o),P(a,w.y1,z0,o),P(a,w.y1,z1,o),P(a,w.y0,z1,o)], ISO3.band, "#108440");
          near += poly([P(aF,-0.01,z0,o),P(a,w.y0,z0,o),P(a,w.y0,z1,o),P(aF,-0.01,z1,o)], ISO3.band, "#108440");
          near += poly([P(aF,-0.01,z0,o),P(aF+tail,-0.01,z0,o),P(aF+tail,-0.01,z1,o),P(aF,-0.01,z1,o)], ISO3.band, "#108440");
          if (j === 0){ const c = P(a, (w.y0 + w.y1)/2, (z0+z1)/2, o);
            near += `<g transform="translate(${f(c[0])} ${f(c[1])}) skewY(30)"><rect x="-44" y="-9" width="88" height="18" fill="${ISO3.band}" stroke="#108440" stroke-width=".8"/><text x="0" y="4" font-size="10" text-anchor="middle" style="fill:${ISO3.patch}">${esc(patchName)}</text></g>`; }
        });
        return;
      }
      const a = L - blk.x1 - 0.004;
      bands.forEach(([zz0, zz1], j)=>{
        const z0 = zz0 - zBase, z1 = zz1 - zBase;
        far += poly([P(a,Wd-0.02,z0,o),P(a+tail,Wd-0.02,z0,o),P(a+tail,Wd-0.02,z1,o),P(a,Wd-0.02,z1,o)], ISO3.bandIn, "none");
        // a face buried behind the next block is drawn see-through, so its position still shows
        const lay = o[0] ? 1 : 0, buried = boxes.some(bx=>bx.layer === lay && Math.abs(bx.a1 - (a + 0.004)) < 0.06 && bx.z0 < z1 && bx.z1 > z0);
        near += poly([P(a,0.005,z0,o),P(a,Wd-0.02,z0,o),P(a,Wd-0.02,z1,o),P(a,0.005,z1,o)], ISO3.band, "#108440", buried ? `fill-opacity=".45" stroke-dasharray="4 3"` : "");
        near += poly([P(a,-0.01,z0,o),P(a+tail,-0.01,z0,o),P(a+tail,-0.01,z1,o),P(a,-0.01,z1,o)], ISO3.band, "#108440");
        if (j === 0){
          // corner boards at both face corners and the patch label on the face
          for (const bb of [0.01, Wd - 0.05]) near += poly([P(a-0.005,bb,Math.max(0,z0-6),o),P(a-0.005,bb+0.04,Math.max(0,z0-6),o),P(a-0.005,bb+0.04,z1+8,o),P(a-0.005,bb,z1+8,o)], ISO3.corner, "#FFB74D");
          const c = P(a, Wd*0.62, (z0+z1)/2, o);
          near += `<g transform="translate(${f(c[0])} ${f(c[1])}) skewY(30)"><rect x="-44" y="-9" width="88" height="18" fill="${ISO3.band}" stroke="#108440" stroke-width=".8"/><text x="0" y="4" font-size="10" text-anchor="middle" style="fill:${ISO3.patch}">${esc(patchName)}</text></g>`;
        }
      });
    });
    return {far, near};
  };
  // REVERSE at the front face of the first block (dark blue, drawn on the top edge so it stays visible)
  const revMark = (tier, bh, o, zBase)=>{
    if (!tier || !tier.rev || !tier.blocks || !tier.blocks.length || !bh) return "";
    const a = L - tier.blocks[0].x0 + 0.004, z1 = (bh.lower || [0,0])[1] - zBase;
    return poly([P(a,0,z1-4,o),P(a,Wd,z1-4,o),P(a,Wd,z1+2,o),P(a,0,z1+2,o)], ISO3.turned, "none");
  };
  // airbags: white lens in each lateral gap, seen from above
  const bags = (tier, o, zTop)=>{
    if (!r.bagRes || !r.bagRes.pick) return "";
    let s = "";
    for (const g of planBagRows(r, tier)){
      const a0 = L - g.x1 + 0.12, a1 = L - g.x0 - 0.12, bm = g.y0 + g.gap/2, zt = zTop(g);
      const ps = []; for (let k=0;k<=24;k++){ const t = k/24*2*Math.PI; ps.push(P((a0+a1)/2 + Math.cos(t)*(a1-a0)/2, bm + Math.sin(t)*Math.min(0.06, g.gap*0.35), zt - 6, o)); }
      s += `<g data-tip="Airbag ${esc(r.bagRes.pick.bg[8])} (Level ${r.bagRes.pick.bg[7]}) in the ${Math.round(g.gap*100)} cm gap">${poly(ps, ISO3.bag, "#6B6B70")}`;
      const v = P((a0+a1)/2, bm, zt - 6, o); s += `<rect x="${f(v[0]-5)}" y="${f(v[1]-2)}" width="4" height="4" fill="#C62828"/><rect x="${f(v[0]-1)}" y="${f(v[1]-2)}" width="4" height="4" fill="#108440"/></g>`;
    }
    return s;
  };
  // ---- container outline (back edges first, front edges after the cargo)
  const frame = (o, label)=>{
    const c = (a,b,z)=>P(a,b,z,o);
    const back = ln(c(L,0,0),c(L,Wd,0)) + ln(c(L,Wd,0),c(0,Wd,0)) + ln(c(L,Wd,0),c(L,Wd,Hc)) + ln(c(L,0,0),c(L,0,Hc)) + ln(c(L,0,Hc),c(L,Wd,Hc)) + ln(c(L,Wd,Hc),c(0,Wd,Hc)) + ln(c(0,Wd,0),c(0,Wd,Hc));
    const front = ln(c(0,0,0),c(L,0,0)) + ln(c(0,0,0),c(0,Wd,0));
    const lab = txt(c(L, Wd*0.5, Hc + 18), "FRONT", {rot:rotW, fs:15}) + txt((q=>[q[0]-12,q[1]+26])(c(0, Wd*0.5, 0)), "DOORS", {rot:rotW, fs:15})
      + (label ? (o[0] ? txt((q=>[q[0]+14,q[1]+24])(c(L*0.55, 0, 0)), label, {rot:rotL, fs:16}) : txt((q=>[q[0],q[1]-10])(c(L*0.55, Wd, Hc)), label, {rot:rotL, fs:16})) : "");
    return {back, front, lab};
  };
  let s = defs;
  const CHo = r.methods && r.methods.chosen, showB = !CHo || CHo.bands.rear, showR = !CHo || CHo.bands.fwd;
  const bh = showB ? r.bandHeights : null, bhu = showB ? r.bandHeightsUpper : null, bhR = showR ? r.bandHeights : null;
  const lowerTop = g => { const ps = r.plan.filter(p=>p.x < g.x1 - 1e-6 && p.x + p.l > g.x0 + 1e-6); return Math.max(10, ...ps.map(p=>(p.lower && +p.lower.h) || 0)); };
  const upTop = g => { const ps = r.plan.filter(p=>p.upper && p.x < g.x1 - 1e-6 && p.x + p.l > g.x0 + 1e-6); return Math.max(10, ...ps.map(p=>+p.upper.h || 0)); };
  const layers = split ? [0, 1] : [0];
  for (const layer of layers){
    const o = layer ? off2 : [0,0];
    const fr = frame(o, split ? (layer ? "Upper layer" : "Bottom layer") : "");
    s += fr.back;
    let far = "", near = "";
    if (layer === 0){
      const b1 = bandSet(r.bottom, bh, o, 0); far += b1.far; near += b1.near;
      if (!split && r.upper && r.upper.W){ const b2 = bandSet(r.upper, bhu, o, 0); far += b2.far; near += b2.near; }
      near += revMark(r.bottom, bhR, o, 0);
    } else {
      const base = r.lowerH || 0, b2 = bandSet(r.upper, bhu, o, base); far += b2.far; near += b2.near;
    }
    { const bl = boxes.filter(b=>b.layer === layer); if (bl.length){ const a0 = Math.min(...bl.map(b=>b.a0)), a1 = Math.max(...bl.map(b=>b.a1)), b0 = Math.min(...bl.map(b=>b.b0)), b1 = Math.max(...bl.map(b=>b.b1));
      s += poly([P(a0,b0,0,o),P(a1,b0,0,o),P(a1,b1,0,o),P(a0,b1,0,o)], ISO3.gap, "none"); } }
    s += far;
    for (const b of order(layer)) s += drawBox(b, o);
    s += layer === 0 ? bags("lower", o, g=>split || !r.upperCount ? lowerTop(g) : lowerTop(g)) : bags("upper", o, g=>upTop(g));
    s += near + fr.front + fr.lab;
    if (split && layer === 1 && r.plan.some(p=>p.upper)){
      // red dashed line: where the upper stack starts on the bottom layer, carried across to the upper drawing
      const xs = r.plan.filter(p=>p.upper).map(p=>p.x + p.l), aU = L - Math.max(...xs);
      s += ln(P(aU, Wd + 0.25, 0, [0,0]), P(aU, -0.9, 0, off2), ISO3.cut, 1.6, "7 5");
    }
  }
  // ---- heading block, as on the loading drawings
  const lines = [r.FL ? "FLOOR LOADED" : String(r.pal ? r.pal.label : "").toUpperCase(), `${esc(r.sIn.ctu)}`];
  if (!r.FL && !r.CP && r.maxFloor) lines.push(`Max ${r.maxFloor} pallets per layer`);
  if (!r.FL){ lines.push(`Bottom layer: ${r.lowerCount}`); lines.push(`Upper layer: ${r.upperCount}`); if (r.upperCount) lines.push(`Upper stack towards doors: ${r.shift || 0}`); }
  else lines.push(`${r.totalQty} units`);
  s += lines.map((t,i)=>`<text x="14" y="${24 + i*19}" font-size="15" style="fill:#202020">${t}</text>`).join("");
  return `<svg viewBox="0 0 ${VW} ${VH}" width="100%" role="img" aria-label="3D load plan" style="font-family:inherit;background:#fff">${s}</svg>`;
}


/* ---------- centre of gravity in 3D ---------- */
function cog3d(r){
  let m = 0, mx = 0, my = 0, mz = 0;
  for (const p of r.plan){
    const units = r.PK ? (p.st || []) : [p.lower, ...(p.upper ? [p.upper] : [])];
    let z = 0;
    for (const u of units){ const w = +u.wt || 0, h = +u.h || 0; mz += w*(z + h/2)/100; z += h; my += w*(p.y + p.w/2); mx += w*(p.x + p.l/2); m += w; }
  }
  return m ? {len:mx/m, wid:my/m, z:mz/m} : null;
}
// Container drawing supplied by the user (perspective line art, 1024 px): inner corners of the box, doors open toward the viewer.
// u = 0 front wall → 1 doors; v = 0 left wall (seen from the doors) → 1 right wall; w = 0 floor → 1 roof

document.addEventListener("click", e=>{
  const b = e.target.closest && e.target.closest("[data-tg],[data-tgtab]");
});
/* ---------- info pop-ups ---------- */
const PALLET_INFO = { EUROPALLET:{H:220, pay:1500}, BLOCKPALLET:{H:180, pay:2080}, CONTAINERPALLET:{H:180, pay:2080} };
const f2 = v=>v.toLocaleString("en-GB",{minimumFractionDigits:2, maximumFractionDigits:2});
let lastFocus = null;
function openInfo(kind){
  if (kind === "commodity"){ openCommodityInfo(); return; }
  let heading, html;
  if (kind==="sea"){
    heading = "Transport route – CTU Code accelerations";
    html = `<table class="info narrow" style="width:640px"><thead><tr><th>Leg</th><th>cx forward</th><th>cx rearward</th><th>cy</th><th>cz (lengthwise)</th><th>cz (sideways)</th></tr></thead><tbody>` +
      Object.values(LEGS).map(l=>`<tr><td>${l.name}</td><td>${l.fwd}</td><td>${l.rear}</td><td>${l.cy}</td><td>${l.czL}</td><td>${l.czT}</td></tr>`).join("") +
      `</tbody></table><p class="modal-note">CTU Code chapter 5. Rail values in brackets in the Code (1.0) are short shocks of 150 ms or less for packaging design and are not used for cargo securing. Multi-leg routes use the worst leg (Annex 7 §4.4.1).</p>` +
      `<table class="info narrow" style="margin-top:14px;width:640px"><thead><tr><th>Sea area</th><th style="text-align:left">Waters (significant wave height, 20-year return)</th></tr></thead><tbody>` +
      Object.keys(SEA_LIST).map(k=>`<tr class="${k===state.sea?"sel":""}"><td>${SEA_AREAS[k]}</td><td style="text-align:left;white-space:normal;font-family:var(--font-body)">${SEA_LIST[k].join(" · ")}</td></tr>`).join("") +
      `</tbody></table><p class="modal-note">CTU Code 5.5. Choose the most severe area on the voyage.</p>`;
  } else if (kind==="ctu"){
    heading = "Container / trailer data";
    html = `<table class="info"><colgroup>${"<col>".repeat(10)}</colgroup><thead><tr><th colspan="7" class="grp"></th><th colspan="3" class="grp">Pallets (positions)</th></tr><tr><th>Type</th><th>L (m)</th><th>W (m)</th><th>H (m)</th><th>Floor (m²)</th><th>Volume (m³)</th><th>Payload (kg)</th><th>EP</th><th>BP</th><th>CP</th></tr></thead><tbody>` +
      Object.entries(CTU).map(([k,c])=>`<tr class="${k===state.ctu?"sel":""}"><td>${esc(k)}</td><td>${f2(c.L)}</td><td>${f2(c.W)}</td><td>${f2(c.H)}</td><td>${f2(c.L*c.W)}</td><td>${f2(c.L*c.W*c.H)}</td><td>${kg(c.pay)}</td><td>${cfgMax(k,"EUROPALLET")}</td><td>${cfgMax(k,"BLOCKPALLET")}</td><td>${cfgMax(k,"CONTAINERPALLET")}</td></tr>`).join("") +
      `</tbody></table><p class="modal-note">Inside dimensions. Pallet positions per layer from the pallet configuration workbook. Highlighted row is the current selection.</p>`;
  } else if (kind==="body"){
    heading = "Trailer body – boundary strength (EN 12642)";
    html = `<table class="info narrow"><thead><tr><th>Body</th><th>Front wall</th><th>Side walls</th><th>Rear doors</th></tr></thead><tbody>` +
      Object.entries(WALLS).map(([k,w])=>`<tr class="${(k==="CONTAINER" || k==="SWAPBODY" || k==="WAGON" ? (CTU[state.ctu] && CTU[state.ctu].walls === k) : k===state.body) ? "sel" : ""}"><td>${esc(w.label)}</td><td>${w.front == null ? "not rated" : `${w.front} P${w.frontMax ? ` (max ${kg(w.frontMax)} daN)` : ""}`}</td><td>${w.side == null ? "not rated" : `${w.side} P`}</td><td>${w.rear == null ? "not rated" : `${w.rear} P${w.rearMax ? ` (max ${kg(w.rearMax)} daN)` : ""}`}</td></tr>`).join("") +
      `</tbody></table><p class="modal-note">P = payload. Code L is the standard body, Code XL the reinforced body with a certificate. CTU Code 6.2.4 and 6.6.7.</p>`;
  } else if (kind==="friction"){
    heading = "Friction pair – static friction factor μ";
    html = `<table class="info narrow"><thead><tr><th>Materials in contact</th><th>μ dry</th><th>μ wet</th></tr></thead><tbody>` +
      Object.entries(FRICTION).filter(([k,v])=>v).map(([k,v])=>`<tr class="${k===state.friction?"sel":""}"><td>${title(k)}</td><td>${v[0]}</td><td>${v[1] ?? "max 0.3"}</td></tr>`).join("") +
      `</tbody></table><p class="modal-note">CTU Code Annex 7 Appendix 2. The calculation uses 0.75 × μ (dynamic friction). "Custom" takes a certified value or a tilt test: μ = 0.925 · tan α. Tier friction is the pair between the upper and the lower pallet of a double stack (default wooden pallet on shrink film, μ 0.3): it sets how much of the upper tier its own band must hold, and how much the upper tier drags on the bottom tier.</p>`;
  } else if (kind==="application"){
    heading = "Application conditions – where the strips are bonded";
    const A = DATA.application;
    html = `<table class="info narrow"><thead><tr><th>Wall surface</th><th>Check</th></tr></thead><tbody>` + Object.values(A.surfaces).map(x=>`<tr><td>${esc(x.label)}</td><td style="white-space:normal;text-align:left">${esc(x.msg)}</td></tr>`).join("") +
      `</tbody></table><table class="info narrow" style="margin-top:12px"><thead><tr><th>Wall condition</th><th>Check</th></tr></thead><tbody>` + Object.values(A.conditions).map(x=>`<tr><td>${esc(x.label)}</td><td style="white-space:normal;text-align:left">${esc(x.msg)}</td></tr>`).join("") +
      `</tbody></table><p class="modal-note">${esc(A.source)}. Minimum application temperature ${A.minApplyC} °C; below ${A.coldApplyC} °C the calculator asks for the cold-application steps.</p>`;
  } else if (kind==="floorcond"){
    heading = "Floor condition";
    html = `<table class="info narrow"><thead><tr><th>Condition</th><th>Effect on μ</th></tr></thead><tbody>` +
      [["Swept clean, dry","table value"],["Swept clean, wet","wet value of the pair, or max 0.3"],["Not swept clean","max 0.3"],["Frost, ice or snow","max 0.2"],["Oily, greasy or slip sheets","0.1"]].map(([a,b],i)=>`<tr class="${Object.keys(FLOOR_COND)[i]===state.floorcond?"sel":""}"><td>${a}</td><td>${b}</td></tr>`).join("") +
      `</tbody></table><p class="modal-note">CTU Code Annex 7 §2.2.2: the floor and the cargo base must be clean and dry; otherwise friction is reduced or cannot be relied on.</p>`;
  } else if (kind==="product"){
    heading = "TY-GARD types";
    html = `<table class="info narrow"><thead><tr><th>Type · SKU · patch</th><th>daN per band</th><th>Width</th><th>MSL at ${Math.round((+state.msl||0.75)*100)} %</th></tr></thead><tbody>` +
      BANDS.map(p=>`<tr class="${p.name===state.product?"sel":""}"><td>${esc(p.name)}<br><span class="sku">${esc(p.sku)} · ${esc(p.patchSku)}</span></td><td>${kg(p.t)} daN</td><td>${p.w} cm</td><td>${kg(p.t*(+state.msl||0.75))} daN</td></tr>`).join("") +
      `</tbody></table><p class="modal-note">${esc(DATA.products.note)}</p>`;
  } else if (kind==="msl"){
    heading = "Band capacity (MSL)";
    html = `<table class="info narrow"><thead><tr><th>Basis</th><th>Reduction</th><th>MSL</th>${BANDS.map(p=>`<th>${p.name}</th>`).join("")}</tr></thead><tbody>` +
      Object.keys(MSL_OPTS).map(k=>`<tr class="${k===state.msl?"sel":""}"><td style="white-space:normal">${MSL_OPTS[k].split(" – ")[1]}</td><td>${Math.round((1-k)*100)} %</td><td>${Math.round(+k*100)} %</td>${BANDS.map(p=>`<td>${kg(p.t*+k)} daN</td>`).join("")}</tr>`).join("") +
      `</tbody></table><p class="modal-note">The MSL (maximum securing load) is the share of the breaking strength a lashing may be loaded to. The TY-GARD types, SKU and daN come from the Gardian SKU list (Europe, December 2026). The CTU Code (Annex 7 §2.4.2) has no row for TY-GARD; the default treats an TY-GARD as a single-use web lashing, MSL 75 % of breaking strength. 70 % (single-use steel band) and 50 % (reusable web lashing) are more conservative. 100 % uses the label strength without reduction and is not a CTU Code MSL.</p>`;
  } else if (kind==="striplen"){
    heading = "Strip length";
    html = `<table class="info narrow"><thead><tr><th>Strip</th><th>Adhesive end</th><th>Free tail</th><th>Tail overlap on a 235 cm face</th><th>Tail overlap on a 246 cm face (PW)</th></tr></thead><tbody>` +
      [[366,152,214]].map(([l,a,t])=>`<tr class="${String(l)===String(state.striplen)?"sel":""}"><td>${l} cm</td><td>${a} cm</td><td>${t} cm</td><td>${2*t-235} cm</td><td>${2*t-246} cm</td></tr>`).join("") +
      `</tbody></table><p class="modal-note">Every band is two strips: the adhesive end of each strip is bonded to the side wall beside the cargo ahead of the face, the two tails cross the face and are joined with the patch (${PATCH_LEN} cm). The overlap must at least take the patch. Band strips are taken as 366 cm long. A reverse band is one 610 cm piece (183 cm adhesive + 244 cm free + 183 cm adhesive) bonded on both walls behind the face.</p>`;
  } else if (kind==="tsl"){
    heading = "TSL – transport stability level";
    const r = lastResult, need = r ? Math.max(r.aF, r.aR, r.aT) : null;
    const T = [["1","1.0 g","Very stable – any route in the CTU Code"],["2","0.8 g","Stable – road braking forward (0.8 g), sea area C sideways"],["3","0.5 g","Road rearward and sideways (0.5 g), sea area A sideways"],["4","0.35 g","Limited – sea area A lengthwise (0.3 g) only"],["5","0.18 g","Weak – needs support over the whole face"]];
    html = `<p style="margin:4px 0 10px; max-width:600px">The TSL says how much acceleration a <b>unit load</b> (the goods, wrapping and pallet together) withstands before it deforms or shifts on the pallet. It is found by an acceleration or tilt test of the wrapped pallet (EUMOS 40509) and is stated by the shipper or the packer.</p>
      <table class="info narrow" style="width:600px"><thead><tr><th>TSL</th><th>Tested to</th><th>Meaning</th></tr></thead><tbody>` +
      T.map(([k,g,t])=>`<tr class="${k===state.tsl?"sel":""}"><td>TSL ${k}</td><td>${g}</td><td style="white-space:normal">${t}</td></tr>`).join("") +
      `</tbody></table><p class="modal-note" style="max-width:600px">${need != null ? `This route reaches <b>${need} g</b>. ` : ""}When the TSL of the pallets is lower than the route needs, a band or strap across the face can hold the load while the unit load itself collapses behind it: improve the wrapping or strapping, or support the whole face with a bulkhead (CTU Code 2025, Annex 10 §4.2). "Not stated" skips this check and adds a note on the Check tab.</p>`;
  } else if (kind==="bagtype"){
    heading = "Dunnage bags – level 1 – 4";
    html = `<table class="info narrow" style="width:860px"><thead><tr><th>Bag</th><th>Level</th><th>Size (mm)</th><th>Working bar</th><th>Burst bar</th><th>Max gap cm</th><th>Capacity single use (SF 0.75)</th><th>Capacity reusable (SF 0.5)</th><th>Contact area at max gap (§4.4.1)</th></tr></thead><tbody>` +
      AIRBAGS.map(b=>`<tr><td>${b[8]}</td><td>${b[7]}</td><td>${b[0]}</td><td>${b[3]}</td><td>${b[4]}</td><td>${b[5]}</td><td>${kg(b[1]*b[2]*10*9.81*b[4]*0.75*100)} daN</td><td>${kg(b[1]*b[2]*10*9.81*b[4]*0.5*100)} daN</td><td>${(Math.max(0,b[1]-Math.PI*b[5]/200)*Math.max(0,b[2]-Math.PI*b[5]/200)).toFixed(2)} m²</td></tr>`).join("") +
      `</tbody></table><p class="modal-note">Capacities at full contact area; the calculator reduces the area for the actual gap (A = (b − π·d/2)(h − π·d/2)), CTU Code Annex 7 Appendix 4, and takes the lowest level that holds the force unless a level is chosen under Transversal securing. Contact area per CTU Code Annex 7 §4.4.1, A = (b − π·d/2)(h − π·d/2); the stack must back at least 70 % of it, otherwise the bag is not offered. Bags never fill the doorway.</p>`;
  } else if (kind==="floor"){
    heading = "Floor positions";
    html = `<p class="tg-intro">Number of pallets on the floor of the unit, from the pallet configuration workbook; set automatically when the unit and transport type are chosen and editable for part loads.</p>` +
      `<table class="info"><thead><tr><th>Unit</th><th>Europallet</th><th>Blockpallet</th><th>Containerpallet</th></tr></thead><tbody>` +
      Object.keys(CTU).map(k=>`<tr class="${k===state.ctu?"sel":""}"><td>${esc(k)}</td><td>${cfgMax(k,"EUROPALLET")}</td><td>${cfgMax(k,"BLOCKPALLET")}</td><td>${cfgMax(k,"CONTAINERPALLET")}</td></tr>`).join("") + `</tbody></table>`;
  } else {
    heading = "Pallet data";
    html = `<table class="info narrow"><colgroup>${"<col>".repeat(5)}</colgroup><thead><tr><th>Pallet</th><th>L (cm)</th><th>W (cm)</th><th>H max (cm)</th><th>Max load (kg)</th></tr></thead><tbody>` +
      Object.entries(PALLETS).filter(([k])=>PALLET_INFO[k]).map(([k,p])=>`<tr class="${k===state.pallet?"sel":""}"><td>${p.label}</td><td>${p.L}</td><td>${p.W}</td><td>${PALLET_INFO[k].H}</td><td>${kg(PALLET_INFO[k].pay)}</td></tr>`).join("") +
      `</tbody></table><p class="modal-note">Highlighted row is the current selection. <b>Custom pallet</b>: enter length, width, height and weight per pallet type in the cargo table (e.g. Ford 120 × 100 × 105 cm); the pallets are packed from the front wall, two high where stackable, and secured per tier like standard pallets. <b>Floor loaded</b>: units are stacked as high as the unit allows and secured as one block.</p>`;
  }
  $("modal-title").textContent = heading; $("modal-body").innerHTML = html;
  applyUnits($("modal-body"));
  lastFocus = document.activeElement; $("modal").hidden = false; $("modal-close").focus();
}
function closeInfo(){ $("modal").hidden = true; if (lastFocus) lastFocus.focus(); }
document.addEventListener("click", e=>{ const b = e.target.closest && e.target.closest("[data-info]"); if (b) openInfo(b.dataset.info); });
$("modal-close").addEventListener("click", closeInfo);
$("modal").addEventListener("click", e=>{ if (e.target.id==="modal") closeInfo(); });
document.addEventListener("keydown", e=>{ if (e.key==="Escape" && !$("modal").hidden) closeInfo(); });


/* ====================== page layout (from the Cargo Securement 3.0 trimmed layout (mock-up deck of 22 Nov 2026) ======================
   Tabs Route, Cargo, Load Plan, Longitudinal, Transversal, Check, Diagram (axle weights left in v4.0); a summary column on the right of every tab.
   The input pages carry no comments, validation or checks: every check is listed on the Check tab, whose label turns red
   when one fails. The calculation engine (compute) is unchanged. */

function missingInputs(){
  return [!CTU[state.ctu] && "CTU", !PALLETS[state.pallet] && "pallet type", !MODES[state.mode] && "route", !(state.friction in FRICTION) && "friction"].filter(Boolean);
}
function ctuShort(){ return String(state.ctu).replace(" CONTAINER","").replace(/ TRAILER$/, ""); }
const shortProd = n => String(n).replace(/^TY-GARD /, "").replace(/ daN$/, "");   // "TY-GARD 5,000 daN" → "5,000"
const stTxt = (ok, t)=>`<span class="st${ok ? "" : " bad"}">${t ?? (ok ? "OK" : "NOK")}</span>`;

/* ---------- summary column ---------- */
function sideSummary(r){
  // the same column on every tab (8 Dec 2026): unit and route, cargo, securement per direction, wall strength
  const sp = (v, cls)=>`<span${cls ? ` class="${cls}"` : ""}>${v}</span>`;
  const row = (k, v, cls)=>`<div class="sr"><span>${k}</span>${sp(v, cls)}</div>`;
  const row3 = (k, v, st, cls)=>`<div class="sr s3"><span>${k}</span>${sp(v, "v")}${sp(st, cls)}</div>`;
  const head = (k, v, cls)=>`<div class="sr sh"><span>${k}</span>${sp(v, cls)}</div>`;
  const card = h=>`<div class="sum">${h}</div>`;
  const has = !!(r && r.rows.length), c = CTU[state.ctu];
  const sea = (MODES[state.mode] || []).includes("SEA");
  const unitLbl = /TRAILER/.test(state.ctu) ? "Trailer" : "Container";
  let h = card(head(unitLbl, c ? esc(ctuShort()) : "–") + row("Route", MODES[state.mode] ? esc(routeLabel(state.mode).replace(/ \+ /g, "+")) : "–") + row("Sea Area", sea && state.sea ? esc(state.sea) : "–"));
  h += card(head("Cargo weight", has ? `${kg(r.totalWt)} kg` : "–", has && r.capPct > 1 ? "bad" : "") + row("Max. payload", c ? `${kg(c.pay)} kg` : "–") + row("VGM", has && r.tare ? `${kg(r.totalWt + r.tare)} kg` : "–")
    + row("Class", state.dg === "YES" ? "Dangerous goods" : has ? "General cargo" : "–"));
  const wt = v => `${kg(v || 0)} kg`;
  h += card(has && r.FL ? head("Units loaded", r.totalQty) + row("Floor stacks", r.lowerCount) + row("Total weight", wt(r.totalWt))
    : head("Units loaded", has ? r.totalQty : "–") + row("Bottom", has ? `${r.lowerCount} · ${wt(r.lowerWt)}` : "–") + row("Upper", has ? `${r.upperCount} · ${wt(r.upperWt)}` : "–"));
  const b = has && r.bagRes, pk = b && b.pick;
  const C = has && r.methods && r.methods.chosen, short = {adhesive:"TY-GARD", blocking:"Blocking & bracing", topover:"Top-over straps", direct:"Direct straps", cord:"Cord straps"};
  const okTxt = ok => ok ? "OK" : "NOK";
  if (C){
    const st = d => C.status[d], m = d => st(d).none ? "choose" : short[st(d).id], ok = d => !st(d).none && st(d).hold;
    const bag = b && b.filler ? esc(b.filler.label.split(" (")[0]) : pk ? `L${pk.bg[7]} – ${esc(pk.bg[0].replace(/\s*x\s*/i, " × "))} mm` : b ? "no fit" : "–";
    h += card(head("Securement", !C.complete ? "choose" : okTxt(C.ok), !C.complete ? "" : C.ok ? "okc" : "bad")
      + row3("Forward", m("fwd"), okTxt(ok("fwd")), ok("fwd") ? "okc" : "bad") + row3("Rearward", m("rear"), okTxt(ok("rear")), ok("rear") ? "okc" : "bad")
      + row3("Sideways", m("side"), okTxt(ok("side")), ok("side") ? "okc" : "bad") + row("Gap filler", bag, b && !b.ok ? "bad" : ""));
  } else h += card(head("Securement", "–") + row("Forward", "–") + row("Rearward", "–") + row("Sideways", "–") + row("Gap filler", "–"));
  // wall strength: front wall 0.4 P, side wall 0.6 P (CTU Code Annex 7)
  const wall = (x, name)=>{
    if (!has || !x) return `<div class="wallb">${head(name, "–")}</div>`;
    if (x.open) return `<div class="wallb">${head(name, "not loaded")}</div>`;
    if (x.cap == null) return `<div class="wallb">${head(name, "not rated", "bad")}</div>`;
    const u = x.cap ? x.need/x.cap : 0, ok = x.ok !== false && u <= 1 + 1e-9;
    return `<div class="wallb">${head(name, okTxt(ok), ok ? "okc" : "bad")}<div class="wpct ${ok ? "" : "bad"}">${pct(u)}</div><div class="capbar ${ok ? "" : "over"}"><i style="width:${Math.min(100, u*100)}%"></i></div></div>`;
  };
  const rf = has && r.wallFront, rs = has && r.wallSide;
  h += card(wall(rf, `Wall strength forward${rf && rf.r != null && !rf.unrated ? ` (${rf.r}P)` : ""}`) + wall(rs, `Wall strength side${rs && rs.r != null && !rs.unrated ? ` (${rs.r}P)` : ""}`));
  return h;
}

/* ---------- Load plan ---------- */
function endLabels(X, L, y0, h){
  return `<text transform="translate(${(X(0)-9).toFixed(1)} ${(y0+h/2).toFixed(1)}) rotate(-90)" text-anchor="middle" font-size="10.5" font-weight="700" class="muted">FRONT</text><text transform="translate(${(X(L)+11).toFixed(1)} ${(y0+h/2).toFixed(1)}) rotate(90)" text-anchor="middle" font-size="10.5" font-weight="700" class="muted">DOORS</text>`;
}
function plan2dSvg(r){
  const L = Math.max(r.ctu.L, r.layoutLen), W = 900, padL = 116, padR = 44, cw = W - padL - padR, X = m => padL + m/L*cw;
  const sideH = 128, viewH = 112;
  let y = 14, s = "";
  const rowLabel = (y0, h, lines) => lines.map((t,i)=>`<text x="12" y="${(y0 + h/2 - (lines.length-1)*8 + i*16 + 4).toFixed(1)}" font-size="13" font-weight="700" class="muted">${t}</text>`).join("");
  s += rowLabel(y, sideH, ["Side view"]) + endLabels(X, r.ctu.L, y, sideH) + sideView(r, X, y, sideH, L, {noLabel:true, noCog:true, fill:"var(--sand)"});
  // dimension lines under the side view: bottom stack, upper stack and the void at the doors
  const dim = (x0, x1, yy, txt) => { const a = X(x0), b = X(x1); return `<line x1="${a}" x2="${b}" y1="${yy}" y2="${yy}" stroke="var(--grey)" stroke-width="1"/><line x1="${a}" x2="${a}" y1="${yy-4}" y2="${yy+4}" stroke="var(--grey)"/><line x1="${b}" x2="${b}" y1="${yy-4}" y2="${yy+4}" stroke="var(--grey)"/><text x="${(a+b)/2}" y="${yy-4}" text-anchor="middle" font-size="10.5" class="muted mono">${txt}</text>`; };
  const cm = m => `${Math.round(m*100)} cm`;
  let yd = y + sideH + 22;
  const bb = r.bottom.blocks || [], ub = (!r.FL && r.upper.blocks) || [];
  if (bb.length) s += dim(bb[0].x0, bb[bb.length-1].x1, yd, cm(bb[bb.length-1].x1 - bb[0].x0));
  if (r.doorGap > 0.05) s += dim(r.layoutLen, r.ctu.L, yd, `void ${cm(r.ctu.L - r.layoutLen)}`);
  if (ub.length && ub[0].x0 != null){ yd += 16; s += dim(ub[0].x0, ub[ub.length-1].x1, yd, cm(ub[ub.length-1].x1 - ub[0].x0)); }
  y = yd + 22;
  const tv = (mode, labels) => { s += rowLabel(y, viewH, labels) + endLabels(X, r.ctu.L, y, viewH) + topView(r, X, y, viewH, mode, {noLabel:true, fill:"var(--sand)"}); y += viewH + 30; };
  if (r.FL) tv("combined", ["Top view"]);
  else if ((state.split || state.showp) && r.upper.W){ tv("lower", ["Top view", "Bottom stack"]); tv("upper", ["Top view", "Upper stack"]); }
  else tv("combined", ["Top view"]);
  return `<svg viewBox="0 0 ${W} ${y - 10}" width="100%" role="img" aria-label="Load plan: side view and loading patterns">${s}</svg>`;
}
// "Upper stack to rear" options; custom pallets move in whole rows (a REVERSE band needs a full row at the front face of the upper stack)
function fillShift(sl, r){
  const max = Math.max(0, r.shiftAuto || 0);
  const steps = r.shiftSteps && r.shiftSteps.length ? r.shiftSteps : Array.from({length:max + 1}, (_,i)=>i), cur = r.shiftSteps ? (r.shift || 0) : Math.min(+state.shift || 0, max);
  sl.innerHTML = steps.map((v,i)=>`<option value="${v}">${v ? (r.shiftSteps ? `${i} row${i > 1 ? "s" : ""} to the rear` : `${v} position${v > 1 ? "s" : ""} to the rear`) : "At the front wall"}</option>`).join("");
  sl.value = String(cur); if (r.shiftSteps) state.shift = cur;
  sl.disabled = !r.plan.length || r.upperCount === 0 || !!r.FL;
}
function renderPlan(r){
  const n = r.plan.length, sl = $("shift");
  fillShift(sl, r); sl.disabled = !n || r.upperCount === 0 || !!r.FL; $("shift-pill").hidden = !!r.FL;
  if (!n){ $("plan-side").hidden = true; return; }
  $("plan-side").hidden = false;
  // the 2D load plan is replaced by the load diagram (6 Dec 2026); only the CoG, 60/50 and 5 t/m checks are drawn here
  if (false){ const keys = planKeyRows(r).filter(k=>k.col);
  const legend = `<div class="legend">${state.showp ? r.rows.map(x=>`<span><i class="sw" style="background:${pcol(x.id).bg}"></i>${x.id} · ${x.wt} kg</span>`).join("") : `<span><i class="sw" style="background:var(--lower)"></i>Bottom layer</span><span><i class="sw" style="background:var(--upper)"></i>Upper layer</span><span><i class="sw" style="background:#FDE8D0"></i>Turned pallet</span>`}
    ${keys.map(k=>`<span><i class="sw" style="background:${k.col}"></i>${esc(k.label.replace(/ barrier$/, "").replace(/REVERSE$/, "REVERSE (front face of the upper stack)"))}</span>`).join("")}</div>`;
  $("plan").innerHTML = `<div class="scroll"><div style="min-width:560px">${plan2dSvg(r)}</div></div>` + legend; }
  const c = cog3d(r), fr = r.split, splitOK = fr.front <= .6 && fr.rear <= .6;
  $("plan-cog").innerHTML = `<div class="cogv"><div class="sec-h"><span>CoG</span>${stTxt(splitOK)}</div>` + (c ? `
      <div class="rr"><span>X</span><span>${Math.round(c.len*100)} cm</span></div>
      <div class="rr"><span>Y</span><span>${Math.round(c.wid*100)} cm</span></div>
      <div class="rr"><span>Z</span><span>${Math.round(c.z*100)} cm</span></div>` : "") + `</div>`;
  $("plan-split").innerHTML = `<div class="sec-h" style="text-transform:none"><span>60/50 Rule</span>${stTxt(splitOK)}</div>
    <div class="barlbl"><span class="${fr.front > .6 ? "bad" : ""}">${pct(fr.front)}</span><span class="${fr.rear > .6 ? "bad" : ""}">${pct(fr.rear)}</span></div>
    <div class="splitbar"><i style="width:${fr.front*100}%;${fr.front > .6 || fr.rear > .6 ? "background:var(--crit)" : ""}"></i><i style="width:${fr.rear*100}%"></i></div>
    <div class="barsub"><span>Front</span><span>Rear</span></div>`;
  $("plan-chart").innerHTML = `<div class="sec-h" style="text-transform:none"><span>5T/m bridge rule</span>${stTxt(r.bridgeOK)}</div>${chartSvg(r)}`;
}

/* ---------- Longitudinal ---------- */
function tier3(name, L, count, r, H){
  const prod = r.product, need = !r.wallFront.ok;
  const head = `<div class="sec-h"><span>${name}</span><span class="num">${count} ${r.FL ? "units" : "pallets"} – ${kg(L.W)} kg</span></div>`;
  if (!L.W) return `<div class="blk tier3">${head}<p class="empty">–</p></div>`;
  let rows = `<div class="rr"><span>F required</span><span>${kg(L.fs || 0)} daN</span></div>`;
  if (!prod) rows += `<div class="rr em"><span class="bad">No band fits</span><span></span></div>`;
  else {
    rows += `<div class="rr em"><span>${L.n} × ${prod.name}</span><span class="${L.use > 1 ? "bad" : ""}">${pct(L.use)} MSL</span></div>`;
    const usesRev = need ? (L.nF || 0) > 0 : (L === r.upper && !!L.rev), nRev = need ? L.nF : L.nRev;
    if (usesRev && nRev > 0){ const u = L.fsF/(nRev*r.revMsl); rows += `<div class="rr em"><span>${nRev} × ${(r.revProd || TG_REV).name}</span><span class="${u > 1 ? "bad" : ""}">${pct(u)} MSL</span></div>`; }
  }
  const b = r.FL ? r.bandHeights : (L === r.upper ? r.bandHeightsUpper : r.bandHeights);
  const sketch = b && prod ? tierSketch(b, H, L === r.upper ? {h:r.lowerH, where:"below"} : (!r.FL && r.upper.W ? {h:r.upperH, where:"above"} : null)) : "";
  return `<div class="blk tier3">${head}<div class="tier-body"><div class="tier-rows">${rows}</div>${sketch ? `<div class="sk">${sketch}</div>` : ""}</div></div>`;
}
// the band classes side by side; a click on a row selects that product, the Automatic box returns to the lightest band that secures the load
function products3(r){
  if (!r.product) return "";
  const manual = state.product !== "AUTO";
  const rows = r.compare.map(x=>`<tr data-prod="${x.c.name}" class="${x.c.name === r.product.name ? "sel" : ""}" title="Select ${x.c.name}"><td>${x.c.name}</td><td class="r">${FU(x.c.t)}</td>
    <td class="r">${x.nB}</td><td class="r${x.useB > 1 ? " nok" : ""}">${r.bottom.W ? pct(x.useB) : "–"}</td>
    <td class="r">${r.upper.W ? x.nU : "–"}</td><td class="r${x.useU > 1 ? " nok" : ""}">${r.upper.W ? pct(x.useU) : "–"}</td>
    <td class="r">${x.nB + x.nU}</td></tr>`).join("");
  return `<div class="blk"><div style="overflow-x:auto"><table class="cmp pick"><thead><tr><th>TY-GARD</th><th class="r">${FUN()}</th><th class="r">${r.FL ? "Block" : "Bottom"}</th><th class="r">MSL%</th><th class="r">Upper</th><th class="r">MSL%</th><th class="r">BANDS/CTU</th></tr></thead><tbody>${rows}</tbody></table></div>
    <div class="cks" style="margin:10px 0 0"><label class="ck" for="prod-auto"><input type="checkbox" id="prod-auto" ${manual ? "" : "checked"}>Automatic</label></div></div>`;
}
function wall3(r, which){
  const x = which === "front" ? r.wallFront : r.wallSide, ttl = `Wall strength${x.unrated || x.r == null ? "" : ` (${x.r}P)`}`;
  if (which === "front" && x.open) return `<div class="blk"><div class="sec-h" style="text-transform:none"><span>Front wall</span><span class="st">Not loaded</span></div><div class="barsub"><span>Cargo starts ${Math.round(r.frontGap*100)} cm from the front wall – forward direction held by ${esc(r.methods && r.methods.chosen ? r.methods.chosen.status.fwd.by : `${r.revBands} × ${TG_REV.name}`)}</span></div></div>`;
  if (x.cap == null) return `<div class="blk"><div class="sec-h" style="text-transform:none"><span>${ttl}</span><span class="st bad">Not rated</span></div></div>`;
  const u = x.cap ? x.need/x.cap : 0, ok = x.ok !== false && u <= 1 + 1e-9;
  return `<div class="blk"><div class="sec-h" style="text-transform:none"><span>${ttl}</span>${stTxt(ok)}</div>
    <div class="barlbl"><span class="${ok ? "" : "bad"}">${pct(u)}</span></div><div class="capbar ${ok ? "" : "over"}"><i style="width:${Math.min(100, u*100)}%"></i></div><div class="barsub"><span>${which === "front" ? "Front" : "Side"}</span></div></div>`;
}
function renderLayers(r){
  // Securement tab (8 Dec 2026): longitudinal per stack, transversal, the TY-GARD types, then any alternative method chosen
  const none = !r.rows.length || !r.plan.length;
  if (none){ for (const id of ["layers","sec-products","sec-alt"]) $(id).innerHTML = ""; return; }
  const tiers = r.FL ? tier3("Longitudinal – cargo block", r.bottom, r.totalQty, r, r.blockH)
    : tier3("Longitudinal – bottom stack", r.bottom, r.lowerCount, r, r.lowerH) + (r.upper.W ? tier3("Longitudinal – upper stack", r.upper, r.upperCount, r, r.upperH) : "");
  const C = r.methods && r.methods.chosen, bands = !C || C.bands.rear || C.bands.fwd;
  $("layers").innerHTML = bands ? `<div class="cols2 sec-cols">${tiers}</div>` : "";
  $("sec-products").innerHTML = bands ? products3(r) : "";
  $("sec-alt").innerHTML = chosenPanels(r, ["fwd","rear","side"]);
}
$("sec-products").addEventListener("click", e=>{ const tr = e.target.closest("tr[data-prod]"); if (!tr || e.target.closest("button")) return; state.product = state.product === tr.dataset.prod ? "AUTO" : tr.dataset.prod; scheduleRender(); });
$("sec-products").addEventListener("change", e=>{ if (e.target.id !== "prod-auto") return; state.product = e.target.checked ? "AUTO" : (lastResult && lastResult.product ? lastResult.product.name : "AUTO"); scheduleRender(); });

/* ---------- Transversal ---------- */
// cross-section pictures in the style supplied on 22 Nov 2026 (schematic, not to scale): pallets on their decks seen from the doors, bag(s) in the void.
// mode "one" = one bag across the tiers, cargo flush with the pallets; "tier" = one bag per tier, cargo set in from the pallet edge; bag false = no bag drawn
function bagPicSvg(n, tiers, mode, bag){
  const W = 220, H = 240, inset = mode === "tier" ? 5 : 0, x0 = 4, x1 = W - 4, top = mode === "tier" ? 16 : 18, deck = 8, bot = H - 4;
  const left = n <= 1 ? 1 : Math.floor(n/2), right = n <= 1 ? 0 : n - left, voidW = n <= 1 ? 34 : mode === "tier" ? 12 : 24;
  const colW = (x1 - x0 - voidW - (inset ? 2*inset : 0)) / Math.max(1, left + right), tierH = (bot - top - tiers*deck) / tiers;
  let s = `<rect x="2" y="2" width="${W - 4}" height="${H - 4}" fill="#FAFAFA" stroke="#BFBFBF" stroke-width="3"/>`;
  const cols = [];                                                  // [x, width] of every pallet column, the void after the left group
  for (let i = 0; i < left + right; i++) cols.push([x0 + inset + i*colW + (i >= left ? voidW : 0), colW]);
  const vx0 = x0 + inset + left*colW, vx1 = vx0 + voidW;
  for (let t = 0; t < tiers; t++){
    const yDeck = bot - t*(tierH + deck) - deck, yTop = yDeck - tierH, fill = t === 0 ? "#D9D9D9" : "#FAFAFA";
    for (const [x, w] of cols){
      const ci = mode === "tier" ? 9 : 0, edge = x < vx0;           // cargo set in from the pallet edge on the void side
      s += `<rect x="${(x + (edge ? 0 : ci) + (mode === "tier" ? 4 : 0)).toFixed(1)}" y="${yTop.toFixed(1)}" width="${(w - ci - (mode === "tier" ? 4 : 0)).toFixed(1)}" height="${tierH.toFixed(1)}" fill="${fill}" stroke="#BFBFBF" stroke-width="1.2"/>`;
      s += `<rect x="${(x - (mode === "tier" && edge && x === cols[0][0] ? inset : 0)).toFixed(1)}" y="${yDeck.toFixed(1)}" width="${(w + (mode === "tier" && x === cols[0][0] ? inset : 0) + (mode === "tier" && x === cols[cols.length - 1][0] && !edge ? inset : 0)).toFixed(1)}" height="${deck}" fill="#808080" stroke="#BFBFBF" stroke-width="1"/>`;
    }
  }
  if (bag){
    const bw = 16, bx = (n <= 1 ? vx0 + voidW/2 : (vx0 + vx1)/2) + (mode === "tier" ? 4.5 : 0) - bw/2, pill = (y, h)=>`<rect x="${bx.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" rx="8" fill="#9EC8CF"/>`;
    if (mode === "tier" && tiers > 1) for (let t = 0; t < tiers; t++){ const yDeck = bot - t*(tierH + deck) - deck; s += pill(yDeck - tierH + 10, tierH - 18); }
    else { const full = bot - top - deck; s += pill(top + full*0.16, full*0.72); }
  }
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${bag ? (mode === "tier" && tiers > 1 ? "One dunnage bag per tier" : "One dunnage bag across the stack") : "Cross-section of the stow"}">${s}</svg>`;
}
function renderTrans(r){
  // transversal block of the Securement tab (8 Dec 2026)
  if (!r.rows.length || !r.plan.length){ $("trans").innerHTML = ""; return; }
  const vT = Math.round(r.voidT*100), vD = Math.round(r.doorGap*100), b = r.bagRes, pk = b && b.pick;
  const nBags = pk ? (b.count || 1) : 0;
  let rows = `<div class="rr"><span>Across the width</span><span class="mid">${vT} cm</span><span class="stc">${vT <= 15 ? stTxt(true) : stTxt(false, "FILL")}</span></div>
    <div class="rr"><span>Space at the doors</span><span class="mid">${vD} cm</span><span class="stc">${stTxt(true)}</span></div>`;
  if (!b) rows += `<div class="rr em"><span>No dunnage bag required</span><span></span></div>`;
  else {
    rows += `<div class="rr"><span>F on dunnage bag</span><span class="mid">${kg(b.Fc)} daN</span><span class="stc"></span></div>`;
    if (pk && b.filler) rows += `<div class="rr em"><span>${b.count || 1} × ${esc(b.filler.label)}</span><span></span></div>`;
    else if (pk){ const u = b.Fc/pk.F, bad = u > 1 || b.geoOK === false || pk.share < 0.7;
      rows += `<div class="rr em"><span>${nBags} × DUNNAGE BAG L${pk.bg[7]} – ${esc(pk.bg[0].replace(/\s*x\s*/i, " × "))} mm</span>${bad ? `<span class="bad">${b.geoOK === false ? "does not fit" : u > 1 ? pct(u) + " MSL" : "contact " + pct(pk.share)}</span>` : "<span></span>"}</div>`; }
    else rows += `<div class="rr em"><span class="bad">No dunnage bag fits</span><span></span></div>`;
  }
  // the row across the width with the largest void: the one the figures refer to
  const secs = r.plan.map(q=>{ const xq = q.x + 0.01, ps = r.plan.filter(o=>o.x <= xq && xq < o.x + o.l).sort((a,b)=>a.y-b.y);
    return {ws:ps.map(o=>Math.round(o.w*100)), free:r.ctu.W*100 - ps.reduce((a,o)=>a + o.w*100, 0)}; });
  const wide = secs.sort((a,b)=>Math.abs(a.free - r.voidT*100) - Math.abs(b.free - r.voidT*100))[0];
  const tiers = !r.FL && r.upperCount ? 2 : 1, n = Math.max(1, wide ? wide.ws.length : 1);
  const pic = `<div class="xpic sm">${bagPicSvg(n, tiers, pk && tiers > 1 ? "tier" : "one", !!pk)}</div>`;
  $("trans").innerHTML = `<div class="cols2 sec-cols"><div class="blk tier3"><div class="sec-h"><span>Transversal</span><span class="num">Annex 7 – App. 4</span></div>
    <div class="tier-body"><div class="tier-rows">${rows}</div><div class="sk">${pic}</div></div></div><div></div></div>`;
}


/* ---------- Check: every check of every page in one place ---------- */
// groups of [status, text]; status ok · nok (failed) · chk (to be checked before proceeding) · inf / off (information only)
function checkGroups(r){
  const G = [], grp = t=>{ const g = {title:t, items:[]}; G.push(g); return (s, txt)=>g.items.push([s, txt]); };
  const miss = missingInputs();
  let a = grp("Route");
  a(miss.length ? "off" : "ok", miss.length ? `To complete: ${miss.join(", ")}` : "Inputs complete");
  if (MODES[state.mode]) a("ok", `Route ${routeLabel(state.mode)}${MODES[state.mode].includes("SEA") ? `, sea area ${state.sea || "C"}` : ""}`);
  if (!r) return G;
  const C = r.methods && r.methods.chosen, bandWords = /band|strip|reverse/i;
  for (const w of r.ctuWarn) if (!C || C.bands.any || !bandWords.test(w)) a("chk", w);
  if (C && r.rows.length){
    a = grp("Securement per direction");
    const dn = {fwd:"Forward", rear:"Rearward", side:"Sideways"};
    for (const d of ["fwd","rear","side"]){ const x = C.status[d]; a(x.none ? "nok" : x.hold ? "ok" : "nok", x.none ? `${dn[d]}: TY-GARD cannot hold this direction – choose an alternative under Compare` : `${dn[d]}: ${x.name} – ${x.by}`); }
    for (const id of new Set(Object.values(C.dir))){ if (!id || id === "adhesive") continue; const row = r.methods.rows.find(x=>x.id === id);
      (row.notes || []).forEach((n, i)=>a(i < (row.warnings || 0) ? "chk" : "inf", `${row.name}: ${n}`)); }
  }
  a = grp("Cargo");
  if (!r.rows.length){ a("off", "No cargo entered"); return G; }
  a(r.capPct <= 1 ? "ok" : "nok", `Cargo ${kg(r.totalWt)} kg = ${pct(r.capPct)} of the maximum payload of ${kg(r.ctu.pay)} kg`);
  if (!r.plan.length){ a("nok", "No load plan could be built for this cargo"); return G; }
  if (!COMMODITY[state.commodity]) a("inf", "Commodity not selected – pick it on the Cargo tab to add its checks");
  for (const x of (r.comChecks || [])){ a(x.status, x.txt); if (x.status === "chk") G[G.length - 1].items[G[G.length - 1].items.length - 1].remind = true; }   // commodity reminders: checked on site, they do not stop the report
  if (!(r.comChecks || []).some(x=>/\(TSL\)|TSL \d/.test(x.txt))) a(state.tsl ? "ok" : "inf", state.tsl ? `Unit load stability: TSL ${state.tsl}` : "Unit load stability (TSL) not stated");
  if (state.dg === "YES") a("inf", "Dangerous goods: pack, segregate and placard according to the IMDG Code; dunnage bags are not accepted for dangerous goods on North American rail");
  if (state.tiersep) a("inf", "Tier separator (plywood) between the tiers – take it into account in the tier friction");
  a = grp("Load plan");
  const splitOK = r.split.front <= .6 && r.split.rear <= .6, peak = Math.max(...r.bins.map(x=>x.load));
  a(splitOK ? "ok" : "nok", `60/50 rule: front ${pct(r.split.front)}, rear ${pct(r.split.rear)}`);
  a(r.bridgeOK ? "ok" : "nok", `5 t/m bridge rule: peak ${(peak/1000).toFixed(1)} t/m`);
  for (const w of r.warnings) a("chk", w);
  for (const w of (r.infos || [])) a("inf", w);
  if (r.stages && r.stages.length){
    a = grp("Multi-drop");
    a("inf", `${r.maxDrop} drops: the last drop is loaded first (front wall), drop 1 at the doors; each drop is its own block with its own band, which stays the door barrier after the earlier drops are unloaded`);
    for (const st of r.stages) a(st.front > 0.6 ? "chk" : "ok", `After drop ${st.after}: ${kg(st.kg)} kg left, up to ${st.end.toFixed(2)} m from the front wall, ${pct(st.front)} of it in the front half of the unit${st.front > 0.6 ? " – ask the haulier to check the axle loads for this part of the trip" : ""}`);
    const bl = (r.bottom.blocks || []); if (bl.length) a("inf", `Bands per drop: ${bl.map(b=>`drop ${b.drop || 1}: ${r.bottom.perFace} × ${r.product ? r.product.name : ""}`).join(" · ")}`);
  }
  if (!C || C.bands.rear || C.bands.fwd){
  a = grp("Longitudinal – TY-GARD");
  if (!r.product) a("nok", "No TY-GARD class secures this load");
  else {
    const need = !r.wallFront.ok, wf = r.wallFront;
    for (const [nm, L] of (r.FL ? [["Cargo block", r.bottom]] : [["Bottom stack", r.bottom], ["Upper stack", r.upper]])){
      if (!L.W) continue;
      a(L.use <= 1 + 1e-9 ? "ok" : "nok", `${nm}: ${L.n} × ${r.product.name} at ${pct(L.use)} MSL`);
      const usesRev = need ? (L.nF || 0) > 0 : (L === r.upper && !!L.rev), nRev = need ? L.nF : L.nRev;
      if (usesRev && nRev > 0){ const u = L.fsF/(nRev*r.revMsl); a(u <= 1 + 1e-9 ? "ok" : "nok", `${nm}: ${nRev} × ${TG_REV.name} at ${pct(u)} MSL`); }
    }
    if (state.product !== "AUTO") a("inf", `${r.product.name} selected by hand`);
    if (wf.open) a("ok", `Cargo starts ${Math.round(r.frontGap*100)} cm from the front wall: the forward direction is held by ${r.revBands} × ${TG_REV.name} (add a bulkhead on the open face)`);
    else if (need) a("chk", `Front wall overloaded (${pct(wf.need/wf.cap)}): the forward load is taken by ${TG_REV.name}`);
    else a("ok", `Front wall at ${pct(wf.need/wf.cap)} of its strength`);
    for (const rc of r.revCheck) a(rc.ok ? "ok" : "nok", `REVERSE free wall, ${rc.tier}, ${rc.where}: ${Math.round(rc.free)} cm (min. ${REV_FREE_WALL} cm)`);
    if (r.tipL && r.tipL.crit) a("inf", `Tipping toward the doors: band placed above the centre of gravity at ${Math.round(r.tipL.cog*100)} cm`);
    if (r.tipF && r.tipF.crit){
      const leg = r.tipF.leg.name.replace(/^(Road|Rail)$/, m=>m.toLowerCase()), tight = r.blockStart < 0.05;
      if (r.frontOpen) a("inf", `Tipping toward the front wall on ${leg}: the open front face is held by ${TG_REV.name} – put the band above the centre of gravity and add a bulkhead`);
      else if (r.upper && r.upper.rev) a("inf", `Tipping toward the front wall on ${leg}: the open front face of the moved double stack is held by ${TG_REV.name}`);
      else if (tight) a("inf", `Tipping toward the front wall on ${leg} (stack ${Math.round(r.tipF.h*100)} cm on a ${Math.round(r.tipF.base*100)} cm base): prevented by the tight stow against the front wall – no gaps between the stacks`);
      else a("chk", `Tipping toward the front wall on ${leg}: stack ${Math.round(r.tipF.h*100)} cm on a ${Math.round(r.tipF.base*100)} cm base and the cargo does not start at the front wall – block the front face or stow tight against the front wall`);
    }
    else if (r.tipF) a("ok", `Tipping toward the front wall: stable (${Math.round(r.tipF.h*100)} cm on ${Math.round(r.tipF.base*100)} cm)`);
  }
  }
  a = grp("Transversal");
  const vT = Math.round(r.voidT*100), b = r.bagRes, pk = b && b.pick;
  if (vT <= 15 && !pk) a("ok", `Void across the width ${vT} cm (max. 15 cm)`);
  if (pk && b.filler) a("ok", `${b.count || 1} gap${(b.count || 1) > 1 ? "s" : ""} over 15 cm filled with ${b.filler.label.toLowerCase()}: ${b.filler.msg}`);
  else if (pk) a(b.ok ? "ok" : "nok", `${b.count || 1} gap${(b.count || 1) > 1 ? "s" : ""} over 15 cm, one dunnage bag each: L${pk.bg[7]} – ${pk.bg[0]} mm, worst gap at ${pct(b.Fc/pk.F)} of its capacity, backed on ${pct(pk.share)} of its contact area (min. 70%)${b.geoOK === false ? " – the bag does not fit the widest gap: fill it with blocking" : ""}`);
  else if (b) a("nok", `Void across the width ${vT} cm: no dunnage bag fits`);
  const ws = r.wallSide;
  a(ws.ok ? "ok" : "nok", `Side wall at ${pct(ws.need/ws.cap)} of its strength`);
  if (r.tipT && r.tipT.crit) a("inf", "Sideways tipping: prevented by a tight stow with the voids filled");
  if (!C || C.bands.any){ a = grp("Application – TY-GARD");
  for (const x of (r.appChecks || [])) a(x.status, x.txt); }
  return G;
}
const fillLabel = r => r.bagRes && r.bagRes.filler ? r.bagRes.filler.label : r.bagRes && r.bagRes.pick ? `Dunnage bag L${r.bagRes.pick.bg[7]} – ${r.bagRes.pick.bg[0]} mm` : "";
const caps_rank = p => BANDS.findIndex(x=>x.name===p.name);
const checksFail = G => G.some(g=>g.items.some(it=>it[0] === "nok" || (it[0] === "chk" && !it.remind)));
function rulesetHtml(r){
  const R = RULESET;
  let legs = [];
  try{ legs = r ? r.legs : (MODES[state.mode] ? routeLegs(withDefaults(state)) : []); }catch(e){ legs = []; }
  const seen = new Set();
  const legLines = legs.filter(l=>{ if (seen.has(l.name)) return false; seen.add(l.name); return true; })
    .map(l=>`<li class="inf">Acceleration – ${esc(l.name.charAt(0).toLowerCase() + l.name.slice(1))}: ${l.fwd} g forward, ${l.rear} g rearward${l.cy === l.rear ? " and sideways" : `, ${l.cy} g sideways`}</li>`).join("");
  const w = r ? r.walls : (CTU[state.ctu] ? WALLS[CTU[state.ctu].walls] : null) || WALLS.CONTAINER;
  const pf = Math.round((r ? r.MSL_FACTOR : (+state.msl || 0.75))*100), lim = RULESET.limits;
  return `<div class="ckg"><div class="sec-h" style="text-transform:none"><span>${esc(R.label)}${/CTU/.test(R.short) ? " – Annex 7" : ""}</span></div><ul class="vlist">
    ${legLines || `<li class="inf">Acceleration: per leg of the route</li>`}
    <li class="inf">Friction: 0.75 × μ${r ? ` (μ = ${r.mu})` : ""}</li>
    <li class="inf">Wall strength: ${w.front == null ? "walls not rated" : `front wall ${w.front} P, side wall ${w.side} P`}</li>
    <li class="inf">Voids: max. ${Math.round(lim.maxVoidM*100)} cm per direction; no dunnage bags in the doorway</li>
    <li class="inf">Band capacity: MSL = ${pf} % of the stated strength</li></ul></div>`;
}
function renderCheck(r){
  const G = checkGroups(r);
  $("checks").innerHTML = rulesetHtml(r) + G.map(g=>`<div class="ckg"><div class="sec-h"><span>${esc(g.title)}</span>${g.items.some(([s])=>s === "nok" || s === "chk") ? stTxt(false, "Check") : g.items.some(([s])=>s === "ok") ? stTxt(true) : ""}</div>
    <ul class="vlist">${g.items.map(([s,t])=>`<li class="${s}">${esc(t)}</li>`).join("")}</ul></div>`).join("") +
    `<div class="ckg"><div class="sec-h"><span>Disclaimer</span></div><p class="small" style="margin:6px 8px 0;line-height:1.5;letter-spacing:.03em">${esc(DISCLAIMER)}</p></div>`;
  return G.some(g=>g.items.some(([st])=>st === "nok")) ? "nok" : checksFail(G) ? "chk" : false;
}

/* ---------- commodity table (the "i" next to Commodity) ---------- */
function commodityRuleText(name){
  const R = COM_RULES.types[name]; if (!R) return "";
  const fit = R.fit === "no" ? "Not for TY-GARD. " : R.fit === "check" ? "Bands only with other securing. " : "Suited to TY-GARD. ";
  const load = R.load && PALLETS[R.load] ? `Load type ${PALLETS[R.load].label}. ` : "";
  const ck = {faceBoard:"bulkhead on a soft face", tierSeparator:"tier separator when stacked", maxTwoTiers:"max two high", stackRating:"stacking rating", rolling:"chocks against rolling", pointLoad:"floor point loads", valve:"valve protection", tsl:"unit load stability (TSL)"};
  return fit + load + ((R.checks || []).length ? "Checks: " + R.checks.map(c=>ck[c] || c).join(", ") + "." : "");
}
function openCommodityInfo(){
  openDialog("Commodity – load and packaging types", `<table class="info spec"><thead><tr><th>Load / packaging type</th><th>Common examples</th><th>Typical contents</th><th>Typical container format</th><th>Main securement risks</th><th>In this calculator</th></tr></thead><tbody>` +
    DATA.commodities.types.map(t=>`<tr class="${t.name === state.commodity ? "sel" : ""}"><td style="color:var(--navy);font-weight:700">${esc(t.name)}</td><td>${esc(t.examples)}</td><td>${esc(t.contents)}</td><td>${esc(t.format)}</td><td>${esc(t.risks)}</td><td>${esc(commodityRuleText(t.name))}</td></tr>`).join("") + `</tbody></table>` +
    `<p class="modal-note">${esc(COM_RULES.note || "")}</p>`);
  $("modal-close").focus();
}

async function savePdf(doc, fn, msg){
  const dl = window.claude && window.claude.use ? await window.claude.use("downloads") : null;
  if (dl){
    try{ await dl.save({filename: fn, data: doc.output("blob")}); toast(msg); }
    catch(e){ if (e && e.code === "declined") return; throw new Error(e && e.message ? e.message : String(e)); }
  } else if (await localSave(fn, doc.output("blob"))) toast(msg);
}

/* ---------- save / report dialog ---------- */
function openReport(mode){
  openDialog(mode === "save" ? "Save calculation" : "Create PDF report", `<div class="rform" id="rform">
    <div class="f"><label for="r-customer">Shipper</label><input id="r-customer" type="text" value="${esc(state.customer || "")}" placeholder="Company / site"></div>
    <div class="f"><label for="r-reference">Reference</label><input id="r-reference" type="text" value="${esc(state.reference || "")}" placeholder="Lane, product or quote number"></div>
    <div class="actions">${mode === "save" ? `<button class="btn primary" type="button" id="r-file">Save</button>` : `<button class="btn primary" type="button" id="r-pdf">Create PDF report</button>`}</div></div>`);
  const pull = ()=>{ state.customer = $("r-customer").value; state.reference = $("r-reference").value; $("shipper").value = state.customer; };
  $("rform").oninput = pull;
  if ($("r-file")) $("r-file").onclick = async ()=>{ pull(); if (await saveCalcFile()) closeInfo(); };
  if ($("r-pdf")) $("r-pdf").onclick = async ()=>{ pull(); closeInfo(); await buildPdf(); scheduleRender(); };
  $("r-customer").focus();
}

/* ====================== Load & Securement Diagram (level 1, 22 Nov 2026) ======================
   A second report in the layout of a classic load diagram: title strip, general load details, load forces, key and an
   isometric view seen from the door end – page 1 with the cargo, page 2 with the securement only.
   Level 1 draws what the calculator already knows: palletised and floor-loaded boxes, TY-GARD barriers, the REVERSE
   barrier and dunnage bags. Every figure comes from the calculator's own result (compute); nothing is recalculated here
   except the per-leg load forces, which use the same formula as the engine: F = m·g·(c − f·μ·cz). */
const LD = { W:1224, H:792,
  band:"#1FD3D3", bandTop:"#7BE8E8", bandSide:"#0E9A9A", strip:"#0B8686", hatch:"#075F5F", patch:"#9BEDED", patchInk:"#1479B8",
  rev:"#1586D6", revSide:"#0F6CB0", bag:"#DADADA", bagSide:"#BDBDBD", bagTop:"#EFEFEF",
  wood:"#E2C08F", woodDoor:"#C59E68", woodSide:"#AC8750",
  cargo:[["#EBCBA8","#CDA782","#B48F6B"],["#F1EBCB","#D6CFA8","#BDB68D"],["#D3EBD3","#B1D0B1","#96B796"],["#EDEDED","#D2D2D2","#B9B9B9"],["#D9E6F2","#B7CADB","#9DB2C6"],
         ["#F3DCE0","#D9BCC1","#C0A2A7"],["#E5DCF0","#C8BCD6","#AEA2BD"],["#F5E3C4","#DBC7A3","#C2AE89"],["#D7EEEA","#B6D3CE","#9BBAB5"],["#EEE3D6","#D3C6B6","#BAAC9B"]] };
const ldCol = id => LD.cargo[(Math.max(1, parseInt(String(id).replace(/\D/g, "")) || 1) - 1) % LD.cargo.length];

// per-leg load forces of the whole load, after friction, in daN – the engine's formula applied to every leg of the route
function ldForces(r){
  const f = r.rules.friction.dynamicFactor, seen = new Set(), legs = r.legs.filter(l=>!seen.has(l.name) && seen.add(l.name));
  const F = (c, cz, l)=>Math.max(0, r.totalWt*G*(c - f*r.mu*cz*(l.noFriction ? 0 : 1)));
  return legs.map(l=>({name:l.name.replace(/^Sea area /, "Sea "), fwd:F(l.fwd, l.czL, l), rear:F(l.rear, l.czL, l), lat:F(l.cy, l.czT, l)}));
}
// what the key lists: [label, quantity, kind]
// where the dunnage bags go: the engine's rows of stacks; in a pinwheel stow (no single void, a narrow slot that alternates between the lanes) one bag per slot
function ldBagRows(r){
  const rows = planBagRows(r, "lower"); if (rows.length || !r.plan.length) return rows;
  const xs = [...new Set(r.plan.flatMap(p=>[p.x, p.x + p.l]).map(v=>+v.toFixed(3)))].sort((a, b)=>a - b), out = [];
  for (let i = 0; i + 1 < xs.length; i++){
    const m = (xs[i] + xs[i+1])/2, us = r.plan.filter(p=>p.x < m && p.x + p.l > m).sort((a, b)=>a.y - b.y); if (us.length < 2) continue;
    let y0 = 0, gap = 0, prev = us[0].y + us[0].w;
    for (const p of us.slice(1)){ if (p.y - prev > gap){ gap = p.y - prev; y0 = prev; } prev = Math.max(prev, p.y + p.w); }
    if (gap < 0.10) continue;
    const last = out[out.length - 1];
    if (last && Math.abs(last.x1 - xs[i]) < 1e-6 && Math.abs(last.y0 - y0) < 1e-6 && Math.abs(last.gap - gap) < 1e-6) last.x1 = xs[i+1]; else out.push({x0:xs[i], x1:xs[i+1], y0, gap});
  }
  return out.filter(g=>g.x1 - g.x0 >= 0.5);
}
function methodLabel(r){
  const C = r && r.methods && r.methods.chosen; if (!C) return r && r.product ? r.product.name : "–";
  const short = {adhesive:"TY-GARD", blocking:"Timber blocking", topover:"Top-over straps", direct:"Direct straps", cord:"Cord strap"};
  const ids = [...new Set(["rear","fwd","side"].map(d=>C.dir[d]))].filter(Boolean), tiny = {adhesive:"TY-GARD", blocking:"Timber", topover:"Top-over", direct:"Straps", cord:"Cord strap"};
  if (!ids.length) return "–";
  if (ids.length === 1) return ids[0] === "adhesive" && r.product ? r.product.name : short[ids[0]];
  return ids.map(id=>tiny[id]).join(" + ");
}
// ---- securement items on the banded faces (10 Dec 2026, after the approved diagrams of the Load Diagram Tool):
//      I-beam bulkhead (FIBC, loose drums), corner protectors (IBC, crates, drums on pallets), honeycomb in the face gaps between IBCs,
//      and a bulkhead under the REVERSE bands on an open front face
function ldFaceItems(r){
  const out = {faces:[], rev:[], shape:"carton"}; if (!r || !r.plan || !r.plan.length) return out;
  const u0 = r.PK ? (r.plan[0].st || [])[0] : r.plan[0].lower; out.shape = u0 ? ldShape(r, u0.id) : "carton";
  const C = r.methods && r.methods.chosen, bandsOn = r.product && r.stdBands && (!C || C.bands.rear), revOn = r.product && r.revBands && (!C || C.bands.fwd);
  const unitsOf = up=>r.plan.filter(p=>up ? !!p.upper : true);
  const tierFaces = (tier, up)=>{ if (!tier || !tier.W || !tier.blocks) return;
    for (const blk of tier.blocks){ if (blk.x1 == null) continue; const e = blk.wrap ? blk.wrap.x1 : blk.x1;
      const us = unitsOf(up).filter(p=>Math.abs(p.x + p.l - e) < 0.03).sort((a, b)=>a.y - b.y); if (!us.length) continue;
      const gaps = []; for (let i = 1; i < us.length; i++){ const g0 = us[i-1].y + us[i-1].w, g1 = us[i].y; if (g1 - g0 > 0.02) gaps.push([g0, g1, Math.min(us[i-1].l, us[i].l)]); }
      const base = up ? Math.max(...us.map(p=>+p.lower.h || 0)) : 0, top = up ? base + Math.max(...us.map(p=>+(p.upper && p.upper.h) || 0)) : (r.FL ? (blk.wrap && blk.wrap.h ? blk.wrap.h : (r.blockH || r.lowerH || 0)) : (r.lowerH || 0));
      out.faces.push({e, up, b0:blk.wrap ? blk.wrap.y0 : us[0].y, b1:blk.wrap ? blk.wrap.y1 : us[us.length - 1].y + us[us.length - 1].w, gaps, base, top}); } };
  if (bandsOn){ tierFaces(r.bottom, false); if (!r.FL) tierFaces(r.upper, true); }
  if (revOn && r.bulkhead) for (const [tier, up] of [[r.bottom, false], ...(!r.FL ? [[r.upper, true]] : [])]){
    if (!tier || !tier.blocks || !tier.blocks.length || tier.blocks[0].x0 == null) continue;
    if (!(!r.wallFront.ok ? (tier.nF || 0) > 0 : (up && !!tier.rev))) continue;
    const x0 = tier.blocks[0].x0, us = unitsOf(up).filter(p=>Math.abs(p.x - x0) < 0.03); if (!us.length) continue;
    const base = up ? Math.max(...us.map(p=>+p.lower.h || 0)) : 0, top = up ? base + Math.max(...us.map(p=>+(p.upper && p.upper.h) || 0)) : (r.FL ? (r.blockH || r.lowerH || 0) : (r.lowerH || 0));
    out.rev.push({x0, up, b0:Math.min(...us.map(p=>p.y)), b1:Math.max(...us.map(p=>p.y + p.w)), base, top}); }
  // loose big bags double stacked: one I-beam of 249 cm covers both tiers of a face (Kemira 26-10-AJ-TGDS-006)
  if (r.isFibc && r.pal && r.pal.key === "FIBC") for (const f of out.faces.filter(x=>x.up)){ const lo = out.faces.find(x=>!x.up && Math.abs(x.e - f.e) < 0.05);
    if (lo && f.top <= 252){ lo.top = Math.max(lo.top, f.top); lo.merged = true; out.faces.splice(out.faces.indexOf(f), 1); } }
  out.ibeam = r.bulkType === "ibeam"; out.corners = ["ibc", "crate", "drumpal"].includes(out.shape) ? out.faces.length*2 : 0;
  out.honey = out.shape === "ibc" ? out.faces.reduce((n, f)=>n + f.gaps.length, 0) : 0;
  return out;
}
// the face items as material lines [what, quantity, direction] for the "Material per load" tables (Compare tab and PDF)
function faceMat(r){
  const FI = ldFaceItems(r), out = [];
  if (r.bulkhead && FI.faces.length) out.push([FI.ibeam ? (r.isFibc ? "I-BEAM bulkhead 122 × 249 cm – upright in the middle of the face, under the bands" : "I-BEAM bulkhead over the width of the drums, under the bands") : "Bulkhead (board) over the width of the cargo, under the bands", FI.faces.length, "rear"]);
  if (FI.rev.length) out.push([FI.ibeam ? "I-BEAM bulkhead on the front face, under the REVERSE bands" : "Bulkhead (board) on the front face, under the REVERSE bands", FI.rev.length, "fwd"]);
  if (FI.corners) out.push(["Corner protector on the outer edges of the banded face", FI.corners, "rear"]);
  if (FI.honey) out.push(["Honeycomb / suitable void filler between the units of the face row", FI.honey, "rear"]);
  return out;
}
// installation time with the face items added
const timeWithFace = (r, C)=>fmtMinutes((C ? C.minutes || 0 : 0) + installMinutes(faceMat(r).map(([what, q])=>({what, q}))));
function ldKey(r){
  const k = [], p = r.product, pk = r.bagRes && r.bagRes.pick, C = r.methods && r.methods.chosen;
  if (p && r.stdBands && (!C || C.bands.rear)) k.push([`${p.name} + ${p.patch}`, r.stdBands, "band"]);
  if (p && r.revBands && (!C || C.bands.fwd)) k.push([(r.revProd || TG_REV).name, r.revBands, "rev"]);
  if (C) for (const m of C.mat) if (m.method !== "gap filling" && !/^TY-GARD|^TY-PATCH|^buckles/.test(m.what)) k.push([m.what, m.q, SEC_KIND(m.what)]);
  const FI = ldFaceItems(r);
  if (r.bulkhead && FI.faces.length) k.push([FI.ibeam ? (r.isFibc ? "I-BEAM bulkhead 122 × 249 cm, upright in the middle of the face, under the bands" : "I-BEAM bulkhead over the width of the drums, under the bands") : "Bulkhead (board) over the width of the cargo, under the bands", FI.faces.length, "bulk"]);
  if (FI.rev.length) k.push([`${(r.revProd || TG_REV).name} bulkhead – ${FI.ibeam ? "I-BEAM bulkhead" : "board"} on the front face, under the REVERSE bands`, FI.rev.length, "rbulk"]);
  if (FI.corners) k.push(["Corner protector on the outer edges of the banded face", FI.corners, "corner"]);
  if (FI.honey) k.push(["Honeycomb / suitable void filler between the units of the face row", FI.honey, "honey"]);
  if (pk) k.push([r.bagRes.filler ? r.bagRes.filler.label : `DUNNAGE BAG – L${pk.bg[7]} – ${pk.bg[0].replace(/\s*x\s*/i, " × ")} mm`, r.bagRes.count || 1, "bag"]);
  return k;
}

// ---- which shape a cargo unit is drawn as: the load type first (IBC, FIBC, loose drums), then the commodity of the pallet load
function ldShape(r, id){
  const row = (r.rows || []).find(x=>x.id === id) || {}, pk = r.pal && r.pal.ibc ? "IBC" : r.pal && r.pal.key === "MIX" && PALLETS[row.type] ? PALLETS[row.type].key : r.pal && r.pal.key;
  if (pk === "IBC") return "ibc"; if (pk === "FIBC") return "fibc"; if (pk === "DRUM") return "drum";
  const c = state.commodity || "";
  if (/^IBC/.test(c)) return "ibc"; if (/^FIBC/.test(c)) return "fibc"; if (/^Drums/.test(c)) return r.FL ? "drum" : "drumpal";
  if (/^Bags/.test(c)) return "bags"; if (/^Kegs/.test(c)) return "kegs"; if (/^Jerrycans/.test(c)) return "pails"; if (/^Crates/.test(c)) return "crate";
  if (/^Coils/.test(c)) return "coil"; if (/^Rolls|^Reels/.test(c)) return "roll"; if (/^Bales/.test(c)) return "bale";
  return "carton";
}
// ---- the isometric view: every solid is an axis-aligned box (a = distance from the doors, b = across, z = height in cm), painted back to front
function ldIso(r, cargoOn, box, view){
  // view: "lower" = bottom stack only, "upper" = upper stack only (at its real height in the unit), otherwise the whole load
  const only = !r.FL && (view === "lower" || view === "upper") ? view : null;
  const L = Math.max(r.ctu.L, r.layoutLen || 0), Wd = r.ctu.W, Hc = r.ctu.H*100;
  const C30 = Math.cos(Math.PI/6), S30 = 0.5, zk = 0.01;
  const raw = (a, b, z)=>[(a - b)*C30, -(a + b)*S30 - z*zk];
  const cs = []; for (const a of [0, L]) for (const b of [0, Wd]) for (const z of [0, Hc]) cs.push(raw(a, b, z));
  const minX = Math.min(...cs.map(p=>p[0])), maxX = Math.max(...cs.map(p=>p[0])), minY = Math.min(...cs.map(p=>p[1])), maxY = Math.max(...cs.map(p=>p[1]));
  const sc = Math.min(box.w/(maxX - minX), box.h/(maxY - minY));
  const ox = box.x + (box.w - (maxX - minX)*sc)/2, oy = box.y + (box.h - (maxY - minY)*sc)/2;
  const P = (a, b, z)=>{ const q = raw(a, b, z); return [ox + (q[0] - minX)*sc, oy + (q[1] - minY)*sc]; };
  const n1 = v=>v.toFixed(1), pts = ps=>ps.map(p=>n1(p[0]) + "," + n1(p[1])).join(" ");
  const poly = (ps, fill, stroke, sw, extra)=>`<polygon points="${pts(ps)}" fill="${fill}" stroke="${stroke || "none"}" stroke-width="${sw || .6}" stroke-linejoin="round" ${extra || ""}/>`;
  const line = (p, q, col, w)=>`<line x1="${n1(p[0])}" y1="${n1(p[1])}" x2="${n1(q[0])}" y2="${n1(q[1])}" stroke="${col}" stroke-width="${w}"/>`;
  const faces = (o)=>({ top:[P(o.a0,o.b0,o.z1),P(o.a1,o.b0,o.z1),P(o.a1,o.b1,o.z1),P(o.a0,o.b1,o.z1)], door:[P(o.a0,o.b0,o.z0),P(o.a0,o.b1,o.z0),P(o.a0,o.b1,o.z1),P(o.a0,o.b0,o.z1)], side:[P(o.a0,o.b0,o.z0),P(o.a1,o.b0,o.z0),P(o.a1,o.b0,o.z1),P(o.a0,o.b0,o.z1)] });
  const solid = (o, c, edge)=>{ const f = faces(o); return poly(f.door, c[1], edge) + poly(f.side, c[2], edge) + poly(f.top, c[0], edge); };
  const S = [];                                                        // all solids
  const shr = 0.012, palH = 14;
  // ---- cargo: a pallet slab under every palletised unit, the load above it with carton lines
  const palletised = !r.FL;
  if (cargoOn) for (const p of r.plan){
    const units = r.PK ? (p.st || []) : [p.lower, ...(p.upper ? [p.upper] : [])];
    let z = 0;
    for (const [ui, u] of units.entries()){
      const h = +u.h || 0; if (!(h > 0)) continue;
      if ((only === "lower" && ui > 0) || (only === "upper" && ui === 0)){ z += h; continue; }
      const a0 = Math.max(0.002, L - (p.x + p.l) + shr), a1 = L - p.x - shr, b0 = p.y + shr, b1 = Math.min(Wd - 0.002, p.y + p.w - shr), ph = palletised ? Math.min(palH, h*0.3) : 0;
      const shape = ldShape(r, u.id), loose = shape === "fibc" && r.pal && r.pal.key === "FIBC", php = loose ? 0 : ph;
      if (php) S.push({kind:"pallet", a0, a1, b0, b1, z0:z, z1:z + php, steel:shape === "ibc"});
      // loose drums double stacked: a tier separator (board) on top of the lower drum
      if (ui > 0 && (shape === "drum" || (loose && r.FL))) S.push({kind:"sep", a0:a0 - 0.008, a1:a1 + 0.008, b0:b0 - 0.008, b1:b1 + 0.008, z0:z - 1, z1:z + 1.5});
      S.push({kind:"cargo", shape, a0:a0 + (php ? 0.015 : 0), a1:a1 - (php ? 0.015 : 0), b0:b0 + (php ? 0.015 : 0), b1:b1 - (php ? 0.015 : 0), z0:z + php + (ui > 0 && shape === "drum" ? 1.5 : 0), z1:z + h, id:u.id, fl:!!r.FL});
      z += h;
    }
  }
  // ---- where a barrier lies across the width: the cargo face is followed lane by lane, so a staggered face gives a stepped barrier.
  //      door = true: the door-side face of the block ending at xRef; false: the nose-side face of the block starting at xRef
  const faceSegs = (units, door, xRef)=>{
    const cand = units.map(p=>({b0:Math.max(0, p.y), b1:Math.min(Wd, p.y + p.w), e:door ? p.x + p.l : p.x})).filter(c=>door ? (c.e <= xRef + 0.02 && c.e > xRef - 1.25) : (c.e >= xRef - 0.02 && c.e < xRef + 1.25));
    if (!cand.length) return [{b0:0, b1:Wd, e:xRef}];
    const better = (x, y)=>door ? x > y : x < y, cuts = [...new Set(cand.flatMap(c=>[c.b0, c.b1]).map(v=>+v.toFixed(3)))].sort((x, y)=>x - y), segs = [];
    for (let i = 0; i + 1 < cuts.length; i++){ const m = (cuts[i] + cuts[i+1])/2, cov = cand.filter(c=>c.b0 <= m && c.b1 >= m); if (!cov.length) continue;
      const e = cov.reduce((v, c)=>better(c.e, v) ? c.e : v, cov[0].e), last = segs[segs.length - 1];
      if (last && Math.abs(last.e - e) < 1e-6 && Math.abs(last.b1 - cuts[i]) < 1e-6) last.b1 = cuts[i+1]; else segs.push({b0:cuts[i], b1:cuts[i+1], e}); }
    // a narrow slot between two lanes is a void, not a face: looking through it one sees the next row, which the barrier does not follow
    for (let i = segs.length - 1; i >= 0 && segs.length > 1; i--) if (segs[i].b1 - segs[i].b0 < 0.45) segs.splice(i, 1);
    for (let i = segs.length - 1; i > 0; i--) if (Math.abs(segs[i].e - segs[i-1].e) < 1e-6){ segs[i-1].b1 = segs[i].b1; segs.splice(i, 1); }
    // voids between the lanes and at the walls are bridged by the neighbour whose face lies further out
    segs[0].b0 = 0; segs[segs.length - 1].b1 = Wd;
    for (let i = 0; i + 1 < segs.length; i++){ const A = segs[i], B = segs[i+1]; if (better(A.e, B.e) || Math.abs(A.e - B.e) < 1e-6) A.b1 = B.b0; else B.b0 = A.b1; }
    return segs;
  };
  const adh = Math.max(0.6, (r.adhLen || 152)/100), targets = {}, planes = [];
  const unitsOf = isUpper=>r.plan.filter(p=>isUpper ? !!p.upper : true);
  const barrier = (segs, door, z0, z1, wallLen, kinds, off)=>{
    const aOf = e=>door ? [L - e - 0.010, L - e - 0.001] : [L - e + 0.001, L - e + 0.010];
    segs.forEach((g, i)=>{ const [a0, a1] = aOf(g.e); S.push({kind:kinds[0], a0, a1, b0:g.b0, b1:g.b1, z0, z1, label:i === segs.reduce((m, x, j)=>(x.b1 - x.b0) > (segs[m].b1 - segs[m].b0) ? j : m, 0)}); planes.push({a0, a1, b0:g.b0, b1:g.b1, z0, z1});
      if (i + 1 < segs.length && Math.abs(segs[i+1].e - g.e) > 1e-6){ const e0 = Math.min(g.e, segs[i+1].e), e1 = Math.max(g.e, segs[i+1].e); S.push({kind:kinds[0], link:true, a0:L - e1 - 0.010, a1:L - e0 + 0.010, b0:g.b1 - 0.004, b1:g.b1 + 0.004, z0, z1}); } });
    const first = segs[0], last = segs[segs.length - 1], run = e=>door ? [L - e - 0.010, Math.min(L, L - e + wallLen)] : [Math.max(0, L - e - wallLen), L - e + 0.010];
    S.push({kind:kinds[1], a0:run(first.e)[0], a1:run(first.e)[1], b0:-0.014 - off, b1:-0.004 - off, z0, z1, near:true});
    S.push({kind:kinds[1], a0:run(last.e)[0], a1:run(last.e)[1], b0:Wd + 0.004 + (off ? 0 : 0.014), b1:Wd + 0.014 + (off ? 0 : 0.014), z0, z1});   // far wall: the reverse strip lies on the cargo side, so it stays visible where the two overlap
    return {first, last};
  };
  // ---- TY-GARD barriers: across the door-side face of every block, bonded on both side walls toward the nose
  const tierBands = (tier, bh, isUpper)=>{
    if (!r.product || !tier || !tier.W || !tier.blocks || !bh) return;
    const bands = bandsToDraw(r, bh, isUpper ? (r.upperH || 0) : (r.lowerH || r.blockH || 0));
    const tierH = isUpper ? (r.upperH || 0) : (r.lowerH && !r.FL ? r.lowerH : (r.blockH || r.lowerH || 0));
    for (const blk of tier.blocks){
      if (blk.x1 == null) continue;
      if (blk.wrap){   // single pallet at the doors (user drawing 6 Dec 2026): strips beside the last full row, tails angled in, patch on its face
        const w = blk.wrap, aF = L - w.xf, aS = L - w.x1 - 0.010, run = [aF - 0.010, Math.min(L, aF + adh)];
        for (const [z0, z1] of bands){
          // floor loaded: a band above the low stacks of the last row crosses the face of the last full row (10 Dec 2026)
          if (w.h != null && z0 >= w.h - 1e-6){ barrier(faceSegs(unitsOf(isUpper), true, w.xf), true, z0, z1, adh, ["face", "strip"], 0); continue; }
          S.push({kind:"strip", a0:run[0], a1:run[1], b0:-0.014, b1:-0.004, z0, z1, near:true});
          S.push({kind:"strip", a0:run[0], a1:run[1], b0:Wd + 0.004, b1:Wd + 0.014, z0, z1});
          S.push({kind:"face", a0:aS, a1:aS + 0.009, b0:w.y0, b1:w.y1, z0, z1, label:false}); planes.push({a0:aS, a1:aS + 0.009, b0:w.y0, b1:w.y1, z0, z1});
          S.push({kind:"wpatch", a0:aS - 0.006, a1:aS - 0.001, b0:w.y0, b1:w.y1, z0, z1});
          const lap = Math.max(0, ((r.adhLen ? 152 : 152) - (w.y1 - w.y0)*100)/200);          // patch length beyond the face, each side (m)
          for (const [g, wall, yc] of [[w.gapL, -0.004, w.y0], [w.gapR, Wd + 0.004, w.y1]]){ if (!(g > 1)) continue;
            S.push({kind:"dface", p:[aF, wall], q:[aS, yc], a0:aS, a1:aF, b0:Math.min(wall, yc), b1:Math.max(wall, yc), z0, z1});
            const d = Math.hypot(aF - aS, wall - yc), f = Math.min(1, lap/d), e = [aS + (aF - aS)*f, yc + (wall - yc)*f];
            S.push({kind:"dface", patch:true, p:e, q:[aS - 0.003, yc], a0:aS - 0.003, a1:e[0], b0:Math.min(e[1], yc), b1:Math.max(e[1], yc), z0:z0 - 3, z1:z1 + 3}); }
          if (!targets.band || aS < targets.band.a) targets.band = {a:aS, pt:P(aS, w.y0 + (w.y1 - w.y0)*0.78, (z0 + z1)/2)}; }
        continue;
      }
      const segs = faceSegs(unitsOf(isUpper), true, blk.x1), big = segs.reduce((m, x)=>(x.b1 - x.b0) > (m.b1 - m.b0) ? x : m, segs[0]);
      for (const [z0, z1] of bands){ barrier(segs, true, z0, z1, adh, ["face", "strip"], 0);
        const a = L - big.e; if (!targets.band || a < targets.band.a) targets.band = {a, pt:P(a - 0.010, big.b0 + (big.b1 - big.b0)*0.78, (z0 + z1)/2)}; }
    }
  };
  const CH = r.methods && r.methods.chosen;
  // upper stack drawn on the floor: its band heights lowered by the height of the pallets underneath
  const bhUp = r.bandHeightsUpper;
  if (!CH || CH.bands.rear){ if (only !== "upper") tierBands(r.bottom, r.bandHeights, false);
  if (!r.FL && only !== "lower") tierBands(r.upper, bhUp, true); }
  // ---- face items: bulkhead (board or I-beam), corner protectors, honeycomb in the gaps of the face row, bulkhead on the open front face
  const FI = ldFaceItems(r), see = f=>!only || (only === "upper") === f.up;
  const ibeamPanel = (aF, aB, bm, f)=>{ const w = r.isFibc ? Math.min(1.22, f.b1 - f.b0 - 0.04) : f.b1 - f.b0 - 0.02, b0 = r.isFibc ? bm - w/2 : f.b0 + 0.01;
    return {a0:aF, a1:aB, b0, b1:b0 + w, z0:f.base + 3, z1:f.base + Math.max(20, Math.min(r.isFibc ? 249 : f.top - f.base, f.top - f.base) - (r.isFibc ? 2 : 8))}; };
  for (const f of FI.faces){ if (!see(f)) continue; const aF = L - f.e;
    if (r.bulkhead){ const o = FI.ibeam ? ibeamPanel(aF - 0.009, aF - 0.002, (f.b0 + f.b1)/2, f) : {a0:aF - 0.009, a1:aF - 0.002, b0:f.b0 + 0.01, b1:f.b1 - 0.01, z0:f.base + 4, z1:f.base + Math.max(20, f.top - f.base - 8)};
      S.push({kind:"bulk", ibeam:FI.ibeam, ...o}); if (!targets.bulk) targets.bulk = {a:o.a0, pt:P(o.a0, o.b0 + (o.b1 - o.b0)*0.22, (o.z0 + o.z1)*0.5)}; }
    if (FI.corners) for (const [edge, dir] of [[f.b0, 1], [f.b1, -1]]){ const z0 = f.base + 2, z1 = f.top - 2, w = 0.07;
      const face = {kind:"corner", a0:aF - 0.0045, a1:aF - 0.0008, b0:dir > 0 ? edge : edge - w, b1:dir > 0 ? edge + w : edge, z0, z1};
      const side = {kind:"corner", a0:aF - 0.0045, a1:aF + w, b0:dir > 0 ? edge - 0.0045 : edge + 0.0008, b1:dir > 0 ? edge - 0.0008 : edge + 0.0045, z0, z1};
      S.push(face, side); if (!targets.corner || dir > 0) targets.corner = targets.corner || {a:aF, pt:P(aF - 0.004, edge + 0.03, z0 + (z1 - z0)*0.12)}; }
    if (FI.honey) for (const [g0, g1, len] of f.gaps){ const o = {kind:"honey", a0:aF + 0.002, a1:aF + Math.min(len, 1.0) - 0.02, b0:g0 + 0.004, b1:g1 - 0.004, z0:f.base + 4, z1:f.top - 3};
      S.push(o); planes.push(o); if (!targets.honey) targets.honey = {a:o.a0, pt:P(o.a0 + 0.05, (o.b0 + o.b1)/2, o.z1)}; }
  }
  for (const f of FI.rev){ if (!see(f)) continue; const aN = L - f.x0;
    const o = FI.ibeam ? ibeamPanel(aN + 0.002, aN + 0.009, (f.b0 + f.b1)/2, f) : {a0:aN + 0.002, a1:aN + 0.009, b0:f.b0 + 0.01, b1:f.b1 - 0.01, z0:f.base + 4, z1:f.base + Math.max(20, f.top - f.base - 8)};
    S.push({kind:"bulk", ibeam:FI.ibeam, ...o}); if (!targets.rbulk) targets.rbulk = {a:o.a0, pt:P(o.a0, o.b0 - 0.01, (o.z0 + o.z1)*0.62)}; }
  // ---- REVERSE barrier: across the nose-side face of the first block, bonded on both walls toward the doors
  const need = !r.wallFront.ok, revLen = 1.83;
  const tierRev = (tier, bh, isUpper)=>{
    if (!r.product || !tier || !tier.W || !tier.blocks || !tier.blocks.length || !bh) return;
    const uses = need ? (tier.nF || 0) > 0 : (isUpper && !!tier.rev); if (!uses || tier.blocks[0].x0 == null) return;
    const tl = r.methods && r.methods.tall, all = bandsToDraw(r, bh, isUpper ? (r.upperH || 0) : (r.lowerH || r.blockH || 0));
    const list = [(bh.bands && bh.bands[0]) || bh.lower || [0, 0], ...(tl && tl.topRev && all.length > 1 ? [all[all.length - 1]] : [])], segs = faceSegs(unitsOf(isUpper), false, tier.blocks[0].x0);
    for (const [z0, z1] of list){ const w = barrier(segs, false, z0, z1, revLen, ["rface", "rstrip"], 0.014);
      if (!targets.rev) targets.rev = {pt:P(Math.max(0, L - w.first.e - revLen*0.55), -0.028, (z0 + z1)/2)}; }
  };
  if (!CH || CH.bands.fwd){ if (only !== "upper") tierRev(r.bottom, r.bandHeights, false);
  if (!r.FL && only !== "lower") tierRev(r.upper, bhUp, true); }
  // ---- dunnage bags: one upright bag per row of stacks, in the lateral void
  const pk = r.bagRes && r.bagRes.pick;
  if (pk && only !== "upper") for (const g of ldBagRows(r)){
    const ps = r.plan.filter(p=>p.x < g.x1 - 1e-6 && p.x + p.l > g.x0 + 1e-6);
    const top = Math.max(40, ...ps.map(p=>(r.PK ? (p.st || []) : [p.lower, ...(p.upper ? [p.upper] : [])]).reduce((s, u)=>s + (+u.h || 0), 0)));
    const len = Math.min(g.x1 - g.x0 - 0.1, Math.max(0.5, +pk.bg[1] || 0.9)), mid = L - (g.x0 + g.x1)/2, hh = Math.min(top*0.86, Math.max(60, (+pk.bg[2] || 1.2)*100));
    // the free width over the bag's own length: every unit that overlaps it counts, also the staggered neighbour lane
    const occ = r.plan.filter(p=>p.x < L - (mid - len/2) - 1e-6 && p.x + p.l > L - (mid + len/2) + 1e-6).map(p=>[Math.max(0, p.y), Math.min(Wd, p.y + p.w)]).sort((x, y)=>x[0] - y[0]);
    let fy0 = g.y0, fgap = 0, prev = 0; for (const [u0, u1] of occ){ if (u0 - prev > fgap){ fgap = u0 - prev; fy0 = prev; } prev = Math.max(prev, u1); } if (Wd - prev > fgap){ fgap = Wd - prev; fy0 = prev; }
    if (fgap < 0.10) continue;
    const o = {kind:"bag", a0:mid - len/2, a1:mid + len/2, b0:fy0 + 0.02, b1:fy0 + fgap - 0.02, z0:Math.max(6, (top - hh)/2), z1:Math.max(6, (top - hh)/2) + hh};
    for (const q of planes){ if (q.b0 < o.b1 && q.b1 > o.b0 && q.z0 < o.z1 && q.z1 > o.z0 && q.a0 < o.a1 && q.a1 > o.a0){ if (o.a1 - q.a1 >= q.a0 - o.a0) o.a0 = q.a1 + 0.02; else o.a1 = q.a0 - 0.02; } }
    if (o.a1 - o.a0 < 0.25) continue;
    S.push(o);
    if (!targets.bag || o.a0 < targets.bag.a) targets.bag = {a:o.a0, pt:P((o.a0 + o.a1)/2, (o.b0 + o.b1)/2, o.z1)};
  }
  // ---- chosen timber and straps (Compare tab): solids in the painter, leg lines on the near wall drawn over the cargo
  const hbS = r.lowerH || r.blockH || 0, isUp = g=>(g.type === "box" ? g.z0 : g.type === "leg" ? Math.max(g.p[2], g.q[2]) : g.z) >= hbS - 1;
  const SG = secGeometry(r).filter(g=>!only || (only === "upper") === isUp(g)), overlay = [];
  for (const g of SG){
    if (g.type === "box"){ const o = {kind:"sec", cls:g.cls, a0:Math.max(0, L - g.x1), a1:Math.min(L, L - g.x0), b0:g.y0, b1:g.y1, z0:g.z0, z1:g.z1};
      S.push(o); if (!targets[g.kind] || o.a0 < targets[g.kind].a) targets[g.kind] = {a:o.a0, pt:P(o.a0, Math.max(0, o.b0) + (Math.min(Wd, o.b1) - Math.max(0, o.b0))*0.15, (o.z0 + o.z1)/2)}; }
    // the legs from the face to the lashing points: thick bright orange on the near wall, a ring at each point (8 Dec 2026)
    else if (g.type === "leg" && g.p[1] < Wd/2){ const a = P(L - g.p[0], -0.01, g.p[2]), b = P(L - g.q[0], -0.01, g.q[2]);
      overlay.push(line(a, b, SEC_COL.strapSide, 4.6) + line(a, b, SEC_COL.strap, 3.2)); }
    else if (g.type === "ring" && g.y < Wd/2){ const c0 = P(L - g.x, -0.01, g.z); overlay.push(`<circle cx="${n1(c0[0])}" cy="${n1(c0[1])}" r="3.6" fill="#fff" stroke="#002B55" stroke-width="1.6"/>`); }
  }
  // ---- back to front: a solid is painted before every solid it lies behind
  const behind = (A, B)=>A.a0 >= B.a1 - 1e-6 || A.b0 >= B.b1 - 1e-6 || A.z1 <= B.z0 + 1e-6;
  const rest = S.slice().sort((x, y)=>(y.a0 + y.b0) - (x.a0 + x.b0) || x.z0 - y.z0), out = [];
  while (rest.length){
    let k = rest.findIndex((A, i)=>rest.every((B, j)=>i === j || !behind(B, A) || behind(A, B)));
    if (k < 0) k = 0;
    out.push(rest.splice(k, 1)[0]);
  }
  // ---- painters
  const grid = (o, c)=>{                                                 // carton lines on the three visible faces of a pallet load
    const stroke = "rgba(70,50,30,.28)"; let s = "";
    const na = Math.max(1, Math.round((o.a1 - o.a0)/0.4)), nb = Math.max(1, Math.round((o.b1 - o.b0)/0.4)), nz = Math.max(1, Math.round((o.z1 - o.z0)/28));
    for (let i = 1; i < na; i++){ const a = o.a0 + (o.a1 - o.a0)*i/na; s += line(P(a,o.b0,o.z1), P(a,o.b1,o.z1), stroke, .5) + line(P(a,o.b0,o.z0), P(a,o.b0,o.z1), stroke, .5); }
    for (let i = 1; i < nb; i++){ const b = o.b0 + (o.b1 - o.b0)*i/nb; s += line(P(o.a0,b,o.z1), P(o.a1,b,o.z1), stroke, .5) + line(P(o.a0,b,o.z0), P(o.a0,b,o.z1), stroke, .5); }
    for (let i = 1; i < nz; i++){ const z = o.z0 + (o.z1 - o.z0)*i/nz; s += line(P(o.a0,o.b0,z), P(o.a1,o.b0,z), stroke, .5) + line(P(o.a0,o.b0,z), P(o.a0,o.b1,z), stroke, .5); }
    return s;
  };
  const patchLabel = (o)=>{                                              // patch panel and lettering on the face, written along the width
    const zc = (o.z0 + o.z1)/2, hz = (o.z1 - o.z0), wb = Math.min((o.b1 - o.b0)*0.8, 1.15), bc = (o.b0 + o.b1)/2, name = "PATCH";
    const pan = [P(o.a0, bc - wb/2, o.z0 - hz*0.08), P(o.a0, bc + wb/2, o.z0 - hz*0.08), P(o.a0, bc + wb/2, o.z1 + hz*0.08), P(o.a0, bc - wb/2, o.z1 + hz*0.08)];
    const c = P(o.a0, bc, zc), fs = Math.max(5, Math.min(hz*zk*sc*0.42, wb*sc*0.86/(name.length*0.62)));
    return poly(pan, LD.patch, LD.bandSide, .6) + `<text transform="matrix(0.866,0.5,0,1,${n1(c[0])},${n1(c[1])})" x="0" y="${n1(fs*0.36)}" font-size="${n1(fs)}" font-weight="700" text-anchor="middle" style="fill:${LD.patchInk}">${esc(name)}</text>`;
  };
  // ---- cargo shapes per load type / commodity (10 Dec 2026, after the Load Diagram Tool): the row colour stays the cargo colour
  const E = "rgba(60,45,30,.5)", D2R = Math.PI/180;
  const ring = (ac, bc, R, z, t0, t1, n = 28)=>{ const ps = []; for (let i = 0; i <= n; i++){ const t = (t0 + (t1 - t0)*i/n)*D2R; ps.push(P(ac + R*Math.cos(t), bc + R*Math.sin(t), z)); } return ps; };
  const pl = (ps, col, w)=>`<polyline points="${pts(ps)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  // an upright cylinder: door half, side half, top disc (135°–225° faces the doors, 225°–315° the near wall)
  const cyl = (ac, bc, R, z0, z1, c, hoops)=>{
    let s = poly([...ring(ac, bc, R, z0, 135, 225), ...ring(ac, bc, R, z1, 225, 135)], c[1], E, .5) + poly([...ring(ac, bc, R, z0, 225, 315), ...ring(ac, bc, R, z1, 315, 225)], c[2], E, .5);
    for (const t of hoops || []) s += pl(ring(ac, bc, R, z0 + (z1 - z0)*t, 135, 315), "rgba(40,30,20,.45)", .9);
    return s + poly(ring(ac, bc, R, z1, 0, 360), c[0], E, .5);
  };
  // n_a × n_b × n_z cylinders inside one unit, painted back to front
  const cylGrid = (o, c, dia, layerH, kind)=>{
    const na = Math.max(1, Math.round((o.a1 - o.a0 + 0.02)/dia)), nb = Math.max(1, Math.round((o.b1 - o.b0 + 0.02)/dia)), H = o.z1 - o.z0;
    const nz = Math.max(1, Math.round(H/layerH)), lh = H/nz, R = Math.min(dia/2, Math.min((o.a1 - o.a0)/na, (o.b1 - o.b0)/nb)/2 - 0.006), cells = [];
    for (let i = 0; i < na; i++) for (let j = 0; j < nb; j++) cells.push([o.a0 + (o.a1 - o.a0)*(i + 0.5)/na, o.b0 + (o.b1 - o.b0)*(j + 0.5)/nb]);
    cells.sort((x, y)=>(y[0] + y[1]) - (x[0] + x[1]));
    let s = "";
    for (let k = 0; k < nz; k++){ const z0 = o.z0 + k*lh, z1 = z0 + lh - (nz > 1 && k < nz - 1 ? 1.5 : 0);
      if (k > 0) s += solid({a0:o.a0, a1:o.a1, b0:o.b0, b1:o.b1, z0:z0 - 1.5, z1:z0}, [LD.wood, LD.woodDoor, LD.woodSide], "rgba(90,60,25,.45)");   // layer board
      for (const [ac, bc] of cells) s += kind === "keg" ? cyl(ac, bc, R, z0, z1, c, [0.12, 0.5, 0.88]) + poly(ring(ac, bc, R*0.28, z1, 0, 360), c[2], E, .5)
        : kind === "pail" ? cyl(ac, bc, R, z0, z1, c, [0.85]) + pl(ring(ac, bc, R*0.8, z1, 200, 340), "rgba(40,30,20,.55)", 1)
        : cyl(ac, bc, R, z0, z1, c, [0.33, 0.66]) + poly(ring(ac, bc, R*0.86, z1, 0, 360), "none", "rgba(40,30,20,.45)", .6) + poly(ring(ac + R*0.45, bc - R*0.2, R*0.12, z1, 0, 360, 12), c[2], E, .4); }
    return s;
  };
  // a horizontal cylinder lying along the length (coil): hull of both end circles, the door end face with its eye
  const hull = ps=>{ const q = ps.slice().sort((x, y)=>x[0] - y[0] || x[1] - y[1]), cr = (o, a, b)=>(a[0] - o[0])*(b[1] - o[1]) - (a[1] - o[1])*(b[0] - o[0]), lo = [], up = [];
    for (const p of q){ while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
    for (const p of q.reverse()){ while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
    return lo.slice(0, -1).concat(up.slice(0, -1)); };
  const endDisc = (a, bc, zc, R, n = 32)=>{ const ps = []; for (let i = 0; i < n; i++){ const t = i/n*2*Math.PI; ps.push(P(a, bc + R*Math.cos(t), zc + R*100*Math.sin(t))); } return ps; };
  const SHAPES = {
    // IBC: tank in the row colour inside a steel cage, filler cap on top, outlet valve at the bottom of the door face
    ibc:(o, c)=>{ const t = {a0:o.a0 + 0.035, a1:o.a1 - 0.035, b0:o.b0 + 0.035, b1:o.b1 - 0.035, z0:o.z0 + 2, z1:o.z1 - 5}, f = faces(t), rw = Math.max(1.5, Math.min(6, (t.b1 - t.b0)*sc*0.09));
      const rnd = (ps, col)=>`<polygon points="${pts(ps)}" fill="${col}" stroke="${col}" stroke-width="${n1(rw)}" stroke-linejoin="round"/>`;
      let s = rnd(f.door, c[1]) + rnd(f.side, c[2]) + rnd(f.top, c[0]);
      const ac = (o.a0 + o.a1)/2, bc = (o.b0 + o.b1)/2, R = Math.min(o.a1 - o.a0, o.b1 - o.b0)*0.13;
      s += cyl(ac, bc, R, t.z1, t.z1 + 4.5, [c[2], c[1], c[2]]);
      // valve: a small block low on the door face
      const vb = bc - 0.09; s += solid({a0:o.a0 - 0.02, a1:o.a0 + 0.04, b0:vb, b1:vb + 0.18, z0:o.z0 + 4, z1:o.z0 + 16}, ["#9A9A9A", "#6E6E6E", "#808080"], "#444");
      // cage: bars on the three visible faces, a heavier frame on the edges
      const steel = "#4E5358", bar = "#7C8288", F = faces(o);
      const nb = Math.max(2, Math.round((o.b1 - o.b0)/0.30)), na = Math.max(2, Math.round((o.a1 - o.a0)/0.30)), nz = Math.max(2, Math.round((o.z1 - o.z0)/30));
      for (let i = 1; i < nb; i++){ const b = o.b0 + (o.b1 - o.b0)*i/nb; s += line(P(o.a0, b, o.z0), P(o.a0, b, o.z1), bar, .8) + line(P(o.a0, b, o.z1), P(o.a1, b, o.z1), bar, .6); }
      for (let i = 1; i < na; i++){ const a = o.a0 + (o.a1 - o.a0)*i/na; s += line(P(a, o.b0, o.z0), P(a, o.b0, o.z1), bar, .8) + line(P(a, o.b0, o.z1), P(a, o.b1, o.z1), bar, .6); }
      for (let i = 1; i < nz; i++){ const z = o.z0 + (o.z1 - o.z0)*i/nz; s += line(P(o.a0, o.b1, z), P(o.a0, o.b0, z), bar, .8) + line(P(o.a0, o.b0, z), P(o.a1, o.b0, z), bar, .8); }
      return s + poly(F.door, "none", steel, 1.4) + poly(F.side, "none", steel, 1.4) + poly(F.top, "none", steel, 1.4); },
    // FIBC / big bag: a soft block with rounded edges and a bulging face, a filling spout and four lifting loops
    fibc:(o0, c)=>{ const g = 0.035, o = {...o0, a0:o0.a0 + g, a1:o0.a1 - g, b0:o0.b0 + g, b1:o0.b1 - g, z1:o0.z1 - 2}, f = faces(o), rw = Math.max(2, Math.min(7, (o.b1 - o.b0)*sc*0.07)), bul = (o.b1 - o.b0)*0.035;
      const rnd = (ps, col)=>`<polygon points="${pts(ps)}" fill="${col}" stroke="${col}" stroke-width="${n1(rw)}" stroke-linejoin="round"/>`;
      const zm = (o.z0 + o.z1)/2, bm = (o.b0 + o.b1)/2, am = (o.a0 + o.a1)/2;
      const door = [P(o.a0, o.b0, o.z0), P(o.a0 - bul, bm, o.z0 + 2), P(o.a0, o.b1, o.z0), P(o.a0 - bul*0.6, o.b1 + bul*0.3, zm), P(o.a0, o.b1, o.z1), P(o.a0 - bul*0.5, bm, o.z1), P(o.a0, o.b0, o.z1), P(o.a0 - bul*0.8, o.b0 - bul*0.4, zm)];
      const side = [P(o.a0, o.b0, o.z0), P(am, o.b0 - bul, o.z0 + 2), P(o.a1, o.b0, o.z0), P(o.a1, o.b0 - bul*0.4, zm), P(o.a1, o.b0, o.z1), P(am, o.b0 - bul*0.5, o.z1), P(o.a0, o.b0, o.z1), P(o.a0 - bul*0.4, o.b0 - bul*0.8, zm)];
      let s = rnd(side, c[2]) + rnd(door, c[1]) + rnd(f.top, c[0]) + poly(side, "none", "rgba(60,45,30,.35)", .6) + poly(door, "none", "rgba(60,45,30,.35)", .6);
      s += line(P(o.a0 - bul*0.7, bm, o.z0 + 6), P(o.a0 - bul*0.5, bm, o.z1 - 4), "rgba(60,45,30,.25)", .7) + line(P(am, o.b0 - bul*0.8, o.z0 + 6), P(am, o.b0 - bul*0.5, o.z1 - 4), "rgba(60,45,30,.25)", .7);
      s += cyl(am, bm, Math.min(o.a1 - o.a0, o.b1 - o.b0)*0.13, o.z1, o.z1 + 7, [c[0], c[1], c[2]]);
      const ins = 0.09; for (const [a, b] of [[o.a1 - ins, o.b1 - ins], [o.a1 - ins, o.b0 + ins], [o.a0 + ins, o.b1 - ins], [o.a0 + ins, o.b0 + ins]]){
        const p0 = P(a - 0.05, b + 0.05, o.z1), p1 = P(a + 0.05, b - 0.05, o.z1), top = P(a, b, o.z1 + 14);
        s += `<path d="M${n1(p0[0])} ${n1(p0[1])} Q${n1(top[0])} ${n1(top[1] - 6)} ${n1(p1[0])} ${n1(p1[1])}" fill="none" stroke="${c[2]}" stroke-width="2.2" stroke-linecap="round"/><path d="M${n1(p0[0])} ${n1(p0[1])} Q${n1(top[0])} ${n1(top[1] - 6)} ${n1(p1[0])} ${n1(p1[1])}" fill="none" stroke="rgba(40,30,20,.45)" stroke-width=".6"/>`; }
      return s; },
    // a loose drum: one upright drum per unit, rolling hoops and a lid rim
    drum:(o, c)=>cylGrid(o, c, Math.min(o.a1 - o.a0, o.b1 - o.b0) + 0.01, 999, "drum"),
    // drums on a pallet: Ø 58.5 cm, ~88 cm high per layer
    drumpal:(o, c)=>cylGrid(o, c, 0.585, 88, "drum"),
    // kegs on a pallet: Ø 40 cm, ~60 cm high per layer, board between the layers
    kegs:(o, c)=>cylGrid(o, c, 0.40, 60, "keg"),
    // pails / jerrycans: Ø 30 cm, ~38 cm per layer
    pails:(o, c)=>cylGrid(o, c, 0.30, 38, "pail"),
    // bags / sacks on a pallet: layers of pillow-shaped sacks in a brick bond
    bags:(o, c)=>{ let s = solid(o, [c[2], c[2], c[2]], "none"); const nz = Math.max(1, Math.round((o.z1 - o.z0)/14)), lh = (o.z1 - o.z0)/nz;
      // a pillow: the edge points at 22 % and 78 %, joined by curves through the corners
      const cell = (q, col)=>{ const m = (p, r, t)=>[p[0] + (r[0] - p[0])*t, p[1] + (r[1] - p[1])*t]; let d = "";
        for (let i = 0; i < 4; i++){ const A = q[i], B = q[(i + 1) % 4], C = q[(i + 2) % 4], p1 = m(A, B, 0.22), p2 = m(A, B, 0.78), p3 = m(B, C, 0.22);
          d += (i ? "L" : "M") + n1(p1[0]) + " " + n1(p1[1]) + "L" + n1(p2[0]) + " " + n1(p2[1]) + "Q" + n1(B[0]) + " " + n1(B[1]) + " " + n1(p3[0]) + " " + n1(p3[1]); }
        return `<path d="${d}Z" fill="${col}" stroke="rgba(60,45,30,.55)" stroke-width=".7"/>`; };
      for (let k = 0; k < nz; k++){ const z0 = o.z0 + k*lh + 0.4, z1 = o.z0 + (k + 1)*lh - 0.4, off = k % 2 ? 0.5 : 0;
        const nb = Math.max(1, Math.round((o.b1 - o.b0)/0.5)), na = Math.max(1, Math.round((o.a1 - o.a0)/0.8));
        for (let i = -1; i < nb; i++){ const b0 = o.b0 + (o.b1 - o.b0)*(i + off)/nb, b1 = b0 + (o.b1 - o.b0)/nb, x0 = Math.max(o.b0, b0) + 0.005, x1 = Math.min(o.b1, b1) - 0.005; if (x1 - x0 < 0.08) continue;
          s += cell([P(o.a0, x1, z0), P(o.a0, x0, z0), P(o.a0, x0, z1), P(o.a0, x1, z1)], c[1]); }
        for (let i = -1; i < na; i++){ const a0 = o.a0 + (o.a1 - o.a0)*(i + off)/na, a1 = a0 + (o.a1 - o.a0)/na, x0 = Math.max(o.a0, a0) + 0.005, x1 = Math.min(o.a1, a1) - 0.005; if (x1 - x0 < 0.08) continue;
          s += cell([P(x0, o.b0, z0), P(x1, o.b0, z0), P(x1, o.b0, z1), P(x0, o.b0, z1)], c[2]); } }
      const nb = Math.max(1, Math.round((o.b1 - o.b0)/0.5)), off = (nz - 1) % 2 ? 0.5 : 0;
      for (let i = -1; i < nb; i++){ const b0 = o.b0 + (o.b1 - o.b0)*(i + off)/nb, b1 = b0 + (o.b1 - o.b0)/nb, x0 = Math.max(o.b0, b0) + 0.005, x1 = Math.min(o.b1, b1) - 0.005; if (x1 - x0 < 0.08) continue;
        s += cell([P(o.a0 + 0.01, x0, o.z1), P(o.a1 - 0.01, x0, o.z1), P(o.a1 - 0.01, x1, o.z1), P(o.a0 + 0.01, x1, o.z1)], c[0]); }
      return s; },
    // crate / wooden case: planks and a frame
    crate:(o, c)=>{ let s = solid(o, c, "rgba(90,60,25,.6)"); const pk = "rgba(90,60,25,.35)", nz = Math.max(2, Math.round((o.z1 - o.z0)/13));
      for (let i = 1; i < nz; i++){ const z = o.z0 + (o.z1 - o.z0)*i/nz; s += line(P(o.a0, o.b0, z), P(o.a1, o.b0, z), pk, .6) + line(P(o.a0, o.b0, z), P(o.a0, o.b1, z), pk, .6); }
      const fr = "rgba(90,60,25,.85)", e = 0.05, hz = 6;
      for (const [x0, x1] of [[o.b0, o.b0 + e], [o.b1 - e, o.b1]]) s += poly([P(o.a0, x0, o.z0), P(o.a0, x1, o.z0), P(o.a0, x1, o.z1), P(o.a0, x0, o.z1)], c[1], fr, .7);
      for (const [x0, x1] of [[o.a0, o.a0 + e], [o.a1 - e, o.a1]]) s += poly([P(x0, o.b0, o.z0), P(x1, o.b0, o.z0), P(x1, o.b0, o.z1), P(x0, o.b0, o.z1)], c[2], fr, .7);
      s += poly([P(o.a0, o.b0, o.z1 - hz), P(o.a0, o.b1, o.z1 - hz), P(o.a0, o.b1, o.z1), P(o.a0, o.b0, o.z1)], c[1], fr, .7) + poly([P(o.a0, o.b0, o.z1 - hz), P(o.a1, o.b0, o.z1 - hz), P(o.a1, o.b0, o.z1), P(o.a0, o.b0, o.z1)], c[2], fr, .7);
      return s; },
    // bale: a pressed block with two straps
    bale:(o, c)=>{ let s = solid(o, c, E); const st = "rgba(40,30,20,.6)";
      for (const t of [0.28, 0.72]){ const a = o.a0 + (o.a1 - o.a0)*t; s += line(P(a, o.b0, o.z0), P(a, o.b0, o.z1), st, 1.3) + line(P(a, o.b0, o.z1), P(a, o.b1, o.z1), st, 1.3); }
      for (const t of [0.28, 0.72]){ const b = o.b0 + (o.b1 - o.b0)*t; s += line(P(o.a0, b, o.z0), P(o.a0, b, o.z1), st, 1.3) + line(P(o.a0, b, o.z1), P(o.a1, b, o.z1), st, 1.3); }
      return s; },
    // roll / reel standing on its end: one cylinder over the footprint, the core on top
    roll:(o, c)=>{ const R = Math.min(o.a1 - o.a0, o.b1 - o.b0)/2 - 0.005, ac = (o.a0 + o.a1)/2, bc = (o.b0 + o.b1)/2;
      return cyl(ac, bc, R, o.z0, o.z1, c) + poly(ring(ac, bc, R*0.62, o.z1, 0, 360), "none", "rgba(40,30,20,.22)", .5) + poly(ring(ac, bc, R*0.2, o.z1, 0, 360), "#8A7A66", E, .5); },
    // coil lying along the length, eye toward the doors
    coil:(o, c)=>{ const zr = Math.min((o.z1 - o.z0)/2, (o.b1 - o.b0)*50) - 0.5, R = zr/100, bc = (o.b0 + o.b1)/2, zc = o.z0 + zr + 0.5;
      const body = hull([...endDisc(o.a0, bc, zc, R), ...endDisc(o.a1, bc, zc, R)]);
      return poly(body, c[2], E, .5) + poly(endDisc(o.a0, bc, zc, R), c[1], E, .6) + poly(endDisc(o.a0, bc, zc, R*0.62), "none", "rgba(40,30,20,.25)", .5) + poly(endDisc(o.a0, bc, zc, R*0.32), "#F4F4F4", E, .6); },
  };
  const paint = o=>{
    if (o.kind === "pallet"){ const f = faces(o), gap = (o.a1 - o.a0)*0.2;
      // a slab with two fork openings on each visible side
      let s = o.steel ? solid(o, ["#B9BDC1", "#8E9398", "#A3A8AD"], "#4E5358") : solid(o, [LD.wood, LD.woodDoor, LD.woodSide], "rgba(90,60,25,.35)");
      const zo = o.z0 + (o.z1 - o.z0)*0.12, zt = o.z0 + (o.z1 - o.z0)*0.72;
      for (const t of [0.14, 0.58]){ const a = o.a0 + (o.a1 - o.a0)*t, a2 = a + (o.a1 - o.a0)*0.28, b = o.b0 + (o.b1 - o.b0)*t, b2 = b + (o.b1 - o.b0)*0.28;
        s += poly([P(a,o.b0,zo),P(a2,o.b0,zo),P(a2,o.b0,zt),P(a,o.b0,zt)], "#6E5530") + poly([P(o.a0,b,zo),P(o.a0,b2,zo),P(o.a0,b2,zt),P(o.a0,b,zt)], "#7E6238"); }
      return s; }
    if (o.kind === "cargo"){ const c = ldCol(o.id), f = SHAPES[o.shape]; if (f) return f(o, c);
      return solid(o, c, "rgba(70,50,30,.45)") + (o.fl ? "" : grid(o, c)); }
    if (o.kind === "sep") return solid(o, [LD.wood, LD.woodDoor, LD.woodSide], "rgba(90,60,25,.55)");
    if (o.kind === "bag"){ const f = faces(o), rw = Math.max(2.5, Math.min(7, (o.b1 - o.b0)*sc*0.45)), rnd = c=>`stroke="${c}" stroke-width="${n1(rw)}" stroke-linejoin="round"`;
      return `<polygon points="${pts(f.door)}" fill="${LD.bag}" ${rnd(LD.bag)}/><polygon points="${pts(f.side)}" fill="${LD.bagSide}" ${rnd(LD.bagSide)}/><polygon points="${pts(f.top)}" fill="${LD.bagTop}" ${rnd(LD.bagTop)}/>`; }
    if (o.kind === "face"){ const f = faces(o); return o.link ? solid(o, [LD.bandTop, LD.band, LD.bandSide]) : poly(f.top, LD.bandTop) + poly(f.door, LD.band, LD.bandSide, .6) + (o.label ? patchLabel(o) : ""); }
    if (o.kind === "bulk"){ let t = solid(o, ["#5AA9E6", "#2F8FDB", "#1F6FB2"], "#1A1A1A");
      if (o.ibeam){ const n = Math.max(2, Math.round((o.b1 - o.b0)/0.45)); for (let i = 0; i <= n; i++){ const b = o.b0 + 0.03 + (o.b1 - o.b0 - 0.06)*i/n;   // the I-beams behind the face sheet
        t += line(P(o.a0, b, o.z0 + 2), P(o.a0, b, o.z1 - 2), "rgba(10,40,80,.55)", 1.4); } }
      return t; }
    if (o.kind === "corner") return solid(o, ["#C9A36A", "#A9824C", "#B8915A"], "rgba(80,55,25,.8)");
    if (o.kind === "honey"){ let t = solid(o, ["#D9BC8C", "#C4A574", "#B99A68"], "rgba(110,80,40,.7)"); const hz = o.z1 - o.z0, n = Math.max(2, Math.round(hz/12));
      for (let i = 1; i < n; i++){ const z = o.z0 + hz*i/n; t += line(P(o.a0, o.b0, z), P(o.a0, o.b1, z), "rgba(110,80,40,.45)", .6); }
      const nb = Math.max(1, Math.round((o.a1 - o.a0)/0.15)); for (let i = 1; i < nb; i++){ const a = o.a0 + (o.a1 - o.a0)*i/nb; t += line(P(a, o.b0, o.z1), P(a, o.b1, o.z1), "rgba(110,80,40,.45)", .6); }
      return t; }
    if (o.kind === "wpatch"){ const hz = o.z1 - o.z0, pan = [P(o.a0, o.b0, o.z0 - 3), P(o.a0, o.b1, o.z0 - 3), P(o.a0, o.b1, o.z1 + 3), P(o.a0, o.b0, o.z1 + 3)], bc = (o.b0 + o.b1)/2, c = P(o.a0, bc, (o.z0 + o.z1)/2), name = "PATCH";
      const fs = Math.max(5, Math.min(hz*zk*sc*0.42, (o.b1 - o.b0)*0.8*sc*0.86/(name.length*0.62)));
      return poly(pan, LD.patch, LD.bandSide, .6) + `<text transform="matrix(0.866,0.5,0,1,${n1(c[0])},${n1(c[1])})" x="0" y="${n1(fs*0.36)}" font-size="${n1(fs)}" font-weight="700" text-anchor="middle" style="fill:${LD.patchInk}">${name}</text>`; }
    if (o.kind === "dface"){ const q = [P(o.p[0], o.p[1], o.z0), P(o.q[0], o.q[1], o.z0), P(o.q[0], o.q[1], o.z1), P(o.p[0], o.p[1], o.z1)];
      if (o.patch) return poly(q, LD.patch, LD.bandSide, .6);
      return poly(q, LD.band, LD.bandSide, .6) + line(P(o.p[0], o.p[1], o.z1), P(o.q[0], o.q[1], o.z1), LD.bandTop, 1.2); }
    if (o.kind === "rface"){ const f = faces(o); return o.link ? solid(o, [LD.revSide, LD.rev, LD.revSide]) : poly(f.door, LD.rev, LD.revSide, .6) + poly(f.top, LD.revSide); }
    if (o.kind === "sec"){ const c = o.cls === "wood" ? [SEC_COL.woodTop, SEC_COL.woodDoor, SEC_COL.wood] : [SEC_COL.strapTop, SEC_COL.strap, SEC_COL.strapSide];
      return solid(o, c, o.cls === "wood" ? "rgba(90,60,25,.55)" : "rgba(150,60,0,.7)"); }
    if (o.kind === "strip" || o.kind === "rstrip"){
      // the strip on the wall: plain next to the face, hatched where the adhesive bonds it
      const rv = o.kind === "rstrip", f = faces(o), col = rv ? LD.revSide : LD.strip;
      const split = rv ? o.a0 + (o.a1 - o.a0)*0.72 : o.a0 + (o.a1 - o.a0)*0.3, h0 = rv ? o.a0 : split, h1 = rv ? split : o.a1;
      const hz = [P(h0,o.b0,o.z0),P(h1,o.b0,o.z0),P(h1,o.b0,o.z1),P(h0,o.b0,o.z1)];
      return poly(f.side, rv ? LD.revSide : (o.near ? col : LD.bandSide), "none") + poly(hz, rv ? "url(#ldHatchR)" : "url(#ldHatch)", "none") + poly(f.side, "none", rv ? "#0A4A80" : LD.hatch, .5);
    }
    return "";
  };
  const defs = `<defs><pattern id="ldHatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><line x1="0" y1="0" x2="0" y2="5" stroke="${LD.hatch}" stroke-width="1.1" stroke-opacity=".75"/></pattern><pattern id="ldHatchR" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><line x1="0" y1="0" x2="0" y2="5" stroke="#0A4A80" stroke-width="1.1" stroke-opacity=".75"/></pattern></defs>`;
  // ---- transport unit as a thin wire box: hidden edges first, the edges toward the viewer last
  const c = (a, b, z)=>P(a, b, z), wire = "#8A8A8A", faint = "#C6C6C6";
  const back = line(c(L,0,0),c(L,Wd,0),faint,.7) + line(c(L,Wd,0),c(0,Wd,0),faint,.7) + line(c(L,Wd,0),c(L,Wd,Hc),faint,.7) + line(c(0,0,0),c(L,0,0),faint,.7) + line(c(0,0,0),c(0,Wd,0),faint,.7);
  const front = line(c(L,0,0),c(L,0,Hc),wire,.8) + line(c(L,0,Hc),c(L,Wd,Hc),wire,.8) + line(c(L,Wd,Hc),c(0,Wd,Hc),wire,.8) + line(c(0,Wd,0),c(0,Wd,Hc),wire,.8)
    + line(c(0,0,Hc),c(L,0,Hc),wire,.8) + line(c(0,0,Hc),c(0,Wd,Hc),wire,.8) + line(c(0,0,0),c(0,0,Hc),wire,.8);
  return {svg: defs + back + out.map(paint).join("") + overlay.join("") + front, targets, bottom:Math.max(...[c(0,0,0), c(0,Wd,0), c(L,0,0)].map(p=>p[1]))};
}

// ---- one page of the diagram as an SVG (1224 × 792, landscape)
function ldPageSvg(r, securementOnly, pageNo, view){
  const W = LD.W, H = LD.H, ink = "#1A1A1A", grey = "#6A6A6A";
  const t = (x, y, s, o = {})=>`<text x="${x}" y="${y}" font-size="${o.fs || 10.5}" ${o.bold ? `font-weight="700"` : ""} ${o.end ? `text-anchor="end"` : o.mid ? `text-anchor="middle"` : ""} style="fill:${o.col || ink}">${esc(s)}</text>`;
  const rule = (x0, x1, y, w = .9, col = ink)=>`<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${col}" stroke-width="${w}"/>`;
  const sea = (MODES[state.mode] || []).includes("SEA"), unit = CTU[state.ctu] || {}, pal = !r.FL;
  const pkg = r.FL ? "Boxes" : "Pallets", unitName = String(unit.label || state.ctu).replace(/ \(.*\)$/, "");
  const today = new Date().toLocaleDateString("en-GB", {day:"2-digit", month:"short", year:"numeric"});
  let s = `<rect width="${W}" height="${H}" fill="#FFFFFF"/>`;
  // title strip
  const cols = [[30, `${unitName} ${r.totalQty} ${pkg} Load & Securement Diagram`, "Diagram Title", 13], [565, state.customer || "–", "Shipper", 13.5], [700, methodLabel(r), "Securement Method", 13.5], [900, state.reference || "–", "Document #", 13.5], [1194, today, "Date", 13.5]];
  cols.forEach(([x, v, lab, fs], i)=>{ const end = i === cols.length - 1; s += t(x, 41, v, {fs, bold:i === 0, end}) + t(x, 57, lab, {fs:6.5, col:grey, end}); });
  s += rule(30, 1194, 47, .9);
  // general load details
  const hmax = Math.round(Math.max(...r.plan.map(p=>(r.PK ? (p.st || []) : [p.lower, ...(p.upper ? [p.upper] : [])]).reduce((a, u)=>a + (+u.h || 0), 0))));
  const rows = [["Commodity", state.commodity || "–"], ["Hazard Class", state.dg === "YES" ? "Dangerous Goods" : "General Cargo"], ["Mode of Transport", routeLabel(state.mode).replace(/ \+ /g, " & ") + (sea ? ` (area ${state.sea})` : "")],
    ["Transport Unit Type", unitName], ["Transport Unit Dimensions", `${unit.L} m x ${unit.W} m`], ["Load Height", `${hmax} cm`], ["Load Weight", `${kg(r.totalWt)} kg`],
    ["Lateral Void", `${Math.round(r.voidT*100)} cm`], ["Package Type", r.FL ? "Boxes" : r.CP ? "Boxes on custom pallets" : `Boxes on ${String(r.pal.label).toLowerCase()}s`], ["Palletization", pal ? (r.upperCount ? "Palletized, double-stacked" : "Palletized") : "Non-Palletized"], ["Number of Packages", String(r.totalQty)]];
  if (r.rows.length === 1){ const x = r.rows[0], d = r.PK ? [x.wid, x.len] : [r.pal.W, r.pal.L];
    rows.push(["Package Dimensions", `${d[0]} W x ${d[1]} L x ${x.h} H cm`], ["Package Weight", `${kg(x.wt)} kg`]); }
  let y = 82; s += t(30, y, "General Load Details", {fs:12.5, bold:true}); y += 21;
  const row = ([k, v])=>{ s += t(30, y, k, {fs:10}) + t(334, y, v, {fs:10, end:true}) + rule(30, 334, y + 5.5, .8); y += 20.5; };
  rows.forEach(row);
  if (r.rows.length > 1){ y += 4;
    for (const x of r.rows.slice(0, 6)){ const d = r.PK ? [x.wid, x.len] : [r.pal.W, r.pal.L];
      s += `<rect x="30" y="${y - 8}" width="9" height="9" fill="${ldCol(x.id)[0]}" stroke="#8A8A8A" stroke-width=".5"/>` + t(44, y, `${x.id}  ·  ${x.qty} x`, {fs:9.5, bold:true}) + t(334, y, `${d[0]} W x ${d[1]} L x ${x.h} H cm  ·  ${kg(x.wt)} kg`, {fs:9.5, end:true}) + rule(30, 334, y + 5.5, .6, "#9A9A9A"); y += 18; } }
  // load forces to be secured: the calculator's own result per leg of the route
  const F = ldForces(r), tx = 30, tw = 304, lw = 116, cw = (tw - lw)/Math.max(1, F.length); y += 12;
  s += `<rect x="${tx}" y="${y}" width="${tw}" height="13" fill="#1A1A1A"/>` + t(tx + 4, y + 9.3, "Load Forces to be Secured", {fs:6.6, bold:true, col:"#fff"});
  F.forEach((f, i)=>{ s += t(tx + lw + cw*(i + 1) - 4, y + 9.3, f.name, {fs:6.6, bold:true, col:"#fff", end:true}); });
  [["Longitudinal – forward", "fwd"], ["Longitudinal – toward the doors", "rear"], ["Lateral Load Force", "lat"]].forEach(([lab, k], j)=>{ const yy = y + 13 + j*13;
    s += `<rect x="${tx}" y="${yy}" width="${tw}" height="13" fill="none" stroke="#1A1A1A" stroke-width=".7"/>` + t(tx + 4, yy + 9.3, lab, {fs:6.6});
    F.forEach((f, i)=>{ s += `<line x1="${tx + lw + cw*i}" y1="${yy}" x2="${tx + lw + cw*i}" y2="${yy + 13}" stroke="#1A1A1A" stroke-width=".7"/>` + t(tx + lw + cw*(i + 1) - 4, yy + 9.3, `${kg(f[k])} daN`, {fs:6.6, end:true}); }); });
  y += 13*4 + 11;
  s += `<text x="${tx}" y="${y}" font-size="6.2" font-style="italic" style="fill:${grey}">${esc(`*${r.rules.short}: accelerations per leg, friction ${r.rules.friction.dynamicFactor} x µ ${r.mu} credited · band MSL ${Math.round(r.MSL_FACTOR*100)} %`)}</text>`;
  s += `<text x="${tx}" y="${y + 9}" font-size="6.2" font-style="italic" style="fill:${grey}">${esc("Recommendation based on the data entered, not a certificate – see the disclaimer in the calculation report.")}</text>`;
  // key
  const key = ldKey(r), ky = Math.max(y + 34, 720 - 18 - key.length*24.5);
  s += t(30, ky, "Key", {fs:12.5, bold:true}) + rule(30, 334, ky + 9, 2.2);
  key.forEach(([lab, q], i)=>{ const yy = ky + 31 + i*24.5; s += t(30, yy, String(i + 1), {fs:10}) + t(334, yy, `${lab} ${q}x`, {fs:10, end:true}) + rule(30, 334, yy + 6, .8); });
  // drawing with numbered callouts
  s += ldDrawing(r, securementOnly, view, key);
  { const vn = !r.FL && view === "lower" ? "Lower stack only" : !r.FL && view === "upper" ? "Upper stack only" : "";
    const note = [securementOnly ? "Securement only – cargo hidden" : "", vn].filter(Boolean).join(" · "); if (note) s += t(1194, 78, note, {fs:8, col:grey, end:true}); }
  // footer
  s += `<rect x="0" y="737" width="${W}" height="55" fill="#2B2B2B"/><text x="37" y="770" font-size="14" font-weight="700" letter-spacing="1.6" style="fill:#fff">CARGO SECUREMENT</text>`
    + t(690, 768, `Indicative – generated by Cargo Securement ${DATA.meta.calculator} from the calculation shown; the packer remains responsible for the stow.`, {fs:6.4, col:"#BDBDBD", mid:true})
    + t(1100, 768, `Document #${state.reference || "–"}`, {fs:7, bold:true, col:"#fff", end:true}) + t(1190, 768, `PAGE ${pageNo}/2`, {fs:7, bold:true, col:"#fff", end:true});
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Load and securement diagram, page ${pageNo}" style="font-family:Arial,Helvetica,sans-serif;background:#fff">${s}</svg>`;
}
// the isometric drawing with its numbered callouts (page area x 352–1194, y 72–710)
function ldDrawing(r, securementOnly, view, key){
  const iso = ldIso(r, !securementOnly, {x:352, y:72, w:842, h:590}, view);
  let s = iso.svg;
  const ly = 700; let lx = [];
  key.forEach(([, , kind], i)=>{ const tg = iso.targets[kind]; if (!tg) return; let x = tg.pt[0]; while (lx.some(v=>Math.abs(v - x) < 24)) x += 24; lx.push(x);
    s += `<path d="M${x.toFixed(1)} ${ly - 9} V${(tg.pt[1] + 7).toFixed(1)}" stroke="#555" stroke-width=".7" fill="none"/><path d="M${(x - 3).toFixed(1)} ${(tg.pt[1] + 9).toFixed(1)} L${x.toFixed(1)} ${(tg.pt[1] + 1).toFixed(1)} L${(x + 3).toFixed(1)} ${(tg.pt[1] + 9).toFixed(1)} Z" fill="#1A1A1A"/>`
      + `<rect x="${(x - 8).toFixed(1)}" y="${ly - 9}" width="16" height="19" fill="#fff" stroke="#BDBDBD" stroke-width=".8"/><text x="${x.toFixed(1)}" y="${ly + 5}" font-size="11" text-anchor="middle" style="fill:#1A1A1A">${i + 1}</text>`; });
  return s;
}
const ldView = ()=>$("ld-low").checked ? "lower" : $("ld-up").checked ? "upper" : null;
function renderDiagram(r){
  const ok = r && r.rows.length && r.plan.length;
  $("ld-pdf").disabled = !ok;
  if (ok){ fillShift($("ld-shift"), r); const two = !r.FL && r.upperCount > 0;
    for (const id of ["ld-low", "ld-up"]){ $(id).disabled = !two; if (!two) $(id).checked = false; } }
  // on screen (8 Dec 2026): the drawing only; the key, the pallet list and the load checks stand in the column on the left
  if (!ok){ $("diagram").innerHTML = ""; $("plan-key").innerHTML = ""; $("plan-legend").innerHTML = ""; return; }
  const key = ldKey(r), sec = $("ld-sec").checked, view = ldView();
  $("diagram").innerHTML = `<svg viewBox="340 66 870 650" width="100%" role="img" aria-label="Load and securement diagram" style="font-family:Arial,Helvetica,sans-serif">${ldDrawing(r, sec, view, key)}${sec || view ? `<text x="1200" y="80" font-size="10" text-anchor="end" style="fill:#6A6A6A">${esc([sec ? "Securement only – cargo hidden" : "", view === "lower" ? "Lower stack only" : view === "upper" ? "Upper stack only" : ""].filter(Boolean).join(" · "))}</text>` : ""}</svg>`;
  $("plan-key").innerHTML = `<div class="sec-h"><span>Key</span></div>` + key.map(([lab], i)=>`<div class="rr key"><span>${i + 1}</span><span>${esc(lab)}</span></div>`).join("");
  $("plan-legend").innerHTML = r.rows.map(x=>{ const d = r.PK ? [x.wid, x.len] : [r.pal.W, r.pal.L];
    return `<div class="rr pl"><span><i class="sw" style="background:${ldCol(x.id)[0]}"></i>${x.qty} × ${esc(x.id)}</span><span>${d[0]} W × ${d[1]} L × ${x.h} H cm – ${kg(x.wt)} kg</span></div>`; }).join("");
}
$("ld-sec").addEventListener("change", ()=>renderDiagram(lastResult));
$("ld-low").addEventListener("change", ()=>{ if ($("ld-low").checked) $("ld-up").checked = false; renderDiagram(lastResult); });
$("ld-up").addEventListener("change", ()=>{ if ($("ld-up").checked) $("ld-low").checked = false; renderDiagram(lastResult); });
$("ld-shift").addEventListener("change", ()=>{ state.shift = Math.max(0, parseInt($("ld-shift").value)||0); $("shift").value = $("ld-shift").value; scheduleRender(); });
async function diagramPdf(){
  const r = lastResult; if (!r || !r.rows.length || !r.plan.length){ toast("Complete the input and add cargo before creating the diagram.", true); return; }
  const b = $("ld-pdf"); b.disabled = true; b.textContent = "Building PDF…";
  try{
    await ensurePdfLibs();
    const {jsPDF} = window.jspdf, doc = new jsPDF({unit:"pt", format:[LD.W, LD.H], orientation:"landscape"});
    for (const [i, sec] of [false, true].entries()){
      const png = await svgToPng(ldPageSvg(r, sec, i + 1, ldView()), 2448);
      if (!png) throw new Error("the drawing could not be rendered");
      if (i) doc.addPage([LD.W, LD.H], "landscape");
      doc.addImage(png.data, "PNG", 0, 0, LD.W, LD.H, undefined, "FAST");
    }
    await savePdf(doc, `Load_Securement_Diagram_${(state.customer || "calculation").replace(/[^\w-]+/g, "_")}_${new Date().toISOString().slice(0,10)}.pdf`, "Diagram PDF saved.");
  }catch(e){ console.error(e); toast("Could not build the PDF: " + e.message, true); }
  finally{ b.disabled = false; b.textContent = "Create PDF"; }
}
$("ld-pdf").onclick = diagramPdf;



/* ---------- blocking & bracing detail (Compare tab, when the method is chosen) ---------- */
function blockingDetail(r, row){
  if (!row || !row.design) return "";
  const b = row.design, T = DATA.timber, cm = v => `${Math.round(v*100)} cm`;
  const tier = t => t === "all" ? "Whole load" : t === "upper" ? "Upper tier" : "Bottom tier";
  const sol = f => {
    const o = f.sol;
    if (o.kind === "wall") return o.ok ? "Against the front wall" : "Front wall too weak";
    if (o.kind === "fenceDirect") return "Against the door-end fence";
    if (o.kind === "corrugation") return `Fence of ${o.n} battens ${o.section} in the side-wall corrugations (${kg(o.cap)} daN, ${o.nMax} fit)`;
    if (o.kind === "shores") return o.ok ? `${o.n} horizontal shores ${o.section}, ${cm(o.len)} long, on a cross-beam, to the ${o.to} (${kg(o.capOne)} daN each)` : `No shore: ${o.note}`;
    return "–";
  };
  const opt = (v, list) => list.map(([k,l])=>`<option value="${k}" ${k === v ? "selected" : ""}>${esc(l)}</option>`).join("");
  const F = b.fence;
  return `<h3 class="cmp-h">Blocking &amp; bracing – design</h3>
    <div class="cmp-head">
      <label>Timber quality <select id="bb-timber">${opt(b.quality, Object.entries(T.qualities).map(([k,q])=>[k, q.label]))}</select></label>
      <label>Door-end fence battens <select id="bb-batten">${opt(state.bbBatten || "AUTO", [["AUTO","Smallest that fits"], ...T.fenceBattens.map(x=>[x.key, x.label])])}</select></label></div>
    <table class="mcmp"><thead><tr><th>Direction</th><th>Face</th><th>Force</th><th>Gap to the boundary</th><th>Solution</th><th>Status</th></tr></thead><tbody>
    ${b.faces.map(f=>`<tr><td>${f.dir === "fwd" ? "Forward" : "Rearward"}</td><td>${tier(f.tier)}</td><td>${kg(f.F)} daN<span class="sm">${esc(f.leg || "")}</span></td><td>${cm(f.gap)}</td><td>${esc(sol(f))}</td><td><span class="${f.sol.ok ? "y" : "n"}">${f.sol.ok ? "OK" : "NOK"}</span></td></tr>`).join("")}
    <tr><td>Rearward</td><td>Door end</td><td>${kg(F.F)} daN</td><td>–</td><td>Fence of ${F.n} battens ${esc(F.section)} in the corner-post slots, free length ${F.L.toFixed(2)} m: ${kg(F.per)} daN per batten, ${kg(F.cap)} daN in all (${F.nMax} fit the load height). The doors are not counted.</td><td><span class="${F.ok ? "y" : "n"}">${F.ok ? "OK" : "NOK"}</span></td></tr>
    <tr><td>Sideways</td><td>Whole load</td><td>${kg(b.need.side.F)} daN<span class="sm">${esc(b.need.side.leg || "")}</span></td><td>–</td><td>${esc(b.side.by)}</td><td><span class="${b.side.hold ? "y" : "n"}">${b.side.hold ? "OK" : "NOK"}</span></td></tr>
    </tbody></table>
    <table class="mcmp" style="margin-top:12px; max-width:760px"><thead><tr><th>Timber</th><th>Quantity</th><th>Length each</th></tr></thead><tbody>
    ${b.mat.map(m=>`<tr><td>${esc(m.what)}</td><td>${m.q}</td><td>${m.len.toFixed(2)} m</td></tr>`).join("")}
    <tr><td><b>Total timber</b></td><td colspan="2"><b>${b.vol.toFixed(2)} m³</b></td></tr></tbody></table>
    ${row.notes && row.notes.length ? `<ul class="cmp-list">${row.notes.map(n=>`<li>${esc(n)}</li>`).join("")}</ul>` : ""}
    <p class="cmp-note">Batten fence: F = n · w² · h / (28 · L) kN (CTU Code 2025 App. 10.4, eq. 9). Battens in the corrugations: about 750 daN at the floor, 500 daN higher up (Annex 10 §4.3.7). Shores: section × compression across the grain (${T.qualities[b.quality].across} kN/cm², ${esc(T.qualities[b.quality].label.toLowerCase())}), length at most ${T.shoreRatio} × thickness. Forces: m · g · (c − 0.75 · μ · c<sub>z</sub>); an upper tier blocked on its own rests on the tier below with the friction between the tiers.</p>`;
}
document.addEventListener("change", e=>{
  if (e.target && e.target.id === "bb-timber"){ state.bbTimber = e.target.value; scheduleRender(); }
  if (e.target && e.target.id === "bb-batten"){ state.bbBatten = e.target.value; scheduleRender(); }
});


/* ---------- strap methods detail (Compare tab, when top-over, direct or cord strap is chosen) ---------- */
function strapDetail(r, row){
  if (!row || !row.design) return "";
  const d = row.design, L = DATA.lashing, R = d.R, isTop = d.kind === "topover", isCord = d.kind === "cord";
  const title = isTop ? "Ratchet straps – top-over" : isCord ? "Composite cord strap" : "Ratchet straps – direct (spring and half-loop)";
  const num = (id, v, ph, w=90) => `<input id="${id}" type="number" min="0" step="10" value="${esc(v || "")}" placeholder="${ph}" style="width:${w}px">`;
  const inputs = [
    !isCord ? `<label>Strap LC daN ${num("rs-lc", state.rsLC, L.ratchet.LC)}</label>` : "",
    isTop ? `<label>STF daN ${num("rs-stf", state.rsSTF, L.ratchet.STF)}</label>` : "",
    isCord ? `<label>System strength <select id="cs-bs"><option value="">Smallest that holds</option>${L.cord.classes.map(c=>`<option value="${c}" ${String(c) === String(state.csBS) ? "selected" : ""}>${kg(c)} daN</option>`).join("")}</select></label>` : "",
    R && R.per ? `<label>Point MSL bottom daN ${num("pt-bottom", state.ptBottom, R.kind === "container" ? L.points.containerBottom : L.points.trailer)}</label>` : "",
    R && R.top ? `<label>top daN ${num("pt-top", state.ptTop, L.points.containerTop)}</label>` : ""].join("");
  const st = ok => `<span class="${ok ? "y" : "n"}">${ok ? "OK" : "NOK"}</span>`;
  const tier = t => t === "all" ? "Whole load" : t === "upper" ? "Upper tier" : "Bottom tier";
  let body = "";
  if (isTop){
    const dn = {fwd:"Forward", rear:"Rearward", side:"Sideways"};
    body = `<table class="mcmp"><thead><tr><th>Direction</th><th>Held by</th><th>Top-over lashings needed</th><th>Governing leg</th><th>Status</th></tr></thead><tbody>` +
      ["fwd","rear","side"].map(k=>{ const x = d.dirs[k], n = d.need[k];
        return `<tr><td>${dn[k]}</td><td>${x.held ? esc(x.by) : "top-over lashings"}</td><td>${x.held ? "–" : isFinite(n.n) ? `${Math.ceil(n.n - 1e-9)} <span class="sm" style="display:inline">(sliding ${isFinite(n.slide) ? n.slide.toFixed(1) : "–"}${n.upper ? " upper tier" : ""} · tipping ${n.tip ? n.tip.toFixed(1) : "none"})</span>` : "μ = 0"}</td><td>${x.held ? "–" : esc(n.leg || "no sliding")}</td><td>${st(d.hold[k].hold)}</td></tr>`; }).join("") +
      `<tr><td colspan="2"><b>Lashings used</b></td><td><b>${isFinite(d.n) ? d.n : "–"}</b> (at least one per ${L.topOverPerTonnes} t)</td><td>${d.avail} floor-point pairs along the cargo</td><td>${st(isFinite(d.n) && d.n <= d.avail)}</td></tr></tbody></table>`;
  } else {
    body = `<table class="mcmp"><thead><tr><th>Direction</th><th>Face</th><th>Force after friction</th><th>${isCord ? "Cord straps" : "Spring lashings"}</th><th>Capacity</th><th>Points within reach</th><th>Tipping of the outer section</th><th>Status</th></tr></thead><tbody>` +
      (d.faces.length ? d.faces.map(f=>`<tr><td>${f.dir === "fwd" ? "Forward" : "Rearward"}</td><td>${tier(f.tier)} at ${f.x.toFixed(2)} m</td><td>${kg(f.F)} daN<span class="sm">${esc(f.leg || "")}</span></td><td>${f.n}${f.maxN ? ` (max ${f.maxN})` : ""}</td><td>${kg(f.cap)} daN</td><td>${f.ringsNear} per side${f.top ? ` + ${f.top} top` : ""}</td><td>${f.tip && f.tip.M > 0 ? `${kg(f.tip.M)} of ${kg(f.tip.R)} daN·m<span class="sm">${Math.round(f.tip.h*100)} cm on ${Math.round(f.tip.l*100)} cm, ${kg(f.tip.m)} kg</span>` : "no risk"}</td><td>${st(f.ok)}</td></tr>`).join("") : "") +
      `<tr><td>Sideways</td><td>Whole load</td><td>${d.side.F ? kg(d.side.F) + " daN" : "–"}</td><td colspan="4">${esc(d.side.by)}</td><td>${st(d.side.hold)}</td></tr></tbody></table>`;
  }
  const ringRow = R && R.per ? `<p class="cmp-note"><b>Lashing points</b> – ${R.per} per side${R.top ? " at the floor and " + R.per + " under the roof" : ""}, at ${R.xs.map(x=>x.toFixed(2)).join(" · ")} m from the front wall (evenly spaced; check the actual unit). Rating: ${kg(R.bottom)} daN${R.top ? ` bottom, ${kg(R.top)} daN top` : ""}${R.user ? " (entered)" : R.kind === "container" ? " (CTU Code Annex 4 minimum)" : " (EN 12640)"}.</p>` : `<p class="cmp-note"><b>Lashing points</b> – none in this unit.</p>`;
  const mat = d.mat.length ? `<table class="mcmp" style="margin-top:12px; max-width:760px"><thead><tr><th>Material</th><th>Quantity</th><th>Length each (approx.)</th><th>For</th></tr></thead><tbody>${d.mat.map(m=>`<tr><td>${esc(m.what)}</td><td>${m.q}</td><td>${m.len ? m.len.toFixed(1) + " m" : "–"}</td><td>${esc(String(m.dir || "").split("/").map(x=>({fwd:"Forward", rear:"Rearward", side:"Sideways"})[x] || x).join(", "))}</td></tr>`).join("")}</tbody></table>` : "";
  const formula = isTop
    ? `Sliding – road: n = (c − μ·c<sub>z</sub>)·m·g / (2·μ·sin α·STF) · f<sub>s</sub> (EN 12195-1 eq. 10, α ${d.angle}°, f<sub>s</sub> 1.25 forward, 1.1 otherwise); rail and sea: one lashing holds μ·1.8·STF·sin 75° / ((c − μ·c<sub>z</sub>)·g) (CTU Code Quick Lashing Guide). Tipping – sideways over N rows in close contact: m = 2·n·STF·(sin α + 0.25·(N − 1)) / (f<sub>s</sub>·g·(c·H/B·N − c<sub>z</sub>)) (EN eq. 17; CTU: 0.9·STF·sin 75° per side); forward and backward per section with H/L (EN eq. 15). The larger of sliding and tipping counts. An upper tier is also checked on its own with the friction between the tiers.`
    : isCord ? `One strap across the face holds 2 · min(MSL, point MSL) · cos β; MSL = ${Math.round(L.cord.mslShare*100)} % of the system strength (${kg(d.strength)} daN → ${kg(d.msl)} daN). Force after friction: m · g · (c − 0.75 · μ · c<sub>z</sub>). Tipping: the outer section at the face (CTU Quick Lashing Guide 1.5.8) tips with m · g · (c · h/2 − c<sub>z</sub> · l/2); the straps resist with their pull × height, spread evenly over the face – more straps are added when needed.`
    : `One spring lashing holds 2 · min(LC, point MSL) · (cos ${L.angles.spring}° + 0.75 · μ · sin ${L.angles.spring}°) (EN 12195-1 eq. 35; Quick Lashing Guide), at most ${L.maxSpringsPerFace} per face. Tipping: the outer section at the face tips with m · g · (c · h/2 − c<sub>z</sub> · l/2); the spring lashings resist with their horizontal pull at ¾ and ½ of the face height (EN eq. 37). Half-loop pair: min(LC, point MSL / ${L.halfLoopEyeFactor}) · (1 + 0.75 · μ); against tipping sideways half the MSL (EN eq. 33).`;
  return `<h3 class="cmp-h">${esc(title)} – design</h3><div class="cmp-head">${inputs}</div>${body}${ringRow}${mat}
    ${row.notes && row.notes.length ? `<ul class="cmp-list">${row.notes.map(n=>`<li>${esc(n)}</li>`).join("")}</ul>` : ""}<p class="cmp-note">${formula}</p>`;
}
document.addEventListener("change", e=>{
  const map = {"rs-lc":"rsLC", "rs-stf":"rsSTF", "cs-bs":"csBS", "pt-bottom":"ptBottom", "pt-top":"ptTop"};
  if (e.target && map[e.target.id]){ state[map[e.target.id]] = e.target.value; scheduleRender(); }
});

/* ---------- compare tab: one row per securement method, the user picks one ---------- */
// big tick / cross of the comparison table
const ICON_OK = `<svg class="ic" viewBox="0 0 24 24" aria-label="holds"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="#B85A00" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ICON_NO = `<svg class="ic" viewBox="0 0 24 24" aria-label="does not hold"><path d="M5.5 5.5l13 13M18.5 5.5l-13 13" fill="none" stroke="#B85A00" stroke-width="3.2" stroke-linecap="round"/></svg>`;
function renderCompare(r){
  const el = $("compare");
  if (!r || !r.methods){ el.innerHTML = `<p class="cmp-note">Fill in the Route and the Cargo tabs: the comparison of securing methods appears here.</p>`; return; }
  const M = r.methods, C = M.chosen, dn = {fwd:"Forward", rear:"Rearward", side:"Sideways"};
  const lead = M.rows.find(x=>x.id === "adhesive"), open = ["fwd","rear","side"].filter(d=>!(lead && lead.dirs && lead.dirs[d].hold));
  const selId = state.secMethod && M.rows.some(x=>x.id === state.secMethod && x.available) ? state.secMethod : "adhesive";
  const dirCell = (m, d) => { const x = m.available && m.dirs && m.dirs[d]; if (!x) return ICON_NO; return `${x.hold ? ICON_OK : ICON_NO}<span class="sm">${esc(x.by)}</span>`; };
  const matList = m => !m.available ? `<ul class="mlist">${esc(m.limiting).split(/(?<=\.)\s+/).filter(Boolean).map(t=>`<li>${t}</li>`).join("")}</ul>`
    : (m.cmpMat || []).length ? `<ul class="mlist">${m.cmpMat.filter(x=>!/^buckles/.test(x.what)).map(x=>`<li>${x.q} × ${esc(x.what.replace(/ \((2 × .*|610 cm.*)\)$/, ""))}</li>`).join("")}</ul>` : `<span class="p">no material – the walls hold</span>`;
  const holdsAny = m => m.available && ["fwd","rear","side"].some(d=>m.dirs && m.dirs[d] && m.dirs[d].hold);
  const row = m => `<tr class="${m.id === selId ? "lead" : ""} ${m.available ? "" : "na"}">
    <td class="mname"><b>${esc(m.name.replace(/ \(timber\)$/i, ""))}</b><span class="sm">${esc(m.short)}</span></td>
    <td class="d">${dirCell(m, "fwd")}</td><td class="d">${dirCell(m, "rear")}</td><td class="d">${dirCell(m, "side")}</td>
    <td>${matList(m)}</td><td class="t">${m.available ? `<b>${esc(m.time || "–")}</b>` : "–"}</td>
    <td class="sel">${holdsAny(m) ? `<input type="checkbox" class="msel" value="${m.id}" ${m.id === selId ? "checked" : ""} aria-label="Show ${esc(m.name)} in the load plan">` : ""}</td></tr>`;
  el.innerHTML = (open.length ? `<p class="cmp-warn">TY-GARD cannot hold ${open.map(d=>dn[d].toLowerCase()).join(" and ")}: select a method that holds ${open.length > 1 ? "those directions" : "it"}.</p>` : "")
    + `<table class="mcmp main"><thead><tr><th>Method</th><th>Forward</th><th>Rearward</th><th>Sideways</th><th>Material per load</th><th>Installation</th><th class="sel">Select</th></tr></thead>
    <tbody>${M.rows.map(row).join("")}</tbody></table>
    <p class="cmp-note">Material per load: what each method needs on its own for the directions it holds. The gap filling across the width${M.tall && M.tall.struts.length ? " and the struts at the top" : ""} is the same for every method and is not counted. The installation time is an estimate in person-minutes per item (for a trained loader with the material at hand). Select a method to show it in the load plan.</p>
    <p class="cmp-more"><a href="#" id="cmp-details">Show all details</a></p>`;
}
// all the details of the securement used, in a pop-up (8 Dec 2026)
function compareDetails(){
  const r = lastResult; if (!r || !r.methods) return;
  const M = r.methods, nd = M.need, C = M.chosen, dn = {fwd:"Forward", rear:"Rearward", side:"Sideways"};
  const shown = [...new Set(["fwd","rear","side"].map(d=>C.dir[d]))].filter(id=>id && id !== "adhesive");
  const panels = shown.map(id=>id === "blocking" ? blockingDetail(r, M.rows.find(x=>x.id === id)) : strapDetail(r, M.rows.find(x=>x.id === id))).join("");
  openDialog("Securement details", `<div class="cmp-detail">
    <div class="cmp-head">
      <div><b>Cargo</b> ${kg(r.totalWt)} kg · μ ${r.mu}</div>
      <div><b>Forward</b> ${kg(nd.fwd.need)} daN${nd.fwd.leg ? ` (${esc(nd.fwd.leg)})` : ""}</div>
      <div><b>Rearward</b> ${kg(nd.rear.need)} daN${nd.rear.leg ? ` (${esc(nd.rear.leg)})` : ""}</div>
      <div><b>Sideways</b> ${kg(nd.side.need)} daN${nd.side.leg ? ` (${esc(nd.side.leg)})` : ""}</div></div>
    <h3 class="cmp-h">Securement used</h3>
    <table class="mcmp"><thead><tr><th>Direction</th><th>Method</th><th>Held by</th><th>Status</th></tr></thead><tbody>
    ${["fwd","rear","side"].map(d=>{ const x = C.status[d]; return `<tr><td>${dn[d]}</td><td>${x.none ? `<span class="n">Select a method</span>` : esc(x.name)}</td><td>${esc(x.by)}</td><td>${x.none ? `<span class="n">NOK</span>` : `<span class="${x.hold ? "y" : "n"}">${x.hold ? "OK" : "NOK"}</span>`}</td></tr>`; }).join("")}
    </tbody></table>
    <table class="mcmp" style="margin-top:12px"><thead><tr><th>Material per load</th><th>SKU</th><th>Quantity</th><th>For</th></tr></thead><tbody>
    ${C.mat.length || faceMat(r).length ? C.mat.map(m=>`<tr><td>${esc(m.what)}${m.note ? `<span class="sm">${esc(m.note)}</span>` : ""}</td><td>${esc(m.sku || "–")}</td><td>${m.q}</td><td>${esc(String(m.dir || "").split("/").map(d=>dn[d] || d).join(", "))}</td></tr>`).join("")
      + faceMat(r).map(([w, q, d])=>`<tr><td>${esc(w)}</td><td>–</td><td>${q}</td><td>${dn[d]}</td></tr>`).join("") : `<tr><td colspan="4">No securing material – the walls hold every direction</td></tr>`}
    <tr><td><b>Installation time (estimate)</b></td><td colspan="3"><b>${esc(timeWithFace(r, C))}</b></td></tr>
    </tbody></table>
    ${panels}
    <p class="cmp-note">Required restraint per direction = m · g · (c − 0.75 · μ · c<sub>z</sub>), the highest over the route legs (EN 12195-1, CTU Code Annex 7). Lashing points: ${esc(M.points ? M.points.note : "–")}. The door end is always blocked, banded or lashed – the doors are never counted.</p></div>`);
}
document.addEventListener("change", e=>{
  if (e.target && e.target.classList && e.target.classList.contains("msel")){   // one method at a time; unticking returns to TY-GARD
    state.secMethod = e.target.checked && e.target.value !== "adhesive" ? e.target.value : ""; state.choice = {}; scheduleRender(); return; }
  const m = e.target && /^ch-(fwd|rear|side)$/.exec(e.target.name || "");
  if (m){ state.choice = {...(state.choice || {}), [m[1]]: e.target.value}; scheduleRender(); }
});

// panels of the methods chosen for some directions, for the Securement tab
function chosenPanels(r, dirs){
  if (!r || !r.methods) return "";
  const C = r.methods.chosen, ids = [...new Set(dirs.map(d=>C.dir[d]))].filter(id=>id && id !== "adhesive");
  return ids.map(id=>{ const row = r.methods.rows.find(x=>x.id === id); return id === "blocking" ? blockingDetail(r, row) : strapDetail(r, row); }).join("");
}
function choiceBanner(r, dirs){
  if (!r || !r.methods) return "";
  const C = r.methods.chosen, dn = {fwd:"Forward", rear:"Rearward", side:"Sideways"};
  return `<div class="choice-bar">${dirs.map(d=>{ const x = C.status[d]; return `<span><b>${dn[d]}</b> ${esc(x.name)} ${x.none ? "" : `<span class="${x.hold ? "y" : "n"}">${x.hold ? "OK" : "NOK"}</span>`}</span>`; }).join("")}<a href="#" data-goto="compare">change on the Compare tab</a></div>`;
}

/* ---------- page render ---------- */
function render(){
  document.body.classList.toggle("fl", isFL());
  const mixOn = !!PALLETS[state.pallet] && PALLETS[state.pallet].key === "MIX";
  document.body.classList.toggle("mix", mixOn);
  // the Type column is always shown; it is filled in per row only with "Mixed cargo" chosen as pallet type (Cargo tab) (8 Dec 2026)
  state.rows.forEach((row, i)=>{ const el = $("pt"+i); if (!el) return; el.disabled = !mixOn; el.value = mixOn ? (row.type || "EUROPALLET") : ""; });
  document.body.classList.toggle("drops", !!state.multidrop);
  document.querySelectorAll("#cargo tr td:first-child").forEach((td,i)=>{ td.textContent = (PALLETS[state.pallet] && ["FL","DRUM"].includes(PALLETS[state.pallet].key) ? "C" : "P") + (i+1); });
  syncCargoDims();
  const r = compute(state);
  lastResult = r;
  $("side").innerHTML = sideSummary(r);
  mobileBar();
  if (!r){ for (const id of ["plan","layers","trans","sec-products","sec-alt"]) $(id).innerHTML = ""; $("plan-side").hidden = true; }
  else { renderLayers(r); renderTrans(r); renderPlan(r); }
  renderDiagram(r);
  renderCompare(r);
  const fail = renderCheck(r);
  if (IMP()) for (const id of ["side","layers","trans","sec-products","sec-alt","plan","plan-key","plan-legend","plan-cog","plan-split","plan-chart","checks","diagram","compare"]) applyUnits($(id));
  const ckb = document.querySelector('.tabbtn[data-tab="check"]'); ckb.classList.toggle("nok", fail === "nok"); ckb.classList.toggle("chk", fail === "chk");
  showTab();
}
document.addEventListener("click", e=>{ if (e.target && e.target.id === "cmp-details"){ e.preventDefault(); compareDetails(); } });
document.addEventListener("click", e=>{ const g = e.target.closest && e.target.closest("[data-goto]"); if (g){ e.preventDefault(); state.tab = g.dataset.goto; showTab(); window.scrollTo({top:0}); } });

toForm();
render();
