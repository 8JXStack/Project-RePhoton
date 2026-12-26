# RePhoton

A **Photon** look for Firefox 163 and its **Nova** redesign, in dark and light.

RePhoton is [zap's Cool Photon Theme](https://github.com/zapSNH/zapsCoolPhotonTheme) (v150) plus a
compatibility layer that fixes what Nova broke. The project mostly fixes light mode, since in zap's project, light mode broke. Not affiliated with or endorsed by Mozilla.
Firefox is a trademark of the Mozilla Foundation. This package contains no Firefox logos;
see "Custom logo" below.

## Screenshots

### Main Browser
![RePhoton Main](screenshots/main.png)

### Dark Mode
![RePhoton Dark Mode](screenshots/DarkMode.png)

### Light Mode
![RePhoton Light Mode](screenshots/LightMode.png)

### Settings
![RePhoton Settings](screenshots/settings.png)

### about:config

![RePhoton about:config](screenshots/aboutconfig.png)

## Install

1. Open `about:support` and click **Open Folder** next to *Profile Folder*.
2. Copy the `chrome` folder from this download into it, and copy `user.js` next to it.
   The result must be `<profile>/chrome/userChrome.css`, not `<profile>/chrome/<some folder>/userChrome.css`.
3. Restart Firefox.

Optional: append `user-privacy.js` to your `user.js` for light privacy tweaks (search suggestions,
telemetry, sponsored tiles). RePhoton does not need it.

## Looks

- **Dark:** flat grey toolbar and URL bar, near-black tab strip, blue line on the selected tab.
- **Light:** Photon's default look: navy tab strip, light toolbar and white URL bar. For the plain grey
  Photon Light strip instead, set `--pc-strip` to `#d7d7db` in `customChrome.css` (and `--pc-strip-text` to `rgb(21,20,26)`). Photon's thin line between tabs and toolbar is off by default; set `--pc-tab-line` to `#9e9fa1` to bring it back.

## Themes from addons.mozilla.org (experimental)

Install a theme from Add-ons > Themes and RePhoton keeps its square tabs, flat bars and Photon icons, but
uses the theme's colors. Choose Default, Light or Dark to go back to RePhoton's own palettes. Themes with
background pictures show the picture too. The selected tab always has a stripe on top: in the theme's color
if it sets one, in Photon's blue if not.


## What changed from upstream

Upstream's files are unchanged except as listed. New files: `chrome/customChrome.css` and
`chrome/customContent.css` (loaded last by the theme, so they win).

- Zeroes the new radius variables Nova added, so tabs and the URL bar stay square.
- Selected tab and toolbar share one flat color (the theme's own selector was too strong to override).
- Fixes tab height, the URL bar's search button, and the URL bar dropdown.
- Flat main menu, extensions panel and popup (doorhanger) buttons.
- New tab page: shortcut icons were collapsing to 0x0 (Nova's new `.icon-stack` wrapper); the switches had
  an invisible track.
- Add-ons page: the gear, "more options" and remove buttons showed the theme's icon tiled on top of Nova's.
- Dark and light palettes as CSS variables at the top of `customChrome.css`.
- Removed the Mozilla logo and wordmark image files from `resources/icons/`.

Sizes and colors you may want to change are marked `TWEAK` or live in the palette at the top.

## Known issues

- Tested on Firefox 163.0, Windows 11. Light mode being the most tested since this fork is the mean reason it exists.
- Nova changes its markup often; expect selectors to break in later versions.
- The unified search button (engine icon plus arrow, left of the address bar) is turned off by `user.js`
  (`browser.urlbar.scotchBonnet.enableOverride`). If you skip `user.js` it may show cut off on fresh installs.
- Because the logo files are removed, the theme's `uc.logo.quantum*` options do nothing, and the
  logo on `about:debugging` is blank.
- Some parts of Firefox keep Nova styling (Settings page details, some panels).

## Custom logo (optional)

Put your own image next to the CSS files, then remove the comment markers around the two
"Optional custom logo" blocks in `customChrome.css` (tab icon) and `customContent.css` (new tab page).
Firefox's logo is Mozilla's trademark, so check their rules before redistributing one.

## Credits and license

- [zapSNH](https://github.com/zapSNH/zapsCoolPhotonTheme), author of the theme. Upstream credits:
  black7375's Lepton, YukisCoffee's Phroton and r/FirefoxCSS. Photon icons come from Firefox 87.
- Licensed under the **GNU GPL v3**, same as upstream. See `LICENSE`.

## Community
- Join the official discord if you need anything or found a bug.

[![Discord](https://img.shields.io/badge/Discord-Join%20RePhoton-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/Uu3GEUap)
