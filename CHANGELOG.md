# Changelog

All notable changes to PGF mobile are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres
to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- These pages from the menu now have a phone layout: edit your profile, edit your pilot profile, search form, member list, who is online, edit favorites, buddy and ignore lists, FAQ and site stats. The registration form has one too.
- You pick the birth date in your pilot profile with the date picker of your phone.
- The FAQ shows its questions as a list. Tap a question to read the answer.
- Site stats start with the last 30 days. A button shows all days since 2005.

### Changed

- The settings in the menu are now called **PGF Mobile Settings** and show the installed version.
- The script now also runs on the addresses of Leonardo, because the page to edit your pilot profile is there. It leaves all other Leonardo pages as they are.

### Fixed

- **Top** below a post scrolls to the top of the page again.
- YouTube videos fit the screen in all forum styles. Before, the desktop styles, which phones also get with **Show karma totals**, cut off the player with its pause and full screen buttons.
- Vimeo videos can be opened in full screen.
- **Site stats** in the menu opened an empty page on many phones.
- The pages for buddy and ignore lists showed the old menu, and the links to the different lists were missing.

## [0.8.2] - 2027-01-02

### Added

- Topics can show the karma total of each post. Turn on **Show karma totals** at the end of the **Menu**. It is off at first, because the pages take longer to load. The setting only applies to this browser and does not change the style in your account.
- Member profiles have their own layout: picture and name on top, buttons for messages, posts and flights, and the details in short lists. Empty fields are left out.

### Changed

- The plus and minus buttons for karma only appear after you tap **Karma** below a post. Before, it was easy to hit them while scrolling.

### Fixed

- Signed-in members whose phone already gets a desktop style see the karma total of each post too. Before, only guests saw it.
- The preview box of a member no longer appears at the edge of the screen when you come back from a profile.

## [0.5.4] - 2027-01-02

### Fixed

- The style selector is now hidden for signed-in members too, not only for guests. It has no effect on the phone layout, but could change the style on your computer.

## [0.5.3] - 2027-01-01

### Added

- The phone layout now works on all pages it covers, whichever forum style you use. New are search results, the editor and private messages in the desktop styles.
- The script version is shown at the bottom of every forum page, below "Powered by phpBB".

### Changed

- Private messages have separate buttons for the forum profile and the pilot profile.

### Fixed

- Long quotes also fold when a topic opens at a newer post or is reloaded further down.
- The links to the privacy policy and the imprint are back at the bottom of topics and lists in the desktop styles.

## [0.4.1] - 2027-01-01

### Fixed

- Long quotes no longer stay open on iPhones.

## [0.4.0] - 2027-01-01

### Added

- Topics, forums, all topics and the forum index get the phone layout in the desktop styles p19 and subSilver too. Before, members with one of these styles in their account could get the desktop pages on their phone.

### Removed

- The hint about requesting the mobile website. It did not help signed-in members.

## [0.3.1] - 2027-01-01

### Changed

- The style selector is hidden on the phone pages. It has no effect there, but could change the style on your computer.

## [0.3.0] - 2027-01-01

### Added

- Long quotes are cut to five lines. A button shows the full quote and folds it again.

### Changed

- Extra empty lines in posts are removed. Code boxes keep theirs.

## [0.2.2] - 2027-01-01

### Added

- A hint on desktop pages that names the browser setting to change to get the phone layout. It can be closed for good.
- A note below "Change Style" that the choice applies to all your devices.

## [0.2.1] - 2026-12-28

### Fixed

- Quotes and code boxes in private messages and in the preview are readable in dark mode.

## [0.2.0] - 2026-12-27

### Added

- First version: a phone layout for paraglidingforum.com with readable text, big buttons, dark mode and a navigation bar at the bottom.

[Unreleased]: https://github.com/lhaeger/pgf-mobile/compare/v0.8.2...HEAD
[0.8.2]: https://github.com/lhaeger/pgf-mobile/compare/v0.5.4...v0.8.2
[0.5.4]: https://github.com/lhaeger/pgf-mobile/compare/v0.5.3...v0.5.4
[0.5.3]: https://github.com/lhaeger/pgf-mobile/compare/958c085...v0.5.3
[0.4.1]: https://github.com/lhaeger/pgf-mobile/compare/606497c...958c085
[0.4.0]: https://github.com/lhaeger/pgf-mobile/compare/9823f6b...606497c
[0.3.1]: https://github.com/lhaeger/pgf-mobile/compare/9d0ceb1...9823f6b
[0.3.0]: https://github.com/lhaeger/pgf-mobile/compare/ffe51aa...9d0ceb1
[0.2.2]: https://github.com/lhaeger/pgf-mobile/compare/5b26176...ffe51aa
[0.2.1]: https://github.com/lhaeger/pgf-mobile/compare/3183892...5b26176
[0.2.0]: https://github.com/lhaeger/pgf-mobile/tree/3183892
