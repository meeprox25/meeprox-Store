// فلترة المنتجات حسب السعر (فقط إذا النموذج موجود)
const priceForm = document.getElementById("priceFilterForm");
if (priceForm) {
  priceForm.addEventListener("submit", function(e) {
    e.preventDefault();

    let minPrice = document.getElementById("minPrice").value;
    let maxPrice = document.getElementById("maxPrice").value;

    minPrice = minPrice ? parseInt(minPrice) : 0;
    maxPrice = maxPrice ? parseInt(maxPrice) : Infinity;

    document.querySelectorAll(".product").forEach(product => {
      let price = parseInt(product.getAttribute("data-price"));
      if (price >= minPrice && price <= maxPrice) {
        product.style.display = "block";
        product.style.opacity = "0";
        product.style.transform = "scale(0.8)";
        setTimeout(() => {
          product.style.transition = "all 0.4s ease";
          product.style.opacity = "1";
          product.style.transform = "scale(1)";
        }, 50);
      } else {
        product.style.transition = "all 0.4s ease";
        product.style.opacity = "0";
        product.style.transform = "scale(0.8)";
        setTimeout(() => { product.style.display = "none"; }, 400);
      }
    });
  });
}

// قائمة الهاتف (Sidebar + Overlay)
const toggleBtn = document.getElementById("menu-toggle");
const navBar = document.getElementById("navbar");

// إنشاء الخلفية الشفافة مرة واحدة
const overlay = document.createElement("div");
overlay.id = "overlay";
document.body.appendChild(overlay);

if (toggleBtn && navBar) {
  toggleBtn.addEventListener("click", function () {
    navBar.classList.toggle("active");
    toggleBtn.classList.toggle("active");
    overlay.classList.toggle("active");
  });

  // إغلاق عند الضغط على الخلفية
  overlay.addEventListener("click", function () {
    navBar.classList.remove("active");
    toggleBtn.classList.remove("active");
    overlay.classList.remove("active");
  });
}