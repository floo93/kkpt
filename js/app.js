var flip = document.querySelector(".book-content");
var books = document.querySelectorAll(".book");

var zIndex = 10;

// set z-index awal
books.forEach((book, i) => {
  book.style.zIndex = books.length - i;
});

books.forEach(function (book) {
  book.addEventListener("click", function (e) {
    var rect = book.getBoundingClientRect();
    var clickX = e.clientX - rect.left;
    var half = rect.width / 2;

    // KLIK KANAN → NEXT
    if (clickX > half) {
      book.style.zIndex = zIndex++;
      book.style.transform = "rotateY(-180deg)";

      // portada buka
      if (book.querySelector("#portada")) {
        flip.classList.add("trnsf");
        flip.classList.remove("trnsf-reset");
      }
    }

    // KLIK KIRI → PREVIOUS
    if (clickX < half) {
      book.style.zIndex = zIndex++;
      book.style.transform = "rotateY(0deg)";

      // portada tutup
      if (book.querySelector("#trsf")) {
        flip.classList.add("trnsf-reset");
        flip.classList.remove("trnsf");
      }
    }
  });
});

/* ===============================
   SWEET ALERT + AUDIO
=============================== */
document.addEventListener("DOMContentLoaded", function () {
  Swal.fire({
    imageUrl: "img/pop_up_cover.png",
    imageWidth: 400,
    imageHeight: 200,
    imageAlt: "Custom image",
    confirmButtonText: "Open",
    allowOutsideClick: false,
  }).then((result) => {
    if (result.isConfirmed) {
      var audio = document.getElementById("alert-sound");
      if (audio) audio.play();
    }
  });
});
