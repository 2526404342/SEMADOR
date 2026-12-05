
let cart = JSON.parse(localStorage.getItem("semadorCart")) || [];

// Convert existing cart products into products with quantities
cart = cart.map(item => ({
    ...item,
    quantity: item.quantity || 1
}));

function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    if (product) {
        const existingProduct = cart.find(item => item.id === productId);

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        saveCart();
        updateCartCount();
        alert(product.name + " added to cart!");
    }
}

function saveCart() {
    localStorage.setItem("semadorCart", JSON.stringify(cart));
}

function updateCartCount() {
    const cartButton = document.querySelector("#cart-button");

    if (cartButton) {
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartButton.textContent = `Cart (${count})`;
    }
}

function displayCart() {
    const cartItems = document.querySelector("#cart-items");
    const cartTotal = document.querySelector("#cart-total");

    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach((product, index) => {
        total += product.price * product.quantity;

        cartItems.innerHTML += `
            <div class="product-card">
                <h3>${product.name}</h3>
                <p>Price: GH₵ ${product.price.toFixed(2)}</p>
                <p>Quantity: ${product.quantity}</p>

                <button onclick="changeQuantity(${index}, -1)">−</button>
                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="removeFromCart(${index})">Remove</button>

                <p>Subtotal: GH₵ ${(product.price * product.quantity).toFixed(2)}</p>
            </div>
        `;
    });

    cartTotal.textContent = `Total: GH₵ ${total.toFixed(2)}`;
}

function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    updateCartCount();
    displayCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartCount();
    displayCart();
}

updateCartCount();
displayCart();


function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add products first.");
        return;
    }

    const phoneNumber = "233533534287";

    let message = "Hello Semador! I would like to place an order:\n\n";

    let total = 0;

    cart.forEach(product => {
        const subtotal = product.price * product.quantity;
        total += subtotal;

        message += `${product.name} - Quantity: ${product.quantity} - GH₵ ${subtotal.toFixed(2)}\n`;
    });

    message += `\nTotal: GH₵ ${total.toFixed(2)}`;
    message += "\n\nPlease let me know how to proceed. Thank you!";

    const whatsappLink =
        `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappLink, "_blank");
}
