# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Delegated by the teacher ("기술적 접근법은 모두 자율적으로 판단하라"). Static files on GitHub Pages (no server), shared `classroom.js` / `qr-dock.js`, vanilla ES modules bundled with esbuild, WebGL2 with a 2D fallback, Web Audio.

## Users
Korean middle-school students (age 12-15) in a 45-minute music class, each holding a school tablet or their own, sometimes low-end, phone, with one teacher driving the same page on the classroom board. Most have heard Pachelbel's Canon and Vivaldi's Spring without knowing they are "Baroque". Many cannot read staff notation fluently.

## Product Purpose
Not a page about Baroque music and not a player: a place where a student handles the few principles that Baroque composers built everything from (a bass that holds everything up, one line that multiplies into many, contrast between the few and the many, one feeling per piece, notes left open for the player) and hears, in real works, what each principle does. By the end the student can hear those principles in a piece they have never met, say why in their own words, and has made a small piece that obeys them.

## Positioning
Every picture is computed from the actual notes of the actual piece, and every gesture changes the actual music. Nothing on the page is an illustration of an explanation.

## Operating Context
45-minute lessons, classroom board plus student devices, shared school Wi-Fi with about 30 devices opening the page together, earphones or taking turns. The shared hub records start / away / back signals.

## Capabilities and Constraints
- Shared contracts: `classroom.js` loads first; teacher mode `?교사`; `classroom:switch` clears answers; `Classroom.submit({score,total,wrong,answers})`; lesson-by-lesson submission.
- Works are public domain; recordings and samples must carry an open licence and be credited.
- Synthetic strings are not acceptable to the teacher. Prefer real performances and authentic per-note samples.
- Illustrations are never drawn in code. Data-driven visualisation of the notes is allowed.
- Say '멜로디', not '가락'.
- Must stay usable on low-end phones and on PCs without a GPU.

## Evidence on Hand
Every date, bar number, key and definition must be traceable to a source noted in the page's credits file. No invented quotes.

## Product Principles
1. Hand first, then ear, then the word: a term is given only after the student has caused the thing it names.
2. One gesture, one idea.
3. Always end a discovery in a real performance.
4. A wrong answer sends the student back to the sound.
5. The same lesson works on the board, an iPad and a cheap phone.

## Accessibility & Inclusion
Text contrast 4.5:1, touch targets 44px, keyboard operable, reduced-motion path, no information by colour or sound alone.
