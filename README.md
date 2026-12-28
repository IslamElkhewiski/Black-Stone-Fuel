# Black Stone Fuel

Arabic / English calorie tracker for phone, iPad and computer.

## Publish on GitHub Pages
1. Create a repository and upload every file here, keeping the `icons` folder.
2. Settings > Pages > Deploy from a branch > `main` / root > Save.
3. Open the link GitHub shows.
   - iPhone / iPad: Safari > Share > Add to Home Screen.
   - Android / computer (Chrome, Edge): menu > Install app.

## What works outside Claude
Food lists, amounts, units, targets, plans, weekly and daily reports, PDF and backup.

**Not available on GitHub:** reading photos, web search and dish analysis. These run through Claude. To add them, call your own server (see the note below). Never put an API key in `index.html`.

Note: the AI calls are `sample(...)` in `index.html`; replace them with calls to your server.

## Data and accuracy
Data stays in this browser. Use Backup to move it between devices.
Calorie values are approximate; the product label is the reference. Not medical advice.
