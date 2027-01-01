# Running PGF mobile on the forum's server

For the admins of paraglidingforum.com. Today everyone has to install the script themselves. If the forum delivers it, phone users get the new layout without installing anything, also in browsers that cannot run userscripts, such as Chrome on Android.

**In short:** put one file on the server and add one line to the page header. Start with a trial that members switch on themselves, then turn it on for everyone. To undo it, remove the line.

## What it is, and what it is not

The forum already has simplified pages for phones (the "ultraLite" style). Phones get them automatically, until someone uses "Change Style" on the phone. From then on, the phone gets the desktop pages. The script rearranges the pages in the visitor's browser. It is not a new forum style, and it does not touch PHP code or the database. Desktop computers see no change.

It does not solve the forum's bigger problem either: the old phpBB and PHP versions stay as they are. It makes the time until a new platform more comfortable.

## The options

| | Option | Who gets it | Effort | Good for |
|---|---|---|---|---|
| **A** | Trial switch | Members who turn it on | Small | The first weeks |
| **B** | One line for everyone | All phone and tablet users | Smallest | After the trial |
| **C** | Extra style in the profile | Members who select it | Medium | Only if you want it in the profile menu |
| **D** | Build it into the templates | All phone users | Large | Only if the forum stays on phpBB2 for years |

**Recommended: A, then B.**

## Preparation for A, B and C

1. Copy [`dist/pgf-mobile.user.js`](dist/pgf-mobile.user.js) to the main folder of the website, so that it opens at `https://www.paraglidingforum.com/pgf-mobile.user.js`.
2. Make sure the web server's own user cannot change the file. It runs on every page a member sees, so only admins should be able to edit it.
3. Find the page headers. In a standard phpBB2 this is `overall_header.tpl` in each folder under `templates/`. The change belongs right before `</head>`:
   - in the phone style (`ultraLite`)
   - in every desktop style members can select, for example `p19` and `subSilver`, because iPads, and phones on which "Change Style" was used, can receive the desktop pages
4. Keep a copy of each file you change.

**Leave these alone:**

- `simple_header.tpl`, the header of small embedded pages. The reply page shows the earlier posts in such a frame. With the script in there, the navigation bar appears twice.
- Leonardo, the photo gallery, pgtools and the pages under `modules`. The script is not made for them. If one of them uses the same header file as the forum, exclude it there.

## Option A: trial switch

Members turn the layout on and off on a small page. The choice is stored in a cookie in their browser and applies to that browser only.

Add this to the page headers:

```html
<script>
if (/(^|; )pgfm=on(;|$)/.test(document.cookie)) {
  document.addEventListener('DOMContentLoaded', function () {
    var script = document.createElement('script');
    script.src = '/pgf-mobile.user.js?v=0.2.0';
    document.head.appendChild(script);
  });
}
</script>
```

Save this as `mobile.html` in the main folder and post the link in the forum:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>PGF phone layout</title>
</head>
<body>
  <h1>Phone layout (test version)</h1>
  <button onclick="document.cookie='pgfm=on; path=/; max-age=31536000; SameSite=Lax; Secure'; location.href='/index.php'">Turn on</button>
  <button onclick="document.cookie='pgfm=; path=/; max-age=0; SameSite=Lax; Secure'; location.href='/index.php'">Turn off</button>
</body>
</html>
```

**For:** no risk for members who don't take part, and everyone can go back at any time.
**Against:** a few more lines than option B.

## Option B: one line for everyone

Replace the snippet from option A with this line:

```html
<script src="/pgf-mobile.user.js?v=0.2.0" defer></script>
```

**For:** the simplest solution, and guests benefit too.
**Against:** there is no off switch for members who prefer the old pages. If you want one, keep the page from option A and change the condition so that the script loads unless the cookie says `off`.

## Option C: extra style in the profile

phpBB2 lets members choose a style in their profile. Copy the `ultraLite` folder under a new name, add the line from option B to the copy, and register it as a new style in the admin panel.

**For:** members find it where they expect it.
**Against:**

- Someone who selects the style on the phone would also get it on the computer: the simplified pages, but without the new layout.
- Guests don't get it.
- There is one more copy of the templates to maintain.

## Option D: build it into the templates

Change the phone templates themselves so that the server sends the new layout directly.

**For:** pages appear in their final form right away and work without JavaScript.
**Against:** it means rewriting every phone template, and that work is lost when the forum moves to a new platform.

A small part of it is worth doing with option B. Add this line to the header of the **phone style only**, above the script line:

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
```

The page then starts at the right width and jumps less while loading. Don't add it during the trial in option A, because it changes the pages for everyone.

## If you cannot change the templates

A proxy in front of the server can insert the line into the pages, for example nginx with `sub_filter` or a Cloudflare Worker. This works, but it adds a part that can fail and that someone has to look after. Changing the header file is the better way.

## Not recommended: loading the file from GitHub

It is tempting to point the line at this repository. Please don't:

- Whoever controls that address controls what runs on your members' pages.
- GitHub serves the file as plain text, and browsers refuse to run it as a script.

## Check it

With the layout turned on, on at least one iPhone and one Android phone:

- [ ] Forum index, all topics, a topic with several pages, search
- [ ] Log in, log out
- [ ] Reply, quote, edit, new topic, preview
- [ ] Attachment and poll
- [ ] Private message: read, reply, save, delete
- [ ] Karma
- [ ] Leonardo, gallery and pgtools look as before
- [ ] Desktop pages look as before

If a page still looks old, the browser or the server may be using a stored copy. Some phpBB2 installations also store prepared templates, usually in a `cache` folder, which then has to be emptied.

## Update or remove it

**Update:** replace the file and raise the number after `?v=` in the header. Browsers then load the new version instead of a stored copy. Look at the changes before you install them; nothing updates by itself.

**Remove:** delete the lines from the page headers, then the files.

Members who installed the userscript themselves can keep it. The script notices when it is already active and does not run twice.

## What has been tested

With a local test server and copies of the reply page and the inbox, in Chromium with phone emulation:

| Checked | Result |
|---|---|
| Option A | Off by default, on and off with the buttons |
| Option B | Layout appears, desktop browser unchanged |
| Option B with the viewport line | Works |
| Script loaded twice | Runs once |
| Script in the header of the embedded page | Second navigation bar, see "Leave these alone" |

**Not tested:** the real server, its templates and any stored copies, options C and D, and the proxy. The [README](README.md#what-to-test) lists what has not been tried in the layout itself.

## Costs and licence

- About 66 KB, or 17 KB if the server compresses it. Browsers load it once and then keep it, if the server allows caching.
- No external services, no tracking. Option A stores one cookie with the member's choice.
- [MIT License](LICENSE): free to use and change.

Questions? [Open an issue](https://github.com/lhaeger/pgf-mobile/issues/new) or send me a PM on PGF.
