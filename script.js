// DARK MODE
const darkBtn = document.getElementById("darkModeToggle");
if (darkBtn) {
  darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });
}

// NAVBAR INTERAKSI
const links = document.querySelectorAll(".nav-link");
links.forEach(link => {
  link.addEventListener("click", function() {
    console.log("Klik menu: " + this.textContent);
  });
});

// TAMPILKAN LEBIH BANYAK
const toggleBtn = document.getElementById("toggleBtn");
if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    let moreText = document.getElementById("moreText");

    if (moreText.style.display === "none") {
      moreText.style.display = "inline";
      toggleBtn.textContent = "Tampilkan Lebih Sedikit";
    } else {
      moreText.style.display = "none";
      toggleBtn.textContent = "Tampilkan Lebih Banyak";
    }
  });
}

// VALIDASI FORM
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", function(e) {
    let nama = document.getElementById("nama").value.trim();
    let email = document.getElementById("email").value.trim();
    let errorMsg = document.getElementById("errorMsg");

    if (nama === "" || email === "") {
      e.preventDefault();
      errorMsg.textContent = "Nama dan Email wajib diisi!";
    } else {
      errorMsg.textContent = "";
      alert("Form berhasil dikirim!");
    }
  });
}/* Dark Mode */
.dark {
    background-color: #1e1e1e;
    color: white;
}