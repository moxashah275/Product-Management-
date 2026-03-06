/* ===============================
   PRODUCT DATA (25 ITEMS)
================================ */

let products = [
    { id:1, name:"iPhone 15", category:"Electronics", price:80000, status:"Active", description:"Latest Apple iPhone.", image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500" },
    { id:2, name:"Samsung TV", category:"Electronics", price:45000, status:"Active", description:"Ultra HD Smart TV.", image:"https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500" },
    { id:3, name:"Nike Shoes", category:"Fashion", price:5000, status:"Active", description:"Comfortable running shoes.", image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
    { id:4, name:"Sofa Set", category:"Home", price:25000, status:"Inactive", description:"Modern luxury sofa.", image:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500" },
    { id:5, name:"Laptop", category:"Electronics", price:60000, status:"Active", description:"High performance laptop.", image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500" },
    { id:6, name:"Smart Watch", category:"Electronics", price:3000, status:"Active", description:"Track fitness easily.", image:"https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500" },
    { id:7, name:"Leather Wallet", category:"Fashion", price:1500, status:"Active", description:"Premium leather wallet.", image:"https://images.unsplash.com/photo-1627123424574-724758594e93?w=500" },
    { id:8, name:"Desk Lamp", category:"Home", price:800, status:"Inactive", description:"Minimal LED desk lamp.", image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500" },
    { id:9, name:"Canon Camera", category:"Electronics", price:55000, status:"Active", description:"Professional DSLR camera.", image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500" },
    { id:10, name:"Running Shoes", category:"Fashion", price:4500, status:"Active", description:"Lightweight sports shoes.", image:"https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500" },
    { id:11, name:"Dining Table", category:"Home", price:18000, status:"Active", description:"6-Seater wooden table.", image:"https://images.unsplash.com/photo-1617806118233-18e1de247200?w=500" },
    { id:12, name:"Bluetooth Speaker", category:"Electronics", price:2500, status:"Active", description:"Portable wireless speaker.", image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500" },
    { id:13, name:"Sunglasses", category:"Fashion", price:1200, status:"Active", description:"UV protection glasses.", image:"https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500" },
    { id:14, name:"Wall Clock", category:"Home", price:900, status:"Inactive", description:"Analog vintage clock.", image:"https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=500" },
    { id:15, name:"Android Tablet", category:"Electronics", price:22000, status:"Active", description:"10 inch display tablet.", image:"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500" },
    { id:16, name:"Cotton T-Shirt", category:"Fashion", price:800, status:"Active", description:"Plain casual t-shirt.", image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500" },
    { id:17, name:"Bed Sheet", category:"Home", price:1500, status:"Active", description:"Double bed cotton sheet.", image:"https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=500" },
    { id:18, name:"Sony Headphones", category:"Electronics", price:8000, status:"Active", description:"Noise cancellation headphones.", image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
    { id:19, name:"JBL Headphones", category:"Electronics", price:5000, status:"Active", description:"Bass boosted headphones.", image:"https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500" },
    { id:20, name:"Boat Headphones", category:"Electronics", price:2000, status:"Inactive", description:"Wireless headphones.", image:"https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500" },
    { id:21, name:"Bose Headphones", category:"Electronics", price:12000, status:"Active", description:"Premium sound quality.", image:"https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500" },
    { id:22, name:"Bluetooth Earbuds", category:"Electronics", price:3500, status:"Active", description:"True wireless earbuds.", image:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500" },
    { id:23, name:"Jean Jacket", category:"Fashion", price:3000, status:"Active", description:"Denim stylish jacket.", image:"https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500" },
    { id:24, name:"Coffee Mug", category:"Home", price:400, status:"Active", description:"Ceramic coffee mug.", image:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500" },
    { id:25, name:"Power Bank", category:"Electronics", price:1500, status:"Active", description:"10000mAh battery.", image:"https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500" }
];

let cart = JSON.parse(localStorage.getItem("shopmate_cart")) || [];

function saveCart() {
  localStorage.setItem("shopmate_cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  let count = cart.reduce((sum, item) => sum + item.qty, 0);
  let badge = document.getElementById("cartCount");
  if(badge) badge.innerText = count;
}

function addToCart(id) {

  if(!currentUser){
    Swal.fire({
      icon:"warning",
      title:"Login Required",
      text:"Please login to add items to cart"
    });
    return;
  }

  let product = products.find(p => p.id === id);
  let existing = cart.find(c => c.id === id);

  if(existing){
    existing.qty += 1;
  } else {
    cart.push({...product, qty:1});
  }

  saveCart();
  updateCartCount();

  Swal.fire({
    icon:"success",
    title:"Added to Cart",
    timer:1000,
    showConfirmButton:false
  });

  // 👇 THIS LINE WAS MISSING
  openCartPage();  
}
let users = JSON.parse(localStorage.getItem("sm_users")) || []; 
let currentUser = JSON.parse(localStorage.getItem("shopmate_user")) || null; 
let currentPage = 1;
let pageSize = 8; 
let currentProductId = null;

/* ===============================
   INITIALIZATION
================================ */

function initializeAdmin() {

    let adminExists = users.find(u => u.role === "admin");

    if(!adminExists) {
        let defaultAdmin = {
            name: "Admin",
            email: "admin@shopmate.com",
            password: "admin123",
            role: "admin"
        };

        users.push(defaultAdmin);
        localStorage.setItem("sm_users", JSON.stringify(users));
    }
}
document.addEventListener("DOMContentLoaded", function(){

    initializeAdmin(); 

    if(currentUser){
        updateUIForUser(); 
    } else {
        updateUIForGuest();
    }

    displayProducts();
    updateCartCount();   // 👈 ADD THIS
});
/* ===============================
   AUTHENTICATION & ROLE LOGIC
================================ */

function openAuthModal(type) {
    document.getElementById('loginForm').reset();
    document.getElementById('registerForm').reset();
    
    if (type === 'login') {
        document.getElementById('authModalTitle').innerHTML = '<i class="fas fa-user-lock me-2"></i>Login';
        document.getElementById('loginForm').style.display = 'block';
        document.getElementById('registerForm').style.display = 'none';
    } else {
        document.getElementById('authModalTitle').innerHTML = '<i class="fas fa-user-plus me-2"></i>Register';
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('registerForm').style.display = 'block';
    }
    new bootstrap.Modal(document.getElementById('authModal')).show();
}

function switchAuthForm(type) {
    if (type === 'register') {
        document.getElementById('authModalTitle').innerHTML = '<i class="fas fa-user-plus me-2"></i>Register';
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('registerForm').style.display = 'block';
    } else {
        document.getElementById('authModalTitle').innerHTML = '<i class="fas fa-user-lock me-2"></i>Login';
        document.getElementById('loginForm').style.display = 'block';
        document.getElementById('registerForm').style.display = 'none';
    }
}

function updateUIForUser() {

    let loggedOutView = document.getElementById("loggedOutView");
    let loggedInView = document.getElementById("loggedInView");
    let logoutBtn = document.getElementById("logoutBtn");
    let badge = document.getElementById("roleBadge");
    let navAddBtn = document.getElementById("navAddBtn");
    let navMsgBtn = document.getElementById("navMsgBtn");
    let navCartBtn = document.getElementById("navCartBtn");

    loggedOutView.style.display = "none";
    loggedInView.style.display = "flex";

    logoutBtn.classList.remove("d-none");
    logoutBtn.innerHTML = `<i class="fas fa-sign-out-alt me-1"></i> Logout`;

    badge.classList.remove("d-none");

    if(currentUser.role === "admin"){

        badge.innerHTML = `<i class="fas fa-crown me-1"></i> Admin`;
        badge.className = "btn btn-warning nav-btn";

        navAddBtn.style.display = "inline-block";
        navMsgBtn.style.display = "none";

        // 🔥 ADMIN NE CART NA DEKHAY
        navCartBtn.style.display = "none";

    }
    else{

        badge.innerHTML = `<i class="fas fa-user me-1"></i> ${currentUser.name}`;
        badge.className = "btn btn-primary nav-btn";

        navAddBtn.style.display = "none";
        navMsgBtn.style.display = "inline-block";
        navCartBtn.style.display = "inline-block";
    }
}

function updateUIForGuest() {

    document.getElementById("loggedOutView").style.display = "block";
    document.getElementById("loggedInView").style.display = "none";

    let logoutBtn = document.getElementById("logoutBtn");
    let navAddBtn = document.getElementById("navAddBtn");
    let navMsgBtn = document.getElementById("navMsgBtn");
    let navCartBtn = document.getElementById("navCartBtn");
    let badge = document.getElementById("roleBadge");

    // 🔥 Proper Reset
    logoutBtn.classList.add("d-none");
    logoutBtn.innerHTML = `<i class="fas fa-sign-out-alt me-1"></i> Logout`;

    navAddBtn.style.display = "none";
    navMsgBtn.style.display = "none";
    navCartBtn.style.display = "none";

    badge.classList.add("d-none");
    badge.innerHTML = "";
}

function handleLogin(e) {
    e.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let pass = document.getElementById("loginPassword").value;

    let user = users.find(u => u.email === email && u.password === pass);

    if(user){

        currentUser = user;
        localStorage.setItem("shopmate_user", JSON.stringify(currentUser));

        bootstrap.Modal.getInstance(document.getElementById('authModal')).hide();
        updateUIForUser();
        displayProducts();

        if(user.role === "admin"){
            Swal.fire({
                icon: "success",
                title: "Welcome Admin 👑",
                text: "You have full access control!",
                timer: 2000,
                showConfirmButton: false
            });
        } else {
            Swal.fire({
                icon: "success",
                title: "Welcome " + user.name,
                text: "You can view product details.",
                timer: 2000,
                showConfirmButton: false
            });
        }

    } else {
        Swal.fire({
            icon: "error",
            title: "Login Failed",
            text: "Invalid Email or Password"
        });
    }
}
function handleRegister(e) {
    e.preventDefault();

    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let pass = document.getElementById("regPassword").value;

    if(users.find(u => u.email === email)) {
        Swal.fire("Error", "Email already exists.", "error");
        return;
    }

    users.push({ 
        name, 
        email, 
        password: pass,
        role: "user"  // 👈 Important
    });

    localStorage.setItem("sm_users", JSON.stringify(users));

    Swal.fire("Success", "Registration Successful!", "success");

    switchAuthForm('login');
}
function logoutUser() {

    Swal.fire({
        title: "Are you sure?",
        text: "You want to logout?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, Logout"
    }).then((result) => {

        if (result.isConfirmed) {

            currentUser = null;
            localStorage.removeItem("shopmate_user");

            // 🔥 IMPORTANT FIX
            document.querySelector(".main-content-area").style.display = "block";
            document.getElementById("cartPage").style.display = "none";

            updateUIForGuest();
            displayProducts();

            Swal.fire({
                icon: "success",
                title: "Logout Successful ✅",
                text: "You have been logged out.",
                timer: 1500,
                showConfirmButton: false
            });
        }
    });
}
// Check if Admin is logged in
function checkAdmin() {
    if(!currentUser) {
        alert("Please login first.");
        openAuthModal('login');
        return false;
    }
    if(currentUser.role !== 'admin') {
        alert("Access Denied. Admin privileges required.");
        return false;
    }
    return true;
}

/* ===============================
   CONTACT LOGIC (ADMIN ONLY)
================================ */

function openContactModal(){

document.getElementById("contactForm").reset();

/* default values show */

document.getElementById("contactName").placeholder="John";
document.getElementById("contactEmail").placeholder="john@example.com";

new bootstrap.Modal(document.getElementById('contactModal')).show();

}

function handleContactSubmit(e){

e.preventDefault();

let name = document.getElementById("contactName").value.trim();
let email = document.getElementById("contactEmail").value.trim();
let mobile = document.getElementById("contactMobile").value.trim();
let message = document.getElementById("contactMessage").value.trim();

/* 🔥 LOGIN EMAIL CHECK */

if(!currentUser){
    Swal.fire({
        icon:"warning",
        title:"Login Required",
        text:"Please login first to send message"
    });
    return;
}

if(email !== currentUser.email){
    Swal.fire({
        icon:"error",
        title:"Invalid Email",
        text:"Please use your registered email: " + currentUser.email
    });
    return;
}

/* Name validation */

let nameRegex = /^[A-Za-z\s]+$/;

if(!nameRegex.test(name)){
    Swal.fire({
        icon:"error",
        title:"Invalid Name",
        text:"Name must contain only letters"
    });
    return;
}

/* Mobile validation */

let mobileRegex = /^[6-9]\d{9}$/;

if(!mobileRegex.test(mobile)){
    Swal.fire({
        icon:"error",
        title:"Invalid Mobile",
        text:"Enter valid 10 digit mobile number"
    });
    return;
}

/* Message validation */

if(message.length < 10){
    Swal.fire({
        icon:"error",
        title:"Message Too Short",
        text:"Message must be at least 10 characters"
    });
    return;
}

/* SUCCESS */

bootstrap.Modal.getInstance(document.getElementById('contactModal')).hide();

Swal.fire({
    icon:"success",
    title:"Message Sent Successfully",
    text:"Thank you " + name + ", we will contact you soon."
});

document.getElementById("contactForm").reset();

}
/* ===============================
   DISPLAY & FILTER LOGIC
================================ */

function applyFilter() {
    currentPage = 1; 
    displayProducts();
}

function resetView() {
    document.getElementById("searchInput").value = "";
    document.getElementById("categoryFilter").value = "";
    document.getElementById("priceFilter").value = "";
    currentPage = 1;
    displayProducts();
}

function displayProducts() {

    let container = document.getElementById("productContainer");
    container.innerHTML = "";

    let searchTerm = document.getElementById("searchInput").value.toLowerCase();
    let category = document.getElementById("categoryFilter").value;
    let priceRange = document.getElementById("priceFilter").value;

    let filtered = products.filter(p => {

        let matchSearch =
            p.name.toLowerCase().includes(searchTerm) ||
            p.description.toLowerCase().includes(searchTerm);

        let matchCat = category ? p.category === category : true;

        let matchPrice = true;
        if (priceRange) {
            let [min, max] = priceRange.split("-").map(Number);
            matchPrice = p.price >= min && p.price <= max;
        }

        return matchSearch && matchCat && matchPrice;
    });

    let start = (currentPage - 1) * pageSize;
    let end = start + pageSize;
    let paginatedData = filtered.slice(start, end);

    document.getElementById("productCountInfo").innerText =
        `Total ${filtered.length} Products`;

    let noMsg = document.getElementById("noProductsMsg");

    if (paginatedData.length === 0) {
        noMsg.style.display = "block";
    } else {
        noMsg.style.display = "none";
    }

    paginatedData.forEach(p => {

        // 🔥 ADMIN LOGIN CHECK
        let cartButton = "";

        if(!(currentUser && currentUser.role === "admin")){

            cartButton = `
            <button class="btn btn-sm btn-warning w-100"
                onclick="addToCart(${p.id}); event.stopPropagation();">
                <i class="fas fa-cart-plus me-1"></i>Add To Cart
            </button>
            `;
        }

        container.innerHTML += `
        <div class="col-md-3 col-sm-6">
            <div class="card h-100 product-card"
                 style="cursor:pointer;"
                 onclick="openProductDetail(${p.id})">

                <img src="${p.image}" class="card-img-top">

                <div class="card-body text-center">

                    <h6>${p.name}</h6>

                    <p class="price">₹ ${p.price.toLocaleString('en-IN')}</p>

                    ${cartButton}

                </div>

            </div>
        </div>
        `;
    });

    renderPagination(filtered.length);
}
/* ===============================
   PAGINATION
================================ */

function renderPagination(totalItems) {
    let totalPages = Math.ceil(totalItems / pageSize);
    let pagination = document.getElementById("pagination");
    pagination.innerHTML = "";

    if (totalPages <= 1) return;

    pagination.innerHTML += `
        <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="changePage(${currentPage - 1})"><i class="fas fa-chevron-left"></i></a>
        </li>
    `;

    for (let i = 1; i <= totalPages; i++) {
        pagination.innerHTML += `
            <li class="page-item ${currentPage===i ? 'active' : ''}">
                <a class="page-link" href="#" onclick="changePage(${i})">${i}</a>
            </li>
        `;
    }

    pagination.innerHTML += `
        <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="changePage(${currentPage + 1})"><i class="fas fa-chevron-right"></i></a>
        </li>
    `;
}

function changePage(page) {
    let total = Math.ceil(products.length / pageSize);
    if(page < 1 || page > total) return;
    
    currentPage = page;
    displayProducts();
    window.scrollTo(0, 300); 
}

function changePageSize() {
    pageSize = parseInt(document.getElementById("pageSize").value);
    currentPage = 1;
    displayProducts();
}

/* ===============================
   PRODUCT DETAIL & CRUD (Role Based)
================================ */

function openProductDetail(id) {
    currentProductId = id;
    let product = products.find(p => p.id === id);
    if(!product) return;

    document.getElementById("detailImage").src = product.image;
    document.getElementById("detailName").innerText = product.name;
    document.getElementById("detailCategory").innerText = product.category;
    document.getElementById("detailPrice").innerText = "₹ " + product.price.toLocaleString('en-IN');
    document.getElementById("detailDescription").innerText = product.description;
    document.getElementById("detailStatus").innerHTML = `<span class="badge ${product.status === "Active" ? "bg-success" : "bg-secondary"}">${product.status}</span>`;

    // Handle Icon Visibility based on Role
    let actionContainer = document.getElementById("actionButtonsContainer");
    let footerNote = document.getElementById("modalFooterNote");
    
    // Clear previous content
    actionContainer.innerHTML = "";
    footerNote.innerHTML = "";

    // Logic: If Admin -> Show 3 Icons. If User -> No Icons.
    if(currentUser && currentUser.role === 'admin') {
        // Admin: Show View, Update, Delete
        actionContainer.innerHTML = `
            <div class="text-center">
                <button class="action-icon-btn view-btn active" title="Viewing Details">
                    <i class="fas fa-eye"></i>
                </button>
                <small class="d-block mt-1 text-muted">View</small>
            </div>

            <div class="text-center">
                <button class="action-icon-btn update-btn" title="Update Product" onclick="editProduct(${id})">
                    <i class="fas fa-pen-to-square"></i>
                </button>
                <small class="d-block mt-1 text-muted">Update</small>
            </div>

            <div class="text-center">
                <button class="action-icon-btn delete-btn" title="Delete Product" onclick="deleteProduct(${id})">
                    <i class="fas fa-trash"></i>
                </button>
                <small class="d-block mt-1 text-muted">Delete</small>
            </div>
        `;
        footerNote.innerHTML = '<i class="fas fa-user-shield text-success"></i> <span class="text-success fw-bold">Admin Mode</span>: You can modify this product.';
    } 
    else if (currentUser && currentUser.role === 'user') {
        // User: No Icons, just details
        actionContainer.innerHTML = ""; // Empty, no icons
        footerNote.innerHTML = '<i class="fas fa-info-circle"></i> <span class="text-muted">Logged in as User. You can view details only.</span>';
    } 
    else {
        // Guest: No Icons
        actionContainer.innerHTML = "";
        footerNote.innerHTML = '<i class="fas fa-info-circle"></i> <span class="text-muted">Please login to modify data.</span>';
    }

    new bootstrap.Modal(document.getElementById('productDetailModal')).show();
}

function openAddProductModal() {
    if(!checkAdmin()) return; 

    document.getElementById("addProductForm").reset();
    document.getElementById("editProductId").value = "";
    document.getElementById("productModalTitle").innerText = "Add New Product";
    document.getElementById("addProductModal").querySelector(".btn-success").innerText = "Add Product";
    new bootstrap.Modal(document.getElementById('addProductModal')).show();
}

function editProduct(id) {
    if(!checkAdmin()) return; 

    let product = products.find(p => p.id === id);
    if(!product) return;

    document.getElementById("editProductId").value = product.id;
    document.getElementById("addName").value = product.name;
    document.getElementById("addCategory").value = product.category;
    document.getElementById("addPrice").value = product.price;
    document.getElementById("addStatus").value = product.status;
    document.getElementById("addDescription").value = product.description;
    document.getElementById("addImage").value = product.image;

    document.getElementById("productModalTitle").innerText = "Update Product";
    document.getElementById("addProductModal").querySelector(".btn-success").innerText = "Update Product";
    
    bootstrap.Modal.getInstance(document.getElementById('productDetailModal')).hide();
    new bootstrap.Modal(document.getElementById('addProductModal')).show();
}

function saveProduct(e){

    e.preventDefault();

    if(!checkAdmin()) return;

    let id = document.getElementById("editProductId").value;
    let name = document.getElementById("addName").value.trim();
    let category = document.getElementById("addCategory").value;
    let price = Number(document.getElementById("addPrice").value);
    let status = document.getElementById("addStatus").value;
    let description = document.getElementById("addDescription").value;
    let image = document.getElementById("addImage").value;

    // 🔥 Validation
    if(!name || !category || !price){

        Swal.fire({
            icon:"error",
            title:"Missing Fields",
            text:"Please fill all required fields!"
        });

        return;
    }

    if(id){

        let index = products.findIndex(p => p.id == id);

        if(index !== -1){

            products[index] = {
                id:Number(id),
                name,
                category,
                price,
                status,
                description,
                image
            };

            Swal.fire({
                icon:"success",
                title:"Product Updated",
                text:"Product updated successfully!",
                timer:1500,
                showConfirmButton:false
            });
        }

    }
    else{

        let newProduct = {
            id:Date.now(),
            name,
            category,
            price,
            status,
            description,
            image
        };

        products.push(newProduct);

        Swal.fire({
            icon:"success",
            title:"Product Added",
            text:"New product added successfully!",
            timer:1500,
            showConfirmButton:false
        });
    }

    bootstrap.Modal.getInstance(document.getElementById('addProductModal')).hide();

    displayProducts();
}
function deleteProduct(id){

    if(!checkAdmin()) return;

    Swal.fire({
        title:"Delete Product?",
        text:"This product will be permanently removed.",
        icon:"warning",
        showCancelButton:true,
        confirmButtonColor:"#d33",
        confirmButtonText:"Yes Delete"
    }).then((result)=>{

        if(result.isConfirmed){

            let index = products.findIndex(p => p.id === id);

            if(index !== -1){

                products.splice(index,1);

                bootstrap.Modal.getInstance(document.getElementById('productDetailModal')).hide();

                displayProducts();

                Swal.fire({
                    icon:"success",
                    title:"Deleted",
                    text:"Product removed successfully",
                    timer:1200,
                    showConfirmButton:false
                });
            }
        }

    });
}

document.querySelectorAll(".social-link").forEach(icon => {
    icon.addEventListener("click", function() {
        this.style.transform = "scale(0.9)";
        setTimeout(() => {
            this.style.transform = "scale(1)";
        }, 150);
    });
});


function openCartPage(){
  document.querySelector(".main-content-area").style.display="none";
  document.getElementById("cartPage").style.display="block";
  renderCart();
}

function closeCartPage(){
  document.querySelector(".main-content-area").style.display="block";
  document.getElementById("cartPage").style.display="none";
}

function renderCart(){

  let container = document.getElementById("cartItems");
  let total = 0;
  container.innerHTML = "";

  if(cart.length === 0){
    container.innerHTML = `
      <div class="text-center py-5">
        <i class="fas fa-shopping-cart fa-3x text-muted mb-3"></i>
        <h5 class="text-muted">Your cart is empty</h5>
      </div>
    `;
    document.getElementById("cartTotal").innerText = "0";
    return;
  }

  cart.forEach(item => {

    total += item.price * item.qty;

    container.innerHTML += `
    <div class="card shadow-sm mb-3 border-0">
      <div class="row align-items-center g-0 p-3">

        <div class="col-md-2 text-center">
          <img src="${item.image}" class="img-fluid rounded" style="max-height:80px;">
        </div>

        <div class="col-md-3">
          <h6 class="fw-bold mb-1">${item.name}</h6>
          <small class="text-muted">₹ ${item.price.toLocaleString('en-IN')}</small>
        </div>

        <div class="col-md-3 text-center">
          <div class="d-flex justify-content-center align-items-center gap-2">
            <button class="btn btn-sm btn-outline-dark"
              onclick="changeQty(${item.id}, -1)">-</button>

            <span class="fw-bold">${item.qty}</span>

            <button class="btn btn-sm btn-outline-dark"
              onclick="changeQty(${item.id}, 1)">+</button>
          </div>
        </div>

        <div class="col-md-2 text-end fw-bold text-success">
          ₹ ${(item.price * item.qty).toLocaleString('en-IN')}
        </div>

        <div class="col-md-2 text-end">
          <button class="btn btn-sm btn-danger"
            onclick="removeItem(${item.id})">
            <i class="fas fa-trash"></i>
          </button>
        </div>

      </div>
    </div>
    `;
  });

  document.getElementById("cartTotal").innerText =
    total.toLocaleString('en-IN');
}

function changeQty(id, change){
  let item = cart.find(c => c.id === id);
  if(!item) return;

  item.qty += change;

  if(item.qty <= 0){
    cart = cart.filter(c => c.id !== id);
  }

  saveCart();
  renderCart();
  updateCartCount();  
}

function removeItem(id){
  cart = cart.filter(c => c.id !== id);
  saveCart();
  renderCart();
  updateCartCount(); 
}

function processPayment() {

    // 🔥 Correct login check
    if (!currentUser) {
        Swal.fire({
            icon: 'warning',
            title: 'Login Required',
            text: 'Please login to complete payment!'
        });
        return;
    }

    // 🔥 Cart empty check
    if (cart.length === 0) {
        Swal.fire({
            icon: 'info',
            title: 'Cart Empty',
            text: 'Please add items before payment.'
        });
        return;
    }

    // 🔥 Fake payment loading
    Swal.fire({
        title: 'Processing Payment...',
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading();
        }
    });

    setTimeout(() => {

        Swal.fire({
            icon: 'success',
            title: 'Order Placed Successfully ',
            text: 'Thank you for shopping with ShopMate!',
            confirmButtonColor: '#ff9900'
        }).then(() => {

            // 🔥 Clear cart
            cart = [];
            saveCart();
            renderCart();
            updateCartCount();

            // 🔥 Go back to main page
            closeCartPage();
        });

    }, 1500);
}