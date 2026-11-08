# AriaSnap

Copy any page as an accessibility tree (Playwright ARIA snapshot, YAML) for ChatGPT, Claude, AI agents and `toMatchAriaSnapshot` tests. One click, 100% local.

[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/dblmecnbaaeebbhefdfmfbnlcfcognag?label=Chrome%20Web%20Store)](https://chromewebstore.google.com/detail/ariasnap/dblmecnbaaeebbhefdfmfbnlcfcognag)

![AriaSnap popup](assets/store/screenshot-1-copy.png)

## What it does

AriaSnap extracts the full ARIA accessibility tree of any webpage and copies it to your clipboard as clean YAML — the exact format that LLMs, Playwright, and AI coding agents understand best.

LLMs work best with semantic structure, not raw HTML. AriaSnap gives you the same noise-free DOM representation that Playwright uses internally: buttons, headings, links, roles, and labels, without the visual clutter.

![Markdown vs ARIA snapshot](assets/store/screenshot-3-vs-markdown.png)

## Modes

- **AI agent**: YAML with `[ref]` ids on interactive elements, the format Playwright MCP shows to AI agents.
- **Test assertion**: clean template for `expect(locator).toMatchAriaSnapshot()`, same output as `locator.ariaSnapshot()`.

![Test assertion mode](assets/store/screenshot-4-test-assertion.png)

## Use cases

- Feed page content to ChatGPT, Claude, or any LLM for analysis or summarization
- Generate `getByRole` locators and `toMatchAriaSnapshot` assertions from real pages
- Debug accessibility issues on any website
- Prototype AI agents that need to "see" a page
- Extract page structure without copy-pasting messy HTML

## How it works

Click the toolbar icon, pick a mode, **Copy to Clipboard**.

You get a clean YAML tree with a line count and token estimate so you know it fits your LLM's context window.

- Uses Playwright's battle-tested ARIA engine, embedded locally
- Zero network requests — nothing leaves your browser
- No permissions beyond the active tab

## Install

**[Add to Chrome →](https://chromewebstore.google.com/detail/ariasnap/dblmecnbaaeebbhefdfmfbnlcfcognag)**

## Load locally (development)

1. Clone this repo
2. Open `chrome://extensions`
3. Enable **Developer mode**
4. Click **Load unpacked** and select this directory

## Project structure

```
manifest.json         Extension manifest (MV3)
src/
  popup.html          Popup UI
  popup.js            Button logic and status display
  snapshot.js         chrome.scripting wrapper
  playwright-aria.js  Playwright ARIA engine (bundled, Apache 2.0)
icons/                Extension icons (16 / 32 / 48 / 128 px)
assets/               README screenshots, store/ has Chrome Web Store images
```

## Credits

The ARIA snapshot engine is extracted and bundled from [microsoft/playwright](https://github.com/microsoft/playwright), licensed under the Apache License 2.0.

## License

MIT
