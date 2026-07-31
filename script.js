document.addEventListener("DOMContentLoaded", () => {
// 1. IMPLEMENTASI SISTEM FILTER PROYEK
  
  const filterButtons = document.querySelectorAll(".btn-filter");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Hilangkan class 'active' dari semua tombol
      filterButtons.forEach((btn) => btn.classList.remove("active"));

      // Tambahkan class 'active' ke tombol yang baru diklik
      button.classList.add("active");

      const selectedCategory = button.getAttribute("data-category");

      projectCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");

        // Tampilkan semua jika kategori 'all', atau sesuaikan dengan data-category
        if (selectedCategory === "all" || cardCategory === selectedCategory) {
          card.style.display = "block";
        } else {
          card.style.display = "none"; // Sembunyikan proyek yang tidak sesuai
        }
      });
    });
  });

// 2. VALIDASI INTERAKSI PENGGUNA (FORM HUBUNGI SAYA)
  const contactForm = document.getElementById("contactForm");
  const inputNama = document.getElementById("nama");
  const inputPesan = document.getElementById("pesan");
  const errorMessage = document.getElementById("errorMessage");

  contactForm.addEventListener("submit", (event) => {
    // Mencegah formulir terkirim & refresh halaman
    event.preventDefault();

    const namaValue = inputNama.value.trim();
    const pesanValue = inputPesan.value.trim();

    // Pengecekan input kosong
    if (namaValue === "" || pesanValue === "") {
      errorMessage.textContent = "⚠️ Semua input wajib diisi sebelum mengirim pesan!";
      errorMessage.style.display = "block";
    } else {
      // Jika berhasil diisi
      errorMessage.style.display = "none";
      alert("Terima kasih! Pesan Anda telah berhasil dikirim.");
      contactForm.reset(); // Mengosongkan form kembali
    }
  });
});