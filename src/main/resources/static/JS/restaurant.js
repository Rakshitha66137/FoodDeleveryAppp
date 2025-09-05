document.addEventListener("DOMContentLoaded", function () {
    const userGreetingElement = document.getElementById("user-greeting");
    const authLinksElement = document.getElementById("auth-links");
    const restaurantSearchInput = document.getElementById("restaurantSearch");
    const profileDropdownContainer = document.querySelector(".profile-dropdown-container");
    let allRestaurants = [];
    let allMenuItems = [];

    // ===================================
    // 1. Dynamic Header & User Greeting
    // ===================================
    function updateHeaderAndGreeting() {
        // Use localStorage for a persistent session
        const userEmail = localStorage.getItem('userEmail');
        
        if (userEmail) {
            // Derive a user name from the email for a personalized greeting
            const userName = userEmail.split('@')[0].replace('.', ' ');
            
            authLinksElement.innerHTML = `<span class="user-name"><i class="fas fa-user-circle"></i> Profile</span>`;
            userGreetingElement.innerText = `Hi, ${userName}, what's on your mind?`;

            // Add the profile dropdown to the container
            const dropdownHTML = `
                <div id="profile-dropdown" class="profile-dropdown">
                    <a href="profile.html"><i class="fas fa-user-circle"></i> Profile</a>
                    <a href="orderHistory.html"><i class="fas fa-history"></i> Orders</a>
                    <a href="cart.html"><i class="fas fa-shopping-cart"></i> Cart</a>
                    <a href="#" id="logout-btn"><i class="fas fa-sign-out-alt"></i> Logout</a>
                </div>
            `;
            // Check if the dropdown already exists to prevent duplication
            if (!document.getElementById('profile-dropdown')) {
                profileDropdownContainer.insertAdjacentHTML('beforeend', dropdownHTML);
            }
            
            // Handle logout functionality
            document.getElementById('logout-btn').addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('userEmail'); // Clear the session
                window.location.reload();
            });
        } else {
            authLinksElement.innerHTML = `<a href="signIn.html" class="primary-btn">Sign In</a>`;
            userGreetingElement.innerText = "What's on your mind?";
        }
    }
    
    // =======================
    // 2. Categories Carousel
    // =======================
    const categories = [
        { name: "Pav Bhaji", img: "images/pav-bhaji.jpg" },
        { name: "Momos", img: "images/momos.jpg" },
        { name: "Parotta", img: "images/parotta.jpg" },
        { name: "Pizzas", img: "images/pizza.jpg" },
        { name: "Chinese", img: "images/chinese.jpg" },
        { name: "Pasta", img: "images/pasta.jpg" },
        { name: "Rolls", img: "images/rolls.jpg" },
        { name: "Biryani", img: "images/biryani.jpg" },
        { name: "Burger", img: "images/burger.jpg" },
        { name: "Ice Cream", img: "images/icecream.jpg" },
        { name: "Cakes", img: "images/cake.jpg" }
    ];

    function renderCategories() {
        const categoryList = document.getElementById("categoryCarousel");
        categoryList.innerHTML = "";
        categories.forEach(cat => {
            const card = document.createElement("div");
            card.classList.add("category-card");
            card.innerHTML = `
                <img src="${cat.img}" alt="${cat.name}">
                <p>${cat.name}</p>
            `;
            // Add click event listener to each category card
            card.addEventListener('click', () => {
                filterByCuisine(cat.name);
            });
            categoryList.appendChild(card);
        });
    }

    const catLeft = document.getElementById("catLeft");
    const catRight = document.getElementById("catRight");
    const carousel = document.getElementById("categoryCarousel");

    catLeft.addEventListener("click", () => {
        carousel.scrollBy({ left: -250, behavior: "smooth" });
    });

    catRight.addEventListener("click", () => {
        carousel.scrollBy({ left: 250, behavior: "smooth" });
    });
    
    // New function to filter restaurants by cuisine
    function filterByCuisine(cuisineName) {
        const normalizedCuisine = cuisineName.toLowerCase().replace(/s$/, ''); // Remove 's' for singular match (e.g., 'pizzas' -> 'pizza')
        const filteredRestaurants = allRestaurants.filter(rest => {
            return rest.cuisinType.toLowerCase().includes(normalizedCuisine);
        });
        renderRestaurants(filteredRestaurants);
        // Set the search bar text to the category name for better UX
        restaurantSearchInput.value = cuisineName;
    }

    // =======================
    // 3. Restaurants from API
    // =======================
    // Renders the provided list of restaurants to the UI
    function renderRestaurants(restaurantsToDisplay) {
        const list = document.getElementById("restaurantList");
        list.innerHTML = "";
        if (restaurantsToDisplay.length === 0) {
            list.innerHTML = "<p style='text-align:center; color:#555;'>No restaurants found.</p>";
            return;
        }
        restaurantsToDisplay.forEach(rest => {
            const card = document.createElement("a");
            card.href = `menu.html?rid=${rest.restorantId}`;
            card.classList.add("restaurant-card");
            card.innerHTML = `
                <img src="${rest.imagePath}" alt="${rest.name}">
                <div class="info">
                    <h2>${rest.name}</h2>
                    <div class="meta-info">
                        <span class="rating">★ ${rest.rating}</span>
                        <span class="delivery-time">${rest.deliveryTime || '25 mins'}</span>
                    </div>
                    <div class="cuisine">${rest.cuisinType}</div>
                    <p>${rest.address}</p>
                </div>
            `;
            list.appendChild(card);
        });
    }
    
    // Fetches all restaurants and stores them
    async function fetchAllData() {
        try {
            const [restaurantsRes, menuItemsRes] = await Promise.all([
                fetch("http://localhost:8081/restaurants"),
                fetch("http://localhost:8081/menu-items")
            ]);
            
            allRestaurants = await restaurantsRes.json();
            allMenuItems = await menuItemsRes.json();
            
            renderRestaurants(allRestaurants);
        } catch (error) {
            console.error("Error fetching data:", error);
            document.getElementById("restaurantList").innerHTML = "<p style='color:red; text-align:center;'>Failed to load restaurants. Please ensure your backend is running.</p>";
        }
    }

    // =======================
    // 4. Search Functionality
    // =======================
    // Filters restaurants based on search input, including menu items
    function filterRestaurants() {
        const searchText = restaurantSearchInput.value.toLowerCase();
        
        const filteredRestaurants = allRestaurants.filter(rest => {
            // Check if restaurant name or cuisine type matches
            const nameMatch = rest.name.toLowerCase().includes(searchText);
            const cuisineMatch = rest.cuisinType.toLowerCase().includes(searchText);

            // Check if any menu item in this restaurant matches
            const menuItemMatch = allMenuItems.some(item => 
                item.restaurantId === rest.restorantId && item.name.toLowerCase().includes(searchText)
            );
            
            return nameMatch || cuisineMatch || menuItemMatch;
        });
        
        renderRestaurants(filteredRestaurants);
    }
    
    // Add event listener for real-time filtering
    restaurantSearchInput.addEventListener('keyup', filterRestaurants);

    // Initialize the page by calling the functions
    updateHeaderAndGreeting();
    renderCategories();
    fetchAllData();
});
