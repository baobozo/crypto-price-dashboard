# Crypto Price Dashboard

A modern, single-page dashboard displaying real-time Bitcoin and Ethereum prices with interactive historical charts.

![Dashboard Preview](https://via.placeholder.com/800x450/667eea/ffffff?text=Crypto+Price+Dashboard)

## Features

- **Real-time Prices**: Current BTC and ETH prices updated every 60 seconds
- **Interactive Charts**: Historical price charts with multiple time ranges (1D, 1W, 1M, 3M, 1Y, Max)
- **Market Data**: 24h high/low, market cap, trading volume, and ranking
- **Modern Design**: Clean, responsive UI built with Tailwind CSS
- **No API Key Required**: Uses CoinGecko's public API
- **Single Page Application**: No backend required - runs entirely in the browser

## Live Demo

[View Live Dashboard](https://baobozo.github.io/crypto-price-dashboard/)

## Technologies Used

- HTML5, CSS3, JavaScript (ES6+)
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Chart.js](https://www.chartjs.org/) - Interactive charts
- [CoinGecko API](https://www.coingecko.com/en/api) - Cryptocurrency data
- [Font Awesome](https://fontawesome.com/) - Icons
- [Google Fonts](https://fonts.google.com/) - Inter font family

## Getting Started

### Option 1: Use the Live Demo

Simply visit the GitHub Pages URL to use the dashboard.

### Option 2: Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/baobozo/crypto-price-dashboard.git
   ```

2. Navigate to the project directory:
   ```bash
   cd crypto-price-dashboard
   ```

3. Open `index.html` in your browser:
   ```bash
   open index.html
   ```
   Or simply double-click the file.

### Option 3: Deploy to GitHub Pages

1. Fork this repository
2. Go to Settings → Pages
3. Select "Deploy from a branch" and choose the `main` branch
4. Your site will be available at `https://[your-username].github.io/crypto-price-dashboard/`

## API Usage

This dashboard uses the free CoinGecko API which has a rate limit of 50 calls per minute. The following endpoints are used:

- Current prices: `/api/v3/coins/markets`
- Historical data: `/api/v3/coins/{id}/market_chart`

No API key is required for basic usage.

## Project Structure

```
crypto-price-dashboard/
├── index.html          # Main HTML file
├── app.js             # JavaScript application logic
├── README.md          # This file
└── (optional) assets/ # Images or additional assets
```

## Customization

### Changing Cryptocurrencies

To add or remove cryptocurrencies:

1. Update the API calls in `app.js` to include different coin IDs
2. Add corresponding HTML elements in `index.html`
3. Update the chart datasets

### Styling

The dashboard uses Tailwind CSS for styling. You can customize the design by:

1. Modifying the classes in `index.html`
2. Adding custom CSS in the `<style>` section
3. Changing the color scheme in the gradient classes

### Chart Settings

Chart.js options can be modified in the `updateChart()` function in `app.js` to change:
- Chart type (line, bar, etc.)
- Colors and styling
- Animation settings
- Tooltip behavior

## Limitations

- Data is delayed by a few minutes (typical for free APIs)
- Limited to 50 API calls per minute
- Historical data for "max" range is limited to ~10 years
- Requires internet connection to fetch data

## Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [CoinGecko](https://www.coingecko.com/) for providing free cryptocurrency data
- [Tailwind CSS](https://tailwindcss.com/) for the amazing utility-first CSS framework
- [Chart.js](https://www.chartjs.org/) for the simple yet powerful charts

## Contact

Created by [@baobozo](https://github.com/baobozo)

Feel free to reach out with questions or suggestions!