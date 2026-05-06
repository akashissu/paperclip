document.addEventListener('DOMContentLoaded', () => {
    const categorySelect = document.querySelector('.category-filters select');
    const restaurantCards = document.querySelectorAll('.restaurant-card');

    categorySelect.addEventListener('change', (event) => {
        const category = event.target.value;
        restaurantCards.forEach(card => {
            if (category === 'all' || card.textContent.toLowerCase().includes(category)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});