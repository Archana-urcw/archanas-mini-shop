var products = [
  { id: 1, name: "Notebook", price: 120, emoji: "📓" },
  { id: 2, name: "Pen Pack", price: 80, emoji: "🖊️" },
  { id: 3, name: "Desk Lamp", price: 650, emoji: "💡" },
  { id: 4, name: "Water Bottle", price: 299, emoji: "💧" },
  { id: 5, name: "Backpack", price: 899, emoji: "🎒" },
  { id: 6, name: "Headphones", price: 999, emoji: "🎧" },
  { id: 7, name: "Coffee Mug", price: 199, emoji: "☕" },
  { id: 8, name: "Plant Pot", price: 350, emoji: "🪴" }
];

var cart = JSON.parse(localStorage.getItem("cart") || "{}");

function money(n) { return n.toLocaleString("en-IN", { style: "currency", currency: "INR" }); }

function addToCart(id) { cart[id] = (cart[id] || 0) + 1; save(); }

function changeQuantity(id, delta) {
  cart[id] = (cart[id] || 0) + delta;
  if (cart[id] <= 0) delete cart[id];
  save();
}

function totals() {
  var subtotal = Object.keys(cart).reduce(function(sum, id) {
    var p = products.find(function(x) { return x.id === Number(id); });
    return sum + p.price * cart[id];
  }, 0);
  var delivery = subtotal > 0 && subtotal < 500 ? 40 : 0;
  return { subtotal: subtotal, delivery: delivery, total: subtotal + delivery };
}

function save() { localStorage.setItem("cart", JSON.stringify(cart)); render(); }

function render() {
  var box = document.getElementById("products");
  box.innerHTML = "";
  products.forEach(function(p) {
    var div = document.createElement("div");
    div.className = "card";
    div.innerHTML = '<div class="emoji">' + p.emoji + '</div><h3></h3><p></p><button>Add to Cart</button>';
    div.querySelector("h3").textContent = p.name;
    div.querySelector("p").textContent = money(p.price);
    div.querySelector("button").onclick = function() { addToCart(p.id); };
    box.append(div);
  });

  var cartBox = document.getElementById("cart");
  cartBox.innerHTML = "";
  var count = 0;
  Object.keys(cart).forEach(function(id) {
    var p = products.find(function(x) { return x.id === Number(id); });
    var qty = cart[id]; count += qty;
    var row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = '<span></span><span><button>-</button> <b></b> <button>+</button> <button>Remove</button></span><b></b>';
    row.querySelectorAll("span")[0].textContent = p.name + " - " + money(p.price);
    row.querySelector("b").textContent = qty;
    var btns = row.querySelectorAll("button");
    btns[0].onclick = function() { changeQuantity(p.id, -1); };
    btns[1].onclick = function() { changeQuantity(p.id, 1); };
    btns[2].onclick = function() { changeQuantity(p.id, -qty); };
    row.querySelectorAll("b")[1].textContent = money(p.price * qty);
    cartBox.append(row);
  });
  if (count === 0) cartBox.textContent = "Your cart is empty. Add some products!";

  var t = totals();
  document.getElementById("count").textContent = count;
  document.getElementById("subtotal").textContent = money(t.subtotal);
  document.getElementById("delivery").textContent = money(t.delivery);
  document.getElementById("total").textContent = money(t.total);
}

document.getElementById("checkoutBtn").onclick = function() {
  var t = totals();
  if (t.total === 0) { alert("Cart is empty!"); return; }
  document.getElementById("orderSummary").textContent = "Items: " + document.getElementById("count").textContent + " | Subtotal: " + money(t.subtotal) + " | Delivery: " + money(t.delivery) + " | Total to pay (Demo): " + money(t.total);
  document.getElementById("checkoutDialog").showModal();
};
document.getElementById("closeBtn").onclick = function() { document.getElementById("checkoutDialog").close(); };
document.getElementById("confirmBtn").onclick = function() {
  cart = {}; save();
  document.getElementById("checkoutDialog").close();
  alert("Order placed! Thank you - DEMO ONLY");
};

render();