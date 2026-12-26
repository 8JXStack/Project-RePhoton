# Changelog

## v0.6.1

- Popup buttons (permissions, saved passwords, add-ons, bookmarks): no more white outlines or double
  layers, and the split "Don't save" button is in one piece again.
- Custom themes: the selected tab always has a stripe, in the theme's color if it has one and Photon's
  blue if not. Private windows have it too.

## v0.6

- Downloads button: Photon's start and finish animations are back (switched off since v0.4), and the
  arrow no longer sits on top of the progress ring.
- Firefox's built-in Dark theme: no more grey boxes behind the tab close buttons.
- Added `chrome/customContent.css`, which the theme loads but the repository did not include.
- Light mode: the menu bar (Alt key), tab close and mute buttons, default page icons and sound badges
  were dark on the navy tab strip. The selected entry in the Settings and Add-ons sidebars was white on white.
- Vertical tabs: titles are readable in light mode.
- Tabs picked with Ctrl/Shift+click stand out, and hovering a tab shows again.
- Custom themes: works with Firefox's renamed theme colors, so the toolbar, address bar, menus and
  selected tab take the theme's colors again.
- Address bar: blue focus border is back; no second frame around the open field at normal density.
- Main menu: row text lines up and the Find row is no longer cut through.
- Bookmark popup: full-width buttons.
- The padlock in the site information panel shows the right icon for secure and insecure pages.
- Site icons are only darkened on pages that really are GitHub, X, ChatGPT and so on, not on any page
  that mentions them.
- Windows with accent color on title bars: tab strip text follows the accent color (not yet tried on
  Windows).
- Fixed the Beta, Developer Edition and Nightly logo options in `preferences.json`.

## v0.5

- Fixed the 3 bar menu, extension panel and downloads panel colours on custom themes. Text and icons should be visible again.
- Fixed the missing border around the URL bar.
- Fixed white site icons on light tabs (ChatGPT, GitHub, X and a few others), even after the site changes its favicon.
- Fixed the cutout look on icons in dark mode. No more outlines around site icons.
- Fixed missing icon files for sunny weather, shipping and the Developer Edition logo.

## v0.4
- Custom themes from addons.mozilla.org now work: the theme's colors and picture show through, selected tab keeps the theme's own color, blue tab line only if the theme asks for one. (experimental)
- theme.css: zap's light/dark rules no longer override third-party themes ([lwtheme=""] -> [lwtheme]).
- Popups: Photon-style buttons along the bottom edge, no more double-layer look.
- Round back button while it can be clicked, like Firefox 64.
- Reload/stop animation ported to the current toolbar structure.
- Downloads: removed the old start/finish animation that showed split in half.
- Tab sound icon no longer sits over long titles; main menu text alignment; search button off by default.

## v0.3

- Fixed the 3 bar menu's icons not changing colour when changing from light mode to dark mode.
- Fixed the classic firefox 64 reload animation, since firefox broke it.
- Released a new of the experimental custom theme support for RePhoton, however, it's still not stable and the image still doesn't appear like in 64.

## v0.2
- Settings: the back arrow in sub-page headings no longer tiles (same fix for similar menu buttons).
- Search button: `user.js` now turns off the unified search button, which showed cut off on fresh installs.
  Its sizing rules were also copied from the theme's disabled URL bar file.
- Main menu: "Create a New Profile" gets its icon back (the theme gated it on a pref Firefox no longer
  answers) and "Tab groups" lines up with the other rows.
- Site icons that are white (GitHub, ChatGPT, X, Vercel) are inverted on the selected tab in light mode.
- Add-ons page: the gear / "more" / remove buttons no longer show a tiled copy of the theme's icon.
- Light mode: Photon's navy tab strip; the thin line between tabs and toolbar is off by default.
- Downloads button is no longer hidden.
- Tab sound icon no longer sits on top of long titles.
- Main menu: text of rows with icons pulled back so rows without icons line up.
- Custom themes from addons.mozilla.org: RePhoton keeps its shapes and takes the theme's colors (experimental).

## v0.1
- First release: Nova port of zap's Cool Photon Theme with dark and light palettes.
