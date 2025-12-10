let cartCount = 0;
let cartSubtotal = 0.00;

document.addEventListener("DOMContentLoaded", function() {
  initializeSlider();
  
  const addToCartButtons = document.querySelectorAll(".add-to-cart");
  addToCartButtons.forEach(button => {
    button.addEventListener("click", addToCart);
  });
});

function addToCart(event) {
  const menuItem = event.target.closest(".menu-item");
  const price = parseFloat(menuItem.dataset.price);
  
  cartCount++;
  cartSubtotal += price;
  
  updateCartSummary();
}

function updateCartSummary() {
  document.getElementById("cart-count").textContent = cartCount;
  document.getElementById("cart-subtotal").textContent = cartSubtotal.toFixed(2);
}

// Slider functionality
const slides = document.querySelectorAll(".slides img");
let slideIndex = 0;
let intervalId = null;

function initializeSlider() {
  if (slides.length > 0) {
    slides[slideIndex].classList.add("displaySlide");
    intervalId = setInterval(nextSlide, 5000);
  }
}

function showSlide(index) {
  if (index >= slides.length) {
    slideIndex = 0;
  } else if (index < 0) {
    slideIndex = slides.length - 1;
  }

  slides.forEach(slide => {
    slide.classList.remove("displaySlide");
  });
  slides[slideIndex].classList.add("displaySlide");
}

function prevSlide() {
  clearInterval(intervalId);
  slideIndex--;
  showSlide(slideIndex);
}

function nextSlide() {
  slideIndex++;
  showSlide(slideIndex);
}

document.addEventListener('DOMContentLoaded', () => {
  const cart = [];
  const addToCartButtons = document.querySelectorAll('.add-to-cart');
  const cartCountElement = document.getElementById('cart-count');
  const cartSubtotalElement = document.getElementById('cart-subtotal');
  const cartItemsElement = document.getElementById('cart-items');

  addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
      const menuItem = button.closest('.menu-item');
      const itemName = menuItem.querySelector('h3').innerText;
      const itemPrice = parseFloat(menuItem.querySelector('p').innerText.replace('$', ''));
      const item = cart.find(cartItem => cartItem.name === itemName);

      if (item) {
        item.quantity++;
      } else {
        cart.push({ name: itemName, price: itemPrice, quantity: 1 });
      }

      updateCart();
    });
  });

  function updateCart() {
    cartCountElement.innerText = cart.length;
    let subtotal = 0;
    cartItemsElement.innerHTML = '';

    cart.forEach(item => {
      subtotal += item.price * item.quantity;

      const cartItemElement = document.createElement('div');
      cartItemElement.classList.add('cart-item');
      cartItemElement.innerHTML = `
        <p>${item.name} x ${item.quantity}</p>
        <button data-item="${item.name}">Remove</button>
      `;

      cartItemElement.querySelector('button').addEventListener('click', (e) => {
        const itemName = e.target.getAttribute('data-item');
        removeFromCart(itemName);
      });

      cartItemsElement.appendChild(cartItemElement);
    });

    cartSubtotalElement.innerText = subtotal.toFixed(2);
  }

  function removeFromCart(itemName) {
    const itemIndex = cart.findIndex(cartItem => cartItem.name === itemName);

    if (itemIndex > -1) {
      cart.splice(itemIndex, 1);
      updateCart();
    }
  }

  const reservationForm = document.querySelector('.reservation-form form');
  reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Reservation submitted!');
    reservationForm.reset();
  });
});
