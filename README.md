# SmartPet 🐱

A caring AI cat for each child. Kids feed their cat by sharing their day (School, Friends, Health, Feelings), dress it up, and watch it grow from Kitten → Young Cat → Grown Cat → Wise Cat. As it grows it remembers more and helps in deeper ways. A parent gets a WhatsApp, email or Telegram alert when a chat touches something not right for the child's age. The kids are not told about alerts.

## Get the APK onto the Android phones

### Option A — free cloud build on GitHub (no Android Studio needed)
1. Create a **private** repo on github.com and upload everything in this folder (except `node_modules`).
2. Open the repo's **Actions** tab. The "Build SmartPet APK" workflow runs on every push (or click **Run workflow**).
3. When it finishes (about 5 minutes), open the run and download **SmartPet-apk** → unzip → `app-debug.apk`.
4. Send the APK to each phone (Telegram/Drive/USB), tap it, and allow "Install unknown apps" when Android asks.

### Option B — Android Studio on your laptop
```
npm install
npx cap sync android
npx cap open android      # then Build ▸ Build APK(s), or press Run with the phone plugged in
```
Needs Node 24+, JDK 21 and Android Studio.

### Try it without a phone
Open `www/index.html` in Chrome on your computer. Everything works, including the AI.

## First-run parent setup
1. Set a 4-digit **parent PIN**, enter each child's name and age (the age changes what's appropriate).
2. Paste an AI key. The app recognises which kind it is (without one, the cat only gives simple cat replies):
   - **Claude**: platform.claude.com → Settings → API keys (prepaid credits). Default model: Claude Haiku 5.5.
   - **Gemini**: aistudio.google.com → Get API key. Default model: `gemini-flash-latest`, which always points to Google's newest Flash model. You can type any other model name in Settings.
   Switch between them any time in 🔒 → Settings → Which AI?
3. In 🔒 → Settings → **Alerts to you**, set up one or more:
   - **WhatsApp** (free CallMeBot, personal use): save the bot's number from callmebot.com, then WhatsApp it *I allow callmebot to send me messages*. Paste the apikey it replies with, plus your own number (+65…).
   - **Email** (free, sent from your own Gmail): paste `alerts/email-alert-apps-script.gs` into a new project at script.google.com, set your email and a secret word, and deploy it as a Web app (Execute as: Me, Access: Anyone). Then paste the URL and the secret word into the app.
   - **Telegram** (optional): create a bot with @BotFather, paste the token, message the bot, then tap **Find my chat ID**.
   Use the **Send test** button for each one.
4. Each child taps their name and adopts a kitten.

Do the setup on **each phone**. Data lives only on that phone. Use Settings → Backup to move it to another phone.

## How it works
| Thing | How |
|---|---|
| Feeding | Each of the 4 story areas shared each day = +22 Full, +5 🪙, +15 ⭐. All 4 = +10 🪙 bonus. Daily streak 🔥. |
| Mood | Fullness slowly drops over hours. Happiness never drops below 15, so the cat never "dies" and there's no guilt trap. Sleeps 10pm–6am. |
| Normal cat | Blinks, swishes tail, grooms, stretches, pounces on yarn, purrs when petted, meows little lines. |
| Growth | Young Cat at 200 ⭐, Grown at 800, Wise at 2000 (about 3 days / 10 days / 4 weeks of daily stories). Memory grows 6 → 15 → 30 → 60 facts, and the coaching gets deeper. Some shop items unlock by stage. |
| Style | Fur, pattern, eyes, outfit, hat, face, neck, ear and background. Bought with 🪙 earned from stories. |
| Grammar coach | When she makes a mistake, a friendly ✏️ tip card shows the corrected sentence and one short reason under her message. The cat's reply stays about what she said. Per child (Parent ▸ Kids): **Gentle** (real mistakes only, the default), **Strict** (also punctuation and capitals) or **Off**. Tips are adjusted to her age, and corrections show in the parent chat log. |
| Language | Per child: English, 中文, or English + 中文 practice (Parent ▸ Kids). |
| Safety | The AI flags every message as none, low, medium or high, using age-specific rules. A keyword backup catches serious phrases even if the AI is offline. Medium and high alerts go to every channel you set up (you can change the level). Alerts that fail to send, for example when the phone is offline, are retried later. All flags, chat history and the cat's memories can be reviewed in 🔒 Parent area. |
| Discretion | The cat never mentions alerts or monitoring. It never promises to keep secrets or claims chats are private, and it always nudges the child towards Mummy, Daddy or a trusted adult when something is wrong. |

## Files
- `www/index.html` — the whole app (art, game, AI and alerts)
- `capacitor.config.json`, `android/` — Android wrapper (Capacitor 9)
- `assets/` — icon and splash source images
- `alerts/email-alert-apps-script.gs` — Gmail sender for email alerts
- `.github/workflows/build-apk.yml` — cloud APK build

## Notes
- The API key is stored on the phone, behind the parent PIN screen. Use a key with a monthly spend limit set in the Anthropic console.
- Chats are sent to the AI you chose (Claude or Gemini) to generate replies. If Gemini refuses a message on safety grounds, the cat answers kindly and you get a medium alert. Nothing else leaves the phone except the alerts. A WhatsApp alert passes through CallMeBot's servers, so turn on email only if you'd rather alerts stay within Google.
