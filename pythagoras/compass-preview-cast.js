/* Original two-figure ensemble, drawn for the Pythagoras worksheet prototype.
   Outer coordinate system 120 × 170; both stand toward +x. No SVG ids, fonts, requests or timers.
   The near arm (socket 84,72) is provided by the motion layer. */
(function (w) {
  "use strict";
  const ink = "#342c29", lineDark = "#584031", linen = "#ead7ad", flax = "#d6b98a";
  const C = { sage: "#ce9368", student: "#bd7954" };
  const n = { sage: "피타고라스", student: "탈리아" };
  function path(d, f="none", s=ink, z=1.6, cl="") {
    return '<path'+(cl?' class="'+cl+'"':'')+' d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+z+'" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  const wash = (d,f) => path(d,f,"none",0);
  const ln = (d,s=ink,z=1) => path(d,"none",s,z);
  const group = (cl,body) => '<g class="'+cl+'">'+body+'</g>';
  function dot(x,y,r,fill) { return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>'; }
  function legs(r) {
    let skin=C[r], light=r==="sage"?"#e9b988":"#dea575";
    function sandal(x,y,back) {
      return '<g transform="translate('+x+' '+y+')">'+
        path("M1 0 Q5 2 11 0 L11 9 Q12 12 19 13 Q25 14 24 17 Q23 19 16 19 H3 Q0 19 0 16 L2 10 Z",skin)+
        ln("M3 5 Q6 7 10 6 M3 10 L10 7 M3 8 L10 12","#70503a",1.2)+
        path("M0 15 Q3 16 6 16 L11 11 L14 12 L11 16 Q18 18 24 16 L24 18 Q22 20 14 20 H2 Q-1 19 0 15Z",back?"#68513c":"#7c5437",ink,1.1)+
        ln("M2 18 Q7 19 13 18 M17 18 L21 18",light,.68)+'</g>';
    }
    return group("pc-leg pc-leg-back",
      path("M44 118 Q45 133 46 147 L44 155 L54 157 L58 143 L62 121Z",skin)+
      wash("M46 127 L51 148 L47 154 L50 144Z","#a46d4f")+sandal(44,145,true))+
      group("pc-leg pc-leg-front",
      path("M63 123 Q63 131 66 138 Q67 145 69 150 L70 157 L80 157 L77 145 Q77 136 75 126Z",skin)+
      ln("M69 132 Q69 140 73 146",lineDark,1)+sandal(69,146,false));
  }
  function head(sage) {
    let skin = C[sage?"sage":"student"];
    const neck=path(sage?"M49 45 L65 48 L64 59 Q68 63 73 66 L63 74 L43 65 L49 60Z":"M54 43 L69 45 L67 56 Q67 61 74 64 L68 71 L48 66 Q56 58 54 43Z",skin);
    const neckShade=wash("M51 51 Q57 55 66 51 L64 58 Q58 61 52 62Z",sage?"#ac7355":"#9f654b");
    const face=path(sage?"M42 29 Q43 16 59 14 Q71 13 77 23 Q79 27 79 31 L83 37 Q85 39 80 39 L79 42 Q79 49 75 52 Q70 56 64 55 Q53 55 48 48 Q42 43 42 36Z":
      "M47 29 Q47 16 62 15 Q75 15 79 26 L79 31 L83 37 Q84 39 80 39 L80 42 Q79 48 75 51 Q70 54 62 51 Q54 50 51 44 Q46 40 47 29Z",skin);
    const plane=wash(sage?"M75 32 Q76 34 76 36 L79 38 L78 37Z":"M75 32 Q76 35 75 36 L79 38 L78 37Z","#a16a50")+
      ln("M75 39 Q77 39.5 78 39","#704c3b",.82);
    const hair=sage?
      path("M42 47 Q35 44 38 39 Q33 36 37 31 Q34 28 38 24 Q38 18 43 18 Q44 13 48 14 Q52 8 57 11 Q63 7 68 11 Q75 11 77 17 Q80 19 77 24 Q70 20 67 20 Q66 26 60 26 Q60 31 54 32 L51 39 Q47 38 47 45Z","#574236")+
      ln("M42 24 Q51 13 66 15 M39 32 Q41 24 47 23 M48 21 Q53 16 58 17 M55 27 Q59 24 60 20 M40 39 Q41 33 45 31","#c5a77e",1.12)+
      ln("M46 17 Q49 14 52 15 M66 13 Q71 14 73 17 M39 28 L41 26","#f0dbb2",.75):
      path("M46 38 Q39 40 36 35 Q31 36 29 31 Q26 27 29 23 Q29 18 35 18 Q38 15 43 18 Q48 9 57 10 Q66 7 73 12 Q77 13 79 19 Q80 22 78 26 Q71 24 68 21 Q67 26 60 27 Q59 33 53 34 L53 40 Q49 41 46 38Z","#49342e")+
      ln("M31 24 Q33 19 39 22 M31 29 Q34 25 38 27 M35 32 Q38 33 41 28 M46 26 Q50 17 62 15 M51 30 Q56 20 65 18 M59 25 Q61 21 64 20","#906447",1.1)+
      path("M41 21 Q53 10 66 11 L69 13 Q54 12 43 25Z","#b9774e",ink,1)+
      ln("M43 20 Q53 12 63 12","#f0cd86",.9);
    const ear=path("M52 33 Q47 29 47 35 Q47 40 52 41 Q55 40 55 37",skin,ink,1.05)+
      ln("M49 35 Q51 33 52 36 L50.5 37","#86583f",.8);
    const beard=sage?path("M49 40 Q52 41 55 37 Q57 38 58 43 Q62 47 67 45 Q69 42 74 42 Q77 42 79 44 Q79 51 73 58 Q69 63 62 66 Q54 65 50 59 Q44 54 46 47Z","#594539",ink,1.5)+
      ln("M49 46 Q48 53 54 59 M53 44 Q52 52 57 57 M57 48 Q57 56 62 60 M61 48 Q60 56 64 59 M67 48 Q68 54 65 61 M72 47 Q73 50 70 55","#bfa881",1.05)+
      ln("M52 53 Q54 58 56 60 M59 59 L62 62 M67 56 L66 59","#eee0bd",.72):"";
    const eye=group("pc-eye",path("M67 32 Q70 29 75.2 31.7 Q72.8 34.5 69.4 33.4Z",sage?"#efdbb2":"#f2d9ae",ink,.95)+
      dot(72.9,32,1.15,ink)+ln("M66 28.8 Q70 26 75 28.5",ink,1.32));
    const mouth=group("pc-mouth",ln(sage?"M71.9 44 Q74.9 43.2 77.5 44.1":"M73.8 43 Q76.3 43.4 79 42.7",sage?"#e1c899":"#6b4136",1.15));
    const details=sage?ln("M61.8 36.8 L64.8 36 M72 35.5 L74 35 M58.5 34 L61 33.5","#966e51",.8):
      ln("M62.5 40 Q66.2 41.8 68.8 41.3","#a77052",.75)+dot(50.7,40.8,1.65,"#dca654");
    return group("pc-head",neck+neckShade+face+hair+ear+plane+beard+details+eye+mouth);
  }
  function sageBody(){
    const under = path("M48 59 Q56 64 65 59 L78 62 Q84 64 88 71 L84 82 L79 90 L80 110 L84 141 Q73 145 64 143 L55 145 L39 142 L38 113 L40 88 L34 76 Q36 65 48 59Z",linen);
    const folds = wash("M70 64 L76 66 Q77 77 72 84 Q74 72 70 64Z","#d3b689")+
      ln("M68 65 Q74 72 70 82 M76 68 Q80 72 77 79 M77 89 Q70 108 77 136 M71 98 Q68 127 69 140 M64 110 L62 138 M53 131 L52 139",lineDark,1.05);
    const mantle=path("M44 58 Q48 61 53 64 Q62 72 82 79 L79 90 Q66 101 58 117 L52 145 Q43 148 34 143 L39 119 L40 95 L35 84 L32 72 Q36 63 44 58Z","#396e68");
    const shade=wash("M35 76 Q40 92 51 104 L43 100 L39 115 L40 96Z","#264d4b")+
      wash("M53 121 Q60 101 73 94 L62 112 L52 144 L48 145Z","#275750");
    const mantlefold=ln("M38 67 Q54 81 76 84 M37 72 Q49 81 62 85 M39 84 Q51 92 65 88 M43 98 Q52 97 56 94 M44 107 Q42 122 39 136 M49 108 Q46 121 46 134 M65 99 Q59 108 55 119","#bdd0aa",1.15)+
      ln("M38 77 Q47 86 53 89 M43 89 Q48 92 52 92","#214946",1);
    const hem = ln("M35.2 141.5 Q42.5 144.5 52.4 142.7 M55 141.5 Q63 139.7 67 140.5 Q76 142.2 82 138.5","#a8794a",1.4);
    const clasp=dot(77.7,70,2.65,ink)+dot(77.7,70,1.7,"#dfb86e")+dot(77.7,70,.55,"#775937");
    const arm=path("M36 77 Q32 79 32 86 L31 100 Q31 105 36 105 L52 100 L53 96 L49 95 L39 97 L41 84Z",C.sage)+
      ln("M34 100 Q36 102 39 100",lineDark,1);
    const scroll=path("M45.5 92.5 L54.7 81.5 Q56.2 79.7 59.9 83.5 L51 95.8Z","#ecd6a0",ink,1.2)+
      path("M54.7 81.5 Q58.1 79.5 60.2 83.1 Q61.3 85.8 59.4 85.3 Q56 84.8 54.7 81.5Z","#cca775",ink,1)+
      ln("M48.5 91.3 L55.6 83.6","#b08a59",.85);
    const hand=path("M44.8 96.9 L46.3 93.1 Q46.6 90.7 48 90.6 L50.3 91.6 L52.8 92.8 Q54.6 93.6 53.4 95.2 L50 98.7 L47.3 99.5Z",C.sage,ink,1.25)+
      ln("M48.2 92.8 L51.1 94.1 M47.4 94.7 L49.7 95.8",lineDark,.8);
    return under+folds+mantle+shade+mantlefold+hem+clasp+group("pc-arm-rest",arm+scroll+hand);
  }
  function studentBody(){
    const chiton=path("M51 58 Q60 64 67 59 L79 62 Q86 65 88 71 L84 80 L78 82 L75.5 94 L83 121.8 L86 135.5 Q78 139 72 136.5 L64 139 L54 136.5 L42 138 L37 132 L44 101 L44 85 L36 80 L35 71 Q38 62 51 58Z","#c9744b");
    const shadow=wash("M40 79 Q46 84 47 92 L44 102 L48 97 L50 83Z","#a6543c")+
      wash("M59 100 Q59 113 55 127 L61 121 L65 102Z","#a65541");
    const neckline=ln("M51 60 Q59 70 68 62 M50 63 Q60 72 70 63","#f5d6a3",1.55)+
      dot(78.5,65.1,2.3,"#74503a")+dot(78.5,65.1,1.38,"#f0c58a");
    const pleats=ln("M42 70 L47 84 M49 69 Q53 77 53 84 M56 73 Q60 79 59 88 M72 70 Q73 77 70 86 M51 103 Q50 117 46 130 M59 104 Q56 124 54 131 M67 106 L66 131 M72 102 Q76 120 77 130",lineDark,1.05);
    const sash=path("M44 88 Q55 90 65 88 L76.5 85 L76 93 Q60 100 44 97Z","#416963",ink,1.15)+
      ln("M46 91.6 Q58 94 73 89.3","#e3bf7d",1)+
      path("M48 95 Q52 95 54 97 L52 114 L48 111 L45 114Z","#487872",ink,1)+
      ln("M48 108.5 L52 110","#e2bb78",.9);
    const border=path("M38.2 128 Q46 132 53.4 129.6 Q61 133.6 66.6 131.4 Q75 129.5 83.8 130.4 L85.3 135 Q78 137.9 72 135.3 L64 137.6 L54 135.2 L42 136.5 L37.8 132.3Z","#d99d6e",ink,.85)+
      ln("M41 132.5 l2.2 2 2.2-1.45 2.1 1.3 2.2-1.4 M56.5 133 l2.3 1.7 2-1.2 2 1.3 2.1-1.1 M70 133 l2.4 1.2 2.2-1.6 2 1.2 2-1.5","#824a37",.78);
    const arm=path("M37 77 Q33 79 34 87 L36 102 Q37 105.5 41 105 L55 97 L53 93 L49 94 L43 97 L42 84Z",C.student)+ln("M37 100 Q38 102 40 101",lineDark,1);
    const tablet=path("M46 91.5 L59.5 77.5 L67 84.5 L53.5 99Z","#a77e50",ink,1.35)+
      path("M49 91.5 L59.8 80.6 L64 84.5 L53.4 95.5Z","#695346",ink,.7)+
      ln("M53 90.8 L59.4 84.2 M55.5 91 L60.3 86.1","#c6a680",.7);
    const hand=path("M46.8 96.8 L47.8 92.4 L50 91 L51.9 92.3 L54 93.3 Q55.7 94.2 55.1 95.7 L51.2 99 L47.5 99.8Z",C.student,ink,1.13)+
      ln("M49.4 93.5 L52.2 94.8 M48.6 95.3 L50.6 96.5",lineDark,.8);
    return chiton+shadow+neckline+pleats+sash+border+group("pc-arm-rest",arm+tablet+hand);
  }
  function svg(role,mode){
    const r=role==="student"?"student":"sage", bust=mode==="bust", sage=r==="sage";
    // A nested portrait crop keeps the outer viewBox/API invariant.
    const art=(bust?"":legs(r))+(sage?sageBody():studentBody())+head(sage);
    const body=bust?'<svg x="0" y="0" width="120" height="170" viewBox="26 6 66 86" preserveAspectRatio="xMidYMin meet" overflow="hidden">'+art+'</svg>':art;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 170" class="pc-cast pc-cast-'+r+' pc-cast-'+(bust?"bust":"full")+'" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">'+body+'</svg>';
  }
  w.PythCast=Object.freeze({names:Object.freeze(n), colors:Object.freeze(C), svg:svg,
    restSide:"back", facing:"right", socket:Object.freeze({x:84,y:72}), version:1});
})(window);
