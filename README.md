# Lab 5 Exercises — Huỳnh Quốc Minh Thông (22521432)
## Run on Windows VS Code
Install Node.js 22+. Open this folder in VS Code, run `npm install`, then `npm run dev`. Open URL shown (normally http://localhost:5173). Local demo works without server and uses placeholder flower video, not actual esports evidence. Run `npm test` for reducer tests. For connected mode copy `.env.example` to `.env`, configure MongoDB Atlas replica set, Pusher Channels and Firebase Google sign-in. Set GOOGLE_APPLICATION_CREDENTIALS outside repo to your Firebase service account JSON, then run `npm run server` in another terminal and restart Vite. Public Firebase config and Pusher key belong in VITE_ variables, never server secrets. Enable Google provider and authorized localhost domain in Firebase. No actual credentials included.
## Verification to perform
1. Evidence: change pages and filter, toggle theme, inspect ThemeToggle using Profiler.
2. Reels: scroll and verify offscreen video pauses; sample video is not a verified 60fps clip.
3. Connected mode: PATCH simultaneously and compare database count; sign in and send 20 messages, inspect Network > WS for one active socket. Switch rooms and verify cleanup. Test unauthenticated POST returns 401.
4. WebMCP: use compatible browser; test search and reject/accept consent. Experimental API may differ from PDF; no live verification done. Check accessibility using Lighthouse.
## Scope
Exercises 0.1–3.2 and integrated screens only; not Homework 1–3. Plain CSS used instead of Tailwind for styling; no legacy styled-components. No deployment, Git commits, real telemetry or verified live screenshots supplied. Run and capture your own screenshots.
