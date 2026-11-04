<p align="center">
  <img src="icons/icon-128.png" alt="Slop Filter" width="128">
</p>

<h1 align="center">Slop Filter for LinkedIn</h1>

<p align="center"><b>Clean up the mess in your LinkedIn feed.</b></p>

<p align="center">
  Slop Filter reads your feed as it loads and folds away the posts built from spare parts. What's left is what you
  signed up for: people you know, doing work they're proud of.
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/slop-filter-for-linkedin/ambkcaknibgheeoallamnljjmofjmlpd"><img src="https://img.shields.io/chrome-web-store/v/ambkcaknibgheeoallamnljjmofjmlpd?label=chrome%20web%20store&style=flat" alt="Chrome Web Store version"></a>
  <a href="https://addons.mozilla.org/firefox/addon/slop-filter-for-linkedin/"><img src="https://img.shields.io/amo/v/slop-filter-for-linkedin?label=firefox%20add-ons&style=flat" alt="Firefox Add-ons version"></a>
  <a href="https://github.com/theinstantwin/slop-filter/releases/latest"><img src="https://img.shields.io/github/v/release/theinstantwin/slop-filter?label=release&style=flat" alt="Latest release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/theinstantwin/slop-filter?style=flat" alt="License"></a>
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/slop-filter-for-linkedin/ambkcaknibgheeoallamnljjmofjmlpd">Add to Chrome</a> ·
  <a href="https://addons.mozilla.org/firefox/addon/slop-filter-for-linkedin/">Add to Firefox</a> ·
  <a href="https://mattdesiena.com/software/slop-filter/">Website</a> ·
  <a href="PRIVACY.md">Privacy</a> ·
  <a href="https://github.com/theinstantwin/slop-filter/releases">Changelog</a> ·
  <a href="#contributing">Contributing</a>
</p>

## Features

- **Say goodbye to noise.** All the AI and human slop disappears, and what you want to see comes back into the feed.
- **On-device analysis.** Every post is read right in your browser. Open a flagged one and it lists exactly why it was caught, with a link to that rule in Settings.
- **Ultimate personalization.** Edit any phrase, build your own categories, and choose whose posts always come through.
- **Resurface what's valuable.** With the slop out of the way, real updates from the people you know stand out again.
- **Pause anytime.** One switch in the toolbar popup turns the filter off and back on. The pig goes to sleep while it's paused.
- **Nothing leaves your browser.** No account, no tracking, no AI, no server.

![A flagged post opened up, with the reasons it was caught](.github/readme/receipt-130.png)

## Requirements

- Google Chrome or a Chromium-based browser, or Firefox 142 or later
- A LinkedIn account

## Download

Install it from the [Chrome Web Store](https://chromewebstore.google.com/detail/slop-filter-for-linkedin/ambkcaknibgheeoallamnljjmofjmlpd) or [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/slop-filter-for-linkedin/), then reload LinkedIn.

## Building

There's no build step. To run it from source in Chrome:

1. **[Download the ZIP](https://github.com/theinstantwin/slop-filter/archive/refs/heads/main.zip)** and unzip it.
2. Go to `chrome://extensions` and turn on **Developer mode**, top right.
3. Click **Load unpacked** and pick the folder.
4. Reload LinkedIn.

The Firefox build uses the same files, with the keys in `firefox/manifest.json` replacing Chrome's.

## What it catches

You know these posts. You've scrolled past thousands of them. You've liked a few out of guilt. Slop Filter sorts them into nine piles:

- **AI Slop**: "let that sink in"
- **Fake Insight**: "nobody talks about this"
- **Engagement Bait**: "agree?"
- **Hustle Culture**: "5am club"
- **Self Promotion**: "follow me for more"
- **Sponsored**: #ad
- **Hashtag Overload** (off to start): five or more
- **Emoji Overload**: five or more
- **Humble Brag** (off to start): "humbled to announce"

Every setting is yours to change. Add phrases, switch off the ones you don't mind without deleting them, or build a category of your own. Switch categories on and off, and decide how many of those obnoxious emoji a post gets before it's flagged. Hover the Emoji or Hashtag tag on any flagged post to change that number right there.

Best of all, you can mute people. It happens to everyone: the same dozen accounts posting and commenting on each other until they're all your feed shows you. Hover the pig on one of their flagged posts, hit Mute, and their posts stop showing up. Changed your mind? Undo is right there, and Settings keeps the full list.

## Make it yours

Click the pig in Chrome's toolbar for quick settings: pause the filter, choose whether flagged posts collapse or stay visible with a notice, switch categories on and off, and hover the **i** next to any category to see what it catches. Everything else lives in Settings.

![Slop Filter settings: Categories, Trusted People and Activity](.github/readme/settings-130.png)

## Private by design

Nothing leaves your browser. No account, no analytics, no server, no network requests. Your settings live in Chrome's own extension storage.

It asks Chrome for two permissions: `storage`, to remember your settings, and access to linkedin.com, to read the feed. That's the full list.

## The Insight

AI delivers digital slop because it was trained on human slop.

Every "let that sink in" a chatbot writes today, it learned from a person who wrote it first. LinkedIn spent a decade teaching people to post like this, and then the models read all of it. Slop Filter catches the phrase, whoever typed it.

## Why I built this

I'm Matt DeSiena, and I've spent the better part of twenty years in social media at some of the best-known agencies in the Big 3 holding companies. Everywhere I go, from Cannes Lions 2026 to a long list of ad conferences, I hear the same thing. LinkedIn is the bane of every user's existence.

At Cannes I spent time outside Microsoft's exhibits. Microsoft owns LinkedIn, and even there, people were talking about how they just don't want to be on it.

Slop Filter is built to change that. It turns LinkedIn from the site people shudder at opening into one they actually look forward to.

I was talking to a former colleague who said one of the saddest things I've ever heard: "LinkedIn is my favorite social network." With this extension, maybe we can get it back there.

(To be clear, LinkedIn should not be your favorite social network.)

## Contributing

Issues and pull requests are welcome.

## License

Slop Filter is licensed under the [MIT License](LICENSE). Not affiliated with LinkedIn.

<p align="center">Created by <a href="https://mattdesiena.com">Matt DeSiena</a></p>
