// Preferences RePhoton needs. Copy this file into your profile folder
// (the folder that contains "chrome"), then restart Firefox.
user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);
user_pref("svg.context-properties.content.enabled", true);
user_pref("layout.css.has-selector.enabled", true);
user_pref("layout.css.nesting.enabled", true);

// Firefox's new "unified search button" at the left of the address bar. Its
// sizing broke on fresh installs, so it is switched off here and you get the
// plain magnifier instead. Set to true if you want the button back.
user_pref("browser.urlbar.scotchBonnet.enableOverride", false);
