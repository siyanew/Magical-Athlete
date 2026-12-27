<p align="center">
  <img src="assets/magical-athlete-logo.gif" alt="Magical Athlete" width="360">
</p>

<p align="center">
  <a href="https://magicalathlete.siyanew.com"><strong>🎲 Try the live demo</strong></a>
</p>

A searchable card reference for **both games**: the first **Magical Athlete** and **Magical Athlete: Second Wind**.

- **Magical Athlete:** 36 racers
- **Second Wind:** 36 new racers and 13 twist cards
- Switch between the first game, Second Wind, or both together
- Search by card name or ability, with rule clarifications on the cards that need them
- 12 languages: English, فارسی, Deutsch, Français, Español, Italiano, Português, Nederlands, Polski, Čeština, Svenska and Suomi

## Screenshots

**Find a card in the first game**

![Magical Athlete card browser with the game switch, search and language selection](docs/screenshots/card-browser.png)

**Switch to Second Wind**

![Second Wind racers with the card type filter](docs/screenshots/second-wind.png)

**Browse the twist cards**

![Second Wind twist cards](docs/screenshots/twist-cards.png)

**Explore its abilities**

![Coach card popup with its ability and rule clarification](docs/screenshots/coach-popup.png)

## Card data

`cards.json` lists every card with its `edition` (`first` or `second-wind`) and `type` (`racer` or `twist`). Each `locales/<language>.json` holds the translated text. A locale card may also have `name` and `power` when a printed edition in that language has its own, and `"official": true` when the card text is copied from that edition. Without them the site shows the English name and labels the text as an unofficial translation.

## Development

Requires Node.js 18 or newer. No package installation is needed.

```sh
npm run dev
```

Open the local URL printed in the terminal. The server defaults to port 5173 and tries the next available port when occupied. Set `PORT` to use a specific port:

```sh
PORT=3000 npm run dev
```

## Validate and build

```sh
npm run check
npm run build
```

The build copies the website and its assets to `dist/`.


## Credits

Animated Magical Athlete logo by **Angela Kirkwood**.

## License and contributions

This project is **all rights reserved**, not open source. Independent reuse of Siyanew's original code and documentation requires prior written permission. See [LICENSE](LICENSE).

Card artwork, the animated logo, and other game content remain subject to their respective owners' rights; this repository grants no reuse permission for them. See [ASSET-NOTICE.md](ASSET-NOTICE.md).

Please propose improvements in this repository through issues and pull requests. See [CONTRIBUTING.md](CONTRIBUTING.md). This contribution policy does not remove rights provided by applicable law or GitHub's platform terms.
