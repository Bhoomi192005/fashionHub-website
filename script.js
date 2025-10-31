
// "Shop Now" button alert
document.getElementById("shopNowBtn").addEventListener("click", function() {
  alert("Welcome to FashionHub! Scroll down to explore our best sellers 👗👜👟");
});

// "Add to Cart" button alerts
const buttons = document.querySelectorAll(".buy-btn");
buttons.forEach(button => {
  button.addEventListener("click", () => {
    alert("✅ Item added to your cart!");
  });
});
