# Rules for any AI or developer changing this app
Every change, however small, must also:
1. Update "How to use" in `help.js`: any section the change affects (Arabic and English). The guide describes only the current version: never add "What's new" or changelog cards.
2. Keep the same format: icon per item, short plain steps, numbers inside square boxes, AR (rtl) and EN (ltr).
3. Add one `HELP` row (button, icon, Arabic, English) for every new button; remove rows for removed buttons.
4. Bump the version together: `APP_VERSION`, `GUIDE_VERSION`, `sw.js` cache, `check.js`, `privacy.html`, `README.md`.
5. Versions are written 0.1.1, 0.1.2, 0.1.3… Run `node check.js`. Do not deliver until it passes.

بالعربي: أي تعديل لازم معاه تحديث «طريقة الاستخدام» بنفس التنسيق، عربي وإنجليزي، وبالأيقونات.
