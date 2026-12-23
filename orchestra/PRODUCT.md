# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Delegated by the teacher ("기술 스택과 구현 방법은 너의 판단에 맡긴다"). Static files on GitHub Pages (no server build), shared `classroom.js` / `qr-dock.js`, vanilla ES modules plus a vendored three.js, 3D assets modelled and rendered in Blender.

## Users
Korean middle-school students (mostly grade 1, age 12-14) in a music class, each holding a school iPad or their own, sometimes low-end, Android phone, with one teacher driving the same page on the classroom board. Most cannot tell an oboe from a clarinet when they arrive.

## Product Purpose
A web worksheet built around Britten's "The Young Person's Guide to the Orchestra" (1945-46). By the end a student can name the orchestra's instruments, say how each makes its sound, describe its timbre, and recognise it by ear alone. Not a formal exam: checking and unlimited practice instead.

## Positioning
Britten's piece takes the orchestra apart (theme by family, then thirteen variations, one instrument at a time) and puts it back together (a fugue in which every instrument re-enters in the same order). The page does exactly that with the orchestra itself, in three dimensions, in time with real performances.

## Operating Context
45-minute lessons, classroom board plus student devices, shared school Wi-Fi with about 30 devices opening the page together. YouTube performances are played on the board; students use earphones or take turns. The shared hub records start / away / back signals.

## Capabilities and Constraints
- Shared contracts: `classroom.js` loads first; teacher mode `?교사`; `classroom:switch` clears answers; `Classroom.submit({score,total,wrong,answers})`.
- The score is in copyright (Britten died 1976). The page never hosts a recording of it: performances are normal visible YouTube players. The theme itself is Purcell (1695), public domain, so own renditions of it are allowed.
- Blind listening must not leak the answer through titles, thumbnails, file names or pictures.
- Must stay usable on low-end phones without WebGL2 or with little memory.

## Evidence on Hand
Everything factual (order of variations, instruments, ranges, dates) must be traceable to a source noted in the page's CREDITS file. No invented quotes.

## Product Principles
1. The ear leads: every picture exists to make a sound recognisable.
2. Take apart, then put together: the structure of the piece is the structure of the page.
3. Never a wall of text; a short sentence next to the thing it describes.
4. A wrong answer sends the student back to the sound, not to a score.
5. The same lesson works on the board, an iPad and a cheap phone.

## Accessibility & Inclusion
Text contrast 4.5:1, touch targets 44px, keyboard operable, reduced-motion path, information never by colour or sound alone where a caption can carry it.
