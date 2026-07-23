//recording to cart
let cart = [];

function addToCart(id) {

    // Check if the item is already in the cart
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        return; // Don't add it again
    }

    // Find the product
    const product = products.find(product => product.id === id);

    // Add quantity for future use
    product.quantity = 1;

    // Add to cart
    cart.push(product);

    // Update badge
    document.getElementById("cartBadge").textContent = cart.length;

    // Change button
    const button = document.getElementById(`btn-${id}`);

    button.innerHTML = "<h5>Added to Cart</h5>";
    button.classList.add("added");

    console.log(cart);
    displayCart();
}


//displaying added to cart
const cartBody = document.getElementById("cartBody");
const emptyCartMessage = document.getElementById("emptyCartMessage");




function displayCart() {
    //empty table first or no cart
    cartBody.innerHTML = "";

    if (cart.length === 0){
        emptyCartMessage.style.display = "block";
    }else if (cart.length > 0) 
        {
            emptyCartMessage.style.display = "none";
        }
    cart.forEach((item, index) => {
        cartBody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.name}</td>
                <td>GHS ${(item.price * item.quantity).toLocaleString()}</td>
                <td>
                    <button class="minus" onclick="decreaseQuantity('${item.id}')">-</button>
                    <span class="qty">${item.quantity}</span>
                    <button class="plus" onclick="increaseQuantity('${item.id}')">+</button>
                </td>
                <td>
                    <button class="out" onclick="removeCartItem('${item.id}')">Remove</button>
                </td>
            </tr>
        `
    });
    totalAmount.textContent = calculateTotal();
    resetCheckout();
};

//remove
function removeCartItem(id) {
    cart = cart.filter(item => item.id !== id);

    //update bagde
    document.getElementById("cartBadge").textContent = cart.length;

    // Change button
    const button = document.getElementById(`btn-${id}`);

    button.innerHTML = "<h5>Add to Cart</h5>";
    button.classList.remove("added");

    //update cart table
    displayCart();
};

function increaseQuantity(id) {

    // Step 1: Find the item
    const existingItem = cart.find(item => item.id === id);

    // Step 2: Increase its quantity
    existingItem.quantity++;

    // Step 3: Redisplay the cart
    displayCart();

};

function decreaseQuantity(id) {

    // Find the item
    const existingItem = cart.find(item => item.id === id);

    // decrease if quantity is greater than 1
    if (existingItem.quantity > 1) {
        existingItem.quantity--;
    }

    // Refresh the cart
    displayCart();
};

let totalAmount = document.getElementById("totalAmount");

function calculateTotal() {

    let total = 0;

    cart.forEach(item => {
        total = total + (item.price * item.quantity);
    });

    return total;

};

//checkout

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const summarySection = document.getElementById("summaryBody");
const cartSection = document.getElementById("cartBodySection");

function checkout() {
    const name = fullName.value;
    const userEmail = email.value;
    const userPhone = phone.value;

    //validate
    if (name == "") {
        alert("Please enter your name");
        return;
    };
    if (userEmail == "") {
        alert("Please enter your email");
        return;
    };
    if (userPhone == "") {
        alert("Please enter your phone number");
        return;
    };

    //empty cart
    if (cart.length == 0) {
        alert("Cart is Empty");
        return;
    };

    const amount = calculateTotal() * 100;

    const handler = PaystackPop.setup({
        key: "pk_test_4a73a3c771540bbe43c626adc953a33039f70794",
        email: userEmail,
        amount: amount,
        currency: "GHS",
        ref: "EMS-" + Date.now(),

        callback: function(response){
            cartSection.style.display = "none";

            summarySection.style.display = "Block";

            document.getElementById("customerName").textContent = name;

            document.getElementById("paymentReference").textContent = response.reference;

            showSummary();

            cart.forEach(item => {
                const button = document.getElementById(`btn-${item.id}`);

                button.innerHTML = `<h5>Add to Cart</h5>`;
                button.classList.remove("added");
            })

            cart = [];

            document.getElementById("cartBadge").textContent = cart.length;

            fullName.value = "";
            email.value = "";
            phone.value = "";
        }
    });

    handler.openIframe();
};

const summaryItems = document.getElementById("summaryItems");

function showSummary() {
    summaryItems.innerHTML = "";

    cart.forEach((item, index) => {
        summaryItems.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.name}</td>
                <td>${item.quantity}</td>
            </tr>
        `;
    });

    
};

function resetCheckout() {

    cartSection.style.display = "block";
    summarySection.style.display = "none";

    summaryItems.innerHTML = "";

}