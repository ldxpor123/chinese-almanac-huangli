<div align="center">

<img src="icon-192.png" width="96" height="96" alt="每日黄历 app icon">

# 每日黄历 · Chinese Almanac (Huangli)

**A clean, ad-free daily Chinese almanac that works offline, made for older family members.**

[**Open the app →**](https://ldxpor123.github.io/chinese-almanac-huangli/)

</div>

---

## Why this exists

Most almanac apps on the Play Store are full of ads, and many of those ads try to get people to install other apps. Older users tap them by accident. This project gives the same daily almanac on a calm page with large text and nothing to tap by mistake. It has no ads, no tracking, no account and no outside links.

<p align="center">
  <img src="docs/screenshot-phone.png" width="280" alt="Phone view showing the date, 时辰吉凶 and 宜忌">
  &nbsp;&nbsp;
  <img src="docs/screenshot-desktop.png" width="520" alt="Desktop view with the calendar sheet on the left and details on the right">
</p>

## Features

- **Tear-off calendar layout:** a large Gregorian date, with the lunar date and Gan-Zhi year on either side.
- **时辰吉凶:** all 12 two-hour periods, marked 吉 or 凶. The current period is highlighted, and tapping a period shows its 宜, 忌, 冲 and 煞.
- **Daily 宜 / 忌** in large, easy-to-read text.
- **Full almanac details:** 冲煞, 日值 (Yellow/Black Path), 建除十二值星, 二十八星宿, 纳音, 吉神方位 (喜神 · 福神 · 财神 · 贵神), 胎神, 八字, 吉神宜趋, 凶神宜忌 and 彭祖百忌.
- **Solar terms and festivals** are shown on the days they fall.
- **Easy to get around:** big ‹ › buttons, swipe left or right on the date, *回到今天* (back to today) and a date picker.
- **Updates itself:** the highlight moves to the new 时辰 each hour, and the page turns to the new day at midnight.
- **Installable and offline:** it's a Progressive Web App, so it installs to the home screen and opens without internet.
- **Phone, tablet and desktop:** one column on phones, two columns on wider screens.
- **月历 · Singapore monthly calendar:** switch between 黄历 and 月历 at the top. The month view has weeks as columns, lunar dates, 初一/十五 highlights, Singapore public holidays (including observed Mondays), Chinese festivals and solar terms, festival illustrations, a zodiac age table (虚岁) and zoom. The grid always has 6 week columns, so boxes stay the same size every month. Long-press any date (half a second) to open its 黄历, so a quick tap or swipe never jumps away by accident.
- **Dark mode:** follow the phone, or choose light or dark.

## Install on Android

1. Open **https://ldxpor123.github.io/chinese-almanac-huangli/** in **Chrome**.
2. Tap **⋮ → Add to Home screen → Install**.
3. A **黄历** icon appears on the home screen. It opens full screen like a normal app, and keeps working offline after the first launch.

> **Tip for family helpers:** after installing, go to **Settings → Apps → Special app access → Install unknown apps** and turn it off for Chrome and any other browser. This blocks most "tap here to download" tricks.

## How it works

All almanac data is **calculated on the device** by [lunar-javascript](https://github.com/6tail/lunar-javascript), an open-source library with no dependencies. There is no server, API or database, and nothing is sent anywhere.

| File | Purpose |
|---|---|
| `index.html` | The whole app: layout, styles and logic |
| `lunar.js` | The lunar-javascript library (v1.7.8) |
| `sw.js` | Service worker that caches the app for offline use |
| `manifest.webmanifest` | App name, icons and colours for installing |
| `icon-*.png` | Home-screen icons |

The 时辰吉凶 results have been checked against a popular commercial almanac app and match it.

## Run locally

Any static file server will do:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy

The app is hosted on **GitHub Pages**: *Settings → Pages → Deploy from a branch → `main` / root*.

When you change any file, also update `VERSION` in `sw.js` (for example `huangli-v1` → `huangli-v2`). Installed copies pick up the change the next time they open with internet.

### Raspberry Pi wall display

To show it full screen on a Raspberry Pi (for example a Pi 400 connected to a TV):

```bash
chromium-browser --kiosk https://ldxpor123.github.io/chinese-almanac-huangli/
```

## Updating public holidays

Singapore public holidays are stored in the `PH` list in `index.html`. MOM usually publishes the next year's dates around June. Add them from [data.gov.sg](https://data.gov.sg/dataset/singapore-public-holidays) or the [MOM website](https://www.mom.gov.sg/employment-practices/public-holidays), then change `VERSION` in `sw.js`.

## Notes

- The 吉凶 of each 时辰 follows the traditional 黄道/黑道 twelve-spirit system. Some printed almanacs add a third level, 中 (neutral), which this app doesn't show.
- Almanac content comes from traditional folk practice. It is provided for cultural reference only.

## Credits & licence

- Almanac calculations: [6tail/lunar-javascript](https://github.com/6tail/lunar-javascript), MIT licence (see [`docs/LICENSE-lunar-javascript.txt`](docs/LICENSE-lunar-javascript.txt)).
- Fonts: [Noto Serif SC and Noto Sans SC](https://fonts.google.com/noto), SIL Open Font License.
- Festival illustrations: [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji), MIT licence (see [`icons/LICENSE.txt`](icons/LICENSE.txt)).
- This project's code is released under the [MIT licence](LICENSE).
