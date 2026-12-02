
let cart = {};

const exchangeRate = 4100;


function formatUSD(amount) {
    return "$" + amount.toFixed(2);
}

function getProduct(id) {
    const card = document.querySelector(
        `.product-card[data-id="${id}"]`
    );

    if (!card) return null;

    return {
        id: id,
        name: card.dataset.name,
        price: Number(card.dataset.price)
    };
}

function addToCart(id) {
    const product = getProduct(id);

    if (!product) return;

    if (cart[id]) {
        cart[id].quantity++;
    } else {
        cart[id] = {
            ...product,
            quantity: 1
        };
    }

    renderCart();
}

function changeQuantity(id, amount) {
    if (!cart[id]) return;

    cart[id].quantity += amount;

    if (cart[id].quantity <= 0) {
        delete cart[id];
    }

    renderCart();
}

function removeProduct(id) {
    delete cart[id];
    renderCart();
}

function getSubtotal() {
    let subtotal = 0;

    for (let id in cart) {
        subtotal += cart[id].price * cart[id].quantity;
    }

    return subtotal;
}

function getVAT() {
    return getSubtotal() * 0.10;
}

function getTotal() {
    return getSubtotal() + getVAT();
}

function renderCart() {
    const cartItems = document.getElementById("cartItems");

    let count = 0;

    for (let id in cart) {
        count += cart[id].quantity;
    }

    document.getElementById("cartCount").textContent = count;

    if (count === 0) {
        cartItems.innerHTML =
            '<div class="empty">Your cart is empty</div>';
    } else {
        cartItems.innerHTML = "";

        for (let id in cart) {
            const item = cart[id];

            cartItems.innerHTML += `
                <div class="cart-item">
                    <div>
                        <h4>${item.name}</h4>
                        <p>${formatUSD(item.price)}</p>

                        <div class="quantity">
                            <button onclick="changeQuantity('${id}', -1)">-</button>
                            <span>${item.quantity}</span>
                            <button onclick="changeQuantity('${id}', 1)">+</button>
                        </div>
                    </div>

                    <div>
                        <p>${formatUSD(item.price * item.quantity)}</p>

                        <button class="remove-btn"
                                onclick="removeProduct('${id}')">
                            Remove
                        </button>
                    </div>
                </div>
            `;
        }
    }

    document.getElementById("subtotal").textContent =
        formatUSD(getSubtotal());

    document.getElementById("vat").textContent =
        formatUSD(getVAT());

    document.getElementById("total").textContent =
        formatUSD(getTotal());

    document.getElementById("checkoutTotal").textContent =
        formatUSD(getTotal());

    document.getElementById("checkoutRiel").textContent =
        Math.round(getTotal() * exchangeRate).toLocaleString() + " ៛";
}

function openCart() {
    document.getElementById("cartModal").style.display = "flex";
}

function closeCart() {
    document.getElementById("cartModal").style.display = "none";
}

function openCheckout() {
    if (Object.keys(cart).length === 0) {
        alert("Your cart is empty!");
        return;
    }

    closeCart();

    document.getElementById("checkoutModal").style.display = "flex";
}

function closeCheckout() {
    document.getElementById("checkoutModal").style.display = "none";
}

function clearCart() {
    cart = {};
    renderCart();
}

document.getElementById("searchInput").addEventListener("input", function () {
    const searchValue = this.value.toLowerCase();

    document.querySelectorAll(".product-card").forEach(function (product) {
        const name = product.dataset.name.toLowerCase();

        product.style.display =
            name.includes(searchValue) ? "block" : "none";
    });
});

document.getElementById("checkoutForm").addEventListener("submit", function (event) {
    event.preventDefault();

    if (Object.keys(cart).length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = document.getElementById("customerName").value;
    const phone = document.getElementById("customerPhone").value;
    const address = document.getElementById("customerAddress").value;

    const payment = document.querySelector(
        'input[name="payment"]:checked'
    ).value;

    alert(
        "Order placed successfully!\n\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Address: " + address + "\n" +
        "Payment: " + payment + "\n" +
        "Total: " + formatUSD(getTotal())
    );

    cart = {};
    renderCart();
    closeCheckout();

    document.getElementById("checkoutForm").reset();
});

renderCart();