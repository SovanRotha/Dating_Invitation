# A special date invitation

A private, interactive invitation in nine chapters, in English and Khmer.

## Start it

```
npm install
npm run dev
```

Open http://localhost:3000. Node 20.9 or newer is needed.

## Make it yours

| What | Where |
| --- | --- |
| Names, letter, quiz, songs, places, secrets, coupons, final message, countdown | `src/config/invitation.ts` |
| The 100 reasons | `src/config/reasons.ts` |
| Buttons, labels and hints | `src/config/ui.ts` |
| Colours and fonts | `src/app/globals.css`, `src/app/layout.tsx` |

- **Names:** fill in `herName` and `myName` first.
- **Khmer wording:** `khmerPronouns` sets how you call yourself and her (បង and អូន at the start).
- **Songs:** put an `.mp3` or `.m4a` in `public/music`, then add a line to `playlist`. For a cover, put a square picture in `public` and add `cover: "/our-photo.jpg"`.
- **Voice message:** put the recording in `public/music` and set `voiceMessage`.

The three included songs are original and free to use. `npm run music` makes them again (macOS only).

## Put it online

The simplest way is Vercel: run `npx vercel` in this folder and follow the steps. Search engines are asked not to list the page, but anyone with the link can open it.

## Where her answers go

Her answers stay in her own browser. When she confirms the date, the plan is also sent to your Telegram. If that isn't set up or fails, the page asks her to send you a ready message instead.

### Telegram alerts

1. In Telegram, open **@BotFather**, send `/newbot` and follow the steps. It gives you a token.
2. Paste the token after `TELEGRAM_BOT_TOKEN=` in `.env.local`. Keep it secret.
3. Open your new bot in Telegram, press **Start** and send it any message.
4. Run `npm run telegram`. It finds your chat, saves it and sends you a test message.
5. Online, add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` to the Vercel project's environment variables, then deploy again.

To store answers with Laravel later, write a class with the three methods of `InvitationService` in `src/lib/invitation-service.ts` and change the last line of that file. The components stay as they are, and already show loading and error states.

## Structure

```
src/config       personal content and wording
src/features     one folder per chapter
src/components   artwork, page shell, shared UI
src/animations   Framer Motion variants and GSAP timelines
src/providers    answers, language and music
src/lib          storage, sound effects, confetti, dates
```
