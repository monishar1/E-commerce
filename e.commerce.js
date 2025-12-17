// // Show the side navbar
// function shownavbar() {
//     const navbar = document.querySelector(".side-navbar");
//     navbar.style.left = "0";   
// }

// // Close the side navbar
// function closenavbar() {
//     const navbar = document.querySelector(".side-navbar");
//     navbar.style.left = "-600px";  
// }
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Function to show toast notification
function showToast(message) {
  // Create toast div
  const toast = document.createElement("div");
  toast.innerText = message;
  toast.style.position = "fixed";
  toast.style.bottom = "20px";
  toast.style.right = "20px";
  toast.style.padding = "10px 20px";
  toast.style.backgroundColor = "rgba(0,0,0,0.8)";
  toast.style.color = "#fff";
  toast.style.borderRadius = "5px";
  toast.style.zIndex = "9999";
  toast.style.opacity = "0";
  toast.style.transition = "opacity 0.5s";

  document.body.appendChild(toast);

  // fade in
  setTimeout(() => {
    toast.style.opacity = "1";
  }, 100);

  // fade out & remove
  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => {
      document.body.removeChild(toast);
    }, 500);
  }, 2000);  // visible for 2 seconds
}

document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".card-box button");

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      const card = button.parentElement;
      const img = card.querySelector("img").src;
      const name = card.querySelector("h3, h4")?.innerText || "Product " + (index + 1);

      const product = {
        id: index + 1,
        name: name,
        image: img
      };

      cart.push(product);
      localStorage.setItem("cart", JSON.stringify(cart));

      showToast(name + " added to cart!");
    });
  });
});

// Add to cart
const products = [
    { title: "Football", img: "assets/css/images/sports-1.jpg" },
    { title: "Hockey", img: "assets/css/images/sports-2.jpg" },
    { title: "Cricket Bat", img: "assets/css/images/sports-3.jpg" },
    { title: "Tennis Racket", img: "assets/css/images/sports-4.jpg" },
    { title: "Shuttlecock", img: "assets/css/images/sports-5.jpg" },
    { title: "Basketball", img: "assets/css/images/sports-6.jpg" },
    { title: "Volleyball", img: "assets/css/images/sports-7.jpg" },
    { title: "Running Shoes", img: "assets/css/images/sports-8.jpg" },
    { title: "Gym Gloves", img: "assets/css/images/sports-9.jpg" },
    { title: "Skateboard", img: "assets/css/images/sports-10.jpg" },
    { title: "Boxing Gloves", img: "assets/css/images/sports-11.jpg" },
    { title: "Swimming Goggles", img: "assets/css/images/sports-12.jpg" },
    { title: "Karate Belt", img: "assets/css/images/sports-13.jpg" },
    { title: "Golf Stick", img: "assets/css/images/sports-14.jpg" },
    { title: "Badminton Racket", img: "assets/css/images/sports-15.jpg" },
    { title: "Shortput", img:"assets/css/images/sports-16.jpg"}
];

const grid = document.getElementById("product-grid");

function loadProducts() {
    grid.innerHTML = products.map(p => `
        <div class="card-box">
            <img src="${p.img}" alt="${p.title}">
            <h4>${p.title}</h4>
            <button class="add-to-cart" 
                    data-title="${p.title}" 
                    data-img="${p.img}">

                Add to Cart
            </button>
        </div>
    `).join("");

    attachCartListeners();
}

function attachCartListeners() {
    const addButtons = document.querySelectorAll(".add-to-cart");
    
    addButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const title = btn.dataset.title;
            const img = btn.dataset.img;

            saveToCart(title, img);
            showPopup(`${title} added to cart`);
        });
    });
}

loadProducts();




// Get all Add to Cart buttons
const cartButtons = document.querySelectorAll(".add-to-cart");

// Get popup elements
const popup = document.getElementById("cart-popup");
const popupMsg = document.getElementById("cart-popup-msg");

cartButtons.forEach(button => {
    button.addEventListener("click", () => {
        const title = button.dataset.title;
        const img = button.dataset.img;

        addToCart(title, img);
        showPopup(`${title} added to cart`);
    });
});

// Add item to LocalStorage Cart
function addToCart(title, img) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        title: title,
        img: img,
        qty: 1
    });

    localStorage.setItem("cart", JSON.stringify(cart));
}

// Show popup
function showPopup(message) {
    popupMsg.textContent = message;
    popup.style.display = "block";

    setTimeout(() => {
        popup.style.display = "none";
    }, 2000);
}





