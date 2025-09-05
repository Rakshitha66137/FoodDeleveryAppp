document.addEventListener('DOMContentLoaded', () => {
    const restNameElem = document.getElementById('restName');
    const restImageElem = document.getElementById('restImage');
    const restRatingElem = document.getElementById('restRating');
    const restReviewsElem = document.getElementById('restReviews');
    const deliveryTimeElem = document.getElementById('deliveryTime');
    const costForTwoElem = document.getElementById('costForTwo');
    const menuList = document.getElementById('menuList');
    const loadingState = document.getElementById('loadingState');
    const errorState = document.getElementById('errorState');
    const pageTitle = document.getElementById('pageTitle');
    const addedItemMessageBox = document.getElementById('added-item-message');
    const addedItemText = document.getElementById('added-item-text');
    
    // Get the restaurant ID once at the start
    const urlParams = new URLSearchParams(window.location.search);
    const restId = urlParams.get('rid');

    let allMenuItems = [];

    // Helper function to get cart from local storage
    function getCart() {
        return JSON.parse(localStorage.getItem('cart') || '[]');
    }

    // Helper function to save cart to local storage
    function saveCart(cart) {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    // Fetch menus from backend API
    async function fetchMenuData() {
        try {
            if (!restId) {
                throw new Error("Restaurant ID is missing from the URL.");
            }

            const [menuRes, restaurantRes] = await Promise.all([
                fetch(`http://localhost:8081/menus/restaurant/${restId}`),
                fetch(`http://localhost:8081/restaurants/${restId}`)
            ]);

            if (!menuRes.ok || !restaurantRes.ok) {
                throw new Error(`Failed to fetch data. Status: ${menuRes.status}`);
            }

            allMenuItems = await menuRes.json();
            const restaurant = await restaurantRes.json();
            
            // Populate restaurant details
            restImageElem.src = restaurant.imagePath;
            restNameElem.textContent = restaurant.name;
            pageTitle.textContent = `${restaurant.name} | Foodie`;
            restRatingElem.textContent = restaurant.rating.toFixed(1);
            restReviewsElem.textContent = `${restaurant.reviews || 0} reviews`;
            deliveryTimeElem.textContent = restaurant.deliveryTime || '30 mins';
            costForTwoElem.textContent = `₹${restaurant.costForTwo || '400'} for two`;

            loadingState.style.display = 'none';
            if (allMenuItems.length === 0) {
                menuList.innerHTML = `<p class="empty-message">No menu items found for this restaurant.</p>`;
            } else {
                renderMenuItems();
            }

        } catch (err) {
            loadingState.style.display = 'none';
            errorState.textContent = "Error loading menu. Please check your backend connection.";
            errorState.style.display = 'block';
            console.error("Error loading menu:", err);
        }
    }

    function renderMenuItems() {
        menuList.innerHTML = '';
        const cart = getCart();

        allMenuItems.forEach(item => {
            const existingCartItem = cart.find(cartItem => cartItem.menuId === item.menuId && cartItem.rid == restId);
            const quantity = existingCartItem ? existingCartItem.qty : 0;
            
            const card = document.createElement('div');
            card.classList.add('menu-card');
            
            const buttonHtml = quantity > 0 ? `
                <div class="add-item-container">
                    <button class="remove-btn" data-item-id="${item.menuId}">-</button>
                    <span class="item-count">${quantity}</span>
                    <button class="add-btn" data-item-id="${item.menuId}">+</button>
                </div>
            ` : `
                <button class="add-btn" data-item-id="${item.menuId}">ADD</button>
            `;
            
            card.innerHTML = `
                <div class="item-details">
                    <img src="${item.imagePath}" alt="${item.itemName}">
                    <div class="info">
                        <h2>${item.itemName}</h2>
                        <p>${item.description || ""}</p>
                        <p class="price">₹${item.price.toFixed(2)}</p>
                    </div>
                </div>
                ${buttonHtml}
            `;
            menuList.appendChild(card);
        });
        attachButtonListeners();
    }

    function attachButtonListeners() {
        document.querySelectorAll('.add-btn').forEach(button => {
            button.addEventListener('click', (event) => {
                const itemId = parseInt(event.target.dataset.itemId);
                handleCartAction(itemId, 1);
            });
        });

        document.querySelectorAll('.remove-btn').forEach(button => {
            button.addEventListener('click', (event) => {
                const itemId = parseInt(event.target.dataset.itemId);
                handleCartAction(itemId, -1);
            });
        });
    }

    function handleCartAction(itemId, quantityChange) {
        let cart = getCart();
        const existingCartItem = cart.find(cartItem => cartItem.menuId === itemId && cartItem.rid == restId);
        const itemDetails = allMenuItems.find(menuItem => menuItem.menuId === itemId);

        if (existingCartItem) {
            existingCartItem.qty += quantityChange;
            if (existingCartItem.qty <= 0) {
                cart = cart.filter(item => !(item.menuId === itemId && item.rid == restId));
            }
        } else if (quantityChange > 0) {
            if (itemDetails) {
                // ✅ Now storing the item name as `itemName`
                cart.push({
                    menuId: itemDetails.menuId,
                    itemName: itemDetails.itemName,
                    price: itemDetails.price,
                    imagePath: itemDetails.imagePath,
                    rid: Number(restId),
                    qty: 1,
                    restName: document.getElementById('restName').textContent
                });
            }
        }
        
        saveCart(cart);
        renderMenuItems(); // Re-render the menu to show updated quantities
        
        // Show the added item message
        if (quantityChange > 0) {
            addedItemText.textContent = `1 Item added`;
        } else {
            addedItemText.textContent = `Item count changed`;
        }
        addedItemMessageBox.classList.add('visible');
        setTimeout(() => {
            addedItemMessageBox.classList.remove('visible');
        }, 3000);
    }

    // Initialize the page
    fetchMenuData();
});
