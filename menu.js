// ====== NAVBAR TOGGLE (Mobile Menu) ======
const menuBtn = document.getElementById("menu-btn");
const navBar = document.querySelector(".nav-bar");

menuBtn.addEventListener("click", function() {
  navBar.classList.toggle("active");
});


// ====== ADD TO CART SYSTEM ======
const addToCartButtons = document.querySelectorAll(".menu-item .btn");
const cartList = document.getElementById("cart-list");
const emptyCartMsg = document.getElementById("empty-cart");
const totalAmount = document.querySelector("#total-amount");

let cartItems = [];
let total = 0;

// Update cart display
function updateCart() {
  cartList.innerHTML = ""; // clear existing items

  if (cartItems.length === 0) {
    emptyCartMsg.style.display = "block";
  } else {
    emptyCartMsg.style.display = "none";
    cartItems.forEach((item, index) => {
      const li = document.createElement("li");
      li.textContent = `${item.name} - ₦${item.price}`;
      li.style.marginBottom = "8px";

      const removeBtn = document.createElement("button");
      removeBtn.innerHTML = "×";
      removeBtn.style.marginLeft = "10px";
      removeBtn.style.background = "transparent";
      removeBtn.style.border = "none";
      removeBtn.style.color = "red";
      removeBtn.style.cursor = "pointer";

      // Remove item from cart
      removeBtn.addEventListener("click", () => {
        total -= item.price; // subtract its price
        cartItems.splice(index, 1);
        updateCart();
        updateCartCount();
        updateTotal();
      });

      li.appendChild(removeBtn);
      cartList.appendChild(li);
    });
  }
}

// Update total amount text
function updateTotal() {
  totalAmount.textContent = `₦${total}`;
}

// Add to cart logic
addToCartButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const menuItem = e.target.closest(".menu-item");
    const itemName = menuItem.querySelector("h3").textContent;
    const itemPrice = parseInt(
      menuItem.querySelector(".price").textContent.replace("₦", "")
    );

    cartItems.push({ name: itemName, price: itemPrice });
    total += itemPrice;

    updateCart();
    updateCartCount();
    updateTotal();
  });
});


// ====== CART ITEM COUNT ======
const cartContainer = document.querySelector(".cart h3");
const cartCountBadge = document.createElement("span");
cartCountBadge.style.background = "var(--warning)";
cartCountBadge.style.color = "#212529";
cartCountBadge.style.fontWeight = "600";
cartCountBadge.style.padding = "3px 8px";
cartCountBadge.style.borderRadius = "10px";
cartCountBadge.style.marginLeft = "8px";
cartContainer.appendChild(cartCountBadge);

function updateCartCount() {
  cartCountBadge.textContent = cartItems.length;
}
updateCartCount();


// ====== SEARCH BAR FILTER ======
const searchInput = document.querySelector(".search input");
const menuItems = document.querySelectorAll(".menu-item");


searchInput.addEventListener("input", () => {
  const searchTerm = searchInput.value.toLowerCase();

  menuItems.forEach((item) => {
    const name = item.querySelector("h3").textContent.toLowerCase();
    const desc = item.querySelector(".desc").textContent.toLowerCase();

    if (name.includes(searchTerm) || desc.includes(searchTerm)) {
      item.style.display = "flex";
    } else {
            item.style.display = "none";
    }
  });
});


// ====== CLEAR CART ======
const clearCartBtn = document.getElementById("clear-cart");
clearCartBtn.addEventListener("click", function() {
  cartItems = [];
  total = 0;
  updateCart();
  updateCartCount();
  updateTotal();
});
