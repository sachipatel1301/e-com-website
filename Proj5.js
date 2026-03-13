// Get the cart count element
const cartCountElement = document.getElementById('cart-count');

// Initialize the cart count to 0
let cartCount = 0;

// Update the cart count display
function updateCartCount() {
  cartCountElement.textContent = cartCount;
}

// Add event listeners to the "Add to Cart" buttons
const addToCartButtons = document.querySelectorAll('.product button');
addToCartButtons.forEach((button) => {
  button.addEventListener('click', (event) => {
    // Get the product details
    const product = event.target.parentNode;
    const productName = product.querySelector('h3').textContent;
    const productPrice = product.querySelector('p').textContent;

    // Add the product to the cart
    cartCount++;
    updateCartCount();

    // Display the cart contents
    const cartContents = document.getElementById('cart-contents');
    const cartItem = document.createElement('div');
    cartItem.innerHTML = `
      <h3>${productName}</h3>
      <p>${productPrice}</p>
    `;
    cartContents.appendChild(cartItem);
  });
});

// Initialize the cart contents display
const cartContents = document.getElementById('cart-contents');
cartContents.innerHTML = '';

// Update the cart contents display when the cart count changes
function updateCartContents() {
  if (cartCount === 0) {
    cartContents.innerHTML = '';
  } else {
    cartContents.innerHTML = `
      <h2>Cart Contents</h2>
      ${Array(cartCount).fill().map((_, index) => `
        <div>
          <h3>Product ${index + 1}</h3>
          <p>$19.99</p>
        </div>
      `).join('')}
    `;
  }
}

// Call the updateCartContents function when the cart count changes
updateCartContents();