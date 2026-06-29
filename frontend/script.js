let cart = {};
let total = 0;

// =====================
// ADD TO CART
// =====================

function addToCart(name, price)
{
    if (!cart[name])
    {
        cart[name] = {
            qty: 0,
            price: price
        };
    }

    cart[name].qty++;

    updateCart();

    alert(name + " added to cart!");
}

// =====================
// INCREASE ITEM
// =====================

function increaseItem(name, price)
{
    if (!cart[name])
    {
        cart[name] = {
            qty: 0,
            price: price
        };
    }

    cart[name].qty++;

    updateCart();
}

// =====================
// DECREASE ITEM
// =====================

function decreaseItem(name)
{
    if (cart[name])
    {
        cart[name].qty--;

        if (cart[name].qty <= 0)
        {
            delete cart[name];
        }

        updateCart();
    }
}

// =====================
// REMOVE ITEM
// =====================

function removeItem(name)
{
    delete cart[name];

    updateCart();
}

// =====================
// UPDATE CART
// =====================

function updateCart()
{
    let cartItems =
    document.getElementById("cart-items");

    cartItems.innerHTML = "";

    total = 0;

    let totalItems = 0;

    for (let item in cart)
    {
        let qty =
        cart[item].qty;

        let price =
        cart[item].price;

        let subTotal =
        qty * price;

        total += subTotal;

        totalItems += qty;

        cartItems.innerHTML += `

        <li>

            <strong>${item}</strong>

            <br><br>

            <button onclick="decreaseItem('${item}')">
                -
            </button>

            <span style="margin:0 10px;">
                ${qty}
            </span>

            <button onclick="increaseItem('${item}',${price})">
                +
            </button>

            <button onclick="removeItem('${item}')">
                Remove
            </button>

            <br><br>

            ₹${subTotal}

        </li>

        `;
    }

    document.getElementById("total").innerText =
    total;

    document.getElementById("item-count").innerText =
    totalItems;

    document.getElementById("cart-count").innerText =
    totalItems;
}

// =====================
// SHOW PAYMENT
function showPayment()
{
    if (total === 0)
    {
        alert("Please Add Items To Cart");
        return;
    }

    document.getElementById("payment").style.display =
    "block";

    // ADD THIS LINE HERE
    document.getElementById("paymentAmount").innerText =
    total;

    document.getElementById("payment")
    .scrollIntoView({
        behavior: "smooth"
    });
}

// =====================
// GENERATE RECEIPT
// =====================

function generateReceipt()
{
    if (total === 0)
    {
        alert("Cart Is Empty");

        return;
    }

    let receipt = `

        <h3>Royal Spice Restaurant</h3>

        <hr>

        <p>
        Date :
        ${new Date().toLocaleString()}
        </p>

        <hr>

    `;

    for (let item in cart)
    {
        receipt += `

        <p>

            ${item}

            (x${cart[item].qty})

            - ₹${cart[item].qty * cart[item].price}

        </p>

        `;
    }

    receipt += `

        <hr>

        <h3>

            Total Amount :
            ₹${total}

        </h3>

        <p style="color:green;">

            Payment Successful

        </p>

        <p>

            Order Confirmed

        </p>

        <p>

            Thank You For Visiting!

        </p>

    `;

    document.getElementById(
        "receipt-content"
    ).innerHTML = receipt;

    document.getElementById(
        "receipt"
    ).style.display = "block";

    document.getElementById(
        "receipt"
    ).scrollIntoView({
        behavior: "smooth"
    });
    fetch("http://localhost:5000/order", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        total_amount: total
    })
})
.then(response => response.json())
.then(data => {
    console.log(data.message);
})
.catch(error => {
    console.log(error);
});

    alert("Payment Successful!");
}

// =====================
// PRINT RECEIPT
// =====================

function printReceipt()
{
    window.print();

    cart = {};

    total = 0;

    document.getElementById(
        "cart-items"
    ).innerHTML = "";

    document.getElementById(
        "item-count"
    ).innerText = "0";

    document.getElementById(
        "cart-count"
    ).innerText = "0";

    document.getElementById(
        "total"
    ).innerText = "0";

    document.getElementById(
        "receipt-content"
    ).innerHTML =
    "<p>Receipt will appear here</p>";

    document.getElementById(
        "payment"
    ).style.display = "none";

    document.getElementById(
        "receipt"
    ).style.display = "none";

    alert("Thank You For Ordering!");
}

// =====================
// PAGE LOAD
// =====================

window.onload = function()
{
    document.getElementById(
        "item-count"
    ).innerText = "0";

    document.getElementById(
        "cart-count"
    ).innerText = "0";
};