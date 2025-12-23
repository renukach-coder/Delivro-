// cart.js

// Run only if there are .card buttons on the page
const buttons = document.querySelectorAll('.card button');

if (buttons.length > 0) {
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const card = button.parentElement;
            const name = card.querySelector('h3').innerText;
            const priceText = card.querySelector('p').innerText; // e.g., "₹40 / Kg"
            const price = parseInt(priceText.replace('₹', '').split(' ')[0]);

            let cart = JSON.parse(localStorage.getItem('cart')) || [];

            // Check if product already exists
            let existing = cart.find(item => item.name === name);
            if (existing) {
                existing.quantity += 1;
            } else {
                cart.push({ name, price, quantity: 1 });
            }

            localStorage.setItem('cart', JSON.stringify(cart));
            alert(`${name} added to cart!`);
        });
    });
}
