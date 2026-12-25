# Product

<!-- impeccable:product-schema 1 -->

<!-- 2026-12-25: 선생님께 따로 묻지 않고 의뢰서와 저장소 기록에서 정리했다. "(가정)"은 확인받지 않은 것. -->

## Platform

web

## Stack
Delegated by the teacher ("기술적 접근법은 모두 자율적으로 판단"). Static files on GitHub Pages, no server. Shared `../classroom.js` and `qr-dock.js`. Vanilla ES modules bundled with esbuild (`node build.mjs`). Web Audio for the layered arrangements, YouTube IFrame player for real records.

## Users
Korean middle-school students (12 to 15) in a 45-minute music class, each holding a school tablet or their own, sometimes low-end, phone. One teacher drives the same page on the classroom board. Most know BTS and BLACKPINK by heart, have never heard a 1930s trot record, and cannot say why an old song sounds old.

## Product Purpose
A museum of Korean popular music from 1896 to 2026 that a student explores by ear. The student hears the same song dressed by each era, takes the sound apart, finds which ingredient makes an era sound like itself, meets the real records that did it, and learns what changed in society and technology to make that ingredient possible. By the end the student can place an unfamiliar recording in its era and give an audible reason, explain how a 2026 hit reuses older inheritance, and has made and explained one arrangement of their own.

## Positioning
One song everybody already knows, Arirang, is the constant. The melody Koreans sing today comes from the 1926 film; every era since then has dressed it in its own sound, and it is the title of the biggest Korean album of 2026. Because the tune stays, everything the student hears change is history. The 1896 cylinder recording is the deliberate exception and the first discovery: it is an older Arirang with a different melody, sung before there was a record industry to fix one version for everybody.

## Operating Context
- 45-minute lessons, classroom board plus student devices, shared school Wi-Fi with about 30 devices opening the page together, earphones or taking turns.
- The shared hub records start, away and back signals, and lesson-by-lesson submissions.
- Teachers skip and reorder; each lesson must stand on its own. (가정: 4차시)
- The earlier worksheets `kpop-history-plus/` (published) and `kpop-2013/` stay untouched and keep working.

## Capabilities and Constraints
- Shared contracts: `classroom.js` loads first; teacher mode `?교사`; `classroom:away` stops sound; `classroom:switch` clears answers; `Classroom.submit({score,total,wrong,answers})` with `제출 차시` and `차시별 점수`; answers from later lessons never leak into an earlier submission.
- Commercial recordings are only played through visible YouTube players. No commercial audio or video enters the repository.
- Arrangements made for this page are always labelled as made for this page. They are never presented as historical records.
- Pictures are never drawn in code (CSS, SVG, canvas). They come from an image model. Marks computed from actual notes, loudness or data are allowed.
- No synthetic strings. Prefer real per-note recordings; electronic eras may use electronic sound because that is what they used.
- Say '멜로디', not '가락'.
- The repository is public: no keys, sheet IDs, student data or private circumstances.
- Must stay usable on low-end phones and on PCs without a GPU.

## Evidence on Hand
Research with sources and dates lives outside the repository on this PC (`BlenderAI/pop-museum/research/`). Every date, name and number shown to students must trace to it, and settled facts are kept visibly apart from trends still in progress. No invented quotes, charts or records.

## Product Principles
1. Ear first, then hand, then word: a term is given only after the student has heard and caused the thing it names.
2. The tune stays, the era changes: compare one difference at a time.
3. Every discovery ends in a real record.
4. No question can be answered without listening or looking at evidence.
5. A wrong answer sends the student back to the sound, never straight to the answer.
6. The main path is short; the deep material is there for whoever wants it and never blocks the way.

## Accessibility & Inclusion
Text contrast 4.5:1, touch targets 44px, body text about 18px for first-year middle-school readers, keyboard operable, reduced-motion path, no information carried by colour or sound alone. Suicide, sexual and hateful content in original videos is kept out of the assigned listening ranges.
