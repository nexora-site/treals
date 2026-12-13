
// Плавное появление элементов при прокрутке

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.15
});

sections.forEach((section) => {
    observer.observe(section);
});

// Сообщение при нажатии на кнопку

const button = document.querySelector(".hero-button");

button.addEventListener("click", () => {
    console.log("Посетитель хочет обсудить проект");
});

function changePhoto(button, direction) {
    const gallery = button.parentElement;
    const photos = gallery.querySelectorAll(".gallery-photo");

    let currentIndex = Array.from(photos).findIndex(photo =>
        photo.classList.contains("active")
    );

    photos[currentIndex].classList.remove("active");

    currentIndex += direction;

    if (currentIndex >= photos.length) {
        currentIndex = 0;
    }
function changeModalPhoto(direction) {
    if (!modalPhotos.length) return;

    modalIndex += direction;

    if (modalIndex >= modalPhotos.length) {
        modalIndex = 0;
    }

    if (modalIndex < 0) {
        modalIndex = modalPhotos.length - 1;
    }

    showModalPhoto();
}
    if (currentIndex < 0) {
        currentIndex = photos.length - 1;
    }

    photos[currentIndex].classList.add("active");
}


let modalPhotos = [];
let modalIndex = 0;

function openPhoto(photo) {
    const card = photo.closest(".portfolio-card");

    modalPhotos = Array.from(
        card.querySelectorAll(".gallery-photo")
    );

    modalIndex = modalPhotos.indexOf(photo);

    showModalPhoto();

    document.getElementById("photo-modal").classList.add("active");
    document.body.style.overflow = "hidden";
}

function showModalPhoto() {
    if (!modalPhotos.length) return;

    const image = modalPhotos[modalIndex];

    document.getElementById("modal-image").src = image.src;

    document.getElementById("photo-counter").textContent =
        `${modalIndex + 1} / ${modalPhotos.length}`;
}

function changeModalPhoto(direction) {
    if (!modalPhotos.length) return;

    modalIndex =
        (modalIndex + direction + modalPhotos.length) %
        modalPhotos.length;

    showModalPhoto();
}

function closePhoto() {
    document.getElementById("photo-modal").classList.remove("active");
    document.body.style.overflow = "";
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closePhoto();

    if (event.key === "ArrowRight") changeModalPhoto(1);

    if (event.key === "ArrowLeft") changeModalPhoto(-1);
});

function changeModalPhoto(direction) {
    if (modalPhotos.length === 0) return;

    modalIndex =
        (modalIndex + direction + modalPhotos.length) %
        modalPhotos.length;

    showModalPhoto();
}

function closePhoto() {
    document.getElementById("photo-modal").classList.remove("active");

    document.body.style.overflow = "";
}
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closePhoto();
    }
});

/* АНИМАЦИЯ ПРИ ПРОКРУТКЕ */

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".reveal").forEach(element => {
    revealObserver.observe(element);
});
