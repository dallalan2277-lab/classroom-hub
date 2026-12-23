#!/bin/bash
# Blender 결과(문서 폴더)를 웹용으로 줄여 assets/m 에 넣어요: bash sync-assets.sh [악기 id…]
O="$HOME"/Documents/BlenderAI/orchestra/out; D="$(cd "$(dirname "$0")" && pwd)"; mkdir -p "$D/assets/m"; cd "$D"
ids=("$@"); [ $# -eq 0 ] && ids=($(ls $O)); n=0
for id in "${ids[@]}"; do for l in 0 1; do [ -f $O/$id/lod$l.glb ] && [ $O/$id/lod$l.glb -nt assets/m/$id.$l.glb ] && { node node_modules/@gltf-transform/cli/bin/cli.js meshopt $O/$id/lod$l.glb assets/m/$id.$l.glb --level high >/dev/null 2>&1 & n=$((n+1)); [ $((n%6)) -eq 0 ] && wait; }; done; done; wait
cp -u "$HOME"/Documents/BlenderAI/orchestra/mid/*.m.glb assets/m/ 2>/dev/null  # 가까이 보기용 중간 크기(tools/mid.mjs가 만듦)
mkdir -p assets/p; cp -u "$HOME"/Documents/BlenderAI/orchestra/posters/*.webp assets/p/ 2>/dev/null
python - <<'P'
import json,os
O=os.path.expanduser("~/Documents/BlenderAI/orchestra/out"); r={}
for i in sorted(os.listdir(O)):
    p=f"{O}/{i}/meta.json"
    if os.path.exists(p):
        m=json.load(open(p,encoding="utf-8")); f=lambda v:[round(v[0],4),round(v[2],4),round(-v[1],4)]
        r[i]={"hs":{k:f(v) for k,v in m["hotspots"].items()},"box":[f(m["bbox"][0]),f(m["bbox"][1])],"air":[[f(p) for p in a[::2]] for a in m["air"]],"mv":{k:{"axis":f(v["axis"]),"dist":v["dist"],"pivot":f(v["pivot"]) if v["pivot"] else None,"angle":v["angle"]} for k,v in m["moves"].items()}}
json.dump(r,open("assets/meta.json","w",encoding="utf-8"),separators=(",",":")); print(len(r),"instruments",sum(os.path.getsize("assets/m/"+x) for x in os.listdir("assets/m"))//1024,"KB")
P
