let carts = document.querySelectorAll(".cart");
let total = document.querySelector(".total b");
let counter = 0;
carts.forEach((cart) => {
  cart.addEventListener("click", (e) => {
    e.preventDefault();
    let cartPrice = +cart.getAttribute("data-price");
    if (cart.classList.toggle("cart-active")) {
      counter += cartPrice;
    } else {
      counter -= cartPrice;
    }
    total.textContent = `$${counter}`;
  });
});