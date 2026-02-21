// Crypto Price Dashboard
// Using CoinGecko API - No API key required for public endpoints

// Configuration
const COINGECKO_API = 'https://api.coingecko.com/api/v3';
const UPDATE_INTERVAL = 60000; // 60 seconds
let currentChartRange = '7'; // Default to 1 week
let priceChart = null;

// DOM Elements
const btcPriceEl = document.getElementById('btc-price');
const btcChangeEl = document.getElementById('btc-change');
const btcHighEl = document.getElementById('btc-high');
const btcLowEl = document.getElementById('btc-low');
const btcMarketCapEl = document.getElementById('btc-market-cap');
const btcVolumeEl = document.getElementById('btc-volume');
const btcRankEl = document.getElementById('btc-rank');

const ethPriceEl = document.getElementById('eth-price');
const ethChangeEl = document.getElementById('eth-change');
const ethHighEl = document.getElementById('eth-high');
const ethLowEl = document.getElementById('eth-low');
const ethMarketCapEl = document.getElementById('eth-market-cap');
const ethVolumeEl = document.getElementById('eth-volume');
const ethRankEl = document.getElementById('eth-rank');

const updateTimeEl = document.getElementById('update-time');

// Format currency
function formatCurrency(value, decimals = 2) {
    if (value === null || value === undefined) return '$--.--';
    return '$' + value.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    });
}

// Format percentage
function formatPercent(value) {
    if (value === null || value === undefined) return '--.--%';
    const sign = value >= 0 ? '+' : '';
    const colorClass = value >= 0 ? 'price-up' : 'price-down';
    return `<span class="${colorClass}">${sign}${value.toFixed(2)}%</span>`;
}

// Format large numbers (market cap, volume)
function formatLargeNumber(value) {
    if (value === null || value === undefined) return '$--.--';
    if (value >= 1e12) return '$' + (value / 1e12).toFixed(2) + 'T';
    if (value >= 1e9) return '$' + (value / 1e9).toFixed(2) + 'B';
    if (value >= 1e6) return '$' + (value / 1e6).toFixed(2) + 'M';
    if (value >= 1e3) return '$' + (value / 1e3).toFixed(2) + 'K';
    return '$' + value.toFixed(2);
}

// Update time display
function updateTimeDisplay() {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { hour12: false });
    updateTimeEl.textContent = timeStr;
}

// Fetch current price data
async function fetchCurrentPrices() {
    try {
        const response = await fetch(`${COINGECKO_API}/coins/markets?vs_currency=usd&ids=bitcoin,ethereum&order=market_cap_desc&per_page=2&page=1&sparkline=false`);
        const data = await response.json();
        
        // Bitcoin data
        const btc = data.find(c => c.id === 'bitcoin');
        if (btc) {
            btcPriceEl.textContent = formatCurrency(btc.current_price);
            btcChangeEl.innerHTML = formatPercent(btc.price_change_percentage_24h);
            btcHighEl.textContent = formatCurrency(btc.high_24h);
            btcLowEl.textContent = formatCurrency(btc.low_24h);
            btcMarketCapEl.textContent = formatLargeNumber(btc.market_cap);
            btcVolumeEl.textContent = formatLargeNumber(btc.total_volume);
            btcRankEl.textContent = `#${btc.market_cap_rank}`;
        }
        
        // Ethereum data
        const eth = data.find(c => c.id === 'ethereum');
        if (eth) {
            ethPriceEl.textContent = formatCurrency(eth.current_price);
            ethChangeEl.innerHTML = formatPercent(eth.price_change_percentage_24h);
            ethHighEl.textContent = formatCurrency(eth.high_24h);
            ethLowEl.textContent = formatCurrency(eth.low_24h);
            ethMarketCapEl.textContent = formatLargeNumber(eth.market_cap);
            ethVolumeEl.textContent = formatLargeNumber(eth.total_volume);
            ethRankEl.textContent = `#${eth.market_cap_rank}`;
        }
        
        updateTimeDisplay();
    } catch (error) {
        console.error('Error fetching current prices:', error);
    }
}

// Fetch historical data for chart
async function fetchHistoricalData(days = 7) {
    try {
        const btcResponse = await fetch(`${COINGECKO_API}/coins/bitcoin/market_chart?vs_currency=usd&days=${days}`);
        const ethResponse = await fetch(`${COINGECKO_API}/coins/ethereum/market_chart?vs_currency=usd&days=${days}`);
        
        const btcData = await btcResponse.json();
        const ethData = await ethResponse.json();
        
        return {
            btc: processChartData(btcData.prices),
            eth: processChartData(ethData.prices)
        };
    } catch (error) {
        console.error('Error fetching historical data:', error);
        return null;
    }
}

// Process chart data
function processChartData(prices) {
    return prices.map(point => ({
        time: new Date(point[0]),
        price: point[1]
    }));
}

// Create or update chart
async function updateChart(days = 7) {
    const data = await fetchHistoricalData(days);
    if (!data) return;
    
    const ctx = document.getElementById('priceChart').getContext('2d');
    
    // Format labels based on time range
    const formatLabel = (date) => {
        if (days === 1) {
            return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        } else if (days <= 30) {
            return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
        } else {
            return date.toLocaleDateString([], { month: 'short', year: 'numeric' });
        }
    };
    
    const labels = data.btc.map(point => formatLabel(point.time));
    
    // Destroy existing chart
    if (priceChart) {
        priceChart.destroy();
    }
    
    // Create new chart
    priceChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Bitcoin',
                    data: data.btc.map(point => point.price),
                    borderColor: '#f59e0b',
                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Ethereum',
                    data: data.eth.map(point => point.price),
                    borderColor: '#8b5cf6',
                    backgroundColor: 'rgba(139, 92, 246, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${formatCurrency(context.parsed.y)}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    }
                },
                y: {
                    beginAtZero: false,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        callback: function(value) {
                            return formatCurrency(value);
                        }
                    }
                }
            },
            interaction: {
                intersect: false,
                mode: 'nearest'
            }
        }
    });
}

// Set chart range
function setChartRange(days) {
    currentChartRange = days;
    
    // Update button styles
    document.querySelectorAll('.time-btn').forEach(btn => {
        btn.classList.remove('bg-purple-600', 'text-white');
        btn.classList.add('bg-gray-200', 'text-gray-800', 'hover:bg-gray-300');
    });
    
    // Find clicked button and update its style
    const buttons = document.querySelectorAll('.time-btn');
    const dayMap = { '1': 0, '7': 1, '30': 2, '90': 3, '365': 4, 'max': 5 };
    const index = dayMap[days];
    if (index !== undefined && buttons[index]) {
        buttons[index].classList.remove('bg-gray-200', 'text-gray-800', 'hover:bg-gray-300');
        buttons[index].classList.add('bg-purple-600', 'text-white');
    }
    
    // Update chart
    updateChart(days === 'max' ? 3650 : days); // Max = ~10 years
}

// Refresh all data
function refreshData() {
    fetchCurrentPrices();
    updateChart(currentChartRange === 'max' ? 3650 : currentChartRange);
}

// Initialize dashboard
async function init() {
    // Set initial button style
    document.querySelectorAll('.time-btn')[1].classList.remove('bg-gray-200', 'text-gray-800', 'hover:bg-gray-300');
    document.querySelectorAll('.time-btn')[1].classList.add('bg-purple-600', 'text-white');
    
    // Load initial data
    await fetchCurrentPrices();
    await updateChart(7);
    
    // Set up auto-refresh
    setInterval(fetchCurrentPrices, UPDATE_INTERVAL);
    
    // Update chart every 5 minutes
    setInterval(() => {
        updateChart(currentChartRange === 'max' ? 3650 : currentChartRange);
    }, 300000);
}

// Start when page loads
window.addEventListener('DOMContentLoaded', init);