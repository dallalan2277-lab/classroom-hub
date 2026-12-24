# 그림 출처 (gugak-class/img, gugak-class/obj)
파일 | 생성/출처 | 라이선스
---|---|---
wall-wind·strings·perc·listen.webp | 생성 (AI 이미지 생성, 이 수업용. 방 벽 그림) | 학교 수업 자료로 자유 이용
door.webp, doors.webp | 3D 렌더 (이 수업용. 나전 무늬는 AI 이미지 생성) | 학교 수업 자료로 자유 이용
../obj/01~22/*.webp | 악기 3D 모형 렌더 (이 수업용으로 새로 모델링. h = 큰 사진, t = 작은 사진, s = 이름 줄·목록에 쓰는 더 작은 사진(t를 줄임), 00~35 = 한 바퀴 돌려 보기) | 학교 수업 자료로 자유 이용
../obj/shelf/*.webp | 책가도 진열장 3D 렌더 (d = 은은한 조명, l = 밝은 조명) | 학교 수업 자료로 자유 이용
stage-orchestra.webp, madang-*.webp, head-*.webp | 생성 (AI 이미지 생성, 이 수업용). 2026-12 새 화면에서는 쓰지 않음 | 학교 수업 자료로 자유 이용

3D 모형에 쓴 재료
- 나무·천·가죽·돌 표면 사진: [ambientCG](https://ambientcg.com) (CC0)
- 조명 환경 사진 `studio_small_09`: [Poly Haven](https://polyhaven.com/a/studio_small_09) (CC0)
- 단청·나전·산수화·호피 무늬: AI 이미지 생성 (이 수업용)
- 글자 모양: [Hahmlet](https://fonts.google.com/specimen/Hahmlet) (SIL Open Font License 1.1)
- 만든 도구: [Blender](https://www.blender.org) 5.2. 만드는 파일은 저장소 밖(`~/tools/gugak3d`)에 있음

화면 글꼴과 도구 (밖에서 불러오지 않고 이 폴더에 담음)
- 큰 제목 글꼴 `fonts/disp.woff2`: [Hahmlet](https://fonts.google.com/specimen/Hahmlet)에서 화면에 쓰는 글자만 담음 (SIL Open Font License 1.1, 전문은 `fonts/OFL.txt`)
- 본문 글꼴 `fonts/sans-*.woff2`: [IBM Plex Sans KR](https://fonts.google.com/specimen/IBM+Plex+Sans+KR)에서 화면에 쓰는 글자만 담음 (SIL Open Font License 1.1). 문구를 고친 뒤에는 `python fonts/build.py --check`로 빠진 글자를 확인
- QR 그림 `qrcode.min.js`: [qrcodejs](https://github.com/davidshimjs/qrcodejs) 1.0.0 (MIT License, © 2012 davidshimjs, 전문은 `qrcode.LICENSE.txt`)
