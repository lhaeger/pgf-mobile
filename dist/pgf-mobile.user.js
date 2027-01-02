// ==UserScript==
// @name         PGF mobile
// @namespace    https://github.com/lhaeger/pgf-mobile
// @description  Phone layout for paraglidingforum.com
// @version      0.9.2
// @license      MIT
// @homepageURL  https://github.com/lhaeger/pgf-mobile
// @supportURL   https://github.com/lhaeger/pgf-mobile/issues
// @updateURL    https://raw.githubusercontent.com/lhaeger/pgf-mobile/main/dist/pgf-mobile.user.js
// @downloadURL  https://raw.githubusercontent.com/lhaeger/pgf-mobile/main/dist/pgf-mobile.user.js
// @match        https://www.paraglidingforum.com/*
// @exclude      https://www.paraglidingforum.com/photos/*
// @exclude      https://www.paraglidingforum.com/pgtools/*
// @run-at       document-end
// @grant        none
// @noframes
// ==/UserScript==
/*
 * Mobile skin for paraglidingforum.com (phpBB2).
 *
 * The server sends phones the "ultraLite" template, chosen from the user agent. Once a visitor
 * has used "Change Style", a cookie turns that off and the phone receives a desktop template.
 * On phones both are rebuilt into cards here. Tablets keep the tables. They lose the
 * fixed-width frame and get the new header and bottom bar.
 *
 * Original links and form fields are moved, never re-implemented. Whatever is left
 * over (separators, duplicate links) stays in the page inside a hidden element.
 */
(function () {
  'use strict';

  const CSS = "/* Mobile skin for paraglidingforum.com. All rules are scoped to html.pgfm. */\n\nhtml.pgfm {\n  --bg: #e9eef2;\n  --surface: #ffffff;\n  --sunken: #f2f5f7;\n  --line: #cfd8df;\n  --text: #17212b;\n  --muted: #55636f;\n  --accent: #00618f;\n  --signal: #b8480f;\n  --alert: #c81e1e;\n  --bar: 58px;\n  --head: 50px;\n  --side: max(12px, (100vw - 736px) / 2);\n  color-scheme: light;\n  -webkit-text-size-adjust: 100%;\n  text-size-adjust: 100%;\n  /* Keeps linked posts clear of the sticky header. Their anchor sits 11px inside the card. */\n  scroll-padding-top: calc(var(--head) + env(safe-area-inset-top, 0px) + 19px);\n}\n\n/* The full template has fixed light colours, so it stays light. */\n@media (prefers-color-scheme: dark) {\n  html.pgfm:not(.pgfm-full) {\n    --bg: #0f151b;\n    --surface: #1a232c;\n    --sunken: #222d37;\n    --line: #34424e;\n    --text: #e4eaef;\n    --muted: #a0aeb9;\n    --accent: #7cc4ea;\n    --signal: #f2a071;\n    --alert: #ff8078;\n    color-scheme: dark;\n  }\n}\n\n/* ---------- base ---------- */\n\nhtml.pgfm body {\n  margin: 0;\n  padding: 0 var(--side) calc(var(--bar) + env(safe-area-inset-bottom, 0px) + 16px);\n  background: var(--bg);\n  color: var(--text);\n  font: 16px/1.5 system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif;\n  overflow-wrap: anywhere;\n}\n\nhtml.pgfm *,\nhtml.pgfm *::before { box-sizing: border-box; }\n\nhtml.pgfm [hidden] { display: none !important; }\n\nhtml.pgfm :is(p, td, th, font, span, div, b, strong, input, select, textarea, button) { font-family: inherit; }\n\nhtml.pgfm a:where(:link, :visited, :active, :hover) { color: var(--accent); }\n\nhtml.pgfm :is(a, button, input, select, textarea):focus-visible {\n  outline: 3px solid var(--accent);\n  outline-offset: 2px;\n}\n\nhtml.pgfm img { max-width: 100%; }\nhtml.pgfm .postbody img { height: auto; }\nhtml.pgfm :is(iframe, video, object, embed) { max-width: 100%; }\nhtml.pgfm :is(.pgfm-body, .postbody) iframe { aspect-ratio: 16 / 9; height: auto; width: 100%; max-width: min(100%, 640px); border: 0; }\n\n/* 16px keeps iOS from zooming into a focused field. */\nhtml.pgfm :is(input, select, textarea) { max-width: 100%; font-size: 16px; }\n\nhtml.pgfm :is(input:not([type]), input[type=\"text\"], input[type=\"password\"], input[type=\"date\"], select, textarea) {\n  min-height: 44px;\n  padding: 8px 10px;\n  border: 1px solid var(--line);\n  border-radius: 6px;\n  background: var(--surface);\n  color: var(--text);\n}\n\nhtml.pgfm input:is([type=\"checkbox\"], [type=\"radio\"]) {\n  width: 22px;\n  height: 22px;\n  vertical-align: middle;\n}\n\nhtml.pgfm ::file-selector-button {\n  min-height: 44px;\n  margin-right: 10px;\n  padding: 0 14px;\n  border: 1px solid var(--line);\n  border-radius: 6px;\n  background: var(--surface);\n  color: var(--accent);\n  font: inherit;\n  font-size: 15px;\n  font-weight: 600;\n}\n\nhtml.pgfm :is(.pgfm-btn, input[type=\"submit\"], input[type=\"button\"], input[type=\"reset\"]) {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 44px;\n  min-width: 44px;\n  padding: 0 14px;\n  border: 1px solid var(--line);\n  border-radius: 6px;\n  background: var(--surface);\n  color: var(--accent);\n  font-size: 15px;\n  font-weight: 600;\n  text-decoration: none;\n  white-space: nowrap;\n}\n\n/* The site sets fixed colours on these classes; without this they stay dark in dark mode. */\nhtml.pgfm-light :is(.maintitle, .cattitle, .topictitle, .postbody, .postdetails, .name, .nav, .gen, .genmed, .gensmall):not(a) { color: var(--text); }\n\nhtml.pgfm-light a:is(.postlink, .topictitle, .forumlink, .cattitle, .nav, .gen, .genmed, .gensmall, .postdetails):is(:link, :visited) { color: var(--accent); }\n\nhtml.pgfm-light :is(font[color=\"#ff0000\" i], font[color=\"red\" i], .style1) { color: var(--alert); }\nhtml.pgfm-light font[color=\"#0000ff\" i] { color: var(--accent); }\n\nhtml.pgfm-light body > :is(p, span) > a:is(.nav, .gensmall),\nhtml.pgfm-light body > p > .nav > a,\nhtml.pgfm-light body > a.gensmall {\n  display: inline-flex;\n  align-items: center;\n  min-height: 44px;\n  margin-right: 14px;\n  color: var(--accent);\n  font-size: 15px;\n}\n\n/* ---------- header ---------- */\n\n/* Without a place of its own, Safari would use the position of the sticky header next to it. */\n.pgfm .pgfm-top { position: absolute; top: 0; }\n\n.pgfm .pgfm-header {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-height: calc(var(--head) + env(safe-area-inset-top, 0px));\n  margin: 0 calc(-1 * var(--side)) 12px;\n  padding: env(safe-area-inset-top, 0px) 4px 0 0;\n  border-bottom: 1px solid var(--line);\n  background: var(--surface);\n}\n\n.pgfm .pgfm-home {\n  display: flex;\n  align-items: center;\n  align-self: stretch;\n  padding: 0 4px 0 12px;\n  font-weight: 800;\n  text-decoration: none;\n}\n\n.pgfm .pgfm-header-title {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  color: var(--muted);\n  font-size: 15px;\n}\n\n.pgfm .pgfm-step {\n  display: flex;\n  align-items: center;\n  font-size: 14px;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n\n.pgfm .pgfm-step :is(a, .pgfm-off) {\n  display: grid;\n  place-items: center;\n  width: 44px;\n  height: 44px;\n  font-size: 26px;\n  text-decoration: none;\n}\n\n.pgfm .pgfm-off { opacity: .3; }\n\n/* ---------- headings, breadcrumbs, buttons ---------- */\n\n.pgfm .pgfm-heading {\n  margin: 4px 0 8px;\n  color: var(--text);\n  font-size: 22px;\n  line-height: 1.25;\n  text-wrap: balance;\n}\n\n.pgfm .pgfm-heading a {\n  color: var(--text);\n  font: inherit;\n  text-decoration: none;\n}\n\n/* The original rows are paragraphs; the new parts bring their own spacing. */\n.pgfm p:has(> .pgfm-heading) { margin: 0; }\n\n.pgfm .pgfm-crumbs {\n  display: flex;\n  flex-wrap: wrap;\n  column-gap: 16px;\n  font-size: 15px;\n}\n\n.pgfm .pgfm-crumbs a {\n  display: inline-flex;\n  align-items: center;\n  min-height: 44px;\n  font-size: 15px;\n}\n\n.pgfm .pgfm-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin: 4px 0 12px;\n}\n\n.pgfm .pgfm-actions:empty { display: none; }\n\n/* ---------- cards ---------- */\n\n.pgfm .pgfm-card {\n  display: block;\n  margin: 0 0 10px;\n  padding: 10px 12px;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  background: var(--surface);\n  color: var(--text);\n  font-size: 16px;\n  font-weight: 400;\n  line-height: 1.5;\n}\n\n.pgfm .pgfm-card.pgfm-new { border-left: 4px solid var(--signal); }\n\n.pgfm .pgfm-title {\n  display: block;\n  padding: 10px 0;\n  font-size: 17px;\n  font-weight: 650;\n  line-height: 1.4;\n  text-decoration: none;\n}\n\nhtml.pgfm-light a.pgfm-title.pgfm-title:visited { color: var(--muted); }\n\n.pgfm .pgfm-tag {\n  display: inline-block;\n  margin-right: 6px;\n  padding: 1px 7px;\n  border-radius: 4px;\n  background: var(--sunken);\n  color: var(--signal);\n  font-size: 13px;\n  font-weight: 600;\n}\n\n.pgfm .pgfm-meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 2px 14px;\n  color: var(--muted);\n  font-size: 14px;\n}\n\n.pgfm .pgfm-meta:empty { display: none; }\n\n.pgfm .pgfm-meta :is(a, span) {\n  font-size: 14px;\n  font-weight: 400;\n}\n\n.pgfm .pgfm-meta a { padding: 4px 0; }\n.pgfm .pgfm-meta > span { padding: 4px 0; }\n\n.pgfm .pgfm-card-foot {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.pgfm .pgfm-card-foot .pgfm-meta { flex: 1; min-width: 0; }\n.pgfm .pgfm-topic-pages a { min-width: 32px; text-align: center; }\n\n.pgfm .pgfm-category {\n  display: block;\n  margin: 20px 0 8px;\n  font-size: 18px;\n}\n\nhtml.pgfm-light .pgfm-category a.cattitle:is(:link, :visited) {\n  color: var(--text);\n  font-size: 18px;\n  text-decoration: none;\n}\n\n/* ---------- posts ---------- */\n\n.pgfm .pgfm-post-head {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  column-gap: 8px;\n  border-bottom: 1px solid var(--line);\n}\n\n.pgfm .pgfm-post-head .pgfm-tag { margin: 0; }\n\n.pgfm .pgfm-author {\n  padding: 10px 0;\n  font-size: 16px;\n  font-weight: 700;\n  text-decoration: none;\n}\n\n.pgfm .pgfm-date { margin-left: auto; padding: 12px 0; text-decoration: none; }\n\n.pgfm .pgfm-date,\n.pgfm .pgfm-date span { color: var(--muted); font-size: 13px; }\n\n.pgfm .pgfm-subject { margin-top: 10px; font-weight: 650; }\n\n.pgfm .pgfm-body { margin: 10px 0 4px; }\n.pgfm .pgfm-body p { margin: 0 0 8px; }\n\n.pgfm .pgfm-body :is(.postbody, .postdetails, .gen, td) {\n  color: var(--text);\n  font-size: 16px;\n  line-height: 1.55;\n}\n\n.pgfm .pgfm-body .gensmall { color: var(--muted); font-size: 14px; }\n\n.pgfm .pgfm-body :is(table, tbody, tr, td, th) {\n  display: block;\n  width: auto;\n  height: auto;\n}\n\n/* The doubled class wins over the table reset of the editor page (preview). */\n.pgfm .pgfm-body .pgfm-quote.pgfm-quote {\n  margin: 8px 0;\n  padding: 6px 10px;\n  border-left: 3px solid var(--line);\n  background: var(--sunken);\n}\n\n.pgfm .pgfm-body .pgfm-quote.pgfm-quote :is(td, .genmed) {\n  padding: 0;\n  border: 0;\n  background: none;\n  color: var(--muted);\n  font-size: 15px;\n}\n\n.pgfm .pgfm-gap { display: block; height: 8px; }\n\n/* Five lines of the quote text, the last one fades out */\n.pgfm .pgfm-folded > tbody > tr > td.quote {\n  max-height: calc(5 * 1.55em);\n  overflow: hidden;\n  -webkit-mask-image: linear-gradient(#000 calc(100% - 1.55em), transparent);\n  mask-image: linear-gradient(#000 calc(100% - 1.55em), transparent);\n}\n\n.pgfm .pgfm-body .pgfm-quote-toggle {\n  padding: 0;\n  border: 0;\n  background: none;\n  font-size: 14px;\n}\n\n/* Attachment boxes */\n.pgfm .pgfm-body table.attachtable {\n  margin: 10px 0;\n  overflow: hidden;\n  border: 1px solid var(--line);\n  border-radius: 6px;\n}\n\n.pgfm .pgfm-body .attachtable td {\n  padding: 4px 10px;\n  border: 0;\n  color: var(--text);\n  font-family: inherit;\n}\n\n.pgfm .pgfm-body .attachtable td.attachheader { background: var(--sunken); }\n.pgfm .pgfm-body .attachtable :is(.gen, .genmed) { font-size: 14px; }\n\n.pgfm .pgfm-post-foot { display: flex; flex-wrap: wrap; gap: 8px; margin-left: -10px; }\n.pgfm .pgfm-post-foot:empty { display: none; }\n.pgfm .pgfm-post-foot .pgfm-meta { align-self: center; }\n\n.pgfm .pgfm-post-foot .pgfm-btn {\n  padding: 0 10px;\n  border-color: transparent;\n  background: none;\n  font-size: 14px;\n}\n\n.pgfm .pgfm-post-foot > .pgfm-meta:first-child { margin-left: 10px; }\n\n.pgfm .pgfm-karma { align-self: center; margin-left: auto; }\n.pgfm span.pgfm-karma { color: var(--muted); font-size: 14px; }\n.pgfm .pgfm-post-foot button.pgfm-karma { margin-right: -10px; }\n\n/* Always a line of its own, so the buttons never appear under the finger that opened them. */\n.pgfm .pgfm-votes {\n  display: flex;\n  flex-basis: 100%;\n  order: 1;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px;\n  color: var(--muted);\n  font-size: 14px;\n}\n\n.pgfm .pgfm-votes .pgfm-btn.pgfm-btn { min-width: 56px; margin: 0; border-color: var(--line); font-size: 20px; }\n\n/* ---------- writing posts and messages ---------- */\n\n.pgfm .pgfm-field + .pgfm-field { margin-top: 12px; }\n\n.pgfm .pgfm-label {\n  display: block;\n  margin-bottom: 4px;\n  font-size: 15px;\n  font-weight: 600;\n}\n\n.pgfm .pgfm-control { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }\n.pgfm .pgfm-control > span:has(> :is(input, select, textarea)) { display: contents; }\n.pgfm .pgfm-control :is(input[type=\"text\"]:not([size=\"3\"]), input[type=\"password\"], input[type=\"date\"], input[type=\"file\"], textarea) { width: 100% !important; }\n\n.pgfm .pgfm-tools {\n  display: grid;\n  grid-template-columns: repeat(5, 1fr);\n  gap: 6px;\n  margin-bottom: 8px;\n}\n\n.pgfm .pgfm-tools.pgfm-tools > :is(input, button) {\n  width: 100% !important; /* the buttons have inline widths */\n  min-width: 0;\n  padding: 0 2px;\n}\n\n.pgfm .pgfm-tools [aria-expanded=\"true\"] { border-color: var(--accent); background: var(--sunken); }\n\n.pgfm .pgfm-format {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n  margin-bottom: 8px;\n  padding: 10px;\n  border-radius: 6px;\n  background: var(--sunken);\n}\n\n.pgfm .pgfm-format > :is(.pgfm-smilies, .pgfm-btn, .pgfm-hint) { grid-column: 1 / -1; }\n.pgfm .pgfm-format select { width: 100%; }\n\n.pgfm .pgfm-smilies { display: grid; grid-template-columns: repeat(auto-fill, minmax(44px, 1fr)); }\n.pgfm .pgfm-smilies a { display: grid; place-items: center; height: 44px; }\n\n.pgfm .pgfm-editor textarea[name=\"message\"] {\n  display: block;\n  width: 100% !important;\n  min-height: 220px;\n  max-height: 60vh;\n  field-sizing: content; /* grows with the text where supported */\n  line-height: 1.5;\n}\n\n.pgfm .pgfm-submit {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n  margin-top: 12px;\n}\n\n.pgfm .pgfm-submit input[name=\"post\"],\n.pgfm .pgfm-actions a.pgfm-btn[href*=\"privmsg.php?mode=reply\"] {\n  border-color: var(--accent);\n  background: var(--accent);\n  color: var(--surface);\n}\n\n.pgfm .pgfm-fold { padding: 0 12px; }\n\n.pgfm .pgfm-fold summary {\n  min-height: 44px;\n  padding: 10px 0;\n  font-weight: 600;\n  cursor: pointer;\n}\n\n.pgfm .pgfm-fold-body { padding-bottom: 12px; }\n.pgfm .pgfm-fold-body > .pgfm-hint { margin-bottom: 10px; }\n\n.pgfm .pgfm-option {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-height: 44px;\n}\n\n.pgfm .pgfm-option input { flex: none; margin: 0; }\n\n.pgfm .pgfm-card-title { margin: 0; color: var(--muted); font-size: 15px; }\n\n.pgfm-light.pgfm-page-editor iframe { display: block; height: 60vh; border: 0; }\n\n/* ---------- private messages ---------- */\n\n.pgfm .pgfm-tabs {\n  display: grid;\n  grid-auto-columns: 1fr;\n  grid-auto-flow: column;\n  margin-bottom: 12px;\n  border-bottom: 1px solid var(--line);\n}\n\n.pgfm .pgfm-tabs > * {\n  display: grid;\n  place-items: center;\n  min-height: 44px;\n  font-size: 15px;\n  text-decoration: none;\n}\n\n.pgfm .pgfm-tabs [aria-current] { border-bottom: 3px solid var(--accent); font-weight: 700; }\n\n.pgfm .pgfm-mail { display: flex; align-items: center; gap: 8px; padding-right: 0; }\n.pgfm .pgfm-mail-text { flex: 1; min-width: 0; }\n.pgfm .pgfm-mark { display: grid; place-items: center; align-self: stretch; width: 52px; }\n\n.pgfm .pgfm-filter { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }\n.pgfm .pgfm-filter + .pgfm-meta { margin-top: 10px; }\nhtml.pgfm-light .pgfm-mail .pgfm-meta .postdetails { color: var(--muted); }\n.pgfm .pgfm-filter .pgfm-label { width: 100%; margin: 0; }\n.pgfm .pgfm-filter select { flex: 1; }\n\n.pgfm .pgfm-actions input:is([name=\"delete\"], [name=\"deleteall\"]) { color: var(--alert); }\n\n.pgfm .pgfm-warning { border-color: var(--alert); font-size: 14px; }\n.pgfm .pgfm-warning summary { color: var(--alert); }\n\n/* ---------- member profiles ---------- */\n\n.pgfm .pgfm-profile-head { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }\n.pgfm .pgfm-profile-head img { flex: none; max-width: 96px; height: auto; max-height: 128px; border-radius: 6px; }\n.pgfm .pgfm-profile-head .pgfm-heading { margin: 0; }\n.pgfm .pgfm-profile-head .postdetails { font-size: 14px; }\n.pgfm .pgfm-card-title { margin: 0 0 6px; color: var(--text); font-size: 16px; }\n\n.pgfm .pgfm-facts {\n  display: grid;\n  grid-template-columns: minmax(88px, 32%) 1fr;\n  margin: 0;\n}\n\n.pgfm .pgfm-facts > * { margin: 0; padding: 7px 0; border-top: 1px solid var(--line); }\n.pgfm .pgfm-facts dt { padding-right: 10px; color: var(--muted); font-size: 14px; line-height: 24px; }\n.pgfm .pgfm-facts dd { min-width: 0; }\n.pgfm .pgfm-facts dd :is(span, font, b, div, a) { font-size: 16px; font-weight: 400; text-align: left; }\n.pgfm .pgfm-facts dd .genmed { color: var(--muted); font-size: 14px; }\n.pgfm .pgfm-facts dd img { max-width: 100%; height: auto; }\n\n/* ---------- settings and search forms ---------- */\n\n.pgfm .pgfm-form .pgfm-field { padding: 10px 0; }\n.pgfm .pgfm-form .pgfm-field + .pgfm-field { margin: 0; border-top: 1px solid var(--line); }\n.pgfm .pgfm-form .pgfm-hint { margin-bottom: 6px; }\n.pgfm .pgfm-form .pgfm-control { column-gap: 20px; }\n.pgfm .pgfm-form .pgfm-control :is(span, font, label) { font-size: 16px !important; }\n.pgfm .pgfm-form .pgfm-control select { flex: 0 1 auto; min-width: 120px; }\n.pgfm .pgfm-form input[readonly] { background: var(--sunken); color: var(--muted); }\n.pgfm .pgfm-form .pgfm-control > a > img { max-height: 128px; border-radius: 6px; }\n\n.pgfm .pgfm-submit-form { margin: 0 0 16px; }\n.pgfm .pgfm-submit-form > :only-child { grid-column: 1 / -1; }\n\n.pgfm .pgfm-submit-form input[type=\"submit\"]:first-child {\n  border-color: var(--accent);\n  background: var(--accent);\n  color: var(--surface);\n}\n\n/* ---------- member list, who is online, contact lists, FAQ ---------- */\n\n.pgfm .pgfm-member .pgfm-title { padding: 4px 0; }\n.pgfm .pgfm-member .pgfm-post-foot { gap: 0; }\n\n.pgfm .pgfm-visitor {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  column-gap: 12px;\n  border-top: 1px solid var(--line);\n}\n\n.pgfm .pgfm-visitor > * { padding: 10px 0; font-size: 16px; text-decoration: none; }\n.pgfm .pgfm-visitor > a:first-child { font-weight: 600; }\n.pgfm .pgfm-visitor > .pgfm-date ~ a { flex-basis: 100%; padding-top: 0; font-size: 14px; }\n.pgfm .pgfm-contact { justify-content: space-between; }\n.pgfm .pgfm-contact .pgfm-mark { width: 44px; min-height: 44px; padding: 0; }\n.pgfm .pgfm-contact-actions { padding: 10px 0; border-top: 1px solid var(--line); line-height: 3; }\n.pgfm .pgfm-actions [aria-current] { border-color: var(--accent); background: var(--sunken); }\n\n.pgfm .pgfm-stats table { width: 100%; border-collapse: collapse; background: none; }\n.pgfm .pgfm-stats tr { background: none; }\n.pgfm .pgfm-stats .pgfm-recent tr:nth-child(n + 34) { display: none; } /* three title rows and 30 days */\n.pgfm .pgfm-stats td { height: auto; padding: 6px 4px; border-top: 1px solid var(--line); color: var(--text); font: 14px/1.4 system-ui, sans-serif; white-space: normal; }\n.pgfm .pgfm-stats td:first-child { white-space: nowrap; }\n.pgfm .pgfm-stats td.he { color: var(--muted); font-weight: 600; text-align: right; }\n.pgfm .pgfm-stats td.he:first-child { text-align: left; }\n.pgfm .pgfm-stats > .pgfm-btn { margin-top: 10px; }\n\n.pgfm-page-faq h2.pgfm-category { color: var(--text); }\n.pgfm-page-faq .pgfm-fold-body { margin: 0; }\n\n/* ---------- pager ---------- */\n\n.pgfm .pgfm-pager {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n  margin: 14px 0;\n}\n\n.pgfm .pgfm-pager :is(a, b) {\n  display: grid;\n  place-items: center;\n  min-width: 44px;\n  min-height: 44px;\n  padding: 0 10px;\n  border: 1px solid var(--line);\n  border-radius: 6px;\n  background: var(--surface);\n  font-size: 15px;\n  text-decoration: none;\n}\n\n.pgfm .pgfm-pager b { border-color: var(--accent); }\n.pgfm .pgfm-jump { display: flex; gap: 8px; }\n.pgfm .pgfm-more summary { min-height: 44px; padding: 10px 0; color: var(--muted); }\n\n/* ---------- bottom bar and menu ---------- */\n\n.pgfm .pgfm-bar {\n  position: fixed;\n  inset: auto 0 0;\n  z-index: 10;\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  padding-bottom: env(safe-area-inset-bottom, 0px);\n  border-top: 1px solid var(--line);\n  background: var(--surface);\n}\n\n.pgfm .pgfm-bar :is(a, button) {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 2px;\n  height: var(--bar);\n  padding: 0;\n  border: 0;\n  background: none;\n  color: var(--muted);\n  font-size: 12px;\n  text-decoration: none;\n}\n\n.pgfm .pgfm-bar [aria-current] { color: var(--accent); font-weight: 700; }\n\n.pgfm .pgfm-bar svg {\n  width: 24px;\n  height: 24px;\n  fill: none;\n  stroke: currentColor;\n  stroke-width: 1.8;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n}\n\n.pgfm .pgfm-menu {\n  width: 100%;\n  max-width: 560px;\n  max-height: 85dvh;\n  margin: auto auto 0;\n  padding: 0;\n  border: 0;\n  border-radius: 14px 14px 0 0;\n  background: var(--surface);\n  color: var(--text);\n}\n\n.pgfm .pgfm-menu::backdrop { background: rgb(0 0 0 / .5); }\n\n.pgfm .pgfm-sheet { padding: 12px 16px calc(16px + env(safe-area-inset-bottom, 0px)); }\n.pgfm .pgfm-sheet > .pgfm-btn { float: right; }\n.pgfm .pgfm-sheet h2 { margin: 14px 0 2px; color: var(--muted); font-size: 14px; }\n\n.pgfm .pgfm-switch { display: flex; align-items: center; gap: 12px; min-height: 48px; }\n.pgfm .pgfm-switch input { flex: none; width: 22px; height: 22px; margin: 0; accent-color: var(--accent); }\n.pgfm .pgfm-menu-version { margin: 8px 0 0; color: var(--muted); font-size: 13px; }\n.pgfm .pgfm-switch small { display: block; color: var(--muted); font-size: 13px; }\n\n.pgfm .pgfm-sheet ul {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  column-gap: 16px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n\n.pgfm .pgfm-sheet li a {\n  display: flex;\n  align-items: center;\n  min-height: 44px;\n  font-size: 15px;\n  text-decoration: none;\n}\n\n/* The frame that some desktop styles put around the content */\nhtml.pgfm-light .pgfm-frame.pgfm-frame.pgfm-frame {\n  display: block;\n  width: auto;\n  height: auto;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  background: none;\n}\n\n/* ---------- pages without a layout of their own (login, contact lists, other) ---------- */\n\nhtml.pgfm-light:is(.pgfm-page-login, .pgfm-page-contact, .pgfm-page-editor, .pgfm-page-review, .pgfm-page-other) :is(table, tbody, tr, td, th):not([style*=\"none\"], [hidden]) {\n  display: block !important;\n  width: auto;\n  height: auto;\n  border: 0;\n  background: none;\n  color: var(--text);\n  font-size: 16px;\n  text-align: left;\n  white-space: normal;\n}\n\nhtml.pgfm-light:is(.pgfm-page-login, .pgfm-page-contact, .pgfm-page-editor, .pgfm-page-review, .pgfm-page-other) :is(.gen, .genmed, .gensmall, .nav) {\n  color: var(--text);\n  font-size: 16px;\n}\n\nhtml.pgfm-light:is(.pgfm-page-login, .pgfm-page-contact, .pgfm-page-editor, .pgfm-page-review, .pgfm-page-other) table.forumline:not([hidden]) {\n  padding: 8px;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  background: var(--surface);\n}\n\nhtml.pgfm-light .pgfm-hint.pgfm-hint,\nhtml.pgfm-light .pgfm-hint.pgfm-hint :is(.gen, .genmed, .gensmall) { color: var(--muted); font-size: 14px; }\n\nhtml.pgfm-page-editor .catHead .cattitle { color: var(--muted); font-size: 15px; letter-spacing: 0; }\n\n/* ---------- earlier posts below the editor (a frame of its own) ---------- */\n\nhtml.pgfm-page-review body { padding: 0; background: var(--surface); }\nhtml.pgfm-page-review table.forumline.forumline:not([hidden]) { padding: 0; border: 0; border-radius: 0; }\nhtml.pgfm-page-review tr:has(> td > .name) { padding: 8px 0 14px; }\nhtml.pgfm-page-review tr:has(> td > .name) ~ tr:has(> td > .name) { border-top: 1px solid var(--line); }\nhtml.pgfm-page-review .name { font-size: 16px; font-weight: 700; }\nhtml.pgfm-page-review .postdetails.postdetails { color: var(--muted); font-size: 13px; }\nhtml.pgfm-page-review .postbody { font-size: 16px; line-height: 1.5; }\n\nhtml.pgfm-light.pgfm-page-review td.quote.quote {\n  padding: 6px 10px;\n  border-left: 3px solid var(--line);\n  background: var(--sunken);\n  color: var(--muted);\n  font-size: 15px;\n}\n\nhtml.pgfm .copyright,\nhtml.pgfm .copyright a,\nhtml.pgfm .pgfm-version { color: var(--muted); font-size: 13px; }\n\nhtml.pgfm .pgfm-version { margin-top: 8px; text-align: center; }\n\nhtml.pgfm a.toolbox { display: inline-flex; align-items: center; min-height: 44px; }\nhtml.pgfm a.toolbox font { font-size: 14px; }\n\n/* ---------- full desktop template on tablets ---------- */\n\nhtml.pgfm-full { --side: 0px; }\nhtml.pgfm-full body > table { width: 100%; }\nhtml.pgfm-full .name { overflow-wrap: normal; }\n\n/* The inline widths of the format buttons are too narrow for the larger text. */\nhtml.pgfm-full input[type=\"button\"][name^=\"addbbcode\"] { width: auto !important; padding: 0 8px; }\n\n/* Table cells would shrink the image buttons (quote, reply) to almost nothing. */\nhtml.pgfm-full img:not(:is(.postbody, .attachtable) img) { max-width: none; }\n\n@media (max-width: 600px) {\n  html.pgfm-full :is(table, tbody, tr, td, th) {\n    display: block;\n    width: auto !important;\n    height: auto !important; /* the donation banner has an inline height */\n    white-space: normal;\n  }\n\n  html.pgfm-full .postbody { font-size: 16px; line-height: 1.55; }\n}\n";
  const VERSION = "0.9.2";
  const LOG = '[pgf-mobile]';
  const TOPIC_LINK = /viewtopic\.php\?t=\d+/;
  const MESSAGE_FIELD = 'form[name="post"] textarea[name="message"]';
  /** Guests see "13:05 UTC", members the format set in their profile, for example "1:05 pm". */
  const DATE = String.raw`\w{3} \w{3} \d+, \d{4} [\d:]+(?: ?[ap]m)?(?: UTC)?`;
  const LAST_POST = new RegExp(`Last Post\\s*:\\s*(${DATE}|[^,]+)`, 'i');
  const PAGE_LABEL = /^(\d+|Next|Previous)$/;
  const STYLE_COOKIE = 'phpbb2mysql_style';
  const KARMA_SETTING = 'pgfm-karma-totals';
  /** The flight database is a site of its own. Only its form for the pilot profile gets a layout, on phones. */
  const LEONARDO = /^\/(leonardo|modules)/;

  if (document.documentElement.classList.contains('pgfm') || !isMobileDevice()) return;
  if (LEONARDO.test(location.pathname) && !isStatsPage() && !(isPhone() && document.forms.pilotProfile)) return;

  const template = detectTemplate();
  const page = detectPage();
  addViewport();
  addStyles();
  document.documentElement.classList.add('pgfm', 'pgfm-' + template, 'pgfm-page-' + page);

  // Read the menu first: the page builders move links around.
  const menuGroups = attempt('menu', template === 'full' ? readFullMenu : readLightMenu) || [];
  let pager = null;
  /** The element around the page content. Some desktop styles put it into a frame. */
  let root = document.body;
  if (template === 'light') {
    attempt('site header', hideOriginalHeader);
    buildPage({
      topic: buildTopicPage,
      forum: buildForumPage,
      alltopics: buildAllTopicsPage,
      index: buildIndexPage,
      search: buildSearchResults,
      editor: buildEditorPage,
      messages: buildMessageListPage,
      message: buildMessagePage,
      profile: buildProfilePage,
      ...sharedBuilders()
    });
    tidyPosts();
  } else if (page === 'pilotform') {
    buildPage({ pilotform: buildPilotForm });
  } else if (template === 'full' && isPhone()) {
    if (!attempt('desktop list', buildDesktopList)) {
      attempt('desktop frame', unwrapDesktopPage);
      buildPage({
        editor: buildEditorPage,
        messages: buildMessageListPage,
        message: buildMessagePage,
        profile: buildProfilePage,
        ...sharedBuilders()
      });
    }
    tidyPosts();
  } else {
    if (template === 'full') attempt('page frame', hideDesktopFrame);
    console.info(LOG, 'template "' + template + '": basic styling only');
  }
  attempt('videos', repairVideos);
  attempt('header', buildHeader);
  attempt('bottom bar', buildBottomBar);
  attempt('version', showVersion);
  attempt('karma setting', renewKarmaTotals);
  attempt('scroll', scrollToHash);
  attempt('member preview', stopMemberPreview);

  /** Pages from the menu that have the same content in every style. */
  function sharedBuilders() {
    return {
      settings: buildFormPage,
      searchform: buildFormPage,
      members: buildMembersPage,
      online: buildOnlinePage,
      favorites: buildFavoritesPage,
      contact: buildContactPage,
      faq: buildFaqPage,
      stats: buildStatsPage
    };
  }

  function buildPage(builders) {
    if (builders[page]) attempt(page, builders[page]);
    else console.info(LOG, 'no layout for this page, basic styling only:', location.pathname);
  }

  // ---------- environment ----------

  function isMobileDevice() {
    if (window.PGFM_FORCE) return true; // for testing in a desktop browser
    const shortSide = Math.min(screen.width, screen.height);
    return screen.width <= 600 || (shortSide <= 1100 && matchMedia('(pointer: coarse)').matches);
  }

  function isPhone() {
    return Math.min(screen.width, screen.height) <= 600;
  }

  function detectTemplate() {
    // The buddy and ignore lists use the same class inside their table, in every style.
    if ([...document.querySelectorAll('td.bodyline')].some(cell => !cell.closest('table.forumline'))) return 'full';
    if (document.querySelector('div.style3 > span.nav')) return 'light';
    return 'unknown';
  }

  /** The forum's own statistics share their address with the flight database. */
  function isStatsPage() {
    return location.pathname === '/modules.php' && new URLSearchParams(location.search).get('name') === 'stats';
  }

  function detectPage() {
    const file = location.pathname.split('/').pop() || 'index.php';
    const known = {
      'viewtopic.php': 'topic',
      'viewforum.php': 'forum',
      'alltopics.php': 'alltopics',
      'index.php': 'index',
      'login.php': 'login',
      'memberlist.php': 'members',
      'viewonline.php': 'online',
      'favorites.php': 'favorites',
      'contact.php': 'contact',
      'faq.php': 'faq'
    };
    if (document.forms.pilotProfile) return 'pilotform';
    if (isStatsPage()) return 'stats';
    if (file === 'search.php') {
      if (document.querySelector('body > p .topictitle, body > span.maintitle .topictitle, table.forumline a.topictitle')) return 'search';
      return findFormTable() ? 'searchform' : 'other';
    }
    if (file === 'profile.php' && document.querySelector('form input[name="password_confirm"]') && findFormTable()) return 'settings';
    // Without a table these files only show a message.
    if (/^(memberlist|viewonline|favorites|contact|faq)\.php$/.test(file) && !document.querySelector('table.forumline th')) return 'other';
    // Topics can contain a quick reply form, so the form alone does not make an editor.
    if (/^(posting|privmsg)\.php$/.test(file) && document.querySelector(MESSAGE_FIELD)) return 'editor';
    if (file === 'privmsg.php') {
      if (document.querySelector('form[name="privmsg_list"]')) return 'messages';
      if (document.querySelector('form table.forumline .postbody')) return 'message';
    }
    if (file === 'profile.php' && document.querySelector('table.forumline td.catRight') && /mode=viewprofile/.test(location.search)) {
      return 'profile';
    }
    return known[file] || 'other';
  }

  function addViewport() {
    if (document.querySelector('meta[name="viewport"]')) return;
    const meta = el('meta');
    meta.name = 'viewport';
    meta.content = 'width=device-width, initial-scale=1, viewport-fit=cover';
    document.head.append(meta);
  }

  /** Below the "Powered by phpBB" line, to see at a glance which version is running. */
  function showVersion() {
    (findCopyright() || root).append(el('div', 'pgfm-version', 'PGF mobile ' + VERSION));
  }

  function findCopyright() {
    return [...document.querySelectorAll('span.copyright')].pop();
  }

  function addStyles(target = document) {
    target.head.append(el('style', null, CSS));
  }

  // ---------- helpers ----------

  /** Runs one step; a failure is logged and leaves the rest of the page working. */
  function attempt(name, step) {
    try {
      return step();
    } catch (error) {
      console.error(LOG, name + ' failed:', error);
      return null;
    }
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function link(href, text, className) {
    const a = el('a', className, text);
    a.href = href;
    return a;
  }

  function clean(text) {
    return text.replace(/\s+/g, ' ').trim();
  }

  /** Visible label of a link; script elements inside a link are not part of it. */
  function labelOf(a) {
    const copy = a.cloneNode(true);
    copy.querySelectorAll('script, style').forEach(node => node.remove());
    return clean(copy.textContent);
  }

  function linksIn(root) {
    return [...root.querySelectorAll('a[href]')];
  }

  function hrefOf(a) {
    return a.getAttribute('href') || '';
  }

  function hasIcon(a, name) {
    return !!a.querySelector('img[src*="' + name + '"]');
  }

  function textBefore(root, node, startAfter) {
    const range = document.createRange();
    if (startAfter) range.setStartAfter(startAfter);
    else range.setStart(root, 0);
    range.setEndBefore(node);
    return clean(range.toString());
  }

  /** Puts the finished layout into host and keeps the leftovers, hidden. */
  function replaceContent(host, ...layout) {
    const rest = el('span', 'pgfm-rest');
    rest.hidden = true;
    rest.append(...host.childNodes);
    host.append(...layout, rest);
  }

  function tidyPosts() {
    attempt('quotes', markQuotes);
    attempt('line breaks', () => document.querySelectorAll('.pgfm-body').forEach(tidyLineBreaks));
    attempt('long quotes', foldLongQuotes);
  }

  /**
   * Desktop styles embed YouTube with Flash code of a fixed size. Safari puts a player of that size into
   * it, and everything that does not fit the screen is cut off, controls included. The light template
   * uses the current player of YouTube, so the desktop styles get the same one.
   */
  function repairVideos(target = document) {
    target.querySelectorAll('embed[src]').forEach(embed => {
      const video = embed.getAttribute('src').match(/^(?:https?:)?\/\/(?:www\.)?youtube\.com\/v\/([\w-]+)/);
      if (!video) return;
      const frame = el('iframe');
      frame.src = 'https://www.youtube.com/embed/' + video[1];
      frame.title = 'Video';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin'; // YouTube refuses to play without it
      (embed.closest('object') || embed).replaceWith(frame);
    });
    // Vimeo is embedded without the permission for full screen. It only counts when the player loads.
    target.querySelectorAll('iframe[src^="https://player.vimeo.com/"]:not([allowfullscreen])').forEach(frame => {
      frame.allowFullscreen = true;
      frame.src = frame.getAttribute('src');
    });
  }

  /** Quotes and code have a fixed light background. The class gives them the page colours. */
  function markQuotes() {
    document.querySelectorAll('.pgfm-body :is(td.quote, td.code)').forEach(cell => {
      cell.closest('table').classList.add('pgfm-quote');
    });
  }

  /**
   * Several line breaks in a row become one with a small gap. Breaks at the start of a block,
   * for example after a quote, only add empty space and are hidden. Code keeps its blank lines.
   */
  function tidyLineBreaks(body) {
    let atBlockStart = true;
    let breaks = [];

    const startBlock = () => {
      atBlockStart = true;
      breaks = [];
    };
    const addContent = () => {
      if (breaks.length > 1) breaks[0].after(el('span', 'pgfm-gap'));
      atBlockStart = false;
      breaks = [];
    };
    const addBreak = node => {
      if (atBlockStart || breaks.length) hide(node);
      if (!atBlockStart) breaks.push(node);
    };
    const visit = node => {
      if (node.nodeType === Node.TEXT_NODE && clean(node.data)) addContent();
      if (node.nodeType !== Node.ELEMENT_NODE || node.matches('script, style, [hidden]')) return;
      if (node.matches('br')) addBreak(node);
      else if (node.matches('img, iframe, video, audio, object, embed, input, select, textarea, button')) addContent();
      else {
        const isBlock = node.matches('table, tr, td, th, p, div, ul, ol, li, blockquote, center, pre, hr');
        if (isBlock) startBlock();
        if (!node.matches('td.code, pre')) [...node.childNodes].forEach(visit);
        if (isBlock) startBlock();
      }
    };
    [...body.childNodes].forEach(visit);
  }

  /** Images and the new viewport change the height of a quote, so it is checked again whenever the page size changes. */
  function foldLongQuotes() {
    const check = () => attempt('long quotes', () => {
      document.querySelectorAll('.pgfm-body .pgfm-quote').forEach(foldIfLong);
    });
    check();
    new ResizeObserver(check).observe(document.body);
  }

  /** While a page loads, iOS can report the height of the old 980 pixel wide viewport. The screen is the upper limit. */
  function visibleHeight() {
    const isLandscape = matchMedia('(orientation: landscape)').matches;
    const screenHeight = isLandscape ? Math.min(screen.width, screen.height) : Math.max(screen.width, screen.height);
    return Math.min(window.innerHeight, screenHeight);
  }

  /** Shortens a quote that is higher than two thirds of the screen. Quotes inside it fold with it. */
  function foldIfLong(quote) {
    const text = quote.querySelector('td.quote');
    if (!text || quote.parentElement.closest('.pgfm-quote') || quote.querySelector('.pgfm-quote-toggle')) return;
    const box = quote.getBoundingClientRect();
    if (box.height <= visibleHeight() * 2 / 3) return;

    const toggle = el('button', 'pgfm-btn pgfm-quote-toggle');
    toggle.type = 'button';
    const setOpen = open => {
      quote.classList.toggle('pgfm-folded', !open);
      toggle.textContent = open ? 'Show less' : 'Show full quote';
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => {
      const open = quote.classList.contains('pgfm-folded');
      setOpen(open);
      if (!open) quote.scrollIntoView({ block: 'nearest' });
    });
    setOpen(false);
    text.after(toggle);

    // A page can open further down, at a newer post. The text below the quote stays where it is then.
    if (box.top < 0) window.scrollBy({ top: quote.getBoundingClientRect().bottom - box.bottom, behavior: 'instant' });
  }

  function hide(node) {
    if (node) node.hidden = true;
  }

  /** Turns a link into a text button. An image inside it stays in the link, hidden. */
  function toButton(a, text) {
    const img = a.querySelector('img');
    const label = el('span', null, text || labelOf(a) || (img && img.alt) || 'Open');
    hide(img);
    a.replaceChildren(...(img ? [img] : []), label);
    a.classList.add('pgfm-btn');
    return a;
  }

  // ---------- topic cards ----------

  function readTopic(host) {
    const links = linksIn(host);
    const title = links.find(a => TOPIC_LINK.test(hrefOf(a)) && !/[?&]start=/.test(hrefOf(a)) && labelOf(a));
    if (!title) return null;
    const text = clean(host.textContent);
    const replies = text.match(/Replies:\s*(\d+)/);
    const last = text.match(LAST_POST);
    const starter = text.match(/Author:\s*(.*?)\s*--/);
    const people = links.filter(a => /mode=viewprofile/.test(hrefOf(a)));
    const starterLink = starter && people.find(a => labelOf(a) === starter[1]);
    return {
      title,
      starter: starterLink || (starter && el('span', null, starter[1])),
      tag: textBefore(host, title).replace(/^[\s•·]+|[\s:]+$/g, ''),
      forum: links.find(a => /viewforum\.php\?f=/.test(hrefOf(a))),
      person: people.filter(a => a !== starterLink).pop(),
      latest: links.find(a => hasIcon(a, 'latest_reply')),
      unread: links.find(a => hasIcon(a, 'newest_reply')),
      pages: links.filter(a => /[?&]start=\d+/.test(hrefOf(a)) && labelOf(a)),
      replies: replies && replies[1],
      last: last && last[1].trim(),
      attachment: !!host.querySelector('img[src*="icon_clip"]'),
      locked: !!host.querySelector('img[src*="folder_lock"], img[alt*="locked"]'),
      isNew: !!host.querySelector('img[src*="folder_new"], img[src*="folder_hot_new"]')
    };
  }

  function buildTopicCard(host) {
    const topic = readTopic(host);
    if (topic) drawTopicCard(host, topic);
    return !!topic;
  }

  function drawTopicCard(host, topic) {
    topic.title.removeAttribute('style');
    topic.title.classList.add('pgfm-title');
    const head = el('div', 'pgfm-card-head');
    if (topic.tag) head.append(el('span', 'pgfm-tag', topic.tag));
    if (topic.locked) head.append(el('span', 'pgfm-tag', 'Locked'));
    head.append(topic.title);

    const facts = el('div', 'pgfm-meta');
    if (topic.forum) {
      topic.forum.removeAttribute('style');
      facts.append(topic.forum);
    }
    if (topic.starter) facts.append(labelled('by', topic.starter));
    if (topic.replies) facts.append(el('span', null, topic.replies + (topic.replies === '1' ? ' reply' : ' replies')));
    if (topic.attachment) facts.append(el('span', null, 'Attachment'));

    const foot = el('div', 'pgfm-card-foot');
    const lastPost = el('div', 'pgfm-meta');
    if (topic.last) lastPost.append(el('span', null, topic.last));
    if (topic.person) lastPost.append(topic.person);
    foot.append(lastPost);
    if (topic.unread) foot.append(toButton(topic.unread, 'First unread'));
    if (topic.latest) foot.append(toButton(topic.latest, 'Latest'));

    const layout = [head, facts, foot];
    if (topic.pages.length) {
      const pages = el('div', 'pgfm-meta pgfm-topic-pages');
      pages.append(el('span', null, 'Pages'), ...topic.pages);
      layout.push(pages);
    }
    replaceContent(host, ...layout);
    host.removeAttribute('style');
    host.classList.add('pgfm-card');
    if (topic.isNew) host.classList.add('pgfm-new');
  }

  function labelled(text, node) {
    const span = el('span', null, text + ' ');
    span.append(node);
    return span;
  }

  function buildTopicCards(hosts) {
    const built = hosts.filter(host => attempt('topic card', () => buildTopicCard(host)));
    if (!built.length) console.warn(LOG, 'no topics recognised on this page');
  }

  // ---------- toolbar and pager ----------

  /** Builds breadcrumbs and buttons from a phpBB link row and hides the row. */
  function buildToolbar(row) {
    const crumbs = el('nav', 'pgfm-crumbs');
    const actions = el('div', 'pgfm-actions');
    const names = { newtopic: 'New topic', reply: 'Reply' };
    linksIn(row).forEach(a => {
      const href = hrefOf(a);
      const mode = href.match(/posting\.php\?mode=(\w+)/);
      if (mode) actions.append(toButton(a, names[mode[1]]));
      else if (/view=previous/.test(href)) actions.append(toButton(a, 'Previous topic'));
      else if (/view=next/.test(href)) actions.append(toButton(a, 'Next topic'));
      else if (/index\.php/.test(href) && labelOf(a)) crumbs.append(toShortLink(a, 'Forums'));
      else if (/viewforum\.php/.test(href) && !/start=/.test(href) && labelOf(a)) crumbs.append(a);
    });
    row.before(crumbs, actions);
    hide(row);
    return { crumbs, actions };
  }

  function toShortLink(a, text) {
    a.title = labelOf(a);
    a.textContent = text;
    return a;
  }

  /** Reads the last "Goto page" list outside the topic cards. Never the one that marks posts as read. */
  function readPager() {
    const anchors = linksIn(document.body)
      .filter(a => /[?&]start=\d+/.test(hrefOf(a)) && !/mark_read/.test(hrefOf(a))
        && PAGE_LABEL.test(labelOf(a)) && !a.closest('.pgfm-card'));
    if (!anchors.length) return null;
    const list = anchors[anchors.length - 1].parentElement;
    const items = [...list.querySelectorAll('a, b')]
      .filter(node => PAGE_LABEL.test(clean(node.textContent)) && !node.querySelector('a, b'));
    const input = list.querySelector('input[name="page"]');
    const numbers = items.map(node => Number(node.textContent)).filter(Number.isFinite);
    const current = items.find(node => node.tagName === 'B');
    const find = name => items.find(node => clean(node.textContent) === name);
    return {
      list,
      items,
      input,
      current: current ? Number(current.textContent) : Number(input && input.value) || null,
      total: Math.max(...numbers, input ? Number(input.value) : 0),
      previous: find('Previous') && find('Previous').href,
      next: find('Next') && find('Next').href
    };
  }

  function buildPager() {
    const found = readPager();
    if (!found) return null;
    const nav = el('nav', 'pgfm-pager');
    nav.setAttribute('aria-label', 'Pages');
    let previous = null;
    if (found.input && found.current) nav.append(el('b', null, String(found.current)));
    found.items.forEach(node => {
      const number = Number(node.textContent);
      if (number && previous && number > previous + 1) nav.append(el('span', null, '…'));
      if (number) previous = number;
      nav.append(node);
    });
    return Object.assign(found, { nav });
  }

  /** A list with a page number field stays in its form; a plain list goes below the content. */
  function placePager(lastItem) {
    if (!pager) return;
    if (!pager.input) {
      lastItem.after(pager.nav);
      return;
    }
    const jump = el('div', 'pgfm-jump');
    jump.append(...pager.list.querySelectorAll('input'));
    replaceContent(pager.list, pager.nav, jump);
  }

  // ---------- pages ----------

  function hideOriginalHeader() {
    const nav = document.querySelector('div.style3');
    const logo = document.querySelector('body > table');
    hide(nav);
    if (logo && logo.compareDocumentPosition(nav) & Node.DOCUMENT_POSITION_FOLLOWING) hide(logo);
    document.querySelectorAll('body > hr, body > form > hr').forEach(hide);
  }

  function hideDesktopFrame() {
    const content = document.querySelector('td.bodyline');
    const row = content.parentElement;
    [...row.parentElement.children].filter(other => other !== row).forEach(hide);
    [...row.children].filter(cell => cell !== content).forEach(hide);
    const menu = content.querySelector('#nav');
    if (menu) hide(menu.closest('td.bodyline > div'));
    const subSilverMenu = content.querySelector('table.mainmenu');
    if (subSilverMenu) hide(subSilverMenu.closest('td.bodyline > table'));
  }

  function buildTopicPage() {
    const posts = [...document.querySelectorAll('body > span')].filter(node => node.querySelector('.postbody'));
    if (!posts.length) {
      console.warn(LOG, 'no posts recognised on this page');
      return;
    }
    const heading = document.querySelector('p > a.maintitle');
    const rows = [...document.querySelectorAll('body > p')]
      .filter(p => p.querySelector('a[href*="mode=newtopic"], a[href*="mode=reply"]'));
    const lastRow = rows.length > 1 ? rows[rows.length - 1] : null;
    collectSpilledNodes(posts, lastRow);

    pager = buildPager();
    const subject = heading ? clean(heading.textContent) : '';
    if (heading) buildHeading(heading);
    const top = rows[0] && buildToolbar(rows[0]);
    posts.forEach(post => attempt('post', () => buildPost(post, subject)));
    if (lastRow) {
      const bottom = buildToolbar(lastRow);
      hide(bottom.crumbs);
      bottom.actions.append(...top.actions.querySelectorAll('a[href*="view="]'));
      addTopicSubscriptions(bottom.actions);
    }
    placePager(posts[posts.length - 1]);
  }

  /** Members can watch a topic or add it to their favorites. */
  function addTopicSubscriptions(actions) {
    [...document.querySelectorAll('body > p a[href*="watch=topic"], body > p a[href*="favorites.php"]')]
      .filter(labelOf)
      .forEach(a => {
        const row = a.closest('p');
        actions.append(toButton(a, /[?&]watch=topic/.test(hrefOf(a)) ? 'Watch topic' : ''));
        if (!clean(row.textContent)) hide(row);
      });
  }

  /** Unbalanced tags in a post can end its block early. What spills out belongs to that post. */
  function collectSpilledNodes(posts, lastRow) {
    posts.forEach((post, index) => {
      const end = posts[index + 1] || lastRow;
      if (!end) return;
      while (post.nextSibling && post.nextSibling !== end) post.append(post.nextSibling);
    });
  }

  /** Title row: the topic or forum name plus its side links such as "Best Posts". */
  function buildHeading(title) {
    const row = title.parentElement;
    const extras = linksIn(row).filter(a => a !== title && !/start=/.test(hrefOf(a)));
    replaceContent(row, ...drawHeading(title, extras));
  }

  function drawHeading(title, extras) {
    const h1 = el('h1', 'pgfm-heading');
    h1.append(title);
    const side = el('div', 'pgfm-actions');
    extras.forEach(a => {
      a.classList.add('pgfm-btn');
      side.append(a);
    });
    return [h1, side];
  }

  /** A post is a head (author, date), its content and a row of controls, all on one level. */
  function buildPost(post, topicTitle) {
    const nodes = [...post.childNodes];
    const dateIndex = nodes.findIndex(node => node.nodeType === Node.ELEMENT_NODE && /^Posted:/.test(clean(node.textContent)));
    if (dateIndex < 0) throw new Error('post date not found');
    const controlIndex = nodes.findIndex((node, index) => index > dateIndex && isPostControl(node));
    const footIndex = controlIndex < 0 ? nodes.length : controlIndex;

    const body = el('div', 'pgfm-body');
    body.append(...nodes.slice(dateIndex + 1, footIndex));

    const foot = buildPostControls(nodes.slice(footIndex));
    const layout = [...buildPostHead(nodes.slice(0, dateIndex + 1), topicTitle), body, foot];
    replaceContent(post, ...layout);
    post.removeAttribute('style');
    post.classList.add('pgfm-card', 'pgfm-post');
  }

  function isPostControl(node) {
    if (node.nodeType !== Node.ELEMENT_NODE || node.querySelector('.postbody')) return false;
    return node.matches('a[href*="mode=quote"], a[href="#top"]')
      || !!node.querySelector('a[href="#top"], img[src*="icon_mini_login"], img[src*="lang_english/icon_"]');
  }

  function buildPostHead(nodes, topicTitle) {
    const source = el('div');
    source.append(...nodes);
    const details = clean(source.textContent);
    const links = linksIn(source);
    const date = details.match(/Posted:\s*(.+?UTC|.+)/);
    const subject = details.match(/Post subject:\s*(.*?)\s*Author:/);
    const name = details.match(/Author:\s*(.*?)\s*(?:Topic Starter|Posted:)/);
    return drawPostHead({
      author: links.find(a => /mode=viewprofile/.test(hrefOf(a))),
      name: name && name[1],
      isStarter: /Topic Starter/.test(details),
      permalink: links.find(a => hasIcon(a, 'icon_minipost')),
      anchor: source.querySelector('a[name]'),
      date: date && date[1],
      subject: subject && subject[1]
    }, topicTitle);
  }

  function drawPostHead({ author, name, isStarter, permalink, anchor, date, subject }, topicTitle) {
    const head = el('div', 'pgfm-post-head');
    if (author) author.classList.add('pgfm-author');
    head.append(author || el('span', 'pgfm-author', name || 'Guest'));
    if (isStarter) head.append(el('span', 'pgfm-tag', 'Topic starter'));
    if (permalink) {
      permalink.replaceChildren(el('span', null, date || 'Link to post'));
      permalink.classList.add('pgfm-date');
      head.append(permalink);
    }
    const layout = anchor ? [anchor, head] : [head];
    const own = (subject || '').replace(/^(RE:\s*)+/i, '');
    if (own && own.toLowerCase() !== topicTitle.toLowerCase()) layout.push(el('div', 'pgfm-subject', own));
    return layout;
  }

  function buildPostControls(nodes, karmaTotal) {
    const source = el('div', 'pgfm-meta');
    source.append(...nodes);
    const foot = el('div', 'pgfm-post-foot');
    const votes = [];
    linksIn(source).forEach(a => {
      const href = hrefOf(a);
      if (/mode=quote/.test(href)) foot.prepend(toButton(a, 'Quote'));
      else if (/login\.php/.test(href)) foot.append(toButton(a, 'Log in'));
      else if (href === '#top') foot.append(toButton(a, 'Top'));
      else if (/mode=editpost/.test(href)) foot.append(toButton(a, 'Edit'));
      else if (/mode=delete/.test(href)) foot.append(toButton(a, 'Delete'));
      else if (/karmapost\.php/.test(href)) votes.push(toKarmaButton(a));
      else foot.append(toButton(a));
    });
    const karmaLabel = karmaTotal ? `Karma ${karmaTotal}` : 'Karma';
    if (votes.length) foot.append(...drawKarmaVotes(karmaLabel, votes));
    else if (karmaTotal) foot.append(el('span', 'pgfm-karma', karmaLabel));
    source.hidden = !clean(source.textContent).replace(/\[ ?Give a post karma or ?\]/, '');
    foot.append(source); // text between the buttons stays visible
    return foot;
  }

  /** One tap gives karma, and a thumb that scrolls easily hits the buttons. So they only show on request. */
  function drawKarmaVotes(label, votes) {
    const row = el('div', 'pgfm-votes');
    row.hidden = true;
    row.append(el('span', null, 'Give karma'), ...votes);
    const toggle = el('button', 'pgfm-btn pgfm-karma', label);
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', () => {
      row.hidden = !row.hidden;
      toggle.setAttribute('aria-expanded', String(!row.hidden));
    });
    return [toggle, row];
  }

  function toKarmaButton(a) {
    const positive = /x=applaud/.test(hrefOf(a));
    const button = toButton(a, positive ? '+' : '−');
    button.setAttribute('aria-label', positive ? 'Give positive karma' : 'Give negative karma');
    return button;
  }

  function buildForumPage() {
    const heading = document.querySelector('p > a.maintitle');
    const list = [...document.querySelectorAll('form p')].filter(p => p.querySelector('a.topictitle'));
    const rows = [...document.querySelectorAll('p')]
      .filter(p => p.querySelector('a[href*="posting.php"]') && !list.includes(p));
    buildTopicCards(list);
    pager = buildPager();
    if (heading) buildHeading(heading);
    if (list.length) placePager(list[list.length - 1]);
    if (rows[0]) buildToolbar(rows[0]);
    if (rows.length > 1) hide(buildToolbar(rows[rows.length - 1]).crumbs);
  }

  function buildAllTopicsPage() {
    const hosts = [...document.querySelectorAll('p.row1 > span')].filter(node => node.querySelector('a[href*="viewtopic.php"]'));
    buildTopicCards(hosts);
    pager = buildPager();

    const forms = [...document.querySelectorAll('form[action*="alltopics.php"]')];
    const top = forms[0];
    if (top) {
      const crumbs = el('nav', 'pgfm-crumbs');
      linksIn(top).filter(a => !/start=/.test(hrefOf(a))).forEach(a => {
        crumbs.append(/index\.php/.test(hrefOf(a)) ? toShortLink(a, 'Forums') : a);
      });
      top.before(el('h1', 'pgfm-heading', 'All topics'), crumbs);
    }
    if (pager && forms.length > 1) {
      hide(top);
      placePager(hosts[hosts.length - 1]);
    }
    const hint = [...document.querySelectorAll('body > span.row1')].find(node => /registered users click/.test(node.textContent));
    hide(hint);
  }

  function buildIndexPage() {
    document.querySelectorAll('body > span.maintitle').forEach(row => {
      const category = row.querySelector('a.cattitle');
      if (category) row.classList.add('pgfm-category');
      else attempt('forum card', () => buildForumCard(row));
    });
    // Pointless here: the phone layout looks the same with every style. The choice would only
    // change the style on the member's computer. Guests get the first field name, members the second.
    const style = document.querySelector('form select:is([name="template"], [name="fpage_theme"])');
    if (style) hide(style.closest('form'));
    document.querySelectorAll('body > br').forEach(hide);
  }

  function buildForumCard(row) {
    const links = linksIn(row);
    const title = links.find(a => a.classList.contains('forumlink'));
    if (!title) return;
    const text = clean(row.textContent);
    const last = text.match(LAST_POST);
    const person = links.find(a => /mode=viewprofile/.test(hrefOf(a)));
    const latest = links.find(a => hasIcon(a, 'latest_reply'));
    const best = links.filter(a => /alltopics\.php\?mode=/.test(hrefOf(a)));
    const icon = row.previousElementSibling;
    const hasIconInFront = !!icon && icon.tagName === 'IMG';
    drawForumCard(row, {
      title, person, latest, best,
      last: last && last[1],
      isNew: hasIconInFront && /folder_new/.test(icon.src)
    });
    if (hasIconInFront) hide(icon);
  }

  function drawForumCard(host, { title, last, person, latest, best, subforums = [], isNew }) {
    title.classList.add('pgfm-title');
    const facts = el('div', 'pgfm-meta');
    if (last) facts.append(el('span', null, last));
    if (person) facts.append(person);
    const foot = el('div', 'pgfm-card-foot');
    const side = el('div', 'pgfm-meta');
    side.append(...best);
    foot.append(side);
    if (latest) foot.append(toButton(latest, 'Latest'));

    const more = el('div', 'pgfm-meta');
    more.append(...subforums);
    replaceContent(host, title, facts, more, foot);
    host.classList.add('pgfm-card');
    if (isNew) host.classList.add('pgfm-new');
  }

  // ---------- desktop pages on a phone ----------

  /**
   * The desktop styles use the same tables for the content, only the frame differs. The content
   * is moved into cards below the original page, which stays in place, hidden.
   */
  function buildDesktopList() {
    const builders = {
      topic: readDesktopTopic,
      forum: readDesktopForum,
      alltopics: readDesktopAllTopics,
      index: readDesktopIndex,
      search: readDesktopSearchResults
    };
    const content = builders[page] && builders[page]();
    if (!content) return false;
    const main = el('main');
    main.append(...content, ...readDesktopFooter());
    [...document.body.childNodes].forEach(node => {
      if (node.nodeType === Node.ELEMENT_NODE) hide(node);
      if (node.nodeType !== Node.TEXT_NODE || !clean(node.data)) return;
      const box = el('span');
      node.before(box);
      box.append(node);
      hide(box);
    });
    document.body.append(main);
    useLightStyles();
    return true;
  }

  /** The copyright lines and the links to the privacy policy and the imprint. */
  function readDesktopFooter() {
    return [findCopyright(), document.querySelector('a.toolbox[href*="privacy"]')]
      .map(node => node && node.closest('div[align="center"]'))
      .filter(Boolean);
  }

  /**
   * Forms and other pages have the same content in every style. Without the header and the frame,
   * the builders and styles of the light page fit. Nothing is moved, that would reload iframes.
   */
  function unwrapDesktopPage() {
    useLightStyles();
    const cell = document.querySelector('td.bodyline');
    const isFrame = !cell.querySelector('table.mainmenu'); // subSilver has only its menu in this cell
    if (isFrame) {
      hideDesktopFrame();
      for (let node = cell; node !== document.body; node = node.parentElement) node.classList.add('pgfm-frame');
      root = cell;
    }
    const isContent = node => node.matches('.forumline, form[name="post"]') || !!node.querySelector('.forumline, .maintitle, a.nav[href*="index.php"]');
    const isHeader = node => !!node.querySelector('#nav, table.mainmenu, a[href*="/pgtools/"], img[src*="images/donate"]');
    const blocks = [...root.children];
    const firstContent = blocks.findIndex(node => isContent(node) && !isHeader(node));
    const beforeContent = firstContent < 0 ? blocks : blocks.slice(0, firstContent);
    const headerEnd = beforeContent.map(isHeader).lastIndexOf(true);
    blocks.slice(0, headerEnd + 1).forEach(hide);
  }

  /** From here on the page is built like the light one and shares its styles. */
  function useLightStyles() {
    document.documentElement.classList.replace('pgfm-full', 'pgfm-light');
  }

  function readDesktopTopic() {
    const firstPost = document.querySelector('table.forumline .name > a[name]');
    if (!firstPost) return null;
    const rows = [...firstPost.closest('table.forumline').rows];
    const title = document.querySelector('a.maintitle');
    const subject = title ? clean(title.textContent) : '';
    const heading = title ? drawDesktopHeading(title) : [];
    const [top, bottom] = readDesktopToolbars();
    const steps = linksIn(rows[0]).filter(a => /[?&]view=(previous|next)/.test(hrefOf(a)));

    const isPost = row => !!row && !!row.querySelector('.name > a[name]');
    const isControls = row => !!row && !isPost(row) && !!row.querySelector('a[href="#top"]');
    const isDecoration = row => !!row.querySelector(':scope > th, :scope > :is(.spaceRow, .catHead, .catBottom)');
    const cards = rows
      .filter(row => !isDecoration(row) && !isControls(row) && clean(row.textContent))
      .map(row => {
        const next = rows[rows.indexOf(row) + 1];
        const post = isPost(row) && attempt('post', () => readDesktopPost(row, isControls(next) ? next : null, subject));
        return post || rawCard(row); // other rows, for example a poll
      });

    pager = buildPager();
    const actions = bottom ? bottom.actions : el('div', 'pgfm-actions');
    actions.append(...steps.map(a => toButton(a, /view=previous/.test(hrefOf(a)) ? 'Previous topic' : 'Next topic')));
    [...document.querySelectorAll('a[href*="watch=topic"], a[href*="favorites.php?"]')]
      .filter(a => labelOf(a) && !a.closest('#nav, table.mainmenu'))
      .forEach(a => actions.append(toButton(a, /[?&]watch=topic/.test(hrefOf(a)) ? 'Watch topic' : '')));
    return [...heading, ...(top ? [top.crumbs, top.actions] : []), ...cards, ...drawDesktopPager(), actions];
  }

  /** A post takes two rows: author and message, then the buttons. */
  function readDesktopPost(row, controlRow, topicTitle) {
    const [who, what] = row.cells;
    const [top, ...content] = what.querySelector('table').rows;
    const details = clean(top.cells[0].textContent);
    const date = details.match(/Posted:\s*(.+?)\s*(?:Post subject:|$)/);
    const subject = details.match(/Post subject:\s*(.*)$/);
    const name = who.querySelector('.name');
    const controls = [...linksIn(top), ...(controlRow ? linksIn(controlRow) : [])]
      .filter(a => /(posting|login|karmapost|modcp)\.php|^#top$/.test(hrefOf(a)) && !hasIcon(a, 'icon_minipost'));
    const postKarma = controlRow && readKarma(controlRow);

    const head = drawPostHead({
      author: linksIn(name).find(a => /mode=viewprofile/.test(hrefOf(a))),
      name: clean(name.textContent),
      isStarter: /Topic Starter/.test(who.textContent),
      permalink: linksIn(top).find(a => hasIcon(a, 'icon_minipost')),
      anchor: name.querySelector('a[name]'),
      date: date && date[1],
      subject: subject && subject[1]
    }, topicTitle);
    const body = el('div', 'pgfm-body');
    content.filter(line => !line.querySelector(':scope > td > hr:only-child'))
      .forEach(line => [...line.cells].forEach(cell => body.append(...cell.childNodes)));

    const card = el('div', 'pgfm-card pgfm-post');
    card.append(...head, body, buildPostControls(controls, postKarma));
    return card;
  }

  /** Totals read "Post karma: +12 / -3". On posts a member can rate they read "12 :: Post karma :: 3". */
  function readKarma(cell) {
    const text = clean(cell.textContent);
    const totals = text.match(/Post karma: \+(\d+) \/ -(\d+)/) || text.match(/(\d+) :: Post karma :: (\d+)/);
    return totals && `+${totals[1]} / −${totals[2]}`;
  }

  function readDesktopForum() {
    const cards = readDesktopTopicCards();
    const title = document.querySelector('a.maintitle');
    if (!title) return null;
    const heading = drawDesktopHeading(title);
    const [top, bottom] = readDesktopToolbars();
    pager = buildPager();
    const actions = bottom ? bottom.actions : el('div', 'pgfm-actions');
    actions.append(...readMarkReadLinks());
    return [...heading, ...(top ? [top.crumbs, top.actions] : []), ...cards, ...drawDesktopPager(), actions];
  }

  function readDesktopAllTopics() {
    const cards = readDesktopTopicCards();
    if (!cards.length) return null;
    pager = buildPager();
    const actions = el('div', 'pgfm-actions');
    actions.append(...readMarkReadLinks());
    return [el('h1', 'pgfm-heading', 'All topics'), ...cards, ...drawDesktopPager(), actions];
  }

  function readDesktopTopicCards() {
    return [...document.querySelectorAll('table.forumline tr')]
      .filter(row => !row.querySelector('tr') && linksIn(row).some(a => TOPIC_LINK.test(hrefOf(a))))
      .map(row => attempt('topic card', () => {
        const topic = readDesktopTopicRow(row);
        if (!topic) return null;
        const card = el('div');
        drawTopicCard(card, topic);
        return card;
      }) || rawCard(row));
  }

  /** One cell holds the title, another one the last post: date, author (bold in most lists), link. */
  function readDesktopTopicRow(row) {
    const links = linksIn(row);
    const title = links.find(a => TOPIC_LINK.test(hrefOf(a)) && !/[?&]start=/.test(hrefOf(a)) && labelOf(a));
    if (!title) return null;
    const titleCell = title.closest('td');
    const lastCell = [...row.cells].reverse().find(cell => cell !== titleCell && cell.querySelector('strong, img[src*="latest_reply"]'));
    const lastAuthor = lastCell && (lastCell.querySelector('strong') || lastCell.querySelector('a[href*="mode=viewprofile"]'));
    const person = lastAuthor && (lastAuthor.matches('a') ? lastAuthor
      : lastAuthor.querySelector('a') || el('span', null, clean(lastAuthor.textContent)));
    const starter = links.find(a => /mode=viewprofile/.test(hrefOf(a)) && a !== person);
    if (starter) starter.removeAttribute('style');
    const unread = links.find(a => hasIcon(a, 'newest_reply'));
    const replies = cellUnder(row, 'Replies');
    return {
      title,
      starter,
      person,
      unread,
      tag: textBefore(titleCell, title).replace(/[\s:]+$/, ''),
      forum: links.find(a => /viewforum\.php\?f=/.test(hrefOf(a))),
      latest: links.find(a => hasIcon(a, 'latest_reply')),
      pages: links.filter(a => /[?&]start=\d+/.test(hrefOf(a)) && labelOf(a)),
      replies: replies && clean(replies.textContent),
      last: lastAuthor && textBefore(lastCell, lastAuthor, lastCell.contains(starter) ? starter : null),
      attachment: !!row.querySelector('img[src*="icon_clip"]'),
      locked: !!row.querySelector('img[src*="folder_lock"], img[alt*="locked"]'),
      isNew: !!unread || !!row.querySelector('img[src*="folder_new"], img[src*="folder_hot_new"], img[src*="folder_lock_new"]')
    };
  }

  /** Finds the cell below a column title. A title can span several columns. */
  function cellUnder(row, label) {
    const hasLabel = cell => clean(cell.textContent) === label;
    const header = [...row.closest('table').rows].find(other => [...other.cells].some(hasLabel));
    if (!header) return null;
    const cells = [...header.cells];
    const column = cells.slice(0, cells.findIndex(hasLabel)).reduce((sum, cell) => sum + cell.colSpan, 0);
    return row.cells[column];
  }

  function readDesktopIndex() {
    const cards = [];
    document.querySelectorAll('table.forumline tr').forEach(row => {
      const category = row.querySelector(':scope > td a.cattitle[href*="index.php?c="]');
      const forum = row.querySelector(':scope > td a.forumlink');
      if (category) {
        const name = el('div', 'pgfm-category');
        name.append(category);
        cards.push(name);
      } else if (forum) {
        cards.push(attempt('forum card', () => readDesktopForumRow(row, forum)) || rawCard(row));
      }
    });
    if (!cards.length) return null;
    const shortcuts = el('nav', 'pgfm-crumbs');
    shortcuts.append(...document.querySelectorAll('td > a.gensmall[href*="search_id="]'));
    const actions = el('div', 'pgfm-actions');
    actions.append(...readMarkReadLinks());
    return [shortcuts, ...cards, actions];
  }

  /** Search results are a topic list or posts: a title row followed by author, text and link rows. */
  function readDesktopSearchResults() {
    const table = document.querySelector('table.forumline a.topictitle').closest('table.forumline');
    const isTitle = row => !!row.querySelector(':scope > .catHead a.topictitle');
    const rows = [...table.rows];
    const cards = rows.some(isTitle)
      ? rows.filter(isTitle).map(row => {
        const next = rows.slice(rows.indexOf(row) + 1);
        const end = next.findIndex(other => isTitle(other) || other.querySelector(':scope > .catBottom'));
        const group = [row, ...(end < 0 ? next : next.slice(0, end))];
        return attempt('search result', () => readDesktopResult(group)) || rawCard(row);
      })
      : readDesktopTopicCards();
    const title = document.querySelector('.maintitle');
    pager = buildPager();
    const markRead = foldMarkRead();
    return [...(title ? [el('h1', 'pgfm-heading', clean(title.textContent))] : []), ...cards, ...drawDesktopPager(), ...(markRead ? [markRead] : [])];
  }

  function readDesktopResult(rows) {
    const links = rows.flatMap(linksIn);
    const text = rows.find(row => row.querySelector('.postbody'));
    const title = links.find(a => TOPIC_LINK.test(hrefOf(a)));
    const card = el('div');
    const info = rows.slice(0, 2).map(row => clean(row.textContent)).join(' ');
    const goToPost = links.find(a => /^goto post$/i.test(labelOf(a)));
    drawResultCard(card, {
      title,
      person: links.find(a => /mode=viewprofile/.test(hrefOf(a))),
      forum: links.find(a => /viewforum\.php/.test(hrefOf(a))),
      date: postedDate(info),
      content: text ? [...text.cells].flatMap(cell => [...cell.childNodes]) : [],
      buttons: goToPost ? [toButton(goToPost, 'Go to post')] : []
    });
    return card;
  }

  function readDesktopForumRow(row, title) {
    const links = linksIn(row);
    const lastCell = row.cells[row.cells.length - 1];
    const lastLinks = linksIn(lastCell);
    const person = lastLinks.find(a => /mode=viewprofile/.test(hrefOf(a)));
    const card = el('div');
    drawForumCard(card, {
      title,
      person,
      last: person ? textBefore(lastCell, person) : clean(lastCell.textContent),
      latest: lastLinks.find(a => hasIcon(a, 'latest_reply')),
      best: links.filter(a => /alltopics\.php\?mode=/.test(hrefOf(a))),
      subforums: links.filter(a => a !== title && /viewforum\.php\?f=/.test(hrefOf(a)) && labelOf(a)),
      isNew: !!row.querySelector('img[src*="folder_new"], img[src*="folders_new"]')
    });
    return card;
  }

  function drawDesktopHeading(title) {
    const row = title.closest('td');
    return drawHeading(title, linksIn(row).filter(a => /search_id=/.test(hrefOf(a))));
  }

  /** The rows with breadcrumbs and posting buttons above and below the list. */
  function readDesktopToolbars() {
    return [...document.querySelectorAll('table')]
      .filter(table => !table.matches('.mainmenu') && !table.querySelector('table')
        && table.querySelector('a.nav[href*="index.php"]') && table.querySelector('a[href*="posting.php"]'))
      .map(buildToolbar);
  }

  function readMarkReadLinks() {
    return [...document.querySelectorAll('a[href*="mark=forums"], a[href*="mark=topics"]')]
      .filter(a => labelOf(a) && !a.closest('#nav, table.mainmenu'))
      .slice(0, 1)
      .map(a => toButton(a));
  }

  function drawDesktopPager() {
    if (!pager) return [];
    if (!pager.input) return [pager.nav];
    const jump = el('div', 'pgfm-jump');
    const inputs = [...pager.list.querySelectorAll('input')];
    inputs.forEach(keepInForm);
    jump.append(...inputs);
    return [pager.nav, jump];
  }

  /** The form itself stays in the hidden original page. */
  function keepInForm(input) {
    const form = input.form;
    if (!form) return;
    if (!form.id) form.id = 'pgfm-page-form';
    input.setAttribute('form', form.id);
  }

  /** A row that could not be read keeps its original content. */
  function rawCard(row) {
    return contentOf(row, 'pgfm-card');
  }

  /** Search results come as posts (heading row + text) or as a plain topic list. */
  function buildSearchResults() {
    document.querySelectorAll('body > p').forEach(row => {
      if (!row.querySelector('.topictitle')) return;
      const content = nodesUntilRule(row);
      attempt('search result', () => buildResultCard(row, content));
    });
    const topics = [...document.querySelectorAll('body > span.maintitle')].filter(row => row.querySelector('a.topictitle'));
    if (topics.length) {
      topics.forEach(collectMarkers);
      buildTopicCards(topics);
      document.querySelectorAll('body > br').forEach(hide);
    }
    pager = buildPager();
    const cards = document.querySelectorAll('.pgfm-card');
    if (cards.length) placePager(cards[cards.length - 1]);

    foldMarkRead();
  }

  function foldMarkRead() {
    const markRead = document.querySelector('form[action*="mark_read"]');
    const block = markRead && markRead.closest('span.nav');
    if (!block) return null;
    const details = el('details', 'pgfm-more');
    block.before(details);
    details.append(el('summary', null, 'Mark this page as read'), block);
    return details;
  }

  /** Bullets and icons stand in front of a result line; they belong to its card. */
  function collectMarkers(row) {
    while (row.previousSibling && !['BR', 'HR', 'P'].includes(row.previousSibling.nodeName)) {
      row.prepend(row.previousSibling);
    }
  }

  /** Search results are separated by horizontal rules. */
  function nodesUntilRule(row) {
    const nodes = [];
    for (let node = row.nextSibling; node && node.nodeName !== 'HR'; node = node.nextSibling) {
      if (node.nodeType === Node.ELEMENT_NODE && node.querySelector('.topictitle')) break;
      nodes.push(node);
    }
    return nodes;
  }

  function buildResultCard(row, content) {
    const links = linksIn(row);
    const title = links.find(a => TOPIC_LINK.test(hrefOf(a)));
    if (!title) return;
    const person = links.find(a => /mode=viewprofile/.test(hrefOf(a)));
    const forum = links.find(a => /viewforum\.php/.test(hrefOf(a)));
    const date = postedDate(clean(row.textContent));
    const buttons = links.filter(a => ![title, person, forum].includes(a)).map(a => toButton(a));
    drawResultCard(row, { title, person, forum, date, content, buttons });
  }

  function postedDate(text) {
    const posted = text.match(new RegExp(`Posted:\\s*(${DATE}|.+?UTC)`, 'i'));
    return posted && posted[1];
  }

  function drawResultCard(host, { title, person, forum, date, content, buttons }) {
    const facts = el('div', 'pgfm-meta');
    facts.append(...[person, forum].filter(Boolean));
    if (date) facts.append(el('span', null, date));
    title.classList.add('pgfm-title');
    const foot = el('div', 'pgfm-post-foot');
    foot.append(...buttons);
    const body = el('div', 'pgfm-body');
    body.append(...content);
    replaceContent(host, title, facts, body, foot);
    host.classList.add('pgfm-card', 'pgfm-post');
  }

  // ---------- writing posts and private messages ----------

  /** The editor is one table. Its header rows split it into message, attachment and poll. */
  function buildEditorPage() {
    const message = document.querySelector(MESSAGE_FIELD);
    const form = message.form;
    const table = message.closest('table.forumline');
    const [main, ...extras] = readSections(table);
    const notices = [...form.querySelectorAll('table.forumline')].filter(other => other !== table && !table.contains(other));

    const editor = el('div', 'pgfm-card pgfm-editor');
    const options = [];
    main.rows.forEach(row => {
      if (row.contains(message)) editor.append(buildMessageField(row, message));
      else if (row.querySelector('input[name^="disable_"]')) options.push(buildOptions(row));
      else if (!row.querySelector('input[name="post"]')) editor.append(buildField(row));
    });
    // Preview comes first: the Enter key in a text field triggers the first button of a form.
    const submit = el('div', 'pgfm-submit');
    submit.append(...form.querySelectorAll('input[type="submit"][name="preview"], input[type="submit"][name="post"]'));
    editor.append(submit);

    const layout = [
      ...notices.map(buildNotice),
      editor,
      ...options,
      ...extras.map(section => buildFold(section.title, section.rows
        .filter(row => !row.querySelector('input[name="sid"]'))
        .map(row => row.cells.length > 1 ? buildField(row) : contentOf(row, 'pgfm-hint'))))
    ];
    const crumbs = el('nav', 'pgfm-crumbs');
    crumbs.append(...linksIn(form).filter(a => a.matches('.nav')));
    crumbs.querySelectorAll('a[href^="index.php"]').forEach(a => toShortLink(a, 'Forums'));
    [...form.children].forEach(hide);
    form.prepend(...layout);
    form.before(el('h1', 'pgfm-heading', main.title), crumbs);
    hideForumJump();
    foldScamWarning();
    document.querySelectorAll('iframe[src*="mode=topicreview"]').forEach(styleTopicReview);
  }

  function readSections(table) {
    const sections = [];
    [...table.rows].forEach(row => {
      const header = row.querySelector(':scope > th');
      if (header) sections.push({ title: clean(header.textContent), rows: [] });
      else if (sections.length) sections[sections.length - 1].rows.push(row);
    });
    if (!sections.length) throw new Error('editor header not found');
    return sections;
  }

  function contentOf(row, className) {
    const box = el('div', className);
    [...row.cells].forEach(cell => box.append(...cell.childNodes));
    return box;
  }

  /** A row with a label cell and an input cell becomes a label above its input. */
  function buildField(row) {
    const [name, ...cells] = row.cells;
    const field = el('div', 'pgfm-field');
    if (!cells.length || name.querySelector('a, img, input, select, textarea')) {
      field.append(contentOf(row));
      return field;
    }
    const control = el('div', 'pgfm-control');
    cells.forEach(cell => control.append(...cell.childNodes));
    collapseSpaces(control);
    field.append(labelFor(control.querySelector('input:not([type="hidden"]), select, textarea'), clean(name.textContent)), control);
    return field;
  }

  /** Non-breaking spaces between buttons would show up as gaps. */
  function collapseSpaces(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      if (!clean(walker.currentNode.data)) walker.currentNode.data = ' ';
    }
  }

  function labelFor(input, text) {
    const label = el('label', 'pgfm-label', text);
    if (input) {
      if (!input.id) input.id = 'pgfm-' + input.name;
      label.htmlFor = input.id;
    }
    return label;
  }

  function buildMessageField(row, message) {
    const field = el('div', 'pgfm-field');
    const tools = el('div', 'pgfm-tools');
    const panel = buildFormatPanel(row);
    const more = el('button', 'pgfm-btn', 'More');
    more.type = 'button';
    more.setAttribute('aria-expanded', 'false');
    more.addEventListener('click', () => {
      panel.hidden = !panel.hidden;
      more.setAttribute('aria-expanded', String(!panel.hidden));
    });
    tools.append(...row.querySelectorAll('input[type="button"][name^="addbbcode"]'), more);
    field.append(labelFor(message, 'Message'), tools, panel, message);
    return field;
  }

  /** Smilies, colour and size: useful, but not needed for every post. */
  function buildFormatPanel(row) {
    const panel = el('div', 'pgfm-format');
    panel.hidden = true;
    const smilies = el('div', 'pgfm-smilies');
    smilies.append(...row.querySelectorAll('a[href^="javascript:emoticon"]'));
    panel.append(smilies);
    const names = { addbbcode18: 'Font colour', addbbcode20: 'Font size' };
    row.querySelectorAll('select[name^="addbbcode"]').forEach(select => {
      const box = el('div');
      box.append(labelFor(select, names[select.name] || 'Format'), select);
      panel.append(box);
    });
    const closeTags = row.querySelector('a[href*="bbstyle(-1)"]');
    if (closeTags) panel.append(toButton(closeTags, 'Close open tags'));
    const hint = [...row.querySelectorAll('font')].find(node => clean(node.textContent));
    if (hint) {
      hint.removeAttribute('color');
      hint.classList.add('pgfm-hint');
      panel.append(hint);
    }
    return panel;
  }

  function buildOptions(row) {
    const checks = [...row.querySelectorAll('input[type="checkbox"]')].map(input => {
      const label = el('label', 'pgfm-option');
      label.append(input, el('span', null, clean(input.closest('tr').textContent)));
      return label;
    });
    const status = el('div', 'pgfm-hint');
    status.append(...[...row.cells[0].childNodes].slice(1));
    const fold = buildFold('Options', [...checks, status]);
    // Editing offers "delete this post" here. That must not be hidden.
    if (fold.querySelector('input[name="delete"]')) fold.open = true;
    return fold;
  }

  /** Collapsed section. It starts open if the forum already filled something in. */
  function buildFold(title, content) {
    const fold = el('details', 'pgfm-card pgfm-fold');
    const body = el('div', 'pgfm-fold-body');
    body.append(...content);
    fold.append(el('summary', null, title), body);
    fold.open = /^Posted/.test(title)
      || [...body.querySelectorAll('input[type="text"], textarea')].some(input => input.value.trim());
    return fold;
  }

  /** Preview or error message above the editor. */
  function buildNotice(table) {
    const card = el('section', 'pgfm-card');
    const header = table.querySelector('th');
    if (header) card.append(el('h2', 'pgfm-card-title', clean(header.textContent)));
    [...table.rows]
      .filter(row => !row.querySelector(':scope > th, :scope > .spaceRow') && (row.querySelector('.postbody') || !row.querySelector('.postdetails')))
      .forEach(row => card.append(contentOf(row, 'pgfm-body')));
    return card;
  }

  /** The earlier posts sit in a frame of their own. It has the same origin, so it can be styled too. */
  function styleTopicReview(frame) {
    const apply = () => attempt('topic review', () => {
      const inner = frame.contentDocument;
      if (!inner || !inner.querySelector('.postbody') || inner.documentElement.classList.contains('pgfm')) return;
      addStyles(inner);
      repairVideos(inner);
      inner.documentElement.classList.add('pgfm', 'pgfm-light', 'pgfm-page-review');
      inner.querySelectorAll('hr').forEach(hide);
      inner.querySelectorAll('.postdetails').forEach(details => {
        const last = details.lastChild;
        if (last && last.nodeType === Node.TEXT_NODE) last.data = last.data.replace(/\s*Post subject:\s*$/, '');
      });
      inner.querySelectorAll('tr').forEach(row => {
        if (row.querySelector(':scope > th, :scope > .spaceRow')) hide(row);
      });
    });
    frame.addEventListener('load', apply);
    apply();
  }

  // ---------- reading private messages ----------

  function buildMessageListPage() {
    const form = document.forms.privmsg_list;
    const table = form.querySelector('table.forumline');
    const rows = [...table.rows].filter(row => row.querySelector('a[href*="mode=read"]'));
    const list = el('div');
    list.append(...rows.map(buildMessageCard));
    if (!rows.length) list.append(contentOf(table.rows[1], 'pgfm-card'));

    pager = buildPager();
    const create = el('div', 'pgfm-actions');
    const newMessage = linksIn(form).find(a => /mode=post$/.test(hrefOf(a)));
    if (newMessage) create.append(toButton(newMessage, 'New message'));

    const marks = el('div', 'pgfm-actions');
    marks.append(...linksIn(form).filter(a => /select_switch/.test(hrefOf(a))).map(a => toButton(a)),
      ...form.querySelectorAll('input[name="save"], input[name="delete"], input[name="deleteall"]'));
    const period = form.querySelector('select[name="msgdays"]');
    const filter = el('div', 'pgfm-filter');
    if (period) filter.append(labelFor(period, 'Show messages from'), period, form.querySelector('input[name="submit_msgdays"]'));

    const quota = [...root.querySelectorAll('table .gensmall')]
      .map(node => clean(node.textContent)).find(text => /box is \d+% full/.test(text) && !/Attachbox/.test(text));
    const folders = buildFolderTabs();
    [...form.children].forEach(hide);
    form.prepend(create, list, ...(rows.length ? [marks] : []), filter);
    form.before(el('h1', 'pgfm-heading', 'Private messages'), folders);
    if (quota) filter.after(el('div', 'pgfm-meta', quota));
    if (pager) list.after(pager.nav);
    hideForumJump();
    foldScamWarning();
  }

  function buildMessageCard(row) {
    const card = el('div', 'pgfm-card pgfm-mail');
    const title = linksIn(row).find(a => /mode=read/.test(hrefOf(a)));
    title.classList.add('pgfm-title');
    const facts = el('div', 'pgfm-meta');
    const name = row.querySelector('.name');
    const person = name && (name.querySelector('a') || name);
    const date = [...row.querySelectorAll('.postdetails')].find(node => clean(node.textContent));
    if (person) facts.append(person);
    if (date) facts.append(date);
    const text = el('div', 'pgfm-mail-text');
    text.append(title, facts);
    card.append(text);
    const mark = row.querySelector('input[type="checkbox"]');
    if (mark) {
      const label = el('label', 'pgfm-mark');
      mark.setAttribute('aria-label', 'Mark ' + labelOf(title));
      label.append(mark);
      card.append(label);
    }
    if (row.querySelector('img[src*="folder_new"]')) card.classList.add('pgfm-new');
    return card;
  }

  /** Inbox, Sentbox, Outbox and Savebox. The folder that is open has no link in the list view. */
  function buildFolderTabs() {
    const tabs = el('nav', 'pgfm-tabs');
    tabs.setAttribute('aria-label', 'Folders');
    const icon = root.querySelector('table img[src*="msg_inbox"]');
    if (!icon) return tabs;
    const source = icon.closest('table');
    const folder = new URLSearchParams(location.search).get('folder');
    source.querySelectorAll('.cattitle').forEach(cell => {
      const tab = cell.querySelector('a') || el('span', null, clean(cell.textContent));
      if (tab.tagName !== 'A' || hrefOf(tab).endsWith('folder=' + folder)) tab.setAttribute('aria-current', 'page');
      tabs.append(tab);
    });
    hide(topLevel(source));
    return tabs;
  }

  function buildMessagePage() {
    const body = document.querySelector('form table.forumline .postbody');
    const form = body.closest('form');
    const table = body.closest('table.forumline');
    const facts = {};
    const content = el('div', 'pgfm-body');
    const foot = el('div', 'pgfm-post-foot');
    const actions = el('div', 'pgfm-actions');
    const reply = linksIn(form).find(a => /mode=reply/.test(hrefOf(a)));
    const quote = linksIn(table).find(a => /mode=quote/.test(hrefOf(a)));
    if (reply) actions.append(toButton(reply, 'Reply'));
    if (quote) foot.append(toButton(quote, 'Quote'));

    [...table.rows].forEach(row => {
      const name = clean(row.cells[0].textContent).match(/^(From|To|Posted|Subject):$/);
      if (name) facts[name[1]] = clean(row.cells[1].textContent);
      else if (row.querySelector('input[name="mark[]"]')) actions.append(...row.querySelectorAll('input[type="submit"]'));
      else if (row.querySelector('img[src*="lang_english/icon_"]')) {
        foot.append(...linksIn(row).filter(a => a.querySelector('img')).map(a => toButton(a, profileLabel(a))));
      } else if (!row.querySelector(':scope > th')) content.append(...contentOf(row).childNodes);
    });

    const head = el('div', 'pgfm-post-head');
    head.append(el('span', 'pgfm-author', facts.From || ''), el('span', 'pgfm-date', facts.Posted || ''));
    const card = el('div', 'pgfm-card pgfm-post');
    card.append(head, el('div', 'pgfm-meta', facts.To ? 'To ' + facts.To : ''), content, foot);

    const folders = buildFolderTabs();
    [...form.children].forEach(hide);
    form.prepend(card, actions);
    form.before(folders, el('h1', 'pgfm-heading', facts.Subject || pageTitle()));
    hideForumJump();
    foldScamWarning();
  }

  /** The icons of the forum profile and the pilot profile have the same description. */
  /** The profile has a table with the forum data, followed by tables with the pilot data from Leonardo. */
  function buildProfilePage() {
    const table = document.querySelector('td.catRight').closest('table.forumline');
    const blocks = [...table.parentElement.children];
    const pilotTables = blocks.slice(blocks.indexOf(table) + 1).filter(block => block.matches('table.genmed'));
    const rows = [...table.querySelectorAll('tr')].filter(row => row.cells.length === 2 && /:$/.test(clean(row.cells[0].textContent)));
    const contactLists = linksIn(table).filter(a => /contact\.php/.test(hrefOf(a)));

    const actions = el('div', 'pgfm-actions');
    actions.append(...[...rows, ...pilotTables].flatMap(readProfileActions));
    actions.prepend(...actions.querySelectorAll('a[href*="privmsg.php"]'));
    const facts = drawFacts(rows.map(row => [row.cells[0], row.cells[1]]));

    const card = el('div', 'pgfm-card');
    card.append(drawProfileHead(table), actions, ...facts);
    const cards = [card, ...pilotTables.flatMap(buildPilotCards)];
    if (contactLists.length) {
      const buttons = el('div', 'pgfm-actions');
      buttons.append(...contactLists.map(a => toButton(a)));
      cards.push(buildFold('Buddy and ignore lists', [buttons]));
    }
    table.before(...cards);
    [blocks[blocks.indexOf(table) - 1], table, ...pilotTables].forEach(hide);
    hideForumJump();
  }

  function drawProfileHead(table) {
    const cell = table.querySelector('td.catLeft').closest('tr').nextElementSibling.cells[0]; // picture and donor note
    const name = clean(table.querySelector('th').textContent).replace(/^.*? :: /, '');
    const head = el('div', 'pgfm-profile-head');
    const title = el('div');
    title.append(el('h1', 'pgfm-heading', name), ...cell.querySelectorAll('.postdetails'));
    head.append(...cell.querySelectorAll('img'), title);
    return head;
  }

  /** Links that only have a picture or belong to the number of posts become buttons. */
  function readProfileActions(source) {
    const names = [
      [/privmsg\.php\?mode=post/, 'Send message'],
      [/search_author=/, 'All posts'],
      [/search_id=egobest/, 'Best posts'],
      [/op=pilot_profile_stats/, 'Flight stats'],
      [/op=list_flights/, 'Flights']
    ];
    return linksIn(source).flatMap(a => {
      const known = names.find(entry => entry[0].test(hrefOf(a)));
      const icon = a.querySelector('img');
      return known || (icon && icon.alt && !labelOf(a)) ? [toButton(a, known && known[1])] : [];
    });
  }

  /** A title row starts a section. Below it, label cells are blue and the value follows in the next cell. */
  function buildPilotCards(table) {
    const sections = [];
    [...table.rows].forEach(row => {
      if (row.querySelector(':scope > td[bgcolor="006699"]')) {
        sections.push({ title: clean(row.textContent).replace(/\s*\(.*\)$/, ''), facts: [] });
      } else if (sections.length) {
        const { facts } = sections[sections.length - 1];
        row.querySelectorAll(':scope > td[bgcolor="#E9EDF5"]').forEach(label => facts.push([label, label.nextElementSibling]));
        const photo = row.querySelector('a[href*="PilotPhoto"]');
        if (photo) facts.unshift([el('span', null, 'Photo'), photo.parentElement, photo]); // not between the names
      }
    });
    return sections.flatMap(({ title, facts }) => {
      const list = drawFacts(facts);
      if (!list.length) return [];
      const card = el('section', 'pgfm-card');
      card.append(el('h2', 'pgfm-card-title', title), ...list);
      return [card];
    });
  }

  /** Labels with their values, without the empty ones. Returns an empty list if nothing is left. */
  function drawFacts(facts) {
    const list = el('dl', 'pgfm-facts');
    facts.forEach(([label, cell, only]) => {
      if (!cell) return;
      const value = el('dd');
      value.append(...(only ? [only] : cell.childNodes));
      value.querySelectorAll('table.bodyline').forEach(hide); // the bar of the upload quota
      value.querySelectorAll('span').forEach(part => {
        if (clean(part.textContent) === '-') hide(part); // stood between two links
      });
      const isEmpty = /^(n\/a)?$/i.test(clean(value.textContent)) && !value.querySelector('a > img');
      if (isEmpty) cell.append(...value.childNodes);
      else list.append(el('dt', null, clean(label.textContent).replace(/:$/, '')), value);
    });
    return list.childElementCount ? [list] : [];
  }

  // ---------- settings, search and pilot profile forms ----------

  /** The table with the fields of a form. An error message sits in a table of its own above it. */
  function findFormTable() {
    return [...document.querySelectorAll('form table.forumline')]
      .find(table => table.querySelector('th') && table.querySelector('input[type="submit"]'));
  }

  function buildFormPage() {
    const table = findFormTable();
    const form = table.closest('form');
    const notices = [...form.querySelectorAll('table.forumline')]
      .filter(other => other !== table && other.compareDocumentPosition(table) === Node.DOCUMENT_POSITION_FOLLOWING);
    const isRegistration = page === 'settings' && !form.querySelector('input[name="cur_password"]');
    const submit = drawSubmit(table.querySelectorAll('input[type="submit"], input[type="reset"]'));
    const cards = readSections(table).map(section => drawFormCard(section.title, section.rows.flatMap(readFormRow)));
    const title = page === 'searchform' ? 'Search' : isRegistration ? 'Register' : 'Edit your profile';

    const crumbs = el('nav', 'pgfm-crumbs');
    crumbs.append(...linksIn(form).filter(a => a.matches('.nav[href^="index.php"]')).slice(0, 1).map(a => toShortLink(a, 'Forums')));
    const layout = [...notices.map(buildNotice), ...cards.filter(Boolean), submit];
    [...form.children].forEach(hide); // hidden fields stay in here and are still sent
    form.prepend(el('h1', 'pgfm-heading', title), crumbs, ...layout);
    hideForumJump();
  }

  function drawFormCard(title, fields) {
    if (!fields.length) return null;
    const card = el('section', 'pgfm-card pgfm-form');
    card.append(el('h2', 'pgfm-card-title', title), ...fields);
    return card;
  }

  /** The first button also answers to the Enter key, so the order stays as it is. */
  function drawSubmit(buttons) {
    const box = el('div', 'pgfm-submit pgfm-submit-form');
    box.append(...buttons);
    return box;
  }

  /** Label cells have the class row1. The cells up to the next one belong to them. */
  function readFormRow(row) {
    if (row.cells.length === 1) return hasContent(row) ? [drawNote(row)] : [];
    const pairs = [];
    [...row.cells].forEach(cell => {
      if (cell.matches('.row1') || !pairs.length) pairs.push([cell]);
      else pairs[pairs.length - 1].push(cell);
    });
    return pairs.filter(pair => pair.some(hasContent)).map(([name, ...cells]) => drawFormField(name, cells));
  }

  function hasContent(node) {
    return !!clean(node.textContent) || !!node.querySelector('input:not([type="hidden"]), select, textarea, img[src*="avatar"]');
  }

  function drawNote(row) {
    const box = el('div', 'pgfm-field');
    const cells = [...row.querySelectorAll('td')].filter(cell => !cell.querySelector('td') && hasContent(cell));
    cells.forEach(cell => {
      const part = el('div', cell.querySelector('input, img') ? 'pgfm-control' : 'pgfm-hint');
      part.append(...cell.childNodes);
      labelChoices(part);
      box.append(part);
    });
    return box;
  }

  function drawFormField(name, cells) {
    const hint = el('div', 'pgfm-hint');
    [...name.querySelectorAll('.gensmall')]
      .filter(part => !part.parentElement.closest('.gensmall'))
      .forEach(part => hint.append(...part.childNodes));
    const first = [...hint.childNodes].find(node => node.nodeType !== Node.TEXT_NODE || clean(node.data));
    if (first && first.nodeName === 'BR') hide(first);
    const control = el('div', 'pgfm-control');
    cells.forEach(cell => control.append(...cell.childNodes));
    return drawControl(clean(name.textContent), control, hint);
  }

  /** A label above its field. Several choices form a group with that label. */
  function drawControl(text, control, hint) {
    const field = el('div', 'pgfm-field');
    labelChoices(control);
    collapseSpaces(control);
    const input = control.querySelector('input:not([type="hidden"], [type="radio"], [type="checkbox"]), select, textarea');
    field.append(labelFor(input, text));
    if (!input) {
      field.setAttribute('role', 'group');
      field.setAttribute('aria-label', text);
      field.firstChild.replaceWith(el('div', 'pgfm-label', text));
    }
    if (hint && clean(hint.textContent)) field.append(hint);
    field.append(control);
    return field;
  }

  /** The text next to a radio button or checkbox becomes its label, so it can be tapped too. */
  function labelChoices(box) {
    const choices = 'input:is([type="radio"], [type="checkbox"])';
    box.querySelectorAll(`:is(span, p):has(${choices})`).forEach(wrapper => wrapper.replaceWith(...wrapper.childNodes));
    box.querySelectorAll(choices).forEach(input => {
      const own = input.closest('label');
      if (own) {
        own.classList.add('pgfm-option');
        return;
      }
      const text = [];
      for (let node = input.nextSibling; node && !isFieldOrBreak(node); node = node.nextSibling) text.push(node);
      const before = input.previousSibling;
      const isAfter = text.some(node => clean(node.textContent));
      if (!isAfter && before && before.nodeType === Node.TEXT_NODE) text.unshift(before);
      const label = el('label', 'pgfm-option');
      input.before(label);
      const caption = el('span');
      caption.append(...text);
      label.append(input, caption);
    });
    box.querySelectorAll(':scope > br').forEach(hide);
  }

  function isFieldOrBreak(node) {
    return node.nodeType === Node.ELEMENT_NODE
      && (node.matches('br, input, select, textarea, label, table') || !!node.querySelector('input, select, textarea'));
  }

  /** The form of the flight database. It moves out of the frame, everything else there is hidden. */
  function buildPilotForm() {
    const form = document.forms.pilotProfile;
    const actions = el('div', 'pgfm-actions');
    actions.append(...linksIn(form)
      .filter(a => /^\/leonardo\/(tracks|pilot)\//.test(hrefOf(a)))
      .map(a => toButton(a)));
    const notices = readPilotNotices(form);
    const cards = [...form.querySelectorAll('div.infoHeader')].map(header => {
      const table = header.nextElementSibling;
      return drawFormCard(clean(header.textContent), table ? readPilotFields(table) : []);
    });
    if (!cards.some(Boolean)) throw new Error('pilot form not recognised');
    const submit = drawSubmit(form.querySelectorAll('input[type="submit"]'));
    [...form.children].forEach(hide);
    form.prepend(...cards.filter(Boolean), submit);

    const main = el('main');
    const others = [...document.body.children];
    main.append(el('h1', 'pgfm-heading', 'Edit pilot profile'), actions, ...notices, form);
    others.forEach(hide);
    document.body.append(main);
    root = main;
    useLightStyles();
    menuGroups.splice(0, menuGroups.length, ...forumMenu());
  }

  /** Messages such as "profile updated" stand above the form, next to the hidden calendar and dialogs. */
  function readPilotNotices(form) {
    const siblings = [...form.parentElement.childNodes];
    const text = siblings.slice(0, siblings.indexOf(form)).filter(node => {
      if (node.nodeType === Node.TEXT_NODE) return clean(node.data);
      return node.nodeType === Node.ELEMENT_NODE && !node.matches('script, style, link')
        && clean(node.textContent) && node.offsetHeight && getComputedStyle(node).visibility !== 'hidden';
    });
    if (!text.length) return [];
    const card = el('div', 'pgfm-card');
    card.append(...text);
    return [card];
  }

  /**
   * Label cells are blue and the next cell has the field. Cells for the photo stand apart,
   * to the right of unrelated fields, and the label of the upload is in the row above it.
   */
  function readPilotFields(table) {
    const fields = [];
    const photo = [];
    let uploadLabel = '';
    [...table.rows].forEach(row => {
      let name = null;
      [...row.cells].forEach(cell => {
        const isLabel = cell.matches('[bgcolor="#E9EDF5" i]');
        if (isLabel && cell.colSpan > 1) uploadLabel = clean(cell.textContent);
        if (isLabel) {
          name = cell;
          return;
        }
        if (hasContent(cell)) {
          const control = el('div', 'pgfm-control');
          const isPhoto = !!cell.querySelector('input[name^="PilotPhoto"]');
          const isUpload = isPhoto && !!cell.querySelector('input[type="file"]');
          const title = cell.querySelector('strong');
          const text = isUpload ? uploadLabel : isPhoto && title ? clean(title.textContent) : name ? clean(name.textContent) : '';
          if (isPhoto && !isUpload) hide(title);
          control.append(...cell.childNodes);
          (isPhoto ? photo : fields).push(drawPilotField(text, control));
        }
        name = null;
      });
    });
    return [...photo, ...fields];
  }

  function drawPilotField(text, control) {
    const field = drawControl(text, control);
    if (!text) hide(field.firstChild);
    linksIn(control).filter(a => a.matches('[onclick]')).forEach(a => {
      [a.previousSibling, a.nextSibling].forEach(node => {
        if (node && node.nodeType === Node.TEXT_NODE) node.data = clean(node.data.replace(/[[\]]/g, ''));
      });
      toButton(a);
    });
    const calendar = control.querySelector('a[href^="javascript:showCalendar"]');
    if (calendar) attempt('date picker', () => addDatePicker(field, calendar));
    return field;
  }

  /**
   * This date can only be picked in a small desktop calendar. The date picker of the phone fills the
   * same field in the same format. A date it cannot read stays visible above it until a new one is picked.
   */
  function addDatePicker(field, calendar) {
    const input = field.querySelector('input[readonly]');
    const parts = input.value.trim().match(/^(\d{1,2})\.(\d{1,2})\.(\d{2}|\d{4})$/);
    const picker = el('input');
    picker.type = 'date';
    picker.id = 'pgfm-date';
    if (parts) {
      const [day, month] = parts.slice(1).map(part => part.padStart(2, '0'));
      const shortYear = new Date().getFullYear() % 100;
      const year = parts[3].length === 4 ? parts[3] : (Number(parts[3]) > shortYear ? '19' : '20') + parts[3];
      picker.value = `${year}-${month}-${day}`;
    }
    picker.addEventListener('change', () => {
      input.value = picker.value.split('-').reverse().join('.');
    });
    input.after(picker);
    if (picker.value || !input.value.trim()) hide(input);
    else input.setAttribute('aria-label', 'Current value');
    hide(calendar);
    const label = field.querySelector('label.pgfm-label');
    label.htmlFor = picker.id;
    label.textContent = label.textContent.replace(/\s*\(.*\)$/, '');
  }

  /** The flight database has a menu of its own, so the way back into the forum is listed here. */
  function forumMenu() {
    const entries = [
      ['Forum index', '/index.php'],
      ['Private messages', '/privmsg.php?folder=inbox'],
      ['Your posts', '/search.php?search_id=egosearch'],
      ['Edit your profile', '/profile.php?mode=editprofile'],
      ['Leonardo', '/leonardo/']
    ];
    return [{ name: 'Forum', items: entries.map(([label, href]) => ({ key: href, label, href })) }];
  }

  // ---------- member list, who is online, favorites, contacts, FAQ ----------

  /** The heading of these pages. The breadcrumb row above the table is no longer needed then. */
  function drawPageTop(table, title) {
    const crumbs = el('nav', 'pgfm-crumbs');
    const home = linksIn(root).find(a => a.matches('.nav[href^="index.php"]'));
    if (home) {
      const row = home.closest('table') || home;
      crumbs.append(toShortLink(home, 'Forums'));
      if (!row.contains(table) && !row.querySelector('select')) hide(row);
    }
    return [el('h1', 'pgfm-heading', title), crumbs];
  }

  function buildMembersPage() {
    const table = [...document.querySelectorAll('table.forumline')].find(other => other.querySelector('a[href*="mode=viewprofile"]'));
    const form = table.closest('form');
    const sort = form.querySelector('select[name="mode"]');
    const sortRow = sort.closest('table');
    const filter = el('div', 'pgfm-card pgfm-filter');
    filter.append(labelFor(sort, 'Sort by'), sort, ...sortRow.querySelectorAll('select[name="order"], input[type="submit"]'));

    const cards = [...table.rows].map(row => attempt('member card', () => buildMemberCard(row))).filter(Boolean);
    pager = buildPager();
    table.before(...drawPageTop(table, 'Members'), filter, ...cards);
    hide(sortRow);
    hide(table);
    placePager(cards[cards.length - 1]);
    hideForumJump();
  }

  function buildMemberCard(row) {
    const [name, realName] = linksIn(row).filter(a => /mode=viewprofile/.test(hrefOf(a)) && labelOf(a));
    if (!name) return null;
    const textUnder = label => {
      const cell = cellUnder(row, label);
      return cell ? clean(cell.textContent) : '';
    };
    const posts = textUnder('Posts');
    const joined = textUnder('Joined');
    const facts = el('div', 'pgfm-meta');
    const fullName = realName ? labelOf(realName) : '';
    [
      /hidden to guests/.test(fullName) || fullName === labelOf(name) ? '' : fullName,
      textUnder('Location'),
      joined && 'Joined ' + joined,
      posts && posts + (posts === '1' ? ' post' : ' posts')
    ].filter(Boolean).forEach(text => facts.append(el('span', null, text)));

    const names = [
      [/privmsg\.php/, 'Message'],
      [/op=pilot_profile_stats|pilot_profile_stats/, 'Flight stats'],
      [/op=pilot_profile&|\/leonardo\/pilot\//, 'Pilot profile'],
      [/^mailto:|mode=email/, 'Email']
    ];
    const buttons = el('div', 'pgfm-post-foot');
    linksIn(row).forEach(a => {
      const known = names.find(entry => entry[0].test(hrefOf(a)));
      if (known) buttons.append(toButton(a, known[1]));
    });
    const website = cellUnder(row, 'Website');
    if (website) buttons.append(...linksIn(website).map(a => toButton(a, 'Website')));

    name.classList.add('pgfm-title');
    const card = el('div', 'pgfm-card pgfm-member');
    card.append(name, facts, buttons);
    return card;
  }

  /** A title row starts a group. Hundreds of guests would push everything else away, so they are folded. */
  function buildOnlinePage() {
    const table = document.querySelector('table.forumline');
    const cards = [];
    [...table.rows].forEach(row => {
      if (row.querySelector(':scope > td.catSides')) {
        const title = clean(row.textContent).replace(/^There (is|are) | online$/g, '');
        const card = /guest/i.test(title) ? buildFold(title, []) : el('section', 'pgfm-card');
        if (!card.matches('details')) card.append(el('h2', 'pgfm-card-title', title));
        cards.push(card);
      } else if (cards.length && row.cells.length >= 3) {
        const card = cards[cards.length - 1];
        (card.querySelector('.pgfm-fold-body') || card).append(drawVisitor(row));
      }
    });
    if (!cards.length) throw new Error('no groups found');
    table.before(...drawPageTop(table, 'Who is online'), ...cards);
    hide(table);
    hideForumJump();
  }

  function drawVisitor(row) {
    const [who, when, where] = row.cells;
    const entry = el('div', 'pgfm-visitor');
    const name = linksIn(who)[0] || el('span', null, clean(who.textContent));
    const time = clean(when.textContent);
    const clock = el('span', 'pgfm-date', (time.match(/\d+:\d\d(?: ?[ap]m)?(?: UTC)?$/i) || [time])[0]);
    clock.title = time;
    entry.append(name, clock, ...linksIn(where).slice(0, 1));
    return entry;
  }

  function buildFavoritesPage() {
    const table = document.querySelector('table.forumline');
    const cards = [...table.rows].filter(row => !row.querySelector('th') && hasContent(row)).map(row => {
      const title = linksIn(row).find(a => TOPIC_LINK.test(hrefOf(a)) && labelOf(a));
      const card = el('div', 'pgfm-card');
      if (!title) {
        card.append(contentOf(row, 'pgfm-body'));
        return card;
      }
      title.classList.add('pgfm-title');
      const facts = el('div', 'pgfm-meta');
      ['Replies', 'Views'].forEach(label => {
        const cell = cellUnder(row, label);
        if (cell && clean(cell.textContent)) facts.append(el('span', null, clean(cell.textContent) + ' ' + label.toLowerCase()));
      });
      const remove = cellUnder(row, 'Delete');
      const buttons = el('div', 'pgfm-post-foot');
      if (remove) buttons.append(...linksIn(remove).map(a => toButton(a, 'Remove')), ...remove.querySelectorAll('input'));
      card.append(title, facts, buttons);
      return card;
    });
    table.before(...drawPageTop(table, 'Edit favorites'), ...cards);
    hide(table);
    hideForumJump();
  }

  /** Buddies, ignored members and so on. The form for adding a member stays where it is. */
  function buildContactPage() {
    const table = document.querySelector('table.forumline');
    const tabs = [...table.querySelectorAll('td.bodyline a[href]')];
    if (!tabs.length) throw new Error('list names not found');
    const actions = el('div', 'pgfm-actions');
    const type = new URLSearchParams(location.search).get('type') || 'buddy';
    const row = tabs[0].closest('tr');
    tabs.forEach(a => {
      if (hrefOf(a).endsWith('type=' + type)) a.setAttribute('aria-current', 'page');
      actions.append(toButton(a));
    });
    hide(row);
    const header = table.querySelector('th');
    table.before(...drawPageTop(table, clean(header.textContent)), actions);
    hide(header.closest('tr'));

    const list = document.forms.user_list;
    if (list) attempt('contact list', () => buildContactList(list));
    hideForumJump();
  }

  function buildContactList(form) {
    const table = form.querySelector('table.forumline');
    const title = table.querySelector('.catHead');
    const rows = [...table.rows].filter(row => row.querySelector('input[type="checkbox"]'));
    const entries = rows.map(row => {
      const entry = el('div', 'pgfm-visitor pgfm-contact');
      const name = linksIn(row).find(a => /mode=viewprofile/.test(hrefOf(a)) && labelOf(a));
      const mark = el('label', 'pgfm-mark');
      const box = row.querySelector('input[type="checkbox"]');
      box.setAttribute('aria-label', 'Select ' + labelOf(name));
      mark.append(box);
      entry.append(name, mark);
      return entry;
    });
    const controls = [...table.rows].filter(row => row.querySelector('input[type="submit"]'))
      .map(row => contentOf(row, 'pgfm-contact-actions'));
    const box = el('div');
    if (title) box.append(el('h2', 'pgfm-card-title', clean(title.textContent)));
    box.append(...entries, ...controls);
    table.before(box);
    hide(table);
  }

  /** One fold per question. The list of questions at the top is no longer needed then. */
  function buildFaqPage() {
    const tables = [...document.querySelectorAll('table.forumline')];
    const index = tables.find(table => table.querySelector('th'));
    const layout = [];
    tables.filter(table => table !== index).forEach(table => {
      [...table.rows].forEach(row => {
        const category = row.querySelector(':scope > .catHead');
        if (category) layout.push(el('h2', 'pgfm-category', clean(category.textContent)));
        else if (row.querySelector('a[name]')) layout.push(buildQuestion(row));
      });
    });
    if (!layout.some(node => node.matches('details'))) throw new Error('no questions found');
    index.before(...drawPageTop(index, clean(index.querySelector('th').textContent)), ...layout);
    tables.forEach(hide);
    hideForumJump();
    window.addEventListener('hashchange', scrollToHash); // questions link to each other
  }

  /** Two tables with a row for every day since 2005, newest first. They start with the last 30 days. */
  function buildStatsPage() {
    const tables = [...document.querySelectorAll('table.txt1 table.txt1')];
    if (!tables.length) throw new Error('no statistics found');
    const outer = tables[0].parentElement.closest('table');
    const cards = tables.map(table => {
      const title = table.rows[0];
      const card = el('section', 'pgfm-card pgfm-stats');
      const graph = table.querySelector('img');
      const all = el('button', 'pgfm-btn', 'Show all days');
      all.type = 'button';
      all.addEventListener('click', () => {
        table.classList.remove('pgfm-recent');
        hide(all);
      });
      card.append(el('h2', 'pgfm-card-title', clean(title.textContent)));
      if (graph) {
        hide(graph.closest('tr'));
        card.append(graph);
      }
      hide(title);
      table.classList.add('pgfm-recent');
      card.append(table, all);
      return card;
    });
    outer.before(el('h1', 'pgfm-heading', 'Site stats'), ...cards);
    hide(outer);
  }

  function buildQuestion(row) {
    const anchor = row.querySelector('a[name]');
    const heading = anchor.parentElement;
    const fold = el('details', 'pgfm-card pgfm-fold');
    const summary = el('summary', null, clean(heading.textContent));
    summary.prepend(anchor);
    hide(heading);
    linksIn(row).filter(a => /^#top$/i.test(hrefOf(a))).forEach(hide);
    fold.append(summary, contentOf(row, 'pgfm-body pgfm-fold-body'));
    return fold;
  }

  function profileLabel(a) {
    if (/mode=viewprofile/.test(hrefOf(a))) return 'Profile';
    return /op=pilot_profile/.test(hrefOf(a)) ? 'Pilot profile' : '';
  }

  /** The forum list jumps as soon as it changes. The menu covers the same ground. */
  function hideForumJump() {
    const jump = document.forms.jumpbox || document.querySelector('select[onchange*="jumpbox"]');
    if (!jump) return;
    const block = topLevel(jump);
    // The form of the member list goes on to the end of the page and contains this field too.
    const isShared = !!block.querySelector('.pgfm-card');
    if (!isShared) hide(block);
    else hide(jump.matches('form') ? jump : jump.closest('table'));
  }

  /** The block of the page content that contains the node. */
  function topLevel(node) {
    return [...root.children].find(block => block.contains(node));
  }

  /** The admins' scam warning would fill half the screen. One line stays visible, a tap opens the rest. */
  function foldScamWarning() {
    root.querySelectorAll(':scope > br').forEach(hide);
    const warning = root.querySelector(':scope > div[style*="antiquewhite"]');
    if (!warning) return;
    const fold = el('details', 'pgfm-card pgfm-fold pgfm-warning');
    warning.before(fold);
    warning.removeAttribute('style');
    warning.classList.add('pgfm-fold-body');
    fold.append(el('summary', null, 'Warning: scam messages and fake logins'), warning);
  }

  // ---------- site navigation ----------

  function readLightMenu() {
    const root = document.querySelector('div.style3');
    if (!root) return [];
    const groups = [{ name: 'Forum', items: [] }];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.nodeType === Node.TEXT_NODE) {
        const name = clean(node.data).match(/(Forum|Best of PGF|Members|Other):$/);
        if (name && !node.parentElement.closest('a')) groups.push({ name: name[1], items: [] });
      } else if (node.tagName === 'A' && node.getAttribute('href')) {
        addMenuItem(groups, node);
      }
    }
    const logo = document.querySelector('body > table');
    if (logo) linksIn(logo).forEach(a => addMenuItem(groups, a));
    return groups.filter(group => group.items.length);
  }

  /** Members can choose a style: the default one has drop-down lists, subSilver has link tables. */
  function readFullMenu() {
    const groups = [...document.querySelectorAll('a.trigger')].map(trigger => {
      const list = trigger.parentElement.querySelector('ul');
      const group = { name: labelOf(trigger), items: [] };
      if (list) linksIn(list).forEach(a => addMenuItem([group], a));
      return group;
    });
    const account = { name: 'Account', items: [] };
    document.querySelectorAll('a[href*="login.php"], a[href*="mode=register"]').forEach(a => {
      if (/^(log ?in|log ?out.*|register)$/i.test(labelOf(a))) addMenuItem([account], a);
    });
    document.querySelectorAll('table.mainmenu').forEach(table => {
      const name = table.querySelector('.menuheader');
      const group = { name: name ? clean(name.textContent) : 'Forum', items: [] };
      linksIn(table).forEach(a => addMenuItem([account, group], a));
      groups.push(group);
    });
    return [account, ...groups].filter(group => group.items.length);
  }

  /** Links whose original label only makes sense next to its neighbours get a full name. */
  function addMenuItem(groups, a) {
    const href = hrefOf(a);
    const fullNames = [
      [/search_id=topposts.*return_chars=-1/, 'Top posts'],
      [/search_id=topposts.*return_chars=500/, 'Top posts (short)'],
      [/search_id=hotposts.*return_chars=-1/, 'Hot posts'],
      [/search_id=hotposts.*return_chars=500/, 'Hot posts (short)'],
      [/search_id=newposts&show_results=topics/, 'Topics with new posts'],
      [/search_id=alltopics/, 'View all topics+'],
      [/^favorites\.php/, 'Edit favorites'],
      [/^index\.php$/, 'Forum index'],
      [/posting\.php\?mode=newtopic/, 'Login problem?']
    ];
    const known = fullNames.find(entry => entry[0].test(href));
    const icon = a.querySelector('img');
    const label = known ? known[1] : labelOf(a) || (icon && icon.alt) || '';
    if (!label || href === '#') return;
    const target = new URL(a.href);
    // The light template links to a page of the flight database that is empty.
    if (target.searchParams.get('op') === 'reg_stats') target.search = '?name=stats';
    const key = target.pathname + target.search;
    if (groups.some(group => group.items.some(item => item.key === key))) return;
    groups[groups.length - 1].items.push({ key, label, href: target.href });
  }

  function buildHeader() {
    const bar = el('header', 'pgfm-header');
    const heading = document.querySelector('.pgfm-heading');
    bar.append(link('/index.php', 'PGF', 'pgfm-home'));
    bar.append(el('span', 'pgfm-header-title', heading ? clean(heading.textContent) : pageTitle()));
    if (pager) {
      const step = el('nav', 'pgfm-step');
      step.append(stepLink(pager.previous, '‹', 'Previous page'));
      if (pager.current) step.append(el('span', null, pager.current + ' / ' + pager.total));
      step.append(stepLink(pager.next, '›', 'Next page'));
      bar.append(step);
    }
    // Target of the "Top" links. The original is hidden with the old header, and browsers do not scroll to hidden targets.
    const top = el('a', 'pgfm-top');
    top.name = 'top';
    document.body.prepend(top, bar);
  }

  function pageTitle() {
    return clean(document.title.replace(/^Paragliding Forum\s*-\s*/, '').replace(/\s*-\s*new$/, ''));
  }

  function stepLink(href, symbol, name) {
    const node = href ? link(href, symbol) : el('span', 'pgfm-off', symbol);
    if (href) node.setAttribute('aria-label', name);
    else node.setAttribute('aria-hidden', 'true');
    return node;
  }

  function buildBottomBar() {
    const menu = buildMenu();
    const bar = el('nav', 'pgfm-bar');
    bar.setAttribute('aria-label', 'Main');
    const here = location.pathname.split('/').pop() + location.search;
    [
      ['/alltopics.php', 'All topics', 'M4 6h16M4 12h16M4 18h10'],
      ['/search.php?search_id=newposts&show_results=topics', 'New posts', 'M4 5h16v11H9l-5 4z'],
      ['/search.php', 'Search', 'M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14M16 16l5 5']
    ].forEach(([href, text, path]) => {
      const a = link(href, null);
      a.append(icon(path), el('span', null, text));
      if (here === href.slice(1)) a.setAttribute('aria-current', 'page');
      bar.append(a);
    });
    const button = el('button');
    button.type = 'button';
    button.append(icon('M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z'), el('span', null, 'Menu'));
    button.addEventListener('click', () => menu.showModal());
    bar.append(button);
    document.body.append(bar, menu);
  }

  function icon(path) {
    const space = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(space, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const shape = document.createElementNS(space, 'path');
    shape.setAttribute('d', path);
    svg.append(shape);
    return svg;
  }

  function buildMenu() {
    const dialog = el('dialog', 'pgfm-menu');
    dialog.setAttribute('aria-label', 'Menu');
    const close = el('button', 'pgfm-btn', 'Close');
    close.type = 'button';
    close.addEventListener('click', () => dialog.close());
    const sheet = el('div', 'pgfm-sheet');
    sheet.append(close);
    menuGroups.forEach(group => {
      const list = el('ul');
      group.items.forEach(item => {
        const entry = el('li');
        entry.append(link(item.href, item.label));
        list.append(entry);
      });
      sheet.append(el('h2', null, group.name), list);
    });
    if (isPhone()) {
      sheet.append(el('h2', null, 'PGF Mobile Settings'), buildKarmaSwitch(), el('p', 'pgfm-menu-version', 'Version ' + VERSION));
    }
    dialog.append(sheet);
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close(); // tap outside the sheet
    });
    return dialog;
  }

  /**
   * The forum opens a preview box half a second after the pointer reaches a member's name. A tap
   * triggers this too, and the box then shows up when you come back from the profile.
   */
  function stopMemberPreview() {
    document.addEventListener('mouseover', event => {
      if (event.target.closest('a.betterTip')) event.stopImmediatePropagation();
    }, true);
  }

  // ---------- karma totals ----------
  // Only the desktop templates contain them. The style cookie makes the forum send one to this
  // browser. It does not change the style saved in the account.

  function buildKarmaSwitch() {
    const input = el('input');
    input.type = 'checkbox';
    input.setAttribute('role', 'switch');
    input.checked = hasStyleCookie();
    input.addEventListener('change', () => {
      attempt('karma setting', () => saveKarmaTotals(input.checked));
      if (page === 'topic' && !hasUnsentText()) location.reload(); // other pages have no totals
    });
    const text = el('span', null, 'Show karma totals');
    text.append(el('small', null, 'In topics. Pages take longer to load.'));
    const label = el('label', 'pgfm-switch');
    label.append(input, text);
    return label;
  }

  function hasStyleCookie() {
    return document.cookie.split('; ').some(entry => entry.startsWith(STYLE_COOKIE + '='));
  }

  function hasUnsentText() {
    const message = document.querySelector(MESSAGE_FIELD);
    return !!message && message.value.trim() !== '';
  }

  function saveKarmaTotals(on) {
    writeStyleCookie(on ? 30 : 0);
    if (on) localStorage.setItem(KARMA_SETTING, 'on');
    else localStorage.removeItem(KARMA_SETTING);
  }

  /** The cookie ends after 30 days, so a phone without this script gets its usual pages back. */
  function renewKarmaTotals() {
    if (localStorage.getItem(KARMA_SETTING) === 'on') writeStyleCookie(30);
  }

  /** Same domain and path as the forum uses, so this also removes the cookie "Change Style" has set. */
  function writeStyleCookie(days) {
    const subSilver = 1; // only guests get the style named here, members the one of their account
    document.cookie = `${STYLE_COOKIE}=${subSilver}; domain=paraglidingforum.com; path=/; max-age=${days * 86400}; SameSite=Lax; Secure`;
  }

  /** The layout changed after loading, so jump to the linked post again. */
  function scrollToHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id || id === 'top') return;
    const target = document.getElementsByName(id)[0] || document.getElementsByName(id.replace(/^p/, ''))[0];
    if (!target) return;
    const fold = target.closest('details');
    if (fold) fold.open = true;
    target.scrollIntoView();
  }
})();
