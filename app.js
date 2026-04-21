const products = [
  { name: "Jackhammer", price: 120, category: "Tools" },
  { name: "Excavator", price: 800, category: "Heavy Machinery" },
  { name: "Concrete Mixer", price: 250, category: "Equipment" },
  { name: "Power Trowel", price: 180, category: "Tools" },
  { name: "Scaffolding Set", price: 150, category: "Construction Support" },
  { name: "Bulldozer", price: 1000, category: "Heavy Machinery" },
  { name: "Cement Vibrator", price: 90, category: "Tools" },
  { name: "Wheel Loader", price: 750, category: "Heavy Machinery" },
  { name: "Drilling Rig", price: 500, category: "Equipment" },
  { name: "Concrete Cutter", price: 200, category: "Tools" }
];

// DISPLAY PRODUCTS
function show(list = products) {
  const box = document.getElementById("products");
  box.innerHTML = "";

  list.forEach(p => {
    box.innerHTML += `
      <div class="card">
        <span class="tag">${p.category}</span>
        <h3>${p.name}</h3>
        <p class="price">GHS ${p.price} / day</p>
        <button onclick="rent('${p.name}')">Rent Equipment</button>
      </div>
    `;
  });
}

// RENT ITEM → GO TO CHECKOUT
function rent(name) {
  localStorage.setItem("selectedItem", name);
  window.location.href = "checkout.html";
}

// SEARCH FUNCTION
document.getElementById("search").addEventListener("input", e => {
  const value = e.target.value.toLowerCase();

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(value)
  );

  show(filtered);
});

// INITIAL LOAD
show();

const item = localStorage.getItem("selectedItem");

// redirect if nothing selected
if (!item) {
  alert("No item selected!");
  window.location.href = "products.html";
}

// show item
document.getElementById("itemName").innerText = item;

// PRICE LIST (MUST MATCH PRODUCTS)
const prices = {
  "Jackhammer": 120,
  "Excavator": 800,
  "Concrete Mixer": 250,
  "Power Trowel": 180,
  "Scaffolding Set": 150,
  "Bulldozer": 1000,
  "Cement Vibrator": 90,
  "Wheel Loader": 750,
  "Drilling Rig": 500,
  "Concrete Cutter": 200
};

// CALCULATE TOTAL
function calculate() {
  const days = document.getElementById("days").value;
  const total = (prices[item] || 0) * days;

  document.getElementById("total").innerText = "GHS " + total;
}

// LIVE UPDATE
document.getElementById("days").addEventListener("input", calculate);
calculate();

// PAYMENT SIMULATION
function pay() {
  alert("Payment successful! Equipment rented.");

  localStorage.removeItem("selectedItem");

  window.location.href = "products.html";
}