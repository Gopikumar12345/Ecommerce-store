console.log("ShopEase Website Loaded Successfully");

/* =========================
   PRODUCT SEARCH
========================= */

const searchInput = document.querySelector(".search-input");

const productItems = document.querySelectorAll(".products-section .col-lg-3");

if (searchInput) {
  searchInput.addEventListener("keyup", () => {
    let searchValue = searchInput.value.toLowerCase().trim();

    productItems.forEach((item) => {
      let productName = item.querySelector("h5").innerText.toLowerCase();

      let category = item
        .querySelector(".product-category")
        .innerText.toLowerCase();

      let description = item
        .querySelector(".product-description")
        .innerText.toLowerCase();

      if (
        productName.includes(searchValue) ||
        category.includes(searchValue) ||
        description.includes(searchValue)
      ) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
}

/* =========================
   FILTER BUTTONS
========================= */

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    /* Active Button */

    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    let filterValue = button.innerText.toLowerCase();

    productItems.forEach((item) => {
      let category = item
        .querySelector(".product-category")
        .innerText.toLowerCase();

      if (filterValue === "all" || category.includes(filterValue)) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

/* =========================
   CART STORAGE
========================= */

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* =========================
   ADD TO CART
========================= */

const addToCartButtons = document.querySelectorAll(".product-btn");

addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const productCard = button.closest(".product-card");

    const product = {
      name: productCard.querySelector("h5").innerText,

      price: parseInt(
        productCard
          .querySelector(".new-price")
          .innerText.replace("₹", "")
          .replace(/,/g, "")
      ),

      image: productCard.querySelector("img").src,

      category: productCard.querySelector(".product-category").innerText,

      description: productCard.querySelector(".product-description").innerText,

      quantity: 1,
    };

    /* Check Existing Product */

    const existingProduct = cart.find((item) => item.name === product.name);

    if (existingProduct) {
      existingProduct.quantity++;
    } else {
      cart.push(product);
    }

    /* Save Cart */

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    showToast();
  });
});

/* =========================
   CART COUNT
========================= */

function updateCartCount() {
  const cartCount = document.querySelector(".cart-count");

  if (cartCount) {
    let totalItems = 0;

    cart.forEach((item) => {
      totalItems += item.quantity;
    });

    cartCount.innerText = totalItems;
  }
}

updateCartCount();

/* =========================
   DISPLAY CART ITEMS
========================= */

const cartItemsContainer = document.getElementById("cart-items");

const emptyCart = document.getElementById("empty-cart");

function displayCartItems() {
  if (!cartItemsContainer) return;

  cartItemsContainer.innerHTML = "";

  let subtotal = 0;

  /* Empty Cart */

  if (cart.length === 0) {
    emptyCart.classList.remove("d-none");

    document.getElementById("subtotal").innerText = "₹0";

    document.getElementById("shipping").innerText = "₹0";

    document.getElementById("discount").innerText = "₹0";

    document.getElementById("total").innerText = "₹0";

    document.getElementById("checkout-btn").disabled = true;

    return;
  } else {
    emptyCart.classList.add("d-none");

    document.getElementById("checkout-btn").disabled = false;
  }

  /* Cart Products */

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;

    subtotal += itemTotal;

    cartItemsContainer.innerHTML += `

      <div class="cart-item">

        <img src="${item.image}" alt="">

        <div class="cart-content">

          <span class="cart-category">
            ${item.category}
          </span>

          <h4>${item.name}</h4>

          <p class="cart-description">
            ${item.description}
          </p>

          <div class="cart-price">
            ₹${item.price.toLocaleString()}
          </div>

          <div class="cart-bottom">

            <div class="quantity-box">

              <button onclick="decreaseQuantity(${index})">
                -
              </button>

              <span>${item.quantity}</span>

              <button onclick="increaseQuantity(${index})">
                +
              </button>

            </div>

            <div class="item-total">
              ₹${itemTotal.toLocaleString()}
            </div>

            <button
              class="remove-btn"
              onclick="removeItem(${index})"
            >

              <i class="fa-solid fa-trash"></i>

              Remove

            </button>

          </div>

        </div>

      </div>

    `;
  });

  /* Summary Calculation */

  const shipping = subtotal > 0 ? 199 : 0;

  const discount = subtotal >= 5000 ? 500 : 0;

  const total = subtotal + shipping - discount;

  document.getElementById(
    "subtotal"
  ).innerText = `₹${subtotal.toLocaleString()}`;

  document.getElementById(
    "shipping"
  ).innerText = `₹${shipping.toLocaleString()}`;

  document.getElementById(
    "discount"
  ).innerText = `-₹${discount.toLocaleString()}`;

  document.getElementById("total").innerText = `₹${total.toLocaleString()}`;
}

displayCartItems();

/* =========================
   REMOVE ITEM
========================= */

function removeItem(index) {
  cart.splice(index, 1);

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();

  displayCartItems();
}

/* =========================
   INCREASE QUANTITY
========================= */

function increaseQuantity(index) {
  cart[index].quantity++;

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();

  displayCartItems();
}

/* =========================
   DECREASE QUANTITY
========================= */

function decreaseQuantity(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity--;
  } else {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();

  displayCartItems();
}

/* =========================
   TOAST MESSAGE
========================= */

function showToast() {
  const toast = document.createElement("div");

  toast.classList.add("custom-toast");

  toast.innerHTML = `
    <i class="fa-solid fa-circle-check"></i>
    Product Added To Cart
  `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("show");
  }, 100);

  setTimeout(() => {
    toast.classList.remove("show");

    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 2500);
}

console.log("Products & Cart System Loaded Successfully");
