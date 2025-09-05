document.getElementById('checkoutForm').onsubmit = function(e) {
  e.preventDefault();
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  if (!cart.length) {
    alert("Cart is empty!");
    return;
  }
  let orders = JSON.parse(localStorage.getItem('orders') || '[]');
  orders.push({
    items: cart,
    placedAt: new Date().toLocaleString(),
    status: "Order Placed"
  });
  localStorage.setItem('orders', JSON.stringify(orders));
  localStorage.removeItem('cart');
  document.getElementById('orderMsg').innerText = "Order placed! Track from Order History.";
  setTimeout(() => { window.location = "orderHistory.html"; }, 1200);
}