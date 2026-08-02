const products = [{
        index: 1,
        id: 'p1',
        name: 'Samsung TV',
        price: 500,
        image: 'images/product1.png'
    },
    {
        index: 2,
        id: 'p2',
        name: 'Pixel 4a',
        price: 250,
        image: 'images/product2.png'
    },
    {
        index: 3,
        id: 'p3',
        name: 'PS 5',
        price: 300,
        image: 'images/product3.png'
    },
    {
        index: 4,
        id: 'p4',
        name: 'MacBook Air',
        price: 800,
        image: 'images/product4.png'
    },
    {
        index: 5,
        id: 'p5',
        name: 'Apple Watch',
        price: 950,
        image: 'images/product5.png'
    },
    {
        index: 6,
        id: 'p6',
        name: 'Air Pods',
        price: 750,
        image: 'images/product6.png'
    },

]


const gadgets = document.getElementById("gadgets");

products.forEach(product => {

    gadgets.innerHTML += `
        <div class="gad-container">
            <div class="gad-item">

                <div class="image-box">
                    <img src="${product.image}" alt="${product.name}">

                    <div class="price">
                        <div>
                            <h3>Price</h3>
                            <h5>GHS ${product.price.toLocaleString()}</h5>
                        </div>
                    </div>
                </div>

                <div class="gad-name">
                    <h3>${product.name}</h3>
                </div>

                <div class="addtocart" id="btn-${product.id}" onclick="addToCart('${product.id}')">
                    <span class="cart-text">Add to Cart</span>

                    <i class="fa-solid fa-trash trash-icon"
                    onclick="removeCartItem('${product.id}', event)"></i>
                </div>

            </div>
        </div>
    `;

});

//closing nd opening modal
const cartBtn = document.getElementById("cartBtn");
const cartModal = document.getElementById("cartModal");
const closeCart = document.getElementById("closeCart");
const closeSummary = document.getElementById("closeSummary");
const continueShopping = document.getElementById("continueShopping");



cartBtn.addEventListener("click", () => {
    cartModal.classList.add("active");
});

closeCart.addEventListener("click", () => {
    cartModal.classList.remove("active");
});

cartModal.addEventListener("click", (e) => {

    if (e.target === cartModal) {
        cartModal.classList.remove("active");
    }

});

closeSummary.addEventListener("click", () => {
    cartModal.classList.remove("active");
});

continueShopping.addEventListener("click", () =>{
    cartModal.classList.remove("active");
})


