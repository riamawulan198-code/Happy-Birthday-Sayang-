/* =====================================
   LOADING
===================================== */

const loadingScreen = document.getElementById("loadingScreen");
const loadingBar = document.getElementById("loadingBar");
const loadingText = document.getElementById("loadingText");
const giftScreen = document.getElementById("giftScreen");

let progress = 0;

const loading = setInterval(() => {

    progress++;

    loadingBar.style.width = progress + "%";
    loadingText.textContent = progress + "%";

    if (progress >= 100) {

        clearInterval(loading);

        setTimeout(() => {

            loadingScreen.style.opacity = "0";

            setTimeout(() => {

                loadingScreen.style.display = "none";

                giftScreen.style.display = "flex";
                giftScreen.style.opacity = "1";

                document.body.classList.remove("lock");

                createStars(70);

            }, 800);

        }, 300);
    }

}, 30);


/* =====================================
   OPEN GIFT
===================================== */

const openGift = document.getElementById("openGift");
const gift = document.getElementById("gift");
const mainContent = document.getElementById("mainContent");
const music = document.getElementById("music");

openGift.addEventListener("click", openWebsite);

gift.addEventListener("click", openWebsite);


function openWebsite() {

    gift.style.transform =
        "scale(1.2) rotate(5deg)";

    gift.style.opacity = "0";

    setTimeout(() => {

        giftScreen.style.opacity = "0";

        setTimeout(() => {

            giftScreen.style.display = "none";

            mainContent.style.display = "block";

            document.body.classList.remove("lock");

            playMusic();

            revealOnScroll();

        }, 800);

    }, 500);
}


/* =====================================
   MUSIC
===================================== */

function playMusic() {

    if (!music) return;

    music.volume = 0.35;

    music.play().catch(() => {
        console.log("Musik menunggu interaksi.");
    });
}


/* =====================================
   REVEAL
===================================== */

function revealOnScroll() {

    const elements =
        document.querySelectorAll(".reveal");

    const observer =
        new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.15
            }
        );

    elements.forEach((element) => {
        observer.observe(element);
    });
}


/* =====================================
   ✨ BINTANG BERKELIARAN
===================================== */

function createStars(amount = 70) {

    for (let i = 0; i < amount; i++) {

        const star =
            document.createElement("span");

        star.classList.add("star");

        star.style.setProperty(
            "--left",
            Math.random() * 100 + "vw"
        );

        star.style.setProperty(
            "--size",
            Math.random() * 2.5 + 1 + "px"
        );

        star.style.setProperty(
            "--duration",
            Math.random() * 12 + 10 + "s"
        );

        star.style.setProperty(
            "--move",
            Math.random() * 100 - 50 + "px"
        );

        star.style.setProperty(
            "--twinkle",
            Math.random() * 2 + 1 + "s"
        );

        star.style.animationDelay =
            Math.random() * 10 + "s";

        document.body.appendChild(star);
    }
}


/* =====================================
   FOTO BESAR
===================================== */

const largePhotos =
    document.querySelectorAll(".large-photo");

const photoDots =
    document.querySelectorAll(".photo-dot");

let currentPhoto = 0;


function showPhoto(index) {

    largePhotos.forEach((photo, i) => {

        photo.classList.toggle(
            "active",
            i === index
        );

    });

    photoDots.forEach((dot, i) => {

        dot.classList.toggle(
            "active",
            i === index
        );

    });
}


function nextPhoto() {

    if (largePhotos.length === 0) return;

    currentPhoto++;

    if (currentPhoto >= largePhotos.length) {
        currentPhoto = 0;
    }

    showPhoto(currentPhoto);
}


if (largePhotos.length > 0) {

    showPhoto(0);

    setInterval(
        nextPhoto,
        4000
    );
}


/* =====================================
   DOT FOTO
===================================== */

photoDots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        currentPhoto = index;

        showPhoto(currentPhoto);

    });

});


/* =====================================
   HERO
===================================== */

window.addEventListener("load", () => {

    setTimeout(() => {

        const hero =
            document.querySelector(".hero-content");

        if (hero) {
            hero.classList.add("show");
        }

    }, 1000);

});