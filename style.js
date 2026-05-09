const menuItems = document.querySelectorAll(".menu li");

menuItems.forEach(item => {
    item.addEventListener("click", function () {

        // hapus active menu
        menuItems.forEach(i => i.classList.remove("active"));
        this.classList.add("active");

        // sembunyikan semua box
        document.querySelectorAll(".box").forEach(box => {
            box.classList.remove("active");
        });

        // tampilkan sesuai target
        const target = this.getAttribute("data-target");
        document.getElementById(target).classList.add("active");
    });
});