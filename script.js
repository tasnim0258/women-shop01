var products = [
    { id: 3, name: "Liquid Gold Slingbacks", category: "Heels", price: 19, image: "images/heel-1.jpg", imageClass: "" },
    { id: 5, name: "Blossom Embroidered Mini Bag", category: "Bags", price: 129, image: "images/bag-1.jpg", imageClass: "" },
    { id: 6, name: "Golden Flower Clutch", category: "Bags", price: 99, image: "images/bag-2.jpg", imageClass: "" },
    { id: 7, name: "Garden Toile Top Handle Bag", category: "Bags", price: 79, image: "images/bag-3.jpg", imageClass: "" },
    { id: 8, name: "Burgundy Velvet Clutch", category: "Bags", price: 69, image: "images/bag-4.jpg", imageClass: "" },
    { id: 9, name: "Cognac Sculpted Handle Bag", category: "Bags", price: 89, image: "images/bag-5.jpg", imageClass: "" },
    { id: 10, name: "Pearl Handle Satin Bag", category: "Bags", price: 119, image: "images/bag-6.jpg", imageClass: "" },
    { id: 11, name: "Crystal Wing Evening Clutch", category: "Bags", price: 109, image: "images/bag-7.jpg", imageClass: "" },
    { id: 12, name: "Cream Ring Handle Bag", category: "Bags", price: 95, image: "images/bag-8.jpg", imageClass: "" },
    { id: 13, name: "Navy Toile Mini Bag", category: "Bags", price: 135, image: "images/bag-9.jpg", imageClass: "" },
    { id: 14, name: "Burgundy Bow Slingbacks", category: "Heels", price: 20, image: "images/heel-2.jpg", imageClass: "" },
    { id: 15, name: "Pink Stain Bow Pumps", category: "Heels", price: 32, image: "images/heel-3.jpg", imageClass: "" },
    { id: 16, name: "Blush Crystal Pumps", category: "Heels", price: 22, image: "images/heel-4.jpg", imageClass: "" },
    { id: 17, name: "Ivory Prarl Pumps", category: "Heels", price: 17, image: "images/heel-5.jpg", imageClass: "" },
    { id: 18, name: "Floral Jacquard Pumps", category: "Heels", price: 25, image: "images/heel-6.jpg", imageClass: "" },
    { id: 19, name: "Crimson Lace Pumps", category: "Heels", price: 29, image: "images/heel-7.jpg", imageClass: "" },
    { id: 20, name: "Noir Beaded Lace Pumps", category: "Heels", price: 19, image: "images/heel-8.jpg", imageClass: "" },
    { id: 21, name: "Gold Embroidered Slingbacks", category: "Heels", price: 21, image: "images/heel-9.jpg", imageClass: "" },

    { id: 22, name: "Noir Satin Bow Gown", category: "Dresses", price: 85, image: "images/dress/d1.jpg", imageClass: "" },
    { id: 23, name: "Champagne Draped Gown", category: "Dresses", price: 95, image: "images/dress/d2.jpg", imageClass: "" },
    { id: 24, name: "Espresso Twisted Gown", category: "Dresses", price: 90, image: "images/dress/d3.jpg", imageClass: "" },
    { id: 25, name: "Midnight Satin Gown", category: "Dresses", price: 85, image: "images/dress/d4.jpg", imageClass: "" },
    { id: 26, name: "Plum Tulle Overskirt Gown", category: "Dresses", price: 110, image: "images/dress/d5.jpg", imageClass: "" },
    { id: 27, name: "Mocha Tweed Bow Dress", category: "Dresses", price: 65, image: "images/dress/d6.jpg", imageClass: "" },
    { id: 28, name: "Ivory Jacquard Corset Dress", category: "Dresses", price: 75, image: "images/dress/d7.jpg", imageClass: "" },
    { id: 29, name: "White Draped Corest Dress", category: "Dresses", price: 75, image: "images/dress/d8.jpg", imageClass: "" },
    { id: 30, name: "Espresso Lace-Trim Dress", category: "Dresses", price: 60, image: "images/dress/d9.jpg", imageClass: "" },
    { id: 31, name: "Chocolate Gold-Rose Dress", category: "Dresses", price: 65, image: "images/dress/d10.jpg", imageClass: "" },
    { id: 32, name: "Navy Sparkle Cape Gown", category: "Dresses", price: 105, image: "images/dress/d11.jpg", imageClass: "" },
    { id: 33, name: "Burgundy Ruffle-Hem Gown", category: "Dresses", price: 85, image: "images/dress/d12.jpg", imageClass: "" },
    { id: 34, name: "Wine Shimmer Cape Gown", category: "Dresses", price: 95, image: "images/dress/d13.jpg", imageClass: "" },
    { id: 35, name: "Burgundy Rose-Neck Gown", category: "Dresses", price: 90, image: "images/dress/d14.jpg", imageClass: "" },
    { id: 35, name: "Rose Draped Cape Gown", category: "Dresses", price: 95, image: "images/dress/d15.jpg", imageClass: "" },
    { id: 36, name: "Burgundy Draped Column Gown", category: "Dresses", price: 85, image: "images/dress/d16.jpg", imageClass: "" },
    { id: 37, name: "Blush Draped Corset Gown", category: "Dresses", price: 85, image: "images/dress/d17.jpg", imageClass: "" },
    { id: 38, name: "Plum Cowl Cape Gown", category: "Dresses", price: 80, image: "images/dress/d18.jpg", imageClass: "" },
    { id: 39, name: "Crimson Beaded Overskirt Gown", category: "Dresses", price: 135, image: "images/dress/d19.jpg", imageClass: "" },
    { id: 40, name: "Espresso Lace Knot Gown", category: "Dresses", price: 90, image: "images/dress/d20.jpg", imageClass: "" },
    { id: 41, name: "Ivory Tiered Ruffle Gown", category: "Dresses", price: 99, image: "images/dress/d21.jpg", imageClass: "" },
    { id: 42, name: "Blush Floral-Strap Satin Dress", category: "Dresses", price: 86, image: "images/dress/d22.jpg", imageClass: "" },
    { id: 43, name: "Cream Draped Cape Gown", category: "Dresses", price: 90, image: "images/dress/d23.jpg", imageClass: "" },
    { id: 44, name: "Midnight Shirred Tie Dress", category: "Dresses", price: 65, image: "images/dress/d24.jpg", imageClass: "" },
    { id: 45, name: "Sky Blue Wave-Tier Gown", category: "Dresses", price: 115, image: "images/dress/d25.jpg", imageClass: "" },

];

var cart = [];
var currentCategory = "all";

var productGrid = document.getElementById("productGrid");
var filterButtons = document.querySelectorAll(".filter-button");
var categoryCards = document.querySelectorAll(".category-card");
var cartButton = document.getElementById("cartButton");
var cartCount = document.getElementById("cartCount");
var cartDrawer = document.getElementById("cartDrawer");
var cartItems = document.getElementById("cartItems");
var cartTotal = document.getElementById("cartTotal");
var closeCart = document.getElementById("closeCart");
var overlay = document.getElementById("overlay");
var menuToggle = document.getElementById("menuToggle");
var navMenu = document.getElementById("navMenu");

function formatPrice(number) {
    return "$" + number.toFixed(2);
}

function showProducts() {
    var html = "";

    for (var i = 0; i < products.length; i++) {
        var product = products[i];

        if (currentCategory === "all" || product.category === currentCategory) {
            html += '<article class="product-card">';
            html += '<div class="product-image-box">';
            html += '<img src="' + product.image + '" alt="' + product.name + '" class="product-image ' + product.imageClass + '" onerror="this.style.display=\'none\'">';
            html += '</div>';
            html += '<div class="product-info">';
            html += '<p class="product-category">' + product.category + '</p>';
            html += '<h3 class="product-name">' + product.name + '</h3>';
            html += '<p class="product-price">' + formatPrice(product.price) + '</p>';
            html += '<button class="add-button" data-id="' + product.id + '">Add to Cart</button>';
            html += '</div>';
            html += '</article>';
        }
    }

    productGrid.innerHTML = html;
}

function setCategory(category) {
    currentCategory = category;

    for (var i = 0; i < filterButtons.length; i++) {
        var button = filterButtons[i];
        if (button.getAttribute("data-category") === category) {
            button.classList.add("active");
        } else {
            button.classList.remove("active");
        }
    }

    showProducts();
}

function findProduct(id) {
    for (var i = 0; i < products.length; i++) {
        if (products[i].id === id) {
            return products[i];
        }
    }
}

function findCartItem(id) {
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === id) {
            return cart[i];
        }
    }
}

function addToCart(id) {
    var item = findCartItem(id);

    if (item) {
        item.quantity += 1;
    } else {
        cart.push({ id: id, quantity: 1 });
    }

    updateCart();
}

function changeQuantity(id, change) {
    var item = findCartItem(id);
    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(id);
    } else {
        updateCart();
    }
}

function removeFromCart(id) {
    var newCart = [];

    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id !== id) {
            newCart.push(cart[i]);
        }
    }

    cart = newCart;
    updateCart();
}

function updateCart() {
    var totalItems = 0;
    var totalPrice = 0;
    var html = "";

    for (var i = 0; i < cart.length; i++) {
        var product = findProduct(cart[i].id);
        var quantity = cart[i].quantity;

        totalItems += quantity;
        totalPrice += product.price * quantity;

        html += '<div class="cart-item">';
        html += '<img src="' + product.image + '" alt="' + product.name + '" class="' + product.imageClass + '" onerror="this.style.visibility=\'hidden\'">';
        html += '<div class="cart-item-info">';
        html += '<p class="cart-item-name">' + product.name + '</p>';
        html += '<p class="cart-item-price">' + formatPrice(product.price) + '</p>';
        html += '<div class="quantity-box">';
        html += '<button data-action="minus" data-id="' + product.id + '">-</button>';
        html += '<span>' + quantity + '</span>';
        html += '<button data-action="plus" data-id="' + product.id + '">+</button>';
        html += '</div>';
        html += '</div>';
        html += '<button class="remove-button" data-action="remove" data-id="' + product.id + '">Remove</button>';
        html += '</div>';
    }

    if (cart.length === 0) {
        html = '<p class="cart-empty">Your cart is empty.</p>';
    }

    cartItems.innerHTML = html;
    cartCount.textContent = totalItems;
    cartTotal.textContent = formatPrice(totalPrice);
}

function openCart() {
    cartDrawer.classList.add("open");
    overlay.classList.add("open");
}

function closeCartDrawer() {
    cartDrawer.classList.remove("open");
    overlay.classList.remove("open");
}

productGrid.addEventListener("click", function (event) {
    var button = event.target.closest(".add-button");

    if (button) {
        addToCart(Number(button.getAttribute("data-id")));
        button.textContent = "Added";
        button.classList.add("added");

        setTimeout(function () {
            button.textContent = "Add to Cart";
            button.classList.remove("added");
        }, 1000);
    }
});

cartItems.addEventListener("click", function (event) {
    var button = event.target.closest("button");

    if (!button) {
        return;
    }

    var id = Number(button.getAttribute("data-id"));
    var action = button.getAttribute("data-action");

    if (action === "plus") {
        changeQuantity(id, 1);
    } else if (action === "minus") {
        changeQuantity(id, -1);
    } else if (action === "remove") {
        removeFromCart(id);
    }
});

for (var i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
        setCategory(this.getAttribute("data-category"));
    });
}

for (var j = 0; j < categoryCards.length; j++) {
    categoryCards[j].addEventListener("click", function () {
        setCategory(this.getAttribute("data-category"));
        document.getElementById("products").scrollIntoView();
    });
}

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartDrawer);
overlay.addEventListener("click", closeCartDrawer);

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("open");
});

navMenu.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
        navMenu.classList.remove("open");
    }
});

showProducts();
updateCart();
