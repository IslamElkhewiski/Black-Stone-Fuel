# Rules for any AI or developer changing this app
Every change, however small, must also:
1. Update "How to use" in `help.js`: the "What's new" card (Arabic and English) and any section the change affects.
2. Keep the same format: icon per item, short plain steps, numbers inside square boxes, AR (rtl) and EN (ltr).
3. Add one `HELP` row (button, icon, Arabic, English) for every new button; remove rows for removed buttons.
4. Bump the version together: `APP_VERSION`, `GUIDE_VERSION`, `sw.js` cache, `check.js`, `privacy.html`, `README.md`.
5. Versions are written 0.101, 0.102, 0.103… (never v44). Run `node check.js`. Do not deliver until it passes.

بالعربي: أي تعديل لازم معاه تحديث «طريقة الاستخدام» بنفس التنسيق، عربي وإنجليزي، وبالأيقونات.
