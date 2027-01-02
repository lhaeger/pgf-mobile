# Contributing

Thanks for helping. Bug reports from real phones are as valuable as code. The [README](README.md#something-looks-wrong) explains what a good report contains.

## Project layout

| Path | Content |
|---|---|
| `src/mobile.js` | The script: detects the page and rebuilds it |
| `src/mobile.css` | The styles, all scoped to `html.pgfm` |
| `build.sh` | Combines both into one userscript and adds its header |
| `dist/pgf-mobile.user.js` | The result. People install this file, so it is part of the repository |
| `screenshots/` | Pictures for the README |
| `CHANGELOG.md` | What changed in each version, written for the people who use the script |

There are no dependencies. The build needs a shell and `python3`.

## How it works

The forum runs a modified phpBB2. Phones get the light template, chosen by browser type. This stops once the browser has the cookie `phpbb2mysql_style`, which "Change Style" leaves behind. Guests then get the style from the cookie, and signed-in members the style saved in their account, also on a phone.

- **The light template** (ultraLite) is what phones get without that cookie. The script rebuilds these pages into cards (`pgfm-light`).
- **Desktop templates on a phone** (p19, subSilver, Modern) get the same layout, and the page then counts as `pgfm-light`. `buildDesktopList()` reads the tables of topics, forums, all topics, the index and search results. All other pages have the same content as the light template. `unwrapDesktopPage()` hides their header and frame, then the light builders take over.
- **Desktop templates on a tablet** stay as they are (`pgfm-full`). The script keeps the tables, hides the old page frame and adds the new header and bottom bar. The desktop styles differ in the page frame and menus, not in the tables with the content. Don't change the style of an account just to test something.
- **Desktop computers** are left alone. The script stops before it changes anything.

`detectPage()` decides which page it is, and each page type has one function that builds its layout. Unknown pages only get basic styling.

## Ground rules

- **Move, don't rebuild.** Keep the forum's own links, buttons and form fields and move them into the new layout. Never re-implement posting, login or karma.
- **Lose nothing.** Whatever is left over stays in the page inside a hidden element. A form must send the same data with and without the script.
- **Fail softly.** Run each step through `attempt()`. An error is logged and the rest of the page keeps working.
- **No extra requests** to the forum, no tracking, no external libraries.
- **Clean, readable code over clever code.** Vanilla JavaScript and CSS.

## Make a change

1. Fork the repository and create a branch.
2. Edit the files in `src/`. Never edit `dist/` by hand.
3. Run the build:

   ```sh
   ./build.sh
   ```

4. Test the new `dist/pgf-mobile.user.js` in your script manager.
5. Commit `src/` and `dist/` together and open a pull request.

To see the layout in a desktop browser, use the responsive design mode of its developer tools with a phone profile, then reload the page. Setting `window.PGFM_FORCE = true` before the script runs forces the layout at any size.

### Versions

Script managers only offer an update when the version number goes up. It is set as `@version` in `build.sh`. Raise it when a change should reach the people who installed the script.

## Check before you open a pull request

- [ ] Changes that users notice are listed in `CHANGELOG.md` under `[Unreleased]`, in plain language
- [ ] No errors from `[pgf-mobile]` in the browser console
- [ ] No sideways scrolling between 320 and 812 px
- [ ] Buttons and fields at least 44 px high, input text at least 16 px (smaller text makes iOS zoom in)
- [ ] Readable in light and dark mode, contrast at least 4.5:1
- [ ] Forms have the same fields and values as without the script
- [ ] Desktop pages unchanged
- [ ] Say in the pull request which phone, browser and pages you tested

## Testing on the live forum

There is no test forum, so please be considerate:

- Preview is fine for testing the editor. Don't post test messages in public topics.
- Karma links appear to count with a single tap, and "Delete" buttons are real. Don't click them to test.
- Load pages at normal reading speed. No crawling or bulk downloads.
- Remove private messages, email addresses, session IDs (`sid=...`) and other personal data from screenshots, logs and page samples.

## Tested so far

| Environment | Checked |
|---|---|
| Safari on iOS 27.3, simulated iPhone 17 | Public pages, dark mode, landscape, menu, linked posts |
| Safari on iOS 27.3, simulated 11-inch iPad Air | Topic, all topics, index |
| Safari's engine on macOS | Public pages at phone and tablet width. Reply form, inbox and message with copies of the pages |
| Chromium with phone emulation, signed in | Topic, lists, reply, quote, edit, new topic, preview, private messages |
| Chromium at tablet width, signed in | Reply, inbox and topic in the subSilver style |
| Safari's engine on macOS at phone width, signed out | Topic, forum, all topics, index, search results and new topic in the p19, subSilver and Modern styles, compared with the light template. Search form and login in subSilver |
| Real phones, Firefox and Edge on Android | Not yet |
| Sending posts and messages, attachments, polls, karma | Not yet |

## Commit messages

Describe the change itself in one short line, for example "Show the date of posts for signed-in members". Add details below if the reason is not obvious.

## License

By contributing, you agree that your contribution is published under the [MIT License](LICENSE).
