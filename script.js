// ===============================
// QUICKBITE DATA
// ===============================

const products = [

    {
        id: 1,
        name: "Veg Pizza",
        price: 299,
        category: "pizza",
        image: "🍕"
    },

    {
        id: 2,
        name: "Cheese Pizza",
        price: 349,
        category: "pizza",
        image: "🍕"
    },

    {
        id: 3,
        name: "Classic Burger",
        price: 199,
        category: "burger",
        image: "🍔"
    },

    {
        id: 4,
        name: "Cheese Burger",
        price: 249,
        category: "burger",
        image: "🍔"
    },

    {
        id: 5,
        name: "Chicken Biryani",
        price: 299,
        category: "biryani",
        image: "🍛"
    },

    {
        id: 6,
        name: "Veg Biryani",
        price: 229,
        category: "biryani",
        image: "🍛"
    },

    {
        id: 7,
        name: "Chocolate Cake",
        price: 179,
        category: "dessert",
        image: "🍰"
    },

    {
        id: 8,
        name: "Ice Cream",
        price: 129,
        category: "dessert",
        image: "🍨"
    }

];


// ===============================
// CART
// ===============================

let cart = JSON.parse(localStorage.getItem("quickbiteCart")) || [];


// ===============================
// ELEMENTS
// ===============================

const productList = document.querySelector("#productList");

const cartItems = document.querySelector("#cartItems");

const cartCount = document.querySelector("#cartCount");

const cartTotal = document.querySelector("#cartTotal");

const searchInput = document.querySelector("#searchInput");

const categoryButtons =
    document.querySelectorAll(".category-btn");

const checkoutBtn =
    document.querySelector("#checkoutBtn");


// ===============================
// DISPLAY PRODUCTS
// ===============================

function displayProducts(productArray) {

    productList.innerHTML = "";


    if (productArray.length === 0) {

        productList.innerHTML = `
            <p class="no-products">
                No food found 😔
            </p>
        `;

        return;
    }


    productArray.forEach(function(product) {

        productList.innerHTML += `

            <div class="product-card">

                <div class="product-image">
                    ${product.image}
                </div>

                <h3>
                    ${product.name}
                </h3>

                <p class="price">
                    ₹${product.price}
                </p>

                <p class="category">
                    ${product.category}
                </p>

                <button
                    class="add-cart-btn"
                    data-id="${product.id}"
                >
                    Add to Cart 🛒
                </button>

            </div>

        `;

    });


    // Add event to buttons

    const addButtons =
        document.querySelectorAll(".add-cart-btn");


    addButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            const productId =
                Number(button.dataset.id);

            addToCart(productId);

        });

    });

}


// ===============================
// ADD TO CART
// ===============================

function addToCart(productId) {

    const product =
        products.find(function(product) {

            return product.id === productId;

        });


    const existingProduct =
        cart.find(function(item) {

            return item.id === productId;

        });


    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({

            ...product,

            quantity: 1

        });

    }


    saveCart();

    renderCart();

}


// ===============================
// RENDER CART
// ===============================

function renderCart() {

    cartItems.innerHTML = "";


    let total = 0;

    let totalQuantity = 0;


    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                🛒 Your cart is empty
            </div>
        `;

        cartTotal.textContent = "₹0";

        cartCount.textContent = "0";

        return;

    }


    cart.forEach(function(item) {

        const itemTotal =
            item.price * item.quantity;


        total += itemTotal;

        totalQuantity += item.quantity;


        cartItems.innerHTML += `

            <div class="cart-item">

                <h3>
                    ${item.image} ${item.name}
                </h3>

                <p>
                    Price: ₹${item.price}
                </p>


                <div class="quantity-controls">

                    <button
                        class="decrease-btn"
                        data-id="${item.id}"
                    >
                        −
                    </button>


                    <span>
                        ${item.quantity}
                    </span>


                    <button
                        class="increase-btn"
                        data-id="${item.id}"
                    >
                        +
                    </button>

                </div>


                <p>
                    Item Total: ₹${itemTotal}
                </p>


                <button
                    class="remove-btn"
                    data-id="${item.id}"
                >
                    Remove
                </button>

            </div>

        `;

    });


    cartTotal.textContent =
        `₹${total}`;

    cartCount.textContent =
        totalQuantity;


    // ===============================
    // INCREASE
    // ===============================

    document
        .querySelectorAll(".increase-btn")
        .forEach(function(button) {

            button.addEventListener("click", function() {

                const productId =
                    Number(button.dataset.id);


                const product =
                    cart.find(function(item) {

                        return item.id === productId;

                    });


                product.quantity++;


                saveCart();

                renderCart();

            });

        });


    // ===============================
    // DECREASE
    // ===============================

    document
        .querySelectorAll(".decrease-btn")
        .forEach(function(button) {

            button.addEventListener("click", function() {

                const productId =
                    Number(button.dataset.id);


                const product =
                    cart.find(function(item) {

                        return item.id === productId;

                    });


                product.quantity--;


                if (product.quantity <= 0) {

                    const index =
                        cart.indexOf(product);

                    cart.splice(index, 1);

                }


                saveCart();

                renderCart();

            });

        });


    // ===============================
    // REMOVE
    // ===============================

    document
        .querySelectorAll(".remove-btn")
        .forEach(function(button) {

            button.addEventListener("click", function() {

                const productId =
                    Number(button.dataset.id);


                const index =
                    cart.findIndex(function(item) {

                        return item.id === productId;

                    });


                cart.splice(index, 1);


                saveCart();

                renderCart();

            });

        });

}


// ===============================
// SAVE CART
// ===============================

function saveCart() {

    localStorage.setItem(
        "quickbiteCart",
        JSON.stringify(cart)
    );

}


// ===============================
// SEARCH
// ===============================

searchInput.addEventListener(
    "input",
    function() {

        const searchValue =
            searchInput.value
                .toLowerCase()
                .trim();


        const filteredProducts =
            products.filter(function(product) {

                return product.name
                    .toLowerCase()
                    .includes(searchValue);

            });


        displayProducts(filteredProducts);

    }
);


// ===============================
// CATEGORY FILTER
// ===============================

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        categoryButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });


        button.classList.add("active");


        const selectedCategory =
            button.dataset.category;


        if (selectedCategory === "all") {

            displayProducts(products);

            return;

        }


        const filteredProducts =
            products.filter(function(product) {

                return product.category === selectedCategory;

            });


        displayProducts(filteredProducts);

    });

});


// ===============================
// CHECKOUT
// ===============================

checkoutBtn.addEventListener(
    "click",
    function() {

        if (cart.length === 0) {

            alert("Your cart is empty 🛒");

            return;

        }


        alert(
            "Order placed successfully! 🎉\nThank you for using QuickBite."
        );


        cart = [];


        saveCart();

        renderCart();

    }
);


// ===============================
// INITIAL LOAD
// ===============================

displayProducts(products);

renderCart();