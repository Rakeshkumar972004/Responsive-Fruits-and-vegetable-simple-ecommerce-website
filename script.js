// HEART TOGGLE FUNCTIONALITY
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.bx-heart').forEach(heart => {
    heart.addEventListener('click', () => {
      heart.classList.toggle('active');
      // Switch between outline and filled heart
      heart.classList.toggle('bxs-heart'); // filled
      heart.classList.toggle('bx-heart');  // outline
    });
  });

  // SWIPER INITIALIZATION
  const swiper = new Swiper('.swiper', {
    loop: true,
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });
});
let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = ()=>{
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}
window.onscroll = ()=>{

    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
} 
//Cart summary

  const cartIcons = document.querySelectorAll('.bx-cart-alt');
  const cartCount = document.getElementById('cart-count');
  const cartTotal = document.getElementById('cart-total');
  const cartDiscountedTotal = document.getElementById('cart-discounted-total');

  let totalItems = 0;
  let totalPrice = 0;

  cartIcons.forEach((icon, index) => {
    icon.addEventListener('click', () => {
      const productBox = icon.closest('.box');
      const priceText = productBox.querySelector('.price').textContent;
      const discountText = productBox.querySelector('.discount');

      // Extract price as number
      const price = parseFloat(priceText.replace('$', '').trim());

      // Extract discount percent, default to 0 if not present
      let discountPercent = 0;
      if (discountText) {
        discountPercent = parseFloat(discountText.textContent.replace('-', '').replace('%', ''));
      }

      // Calculate discounted price
      const discountedPrice = price - (price * (discountPercent / 100));

      // Update totals
      totalItems++;
      totalPrice += price;

      // Update UI
      cartCount.textContent = totalItems;
      cartTotal.textContent = totalPrice.toFixed(2);
      cartDiscountedTotal.textContent = (parseFloat(cartDiscountedTotal.textContent) + discountedPrice).toFixed(2);
    });
  });