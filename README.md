# 🕶️ MeetShadow

**MeetShadow** is a browser extension that automatically blurs sensitive on-screen information while you’re presenting or screen-sharing — starting with **Gmail**.

It’s designed for people who live in online meetings and don’t want to leak:
- Email addresses
- Sender names
- Account details
- Personal greetings
- Inbox previews

All without breaking your own workflow.

---

## ✨ Key Features

- 🔒 **Selective Privacy Blur**
  - Blurs sensitive UI elements for viewers
  - You still see visual highlights (and can hover to reveal)

- 📧 **Deep Gmail Support**
  - Inbox sender names & previews
  - Open email headers
  - Sender email addresses
  - Google Account switcher popup
  - Profile greetings (e.g. *“Hi, Pobitro!”*)

- 🔄 **Dynamic DOM Handling**
  - Automatically blurs newly loaded elements
  - Survives Gmail’s aggressive re-rendering

- 🎛️ **One-Click Toggle**
  - Instantly enable or disable blur from the popup

- ⚡ **Zero Backend**
  - No servers
  - No data collection
  - No ML inference in production

---

## 🧠 How It Works

MeetShadow runs a **content script** on Gmail pages that:

1. Detects identity-revealing UI elements using robust selectors
2. Applies a blur + highlight style
3. Observes DOM mutations to catch newly rendered content
4. Allows local reveal on hover (for the presenter only)

Because the blur is applied **in the browser**, screen-sharing tools capture the blurred view — protecting your privacy automatically.

---

## 🖥️ Supported Platforms

- ✅ Google Chrome
- ✅ Microsoft Edge (Chromium)
- 🔜 Brave, Opera (expected to work)


---

## 🚀 Installation (Developer Mode)

1. Clone or download this repository
2. Open your browser’s extension page:
   - Chrome / Edge: `chrome://extensions`
3. Enable **Developer mode**
4. Click **Load unpacked**
5. Select the project folder

MeetShadow is now active on Gmail 🎉

---

## 🧪 Usage

1. Open **Gmail**
2. Click the **MeetShadow extension icon**
3. Toggle **Blur ON**
4. Start screen-sharing with confidence

Hover over blurred elements if you need a quick peek.

---

## 🛡️ What Gets Blurred

- Sender names
- Sender email addresses
- Inbox previews
- Opened email headers
- Google Account switcher
- Profile greetings and account cards

---

## 🛠️ Tech Stack

- JavaScript (Vanilla)
- Chrome Extensions API (Manifest V3)
- DOM MutationObserver
- CSS filters

---

## 🧩 Roadmap

- 🎥 Auto-detect screen sharing
- 🎚️ Blur intensity control
- 🎯 Sender-specific rules
- 🌐 Multi-site support (Slack, Notion, Docs)
- ⌨️ Keyboard shortcut (panic blur)

---

## 🧠 Motivation

Online meetings shouldn’t require paranoia.

MeetShadow lets you share your screen freely — without worrying about leaking personal information to colleagues, clients, or recordings.

---

## 📜 License

MIT License

---

## 🙌 Contributing

PRs are welcome.  
If Gmail changes its DOM again (it will), we’ll adapt.

---

**Built for people who present a lot — and value their privacy.**
