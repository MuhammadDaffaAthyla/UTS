// Ambil elemen-elemen yang dibutuhkan 
 const navbar      = document.querySelector("#navbar"); 
 const darkToggle  = document.querySelector("#dark-toggle"); 
 const menuLinks   = document.querySelectorAll(".menu-link"); 
   
 
 // Cek apakah dark mode pernah disimpan sebelumnya 
 const modeTersimpan = localStorage.getItem("darkMode"); 
 if (modeTersimpan === "aktif") { 
     document.body.classList.add("dark-mode"); 
     darkToggle.textContent = "🌙 Light Mode"; 
 } 
   
 // Jalankan saat tombol dark mode diklik 
 darkToggle.addEventListener("click", () => { 
     document.body.classList.toggle("dark-mode"); 
   
     const aktif = document.body.classList.contains("dark-mode"); 
   
    // Ganti teks tombol sesuai kondisi 
     darkToggle.textContent = aktif ? "🌙 Light Mode" : "🌙 Dark Mode"; 
   
    // Simpan ke localStorage agar tidak reset saat refresh 
     localStorage.setItem("darkMode", aktif ? "aktif" : "nonaktif"); 
 }); 
   

   
 // Dengarkan event scroll di window 
 window.addEventListener("scroll", () => { 
   
     // Jika sudah scroll lebih dari 80px dari atas 
     if (window.scrollY > 80) { 
         navbar.classList.add("navbar-scroll"); 
     } else { 
         navbar.classList.remove("navbar-scroll"); 
     } 
 }); 
   

   
 // Loop ke setiap link di navbar 
 menuLinks.forEach((link) => { 
   
     link.addEventListener("click", (event) => { 
   
         // Cegah pindah halaman langsung 
        event.preventDefault(); 
   
         // Ambil nilai href, contoh: "#hero" 
         const targetId = link.getAttribute("href"); 
   
         // Cari elemen dengan id tersebut 
         const targetEl = document.querySelector(targetId); 
   
        // Scroll halus ke elemen tersebut 
         if (targetEl) { 
             targetEl.scrollIntoView({ behavior: "smooth" }); 
         } 
     }); 
 }); 

 