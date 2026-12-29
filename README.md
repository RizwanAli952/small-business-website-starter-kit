# Small Business Website Starter Kit

A portable, dependency-free collection of three interactive website examples for small businesses. It adapts the demonstration workflows from Rizwan Ali's portfolio into a generic reusable learning project. It does not copy or connect to the live portfolio's administration, database, contacts, deployment or analytics.

## What's inside

- **Service enquiry:** choose a service and a preferred day/time; preview and copy an unsent enquiry.
- **Product catalogue:** filter fictional products by a configurable price threshold; preview and copy an unsent product question.
- **Cash counter:** adjust menu quantities, enter the cash received, and calculate sale total, amount received, remaining balance, and change.

The examples are intentionally small. Names, prices, menu items and inventory are fictitious. There is no real booking, payment, messaging, order submission, customer-data storage or authentication. This is not a production POS or accounting system.

## Run locally

Requirements: a modern browser and Python 3 (or any static HTTP server). No packages, account, API key or database are needed.

1. Download or clone the repository.
2. Open a terminal in this directory and run:
   ```sh
   python3 -m http.server 8080
   ```
3. Open `http://localhost:8080` in your browser.

The JavaScript modules require serving through HTTP rather than opening the HTML with a file:// URL.

## Customize

Edit `src/config.js` to change the fictional services, products and menu, and `src/styles.css` to adapt the layout. Use unique IDs and nonnegative integer prices; the sample currency is Pakistani rupees, with configurable display locale and prefix. The cash input label is in `index.html`. If you change currency, update that label and test the entire flow.

The project uses safe DOM text methods for configured values, so text is not injected as HTML. In a real deployment, validate data server-side, introduce proper secure authentication and authorization, obtain permission for real contact details, and test accessibility, backups, tax and payment logic. Never put credentials in browser JavaScript.

## Tests

With Node.js 18 or newer:
```sh
npm test
```
No install is required. Tests cover money calculations, outstanding balances, change, invalid input, quantity bounds, filtering, and enquiry text. Also follow the manual checks in [TESTING.md](TESTING.md).

## Contributing

Useful contributions include accessible controls, additional translations, clearer documentation, edge-case tests, and improved mobile layouts. See [CONTRIBUTING.md](CONTRIBUTING.md).

This project is newly prepared for sharing; no adoption, contributor count or production reliability is claimed.

## License

MIT — see [LICENSE](LICENSE).
