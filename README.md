# shanzayc.github.io

My personal website: who I am, where I've worked, what I've built and how to reach me.

**Live site:** [shanzayc.github.io](https://shanzayc.github.io)

## What's on it

- **Experience:** my AI Data Analyst co-op at the Naval Engineering Test Establishment, TA work at Carleton and retail.
- **Projects:** [Hijab Match](https://github.com/shanzayc/hijab-match), [Ergonomic Posture Coach](https://github.com/shanzayc/ergonomic-posture-coach) and [StudyDeck](https://github.com/shanzayc/studydeck), with links to try them or read the code.
- **About:** a bit about me and what I do outside of school and work.
- **Toolbox:** languages, tools and certifications.
- **Contact:** email, LinkedIn, GitHub and my résumé.

## Built with

- Plain HTML, CSS and JavaScript, with no framework or build step
- Google Fonts: Fraunces, DM Sans and DM Mono
- Hosted on GitHub Pages

The layout works on both desktop and phone screens.

## Project structure

```
index.html      page content
style.css       colours, layout and responsive styles
script.js       mobile menu and active nav link
images/         project screenshots
profilephoto.jpg
resume.pdf
```

## Running it locally

There's nothing to install. Open `index.html` in a browser, or serve the folder so links behave like the live site:

```bash
python3 -m http.server 5500
```

Then go to `http://localhost:5500`.

## Updating

- **Text:** edit `index.html`.
- **Project screenshots:** replace the files in `images/` and keep the same names.
- **Résumé:** replace `resume.pdf`.
- **Styles:** after changing `style.css` or `script.js`, bump the `?v=` number where they're linked in `index.html` so browsers load the new version.

Pushing to `main` publishes the site, usually within a minute.

## Contact

- Email: [shanzayc@outlook.com](mailto:shanzayc@outlook.com)
- LinkedIn: [in/shanzaychaudhry](https://www.linkedin.com/in/shanzaychaudhry/)
