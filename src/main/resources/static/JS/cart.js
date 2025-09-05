document.addEventListener("DOMContentLoaded", function () {
    // Cart elements
    const emptyCartElement = document.getElementById("emptyCart");
    const cartTableBody = document.querySelector("#cartTable tbody");
    const cartTotalElement = document.getElementById("cartTotal");
    const checkoutBtn = document.getElementById("checkoutBtn");
    const cartTable = document.getElementById("cartTable");

    // Render cart items
    function renderCart() {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        cartTableBody.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            emptyCartElement.style.display = 'block';
            cartTable.style.display = 'none';
            cartTotalElement.style.display = 'none';
            checkoutBtn.style.display = 'none';
        } else {
            emptyCartElement.style.display = 'none';
            cartTable.style.display = 'table';
            cartTotalElement.style.display = 'block';
            checkoutBtn.style.display = 'inline-block';

            cart.forEach((item, index) => {
                const subtotal = item.price * item.qty;
                total += subtotal;

                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${item.itemName}</td>
                    <td>${item.restName}</td>
                    <td>${item.qty}</td>
                    <td>₹${subtotal.toFixed(2)}</td>
                    <td><button class="remove-btn" data-index="${index}">&times;</button></td>
                `;
                cartTableBody.appendChild(row);
            });

            cartTotalElement.textContent = `Total: ₹${total.toFixed(2)}`;

            // Remove item functionality
            document.querySelectorAll('.remove-btn').forEach(button => {
                button.addEventListener('click', (event) => {
                    const itemIndex = event.target.dataset.index;
                    removeFromCart(itemIndex);
                });
            });
        }
    }

    function removeFromCart(index) {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
    }

    // Initialize cart
    renderCart();
});
