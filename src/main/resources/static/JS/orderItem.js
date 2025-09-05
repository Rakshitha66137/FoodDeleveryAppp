const menus = JSON.parse(sessionStorage.getItem('menus') || '{}');
function getParam(name) {
  let results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
  return results ? results[1] : undefined;
}
// For demo, copy the `menus` object from menu.js here or save it in sessionStorage when menu.js loads.
document.addEventListener('DOMContentLoaded', () => {
  // If menus not in session, try to get from menu.js
  if (Object.keys(menus).length === 0) {
    // fallback: fetch menus from menu.js and put in sessionStorage if not already
    // ... or copy the menus object here manually for demo purposes
  }
  const rid = getParam('rid');
  const mid = getParam('mid');
  let item = null;
  if (menus[rid]) item = menus[rid].find(m => m.id == mid);
  if (item) {
    document.getElementById('itemName').innerText = item.name;
    document.getElementById('itemImg').src = item.img;
    document.getElementById('itemImg').alt = item.name;
    document.getElementById('itemDesc').innerText = item.desc;
    document.getElementById('itemPrice').innerText = 'Price: ₹' + item.price;
  } else {
    document.getElementById('itemName').innerText = "Item not found.";
  }
});