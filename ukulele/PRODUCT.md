# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Delegated by the teacher ("구체적인 디자인과 기술적 구현 방식은 네 판단에 맡길게", 2026-12-25). Static files on GitHub Pages, shared `classroom.js` / `qr-dock.js`, vanilla ES modules bundled with esbuild, three.js for the hand model, Web Audio.

## Users
Korean middle-school students (age 12-15) in a 45-minute music class. Most have a school ukulele in their hands and a phone or iPad propped on the desk; some have only the screen (home, or waiting for an instrument). The teacher drives the same page on the classroom board. Many have never held a string instrument. (Inferred from the repository and the request: the ratio of students who own or hold an instrument is not confirmed.)

## Product Purpose
Get a beginner from "I have been handed a ukulele" to "I am playing a song", by letting them see a hand shape from any side, play the strings on the screen, and be told truthfully what their own instrument just did. A smart tuner (`tuner/`, also the first screen of the course) gets a first-timer in tune without the teacher: which peg, which way, how much, checked by sound.

## Positioning
The page answers what the student plays. It names the string and the fret the sound came from, instead of only saying right or wrong.

## Operating Context
About 30 students in one room, often all playing at once; cheap Android phones and iPads; shared school Wi-Fi; classroom board. The shared hub records start / away / back signals (ws `ukulele`). The stand-alone tuner has no login and sends nothing. No score and no submission exist and none were asked for.

## Capabilities and Constraints
- Must survive: 29 chord shapes on a 3D left hand (fingertip error 0 mm against targets), 3D right hand strumming in time, free 360° camera, 37 curated YouTube lessons with checked chords and chapters, custom progressions, classroom hub connection, student QR, teacher mode `?교사`.
- `classroom.js` loads first; `classroom:switch` clears this device's practice record; `classroom:away` stops all sound and video.
- Microphone audio never leaves the device and is never recorded. Everything must also work with the microphone refused.
- Must open by double-clicking the file too (a past decision after a loading failure). (2026-12-25부터 파일로 열면 화면은 뜨지만 소리는 안 난다. 소리는 인터넷 주소에서만.)
- Standard re-entrant tuning G4 C4 E4 A4, right-handed.
- Illustrations are never drawn in code by Claude; generated images only. The 3D model, notation, diagrams and visualisation of actual sound are allowed.
- Recordings must carry an open licence and be credited. Song melodies built into the page must be in the public domain; no lyrics.

## Evidence on Hand
Chord data and the 3D poses in `src/`; the verified video catalogue in `src/data/videos.js`, the tuner's measured accuracy in `test/tuner.check.mjs`.

## Product Principles
1. Sound first: something rings under the student's finger before anything is explained.
2. Say what happened, then the one thing to change. When unsure, say so.
3. Every practice leads into a song, and every song leads back to the exact thing that is still hard.
4. Never punish: no lives, no streaks, no ranking.
5. The same practice works on the board, an iPad and a cheap phone.

## Accessibility & Inclusion
Text contrast 4.5:1, touch targets 44px, keyboard operable, reduced-motion path, nothing told by colour or sound alone.
