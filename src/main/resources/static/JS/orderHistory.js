function renderOrders() {
  const orderList = document.getElementById('orderList');
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  orderList.innerHTML = '';
  if (!orders.length) {
    orderList.innerHTML = "<p>No orders yet.</p>";
  } else {
    orders.slice().reverse().forEach(o => {
      let total = o.items.reduce((t, it) => t + it.price * it.qty, 0);
      let html = `<div class="order-card">
        <div>Placed: <span class="small">${o.placedAt}</span></div>
        <div class="order-status">${o.status}</div>
        <table class="order-items"><tbody>`;
      o.items.forEach(it => {
        html += `<tr>
          <td>${it.name} (${it.qty}x)</td>
          <td>₹${it.price * it.qty}</td>
          <td><a href="orderItem.html?rid=${it.rid}&mid=${it.id}">Details</a></td>
        </tr>`;
      });
      html += `</tbody></table>
        <div class="small" style="text-align:right;">Total: ₹${total}</div>
      </div>`;
      orderList.innerHTML += html;
    });
  }
}
document.addEventListener('DOMContentLoaded', renderOrders);