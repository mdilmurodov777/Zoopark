
const animals = [
  {name:"Arslon", category:"yirtqich", description:"Hayvonlar podshohi. Kuchli va jasur yirtqich.", image:"https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=700"},
  {name:"Yo‘lbars", category:"yirtqich", description:"Chiziqli terisi bilan mashhur kuchli mushuksimon.", image:"https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=700"},
  {name:"Qoplon", category:"yirtqich", description:"Chaqqon va juda tez harakatlanadigan yirtqich.", image:"https://images.unsplash.com/photo-1562576312-4e3d6d7b5b5d?w=700"},
  {name:"Gepard", category:"yirtqich", description:"Quruqlikdagi eng tez yuguruvchi hayvon.", image:"https://images.unsplash.com/photo-1535338454770-8be927b5a00b?w=700"},
  {name:"Bo‘ri", category:"yirtqich", description:"To‘da bo‘lib yashaydigan aqlli yirtqich.", image:"https://images.unsplash.com/photo-1546238232-20216dec9f72?w=700"},
  {name:"Tulki", category:"yirtqich", description:"Ayyorligi va sezgirligi bilan mashhur.", image:"https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=700"},
  {name:"Ayiq", category:"sutemizuvchi", description:"Kuchli tanasi va qalin juni bilan ajralib turadi.", image:"https://images.unsplash.com/photo- bears?w=700"},
  {name:"Panda", category:"sutemizuvchi", description:"Bambuk bilan oziqlanadigan noyob hayvon.", image:"https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=700"},
  {name:"Fil", category:"sutemizuvchi", description:"Quruqlikdagi eng yirik hayvonlardan biri.", image:"https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=700"},
  {name:"Jirafa", category:"sutemizuvchi", description:"Uzun bo‘yni bilan tanilgan o‘txo‘r hayvon.", image:"https://images.unsplash.com/photo-1547721064-da6cfb341d50?w=700"},
  {name:"Zebra", category:"sutemizuvchi", description:"Oq-qora chiziqli terisi bilan mashhur.", image:"https://images.unsplash.com/photo-1501706362039-c6e80948b2b7?w=700"},
  {name:"Kenguru", category:"sutemizuvchi", description:"Bolalarini qorin xaltasida olib yuradi.", image:"https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?w=700"},
  {name:"Maymun", category:"sutemizuvchi", description:"Daraxtlarda yashashga moslashgan aqlli hayvon.", image:"https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?w=700"},
  {name:"Gorilla", category:"sutemizuvchi", description:"Kuchli tana tuzilishiga ega primat.", image:"https://images.unsplash.com/photo-1565060059563-2e6e8a1b1c4a?w=700"},
  {name:"Begemot", category:"sutemizuvchi", description:"Ko‘p vaqtini suvda o‘tkazadigan yirik hayvon.", image:"https://images.unsplash.com/photo-1581852017103-68ac65514cf7?w=700"},
  {name:"Karkidon", category:"sutemizuvchi", description:"Burnidagi shoxi bilan tanilgan yirik hayvon.", image:"https://images.unsplash.com/photo-1578326457399-3b34dbbf23b8?w=700"},
  {name:"Bug‘u", category:"sutemizuvchi", description:"Shoxlari bilan ajralib turadigan o‘txo‘r.", image:"https://images.unsplash.com/photo-1484406566174-9da000fda645?w=700"},
  {name:"Tuya", category:"sutemizuvchi", description:"Cho‘l sharoitiga moslashgan hayvon.", image:"https://images.unsplash.com/photo-1512632578888-169bbbc64f33?w=700"},
  {name:"Ot", category:"sutemizuvchi", description:"Tez yuguruvchi va insonlarga do‘st hayvon.", image:"https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=700"},
  {name:"Kiyik", category:"sutemizuvchi", description:"Chaqqon va nozik oyoqli o‘txo‘r.", image:"https://images.unsplash.com/photo-1480044965905-02098d419e96?w=700"},
  {name:"Quyon", category:"sutemizuvchi", description:"Uzun quloqlari bilan tanilgan kichik hayvon.", image:"https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=700"},
  {name:"Olmaxon", category:"sutemizuvchi", description:"Daraxtlarda yashaydigan chaqqon kemiruvchi.", image:"https://images.unsplash.com/photo-1507666405895-422eee7d517f?w=700"},
  {name:"Koala", category:"sutemizuvchi", description:"Evkalipt barglari bilan oziqlanadi.", image:"https://images.unsplash.com/photo-1459262838948-3e2de6c1ec80?w=700"},
  {name:"Pingvin", category:"qush", description:"Suvda yaxshi suzadigan, ucha olmaydigan qush.", image:"https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?w=700"},
  {name:"Burgut", category:"qush", description:"O‘tkir ko‘rish qobiliyatiga ega yirtqich qush.", image:"https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=700"},
  {name:"To‘tiqush", category:"qush", description:"Rang-barang patlari va ovoz taqlidi bilan mashhur.", image:"https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=700"},
  {name:"Tovus", category:"qush", description:"Chiroyli va rangli dum patlari bilan tanilgan.", image:"https://images.unsplash.com/photo-1591608971362-f08b2a75731a?w=700"},
  {name:"Flamingo", category:"qush", description:"Uzun oyoqli, pushti rangli qush.", image:"https://images.unsplash.com/photo-1497206365907-f5e630693df0?w=700"},
  {name:"Boyqush", category:"qush", description:"Tunda faol bo‘ladigan qush.", image:"https://images.unsplash.com/photo-1549608276-5786777e6587?w=700"},
  {name:"Laylak", category:"qush", description:"Uzun oyoqli va uzun tumshuqli qush.", image:"https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=700"},
  {name:"Oqqush", category:"qush", description:"Go‘zal va uzun bo‘yinli suv qushi.", image:"https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=700"},
  {name:"Toshbaqa", category:"sudraluvchi", description:"Qattiq kosasi bilan himoyalangan sudraluvchi.", image:"https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=700"},
  {name:"Timsoh", category:"sudraluvchi", description:"Suvda va quruqlikda yashovchi yirik sudraluvchi.", image:"https://images.unsplash.com/photo-1568402102990-bc541580b59f?w=700"},
  {name:"Iguana", category:"sudraluvchi", description:"Tropik hududlarda yashovchi kaltakesak.", image:"https://images.unsplash.com/photo-1528158222524-d4d912d2e208?w=700"},
  {name:"Pitон", category:"sudraluvchi", description:"Zaharli bo‘lmagan yirik ilon.", image:"https://images.unsplash.com/photo-1531386151447-fd76ad50012f?w=700"},
  {name:"Kobra", category:"sudraluvchi", description:"Xavf tug‘ilganda bo‘ynini kengaytiradi.", image:"https://images.unsplash.com/photo-1531386151447-fd76ad50012f?w=700"},
  {name:"Dengiz toshbaqasi", category:"suv", description:"Dengizlarda yashaydigan qadimiy jonivor.", image:"https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=700"},
  {name:"Delfin", category:"suv", description:"Aqlli va o‘ynoqi dengiz sutemizuvchisi.", image:"https://images.unsplash.com/photo-1607153333879-c174d265f1d2?w=700"},
  {name:"Akula", category:"suv", description:"Dengizlarning kuchli yirtqich baliqlaridan biri.", image:"https://images.unsplash.com/photo-1560275619-4662e36fa65c?w=700"},
  {name:"Meduza", category:"suv", description:"Shaffof tanali dengiz jonzoti.", image:"https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=700"},
  {name:"Sakkizoyoq", category:"suv", description:"Sakkizta qo‘li bilan ajralib turadigan jonzot.", image:"https://images.unsplash.com/photo-1545670723-196ed0954986?w=700"},
  {name:"Tyulen", category:"suv", description:"Sovuq dengizlarda yashaydigan sutemizuvchi.", image:"https://images.unsplash.com/photo-1518467166778-b88f373ffec7?w=700"},
  {name:"Kit", category:"suv", description:"Dunyodagi eng yirik hayvonlar guruhidan biri.", image:"https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=700"},
  {name:"Akvarium baliqlari", category:"suv", description:"Rang-barang suv hayvonlari.", image:"https://images.unsplash.com/photo-1524704654690-b56c05c78a00?w=700"},
  {name:"Tukan", category:"qush", description:"Katta va rangli tumshug‘i bilan tanilgan qush.", image:"https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=700"}
];

const animalGrid = document.getElementById("animalGrid");
const animalSearch = document.getElementById("animalSearch");
const animalCategory = document.getElementById("animalCategory");
const emptyMessage = document.getElementById("emptyMessage");

let cart = [];
let currentUser = null;

function renderAnimals() {
  const query = animalSearch.value.trim().toLowerCase();
  const category = animalCategory.value;

  const filtered = animals.filter(animal => {
    const matchesName = animal.name.toLowerCase().includes(query);
    const matchesCategory = category === "all" || animal.category === category;
    return matchesName && matchesCategory;
  });

  animalGrid.innerHTML = filtered.map(animal => `
    <article class="animal-card">
      <img src="${animal.image}" alt="${animal.name}" loading="lazy"
        onerror="this.onerror=null;this.src='https://placehold.co/700x450?text=Zoo+Park'">
      <div class="animal-info">
        <h3>${animal.name}</h3>
        <p>${animal.description}</p>
        <span class="animal-tag">${animal.category}</span>
      </div>
    </article>
  `).join("");

  emptyMessage.hidden = filtered.length !== 0;
}

animalSearch.addEventListener("input", renderAnimals);
animalCategory.addEventListener("change", renderAnimals);
renderAnimals();

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("active"));
});

document.getElementById("themeToggle").addEventListener("click", event => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  event.currentTarget.textContent = dark ? "☀️" : "🌙";
  localStorage.setItem("zooTheme", dark ? "dark" : "light");
});

if (localStorage.getItem("zooTheme") === "dark") {
  document.body.classList.add("dark");
  document.getElementById("themeToggle").textContent = "☀️";
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function openModal(id) {
  document.getElementById(id).classList.add("active");
  document.getElementById(id).setAttribute("aria-hidden", "false");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
  document.getElementById(id).setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => closeModal(button.dataset.close));
});

document.querySelectorAll(".modal").forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) closeModal(modal.id);
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    document.querySelectorAll(".modal.active").forEach(modal => closeModal(modal.id));
  }
});

document.getElementById("profileBtn").addEventListener("click", () => {
  document.getElementById("authTitle").textContent = currentUser
    ? `Salom, ${currentUser.name}!`
    : "Profilga kirish";
  document.getElementById("authMessage").textContent = currentUser
    ? `Telefon: ${currentUser.phone}`
    : "";
  openModal("profileModal");
});

document.getElementById("authForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("authName").value.trim();
  const phone = document.getElementById("authPhone").value.trim();

  if (!name || !phone) {
    showToast("Ism va telefon raqamini kiriting.");
    return;
  }

  currentUser = {name, phone};
  localStorage.setItem("zooUser", JSON.stringify(currentUser));
  document.getElementById("authTitle").textContent = `Salom, ${name}!`;
  document.getElementById("authMessage").textContent = "Profilingiz muvaffaqiyatli saqlandi.";
  showToast("Profil muvaffaqiyatli saqlandi!");
});

try {
  const savedUser = JSON.parse(localStorage.getItem("zooUser"));
  if (savedUser && savedUser.name && savedUser.phone) currentUser = savedUser;
} catch {
  localStorage.removeItem("zooUser");
}

function updateCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cartCount").textContent = count;

  const cartItems = document.getElementById("cartItems");
  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Savatcha hozircha bo‘sh.</p>";
  } else {
    cartItems.innerHTML = cart.map((item, index) => `
      <div class="cart-line">
        <span>${item.name} × ${item.quantity}</span>
        <span>${(item.price * item.quantity).toLocaleString("uz-UZ")} so‘m</span>
        <button type="button" data-remove="${index}">O‘chirish</button>
      </div>
    `).join("");
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("cartTotal").textContent =
    `Jami: ${total.toLocaleString("uz-UZ")} so‘m`;

  cartItems.querySelectorAll("[data-remove]").forEach(button => {
    button.addEventListener("click", () => {
      cart.splice(Number(button.dataset.remove), 1);
      updateCart();
    });
  });
}

function addToCart(name, price) {
  cart.push({name, price, quantity: 1});
  updateCart();
  showToast(`${name} savatchaga qo‘shildi.`);
}

document.querySelectorAll(".ticket-buy").forEach(button => {
  button.addEventListener("click", () => {
    addToCart(`Zoo Park — ${button.dataset.type}`, Number(button.dataset.price));
    openModal("cartModal");
  });
});

document.getElementById("cartBtn").addEventListener("click", () => {
  updateCart();
  openModal("cartModal");
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Avval savatchaga chipta qo‘shing.");
    return;
  }

  if (!currentUser) {
    closeModal("cartModal");
    showToast("Buyurtma uchun avval profilingizga kiring.");
    openModal("profileModal");
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const orderItems = cart.map(item => `${item.name} × ${item.quantity}`).join(", ");

  document.getElementById("successMessage").textContent =
    `${currentUser.name}, buyurtmangiz qabul qilindi. ${orderItems}. Jami: ${total.toLocaleString("uz-UZ")} so‘m.`;

  cart = [];
  updateCart();
  closeModal("cartModal");
  openModal("successModal");
});

updateCart();
