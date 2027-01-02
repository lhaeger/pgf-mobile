# PGF mobile

Makes [paraglidingforum.com](https://www.paraglidingforum.com) comfortable to read and use on a phone: readable text, big buttons, dark mode and a navigation bar at the bottom.

<p>
  <img src="screenshots/topic.png" width="560" alt="A topic page before and after">
</p>

More pictures: [all topics](screenshots/alltopics.png), [forum index](screenshots/index.png), [dark mode](screenshots/topic-dark.png), [writing a reply](screenshots/reply.png)

Posts also take less scrolling: extra empty lines are removed, and long quotes are cut to five lines. Tap **Show full quote** to read the rest.

This is a small script that runs in **your** browser and rearranges the pages there. Nothing changes on the forum itself, and nobody else sees a difference. It is a private project by a forum member, not an official part of the forum.

**It is a test version.** Your feedback decides what gets better next.

## Does it work on my phone?

| Phone | Browser | |
|---|---|---|
| iPhone, iPad | Safari | ✅ Yes |
| iPhone, iPad | Orion, Gear, Tweed | ❔ May work, not tested |
| iPhone, iPad | Firefox, Chrome, Edge | ❌ No |
| Android | Firefox, Edge | ✅ Should work, testers wanted |
| Android | Vivaldi, Cromite, Quetta, Lemur | ❔ May work, not tested |
| Android | Chrome | ❌ No |

On an iPad the forum normally sends its desktop pages. The script helps less there: it adds the navigation bar and larger input fields, but the text stays small.

You need two things: a free helper app or add-on that can run scripts, and the script itself. Setting it up takes a few minutes.

## Set it up on iPhone or iPad

1. Install the free app [Userscripts](https://apps.apple.com/us/app/userscripts/id1463298887) from the App Store and open it once.
2. Open the iPhone **Settings**, then **Apps** > **Safari** > **Extensions**, and turn on **Userscripts** (on older iOS versions, Safari is directly in the Settings list).
3. Open this link **in Safari**: [**pgf-mobile.user.js**](https://raw.githubusercontent.com/lhaeger/pgf-mobile/main/dist/pgf-mobile.user.js). You will see a page full of code. That is correct.
4. Tap the page menu button in the address bar (on the iPad: the puzzle icon) and choose **Userscripts**. If Safari asks for permission, allow it (always, or for one day only).
5. Userscripts offers to install the script. Tap the **Install** button at the bottom of its window. The button can be cut off at the lower edge, so scroll down or pull the window up. **Careful:** the blue check mark at the top only closes the window, it does not install anything.
6. Open [paraglidingforum.com](https://www.paraglidingforum.com) in Safari. Tap the page menu button again, choose **Userscripts** and select **Always Allow** for this website.
7. Reload the page.

<details>
<summary>No install offer in step 5? Do it by hand</summary>

1. Open the [script link](https://raw.githubusercontent.com/lhaeger/pgf-mobile/main/dist/pgf-mobile.user.js) in Safari, tap **Share** and choose **Save to Files**.
2. Open the Userscripts app to see which folder it uses for scripts, and save the file there. The name must end in `.user.js`.
3. Continue with step 6.

</details>

## Set it up on Android

1. Install **Firefox** from the Play Store and open it.
2. In Firefox, open the page of the add-on [Violentmonkey](https://addons.mozilla.org/android/addon/violentmonkey/) and add it to Firefox.
3. Still in Firefox, open this link: [**pgf-mobile.user.js**](https://raw.githubusercontent.com/lhaeger/pgf-mobile/main/dist/pgf-mobile.user.js).
4. Violentmonkey shows an installation page. Confirm the installation.
5. Open [paraglidingforum.com](https://www.paraglidingforum.com) in Firefox. If it was already open, reload the page.

<details>
<summary>Using Edge instead of Firefox</summary>

1. In Edge, open the menu, then **Extensions**, and add **Tampermonkey**. If it asks about **Allow User Scripts**, turn that on.
2. Open the [script link](https://raw.githubusercontent.com/lhaeger/pgf-mobile/main/dist/pgf-mobile.user.js) in Edge and confirm the installation.
3. Open or reload the forum.

</details>

<details>
<summary>No installation page in step 4? Do it by hand</summary>

1. Open the [script link](https://raw.githubusercontent.com/lhaeger/pgf-mobile/main/dist/pgf-mobile.user.js), select all the text and copy it.
2. Open Violentmonkey from the Firefox menu and create a new script.
3. Delete what is in there, paste the copied text and save.

</details>

## Other browsers that may work

Nobody has tried the script in these browsers yet. They are said to run scripts, either by themselves or with an add-on:

| Phone | Browser | What runs the script |
|---|---|---|
| iPhone, iPad | Orion | Add-on, for example Violentmonkey |
| iPhone, iPad | Gear | Built in |
| iPhone, iPad | Tweed | Add-on Tampermonkey |
| Android | Vivaldi (version 8.2 or newer) | Add-on, for example Tampermonkey |
| Android | Cromite | Built in |
| Android | Quetta, Lemur | Add-on, for example Tampermonkey |

Add the [script link](https://raw.githubusercontent.com/lhaeger/pgf-mobile/main/dist/pgf-mobile.user.js) in the browser or its add-on, then open the forum. There are no step-by-step instructions yet. If you get it running, or if it fails, [please tell me](#something-looks-wrong).

You log in to the forum in this browser, so only use one you trust.

## Did it work?

You should see a bar with **All topics**, **New posts**, **Search** and **Menu** at the bottom of the forum pages.

If you don't:

- Reload the page once more.
- iPhone: check that Userscripts is turned on in the Safari settings and allowed for paraglidingforum.com.
- Check that the address starts with `https://www.paraglidingforum.com`.

It does not matter which forum style you have chosen in your account. On a phone, the script turns all of them into the same layout.

## What to test

Just use the forum as usual. These things have not been tried for real yet, so reports about them help the most:

- everything on Android, and on real phones in general
- sending a reply, a new topic or a private message
- adding a picture or another attachment
- saving changes to your profile or pilot profile, including a new photo
- removing favorites, and changing your buddy and ignore lists
- giving karma: tap **Karma** below a post (**careful:** the plus and minus buttons that appear seem to count with a single tap, without asking first)

For your first reply, copy your text before you tap **Submit**, just in case.

## Something looks wrong?

[Open an issue](https://github.com/lhaeger/pgf-mobile/issues/new) (needs a free GitHub account) or send me a PM on PGF. Please include:

- your phone and browser, for example "Pixel 8, Firefox"
- the version, for example "PGF mobile 0.5.3". It is at the end of the **Menu**, and at the very bottom of every forum page
- the address of the page
- what you expected and what happened instead
- a screenshot, if you can. **Hide private messages and anything else that is personal.** Issues are public.

## Is it safe?

- The script only runs on paraglidingforum.com. In Leonardo it only changes the page to edit your pilot profile. It does not touch the photo gallery or any other website.
- It collects nothing and sends nothing to anyone. Posting and logging in still go straight from your browser to the forum.
- Like any script of this kind, it could in theory read what you see and type on the forum. So only install it from this page. The [complete source code](src/) is here for anyone to check.
- If you turn on **Show karma totals**, the script sets the forum's own style cookie in this browser and remembers your choice there.
- Your script app may look for new versions here on GitHub.

## Update or remove it

**Update:** open the script link from the setup steps again and install it the same way as the first time. Your script app may also do this by itself. The installed version is shown at the end of the **Menu** and at the very bottom of every forum page. The [changelog](CHANGELOG.md) lists what is new in each version.

**Remove:** turn off or delete "PGF mobile" in Userscripts, Violentmonkey or Tampermonkey. The forum then looks exactly as before. If you have turned on **Show karma totals**, turn it off first. Otherwise you may get the small desktop pages for up to 30 days.

## Known limits

- The phone pages of the forum show no avatars in topics, so the script cannot show them there. You find them in the profile of a member.
- Karma totals are off at first, because pages with them take longer to load. To see them in topics, open **Menu** and turn on **Show karma totals** under **PGF Mobile Settings**. This does not work if the style saved in your account is ultraLite.
- Leonardo and the photo gallery keep their desktop pages. Only the page to edit your pilot profile has a phone layout.
- If the forum changes its pages, the layout can break until the script is updated.

## Want to help with the code?

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

The code is free to use, change and share under the [MIT License](LICENSE). The screenshots show pages of paraglidingforum.com. The forum's logo and the posts in them belong to their owners and are not covered by this license.
