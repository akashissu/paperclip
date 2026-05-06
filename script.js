document.addEventListener('DOMContentLoaded', () => {
    const ctxPrice = document.getElementById('priceChart').getContext('2d');
    const ctxPortfolio = document.getElementById('portfolioChart').getContext('2d');

    new Chart(ctxPrice, {
        type: 'line',
        data: {
            labels: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            datasets: [{
                label: 'Price',
                data: [50000, 51000, 49500, 51500, 52000],
                borderColor: 'rgba(75, 192, 192, 1)',
                tension: 0.1
            }]
        }
    });

    new Chart(ctxPortfolio, {
        type: 'doughnut',
        data: {
            labels: ['Bitcoin', 'Ethereum', 'Other'],
            datasets: [{
                label: 'Portfolio Distribution',
                data: [60, 25, 15],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.7)',
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(255, 206, 86, 0.7)'
                ]
            }]
        }
    });
});