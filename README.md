# 🌍 GeoVitals — Country Insights on Hover

> Hover over any country name on any webpage to instantly see demographics, visa requirements, live currency rates, COVID-19 statistics, WHO disease outbreak alerts, and latest news — and ask the built-in **GeoPilot AI assistant** for trip briefs, health risk and outbreak insights.

[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/igkoiddcpkagiijomnmcadchopdnmlje?label=Chrome%20Web%20Store&logo=googlechrome&logoColor=white&color=00e5a0)](https://chromewebstore.google.com/detail/igkoiddcpkagiijomnmcadchopdnmlje)

---

## 🎬 Demo

![GeoVitals Demo](public/demo.gif)

## 📸 Screenshots

| Popup | Tooltip |
|---|---|
| ![Popup](public/popup.png) | ![Tooltip](public/tooltip.png) |

| Sidebar | Options |
|---|---|
| ![Sidebar](public/sidebar.png) | ![Options](public/options.png) |
---

## ✨ Features

- **Automatic country detection** — scans every webpage and highlights country names with a subtle green underline
- **Instant tooltip on hover** — population, density, area, capital city, visa requirement, live currency rate, COVID-19 stats, WHO alerts, and latest news
- **Visa checker** — shows visa requirement for your passport country on every hover; auto-detected from browser locale with option to change
- **Live currency rate** — shows 1 base → destination rate inline in the visa block, powered by daily exchange rate snapshots
- **News context mode** — 5 recent headlines per country via Google News RSS, localized to your passport country
- **Hyperlink support** — works on country names inside anchor tags too
- **Toggle on/off** — enable or disable from the popup or press `Alt+G`
- **Last hovered country** — popup shows your last viewed country with a direct link to full analytics
- **Options page** — auto-saves all settings instantly; show/hide visa, news, COVID data, WHO alerts; configure passport country and exclusion list
- **Session timer** — tracks how long the extension has been active
- **30-minute cache** — fast repeated lookups without redundant API calls
- **Works on any website** — news articles, Wikipedia, research papers, anything
- **GeoPilot AI assistant (new in v1.2.0)** — see [GeoPilot AI](#-geopilot-ai-assistant) below

---

## 🤖 GeoPilot AI Assistant

GeoPilot is an AI agent ([Him97kr/GeoPilot](https://github.com/Him97kr/GeoPilot), built on Google ADK with a free-tier Gemini model) for trip planning, world-health research and questions about [GeoQuery](https://github.com/Him97kr/geoquery) data. It opens in Chrome's **side panel**, so it stays open while you browse.

**One-click actions in the hover tooltip**

| Button | What it asks |
|---|---|
| ✈ **Trip brief** | Best time to visit, entry requirements for your passport, health precautions, 5-day outline |
| 🩺 **Health risk** | Current health risk for travellers — WHO outbreak news and recent data |
| 🔬 **Outbreak Reasons** | Possible causes of the active WHO outbreak, using recent research (PubMed) and public sequence data (GenBank, DDBJ). Shown only when WHO has an alert for that country |
| 📌 **Pin** | Pin up to 4 countries to compare them in the side panel |

Each button sends the country you hovered plus what the tooltip is showing (visa status, COVID totals, WHO alert titles, headlines), so answers start with the right context and are personalised to your passport country.

**Popup**
- **✦ Ask GeoPilot** opens the side panel
- After you hover a country, **Trip brief** and **Health risk** buttons for that country appear below the *Last Country* card

**Side panel**
- Modes: **Auto**, **Trip**, **Health**, **Data**
- Streaming answers with live status, a Stop button and **New chat**
- **Compare** — appears when two or more countries are pinned
- The reply keeps arriving (and is saved for the session) even if you close the popup mid-answer

> ⚠️ GeoPilot answers are AI-generated and are **not medical, legal or immigration advice**. Confirm visa rules and health guidance with official sources. The agent runs on a free tier, so the first message after idle can take ~30 seconds, and heavy use may hit rate limits.

**Privacy:** nothing is sent to GeoPilot until you click a GeoPilot button or send a chat message. See [Privacy](#-privacy-policy).

---

## 🚀 Installation

### From Chrome Web Store *(recommended)*

[Available in the Chrome Web Store](https://chromewebstore.google.com/detail/igkoiddcpkagiijomnmcadchopdnmlje)

### From Source (Developer Mode)

```bash
# Clone
git clone https://github.com/Him97kr/chrome-extension-geovitals.git
cd chrome-extension-geovitals

# Install dependencies
npm install

# Build
npm run build

# Load in Chrome (version 116 or newer)
# → chrome://extensions
# → Enable Developer Mode
# → Load unpacked → select dist/ folder
```

**Running GeoPilot locally (optional):** the agent URL is the `GEOPILOT_URL` constant in `src/background.js`. To test against a local agent, change it to your local address (for example `http://localhost:8081`) and add that origin to `host_permissions` in `src/manifest.json`. Revert both before publishing.

---

## ⌨️ Keyboard Shortcut

| Shortcut | Action |
|---|---|
| `Alt + G` | Toggle GeoVitals on / off |

To customise: `chrome://extensions/shortcuts`

---

## ⚙️ Options Page

Access via the **⚙ Options** link in the popup. All settings save automatically on change.

| Setting | Default | Description |
|---|---|---|
| Passport country | Auto-detected | Your passport country used for visa checks and news locale |
| Show Visa Requirements | ✅ On | Show visa status for your passport in tooltip |
| Show News Context | ✅ On | Show 5 recent headlines per country |
| Show COVID-19 data | ✅ On | Show total cases and deaths in tooltip |
| Show WHO outbreak alerts | ✅ On | Show WHO disease news in tooltip |
| Highlight hyperlinks | ✅ On | Detect country names inside anchor tags |
| Country exclusion list | Empty | Countries you never want highlighted |

---

## 🌐 Data Sources

All APIs are **free** and require **no API key** in the extension.

| API | Data |
|---|---|
| [REST Countries v5](https://restcountries.com) | Population, density, area, capital city, flag, ISO codes |
| [Passport Index](https://cdn.jsdelivr.net/gh/imorte/passport-index-data/passport-index.json) | Visa requirements by passport + destination country |
| [fawazahmed0 Currency API](https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/) | Daily exchange rates for 150+ currencies, via jsdelivr CDN |
| [Google News RSS](https://news.google.com) | Recent headlines, localized to passport country |
| [disease.sh](https://disease.sh) | COVID-19 total cases and deaths |
| [WHO Outbreak News](https://www.who.int) | Disease outbreak alerts |
| [GeoPilot agent](https://github.com/Him97kr/GeoPilot) *(optional, v1.2.0)* | AI answers — uses GeoQuery, WHO, PubMed/NCBI, DDBJ and web search, powered by Google Gemini |

---

## 📁 Project Structure

```
chrome-extension-geovitals/
├── src/
│   ├── popup.js            # Vanilla JS popup
│   ├── popup.html          # Popup HTML template
│   ├── options.js          # Vanilla JS options page
│   ├── options.html        # Options HTML template
│   ├── background.js       # Service worker — API fetching & caching, GeoPilot streaming
│   ├── content.js          # Content script — highlights, tooltip & GeoPilot buttons
│   ├── sidepanel.html      # GeoPilot side panel page
│   ├── sidepanel.js        # Side panel entry
│   ├── geopilot-chat.js    # Chat UI (messages, modes, pins, compare)
│   ├── geopilot-md.js      # Safe markdown renderer (no innerHTML)
│   ├── manifest.json       # Chrome extension manifest v3
│   ├── 16.png              # Extension icons
│   ├── 32.png
│   ├── 48.png
│   └── 128.png
├── webpack.config.js
└── package.json
```

---

## 🏗️ How It Works

```
Page loads
  → Content script scans all text nodes via TreeWalker
  → Country names wrapped in highlight <span>

User hovers highlighted country
  → Loading tooltip shown immediately
  → Message sent to background service worker

Background worker
  → Fetches REST Countries + disease.sh + WHO + Passport Index + Currency API + Google News in parallel
  → Passport index + currency rates fetched once (30 min cache) from jsdelivr CDN
  → Google News RSS locale set from user's passport country (e.g. IN → hl=en-IN)
  → All results cached (30 min general, 5 min news)
  → Returns { demographics, visa, currency, news, covid, outbreaks }

Tooltip renders
  → Population, density, area, capital city
  → Visa requirement for your passport (Visa Free / On Arrival / eVisa / Required)
  → Live currency rate (1 base currency = X destination currency)
  → 5 recent news headlines
  → COVID-19 total cases and deaths
  → WHO outbreak alerts
  → GeoPilot buttons (Trip brief / Health risk / Outbreak Reasons / Pin)
  → Link to GeoQuery Dashboard for full analytics

User clicks a GeoPilot button
  → Content script sends { prompt, mode, tooltip data } to the background worker
  → Background opens the side panel and streams the answer (SSE) from the GeoPilot agent
  → Conversation is kept in chrome.storage.session; the side panel renders it live
  → Repeating the same question reopens the existing answer instead of calling the agent again
```

---

## 🔒 Permissions

| Permission | Reason |
|---|---|
| `storage` | Save toggle state, settings, last viewed country, pinned countries and the current GeoPilot chat |
| `tabs` | Show current tab hostname in popup; notify tabs on settings change; open the side panel for the active tab |
| `activeTab` | Send messages to the active page |
| `sidePanel` | Show the GeoPilot chat in Chrome's side panel (Chrome 116+) |
| `host_permissions` | Fetch data from REST Countries, disease.sh, WHO, jsdelivr CDN, Google News, and the GeoPilot agent (`geopilot-6gim.onrender.com`) |

---

## 🧱 Tech Stack

| Technology | Usage |
|---|---|
| Vanilla JS | Popup, options page, content script, background service worker, side panel |
| Chrome Side Panel API | GeoPilot chat (Chrome 116+) |
| [GeoPilot](https://github.com/Him97kr/GeoPilot) | AI agent — Google ADK, FastAPI, free-tier Gemini |
| Webpack 5 | Bundler — keeps background/content scripts separate |
| Babel | Modern JS transpilation |
| Chrome Manifest V3 | Extension platform |

---

## 📦 Changelog

### v1.2.0
- ✅ **GeoPilot AI assistant** — chat in Chrome's side panel for trip planning, world-health research and country data
- ✅ **Tooltip actions** — ✈ Trip brief, 🩺 Health risk, 🔬 Outbreak Reasons (when WHO has an alert) and 📌 Pin, using the country and tooltip data you are looking at
- ✅ **Popup shortcuts** — Trip brief and Health risk buttons for the last hovered country, shown with the *Last Country* card
- ✅ **Pin & compare** — pin up to 4 countries and compare them in the side panel
- ✅ Answers stream live and continue even if the popup is closed; repeated questions reuse the existing answer
- ✅ New permission `sidePanel` and GeoPilot host permission; requires Chrome 116 or newer
- ✅ Updated [privacy policy](https://him97kr.github.io/chrome-extension-geovitals/privacy/)

### v1.1.7
- ✅ Fallback urls for fetching data from raw.githubusercontent.com
- ✅ Popup geoquery dashboard link issue fix

### v1.1.6
- ✅ Excluded content script to run on https://him97kr.github.io/geoquery-dashboard/

### v1.1.5
- ✅ Rest Countries API v5 compatibility

### v1.1.1
- ✅ Added **Visa Checker** — shows visa requirement (Visa Free / On Arrival / eVisa / Required) for your passport on every hover
- ✅ Added **News Context Mode** — 5 recent Google News headlines per country, locale-aware based on your passport country
- ✅ Passport country **auto-detected** from browser locale via `chrome.i18n.getAcceptLanguages()`
- ✅ Options page now **auto-saves** all settings instantly — no save button
- ✅ Added passport country selector + auto-detect button to options page
- ✅ Visa block redesigned as consistent grid matching the demographics layout
- ✅ COVID tooltip trimmed to total cases and deaths only (removed active/critical/emojis)
- ✅ Added **Currency Converter** — live 1 base → destination rate shown in visa block; same-currency detection; powered by fawazahmed0 API via jsdelivr CDN
- ✅ Google News RSS locale (`hl`, `gl`, `ceid`) dynamically set from passport country

### v1.1.0
- ✅ Fixed hover detection on country names inside hyperlinks
- ✅ Added **capital city** and **area** to tooltip demographics
- ✅ Added **last hovered country** in popup with direct GeoQuery link
- ✅ Added **Alt+G keyboard shortcut** to toggle extension
- ✅ Added **options page** — show/hide COVID, WHO, country exclusion list
- ✅ GeoQuery Dashboard link in tooltip and popup footer
- ✅ Flag rendered from REST Countries API image URL

### v1.0.0
- ✅ Initial release — country name detection, tooltip with population, COVID, WHO data

---

## 🔗 Related Projects

| Project | Description |
|---|---|
| [GeoQuery Dashboard](https://github.com/Him97kr/geoquery-dashboard) | Full country analytics dashboard — React + Redux + D3.js |
| [GeoQuery API](https://github.com/Him97kr/geoquery) | GraphQL API in Go powering the dashboard |
| [GeoPilot](https://github.com/Him97kr/GeoPilot) | Google ADK AI agent behind the GeoPilot assistant in this extension and the dashboard |
| [World Population Dashboard](https://github.com/Him97kr/world-population-dashboard) | D3.js population visualisation |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit: `git commit -m "add my feature"`
4. Push: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 🙏 Acknowledgements

- [REST Countries](https://restcountries.com) for country data
- [Passport Index](https://github.com/imorte/passport-index-data) for visa requirement data
- [disease.sh](https://disease.sh) for COVID-19 statistics
- [World Health Organization](https://www.who.int) for outbreak news
- [fawazahmed0 Currency API](https://github.com/fawazahmed0/exchange-api) for daily exchange rates
- [Google News](https://news.google.com) for country news headlines
- [Google ADK](https://google.github.io/adk-docs/) and Gemini for the GeoPilot agent; [NCBI](https://www.ncbi.nlm.nih.gov) (PubMed, GenBank) and [DDBJ](https://www.ddbj.nig.ac.jp) for research and sequence data

---

## 🛡️ Privacy Policy

- Link: [Privacy Policy](https://him97kr.github.io/chrome-extension-geovitals/privacy/)

In short: the hover card uses only public data sources and the country name you hover. The optional GeoPilot assistant sends your message, the selected country, the tooltip data shown for it and your passport country to the GeoPilot server (which uses Google Gemini) **only when you click a GeoPilot button or send a message**. No analytics, ads or tracking. Don't enter personal or confidential information into the chat.

---

## 👨‍💻 Author

**Himanshu**
- GitHub: [@Him97kr](https://github.com/Him97kr)
- LinkedIn: [Himanshu Kumar](https://in.linkedin.com/in/himanshu-kumar-518b71192)

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.
