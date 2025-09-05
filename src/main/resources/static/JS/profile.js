document.addEventListener("DOMContentLoaded", function() {
    // Sidebar navigation
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    const sections = document.querySelectorAll('.profile-section');

    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            // Highlight selected link
            navLinks.forEach(nav => nav.classList.remove('active'));
            event.currentTarget.classList.add('active');
            // Show target section
            const targetId = event.currentTarget.getAttribute('href').substring(1);
            sections.forEach(section => section.classList.remove('active-section'));
            const targetSection = document.getElementById(targetId);
            if (targetSection) targetSection.classList.add('active-section');
        });
    });

    // Logout
    const logoutBtns = document.querySelectorAll('#sidebar-logout-btn, #logout-btn');
    logoutBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            sessionStorage.removeItem('userEmail');
            window.location.href = 'index.html';
        });
    });

    // Profile info
    const userEmail = sessionStorage.getItem('userEmail') || "foodie.user@example.com";
    const userName = userEmail.split('@')[0].replace('.', ' ');

    document.getElementById('profile-user-name').textContent = userName;
    document.getElementById('profile-user-email').textContent = userEmail;
    document.getElementById('info-name').textContent = userName;
    document.getElementById('info-email').textContent = userEmail;

    // ============================
    // 1. Populate My Cart Section
    // ============================
    const cartSection = document.getElementById("cart-section");
    const cartData = JSON.parse(localStorage.getItem("cart") || "[]");

    if (cartData.length === 0) {
        cartSection.innerHTML = `<h3>My Cart</h3><p>Your cart is empty.</p>`;
    } else {
        let cartHTML = `
            <h3>My Cart</h3>
            <table class="profile-cart-table">
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Restaurant</th>
                        <th>Qty</th>
                        <th>Price</th>
                        <th>Subtotal</th>
                    </tr>
                </thead>
                <tbody>
        `;
        let total = 0;
        cartData.forEach(item => {
            const subtotal = item.price * item.qty;
            total += subtotal;
            cartHTML += `
                <tr>
                    <td>${item.itemName}</td>
                    <td>${item.restName}</td>
                    <td>${item.qty}</td>
                    <td>₹${item.price.toFixed(2)}</td>
                    <td>₹${subtotal.toFixed(2)}</td>
                </tr>
            `;
        });
        cartHTML += `
                </tbody>
            </table>
            <p class="cart-total">Total: ₹${total.toFixed(2)}</p>
        `;
        cartSection.innerHTML = cartHTML;
    }

    // ============================
    // 2. Populate My Orders Section
    // ============================
    const ordersSection = document.getElementById("orders-section");

    // Mock orders array (replace with your backend orders if available)
    const ordersData = JSON.parse(localStorage.getItem("orders") || "[]"); 
    // Example mock: uncomment if no localStorage orders
    // const ordersData = [
    //     { orderId: 101, items: [{itemName:"Pizza", qty:2}], total:400, date:"2025-09-05" },
    //     { orderId: 102, items: [{itemName:"Burger", qty:1},{itemName:"Coke", qty:2}], total:250, date:"2025-09-03" }
    // ];

    if (ordersData.length === 0) {
        ordersSection.innerHTML = `<h3>My Orders</h3><p>No order history found.</p>`;
    } else {
        let ordersHTML = `<h3>My Orders</h3>`;
        ordersData.forEach(order => {
            let itemsHTML = order.items.map(i => `${i.itemName} (x${i.qty})`).join(', ');
            ordersHTML += `
                <div class="order-card">
                    <p><strong>Order ID:</strong> ${order.orderId}</p>
                    <p><strong>Items:</strong> ${itemsHTML}</p>
                    <p><strong>Total:</strong> ₹${order.total.toFixed(2)}</p>
                    <p><strong>Date:</strong> ${order.date}</p>
                </div>
            `;
        });
        ordersSection.innerHTML = ordersHTML;
    }
});
