/* =====================================================
   PASSWORD GATE
===================================================== */

const passwordGate = document.getElementById("passwordGate");
const birthdayPassword = document.getElementById("birthdayPassword");
const unlockBtn = document.getElementById("unlockBtn");
const passwordError = document.getElementById("passwordError");


function unlockWebsite() {

  const enteredPassword =
    birthdayPassword.value.trim();

  if (enteredPassword === "11/12/2008") {

    passwordError.textContent = "";

    passwordGate.style.transition =
      "opacity 0.6s ease";

    passwordGate.style.opacity = "0";

    setTimeout(() => {

      passwordGate.classList.add("hidden");

    }, 600);

  } else {

    passwordError.textContent =
      "Wrong password 😭";

    birthdayPassword.value = "";

    birthdayPassword.focus();

  }

}


unlockBtn.addEventListener(
  "click",
  unlockWebsite
);


birthdayPassword.addEventListener(
  "keydown",
  (event) => {

    if (event.key === "Enter") {
      unlockWebsite();
    }

  }
);

/* =====================================================
   SCROLL BUTTONS
===================================================== */

document
  .querySelectorAll("[data-scroll]")
  .forEach(button => {

    button.addEventListener(
      "click",
      () => {

        const target =
          document.getElementById(
            button.dataset.scroll
          );

        if (!target) return;

        target.scrollIntoView({
          behavior: "smooth"
        });

      }
    );

  });



/* =====================================================
   VIDEO GALLERY
===================================================== */

const video =
  document.getElementById("memoryVideo");

const videoCurrent =
  document.getElementById("videoCurrent");

const videoTitle =
  document.getElementById("videoTitle");

const videoDescription =
  document.getElementById("videoDescription");

const dots =
  document.querySelectorAll(
    "#videoDots button"
  );

const nextVideo =
  document.getElementById("nextVideo");

const prevVideo =
  document.getElementById("prevVideo");


const videos = [

  {
    src: "videos/video1.mp4",
    title: "Just a little edit 💜",
  },

  {
    src: "videos/video2.mp4",
    title: "First time drawing someone✏️",
    description: "Normally, i draw celebrities or famous people,ive never actually drawn poeple that i know...ohh well"
  },
];


let currentVideo = 0;


function showVideo(index) {

  currentVideo =
    (index + videos.length) %
    videos.length;

  const current =
    videos[currentVideo];


  video.pause();

  video.src = current.src;

  video.load();


  videoCurrent.textContent =
    String(currentVideo + 1)
      .padStart(2, "0");


  videoTitle.textContent =
    current.title;

  videoDescription.textContent =
    current.description;


  dots.forEach((dot, i) => {

    dot.classList.toggle(
      "active",
      i === currentVideo
    );

  });

}


nextVideo.addEventListener(
  "click",
  () => {

    showVideo(
      currentVideo + 1
    );

  }
);


prevVideo.addEventListener(
  "click",
  () => {

    showVideo(
      currentVideo - 1
    );

  }
);


dots.forEach(
  (dot, index) => {

    dot.addEventListener(
      "click",
      () => {

        showVideo(index);

      }
    );

  }
);

/* =====================================================
   LETTER
===================================================== */

const letterBtn =
  document.getElementById("letterBtn");

const envelope =
  document.getElementById("envelope");

const letterCard =
  document.getElementById("letterCard");


letterBtn.addEventListener(
  "click",
  () => {

    envelope.style.transition =
      "opacity 0.5s ease, transform 0.5s ease";

    envelope.style.opacity = "0";

    envelope.style.transform =
      "translateY(-25px) scale(.96)";


    setTimeout(() => {

      envelope.classList.add("hidden");

      letterCard.classList.remove(
        "hidden"
      );


      letterCard.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

    }, 500);

  }
);





/* =====================================================
   CONFETTI
===================================================== */

function createConfetti() {

  const symbols = [
    "💜",
    "✨",
    "🎉",
    "💐",
    "🥹",
    "❤️"
  ];


  for (let i = 0; i < 35; i++) {

    const piece =
      document.createElement("div");


    piece.textContent =
      symbols[
        Math.floor(
          Math.random() *
          symbols.length
        )
      ];


    piece.style.position =
      "fixed";

    piece.style.left =
      `${Math.random() * 100}vw`;

    piece.style.top =
      "-30px";

    piece.style.fontSize =
      `${15 + Math.random() * 18}px`;

    piece.style.zIndex =
      "999999";

    piece.style.pointerEvents =
      "none";


    document.body.appendChild(
      piece
    );


    const duration =
      2000 +
      Math.random() * 2500;


    piece.animate(
      [
        {
          transform:
            "translateY(0) rotate(0deg)",
          opacity: 1
        },

        {
          transform:
            `translateY(110vh) rotate(${Math.random() * 720 - 360}deg)`,
          opacity: 0
        }
      ],
      {
        duration: duration,
        easing:
          "cubic-bezier(.2,.7,.3,1)"
      }
    );


    setTimeout(
      () => {
        piece.remove();
      },
      duration
    );

  }

}


/* ================= POLAROID LIGHTBOX ================= */

const photoLightbox =
  document.getElementById("photoLightbox");

const lightboxImage =
  document.getElementById("lightboxImage");

const closePhoto =
  document.getElementById("closePhoto");

document.querySelectorAll(".polaroid").forEach(photo => {

  photo.addEventListener("click", () => {

    lightboxImage.src = photo.dataset.photo;

    photoLightbox.classList.add("active");

  });

});

function closeLightbox() {

  photoLightbox.classList.remove("active");

  lightboxImage.src = "";

}

closePhoto.addEventListener("click", closeLightbox);

photoLightbox.addEventListener("click", event => {

  if (event.target === photoLightbox) {
    closeLightbox();
  }

});

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {
    closeLightbox();
  }

});


/* IPHONE-STYLE POLAROID REVEAL */

const polaroidWall = document.querySelector(".polaroid-wall");
const polaroids = document.querySelectorAll(".polaroid");

if (polaroidWall && polaroids.length) {
  const revealPolaroids = () => {
    const wallRect = polaroidWall.getBoundingClientRect();

    const centerX = wallRect.left + wallRect.width / 2;
    const centerY = wallRect.top + wallRect.height / 2;

    polaroids.forEach((photo, index) => {
      const rect = photo.getBoundingClientRect();

      const photoX = rect.left + rect.width / 2;
      const photoY = rect.top + rect.height / 2;

      const moveX = centerX - photoX;
      const moveY = centerY - photoY;

      photo.animate(
        [
          {
            translate: `${moveX}px ${moveY}px`,
            scale: 2.5,
            opacity: 0
          },
          {
            translate: "0px 0px",
            scale: 1,
            opacity: 1
          }
        ],
        {
          duration: 1100,
          delay: index * 180,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          fill: "both"
        }
      );
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        revealPolaroids();
        observer.disconnect();
      }
    });
  }, {
    threshold: 0.2
  });

  observer.observe(polaroidWall);
}

/* ================= BACKGROUND MUSIC ================= */

const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

bgMusic.volume = 0.4;

async function startMusic() {
    try {
        await bgMusic.play();
        musicToggle.textContent = "♫ Pause Music";

        document.removeEventListener("pointerdown", startMusic);
        document.removeEventListener("keydown", startMusic);

    } catch (error) {
        console.log("Music could not start:", error);
    }
}

// Start music on first interaction, even at password screen
document.addEventListener("pointerdown", startMusic);
document.addEventListener("keydown", startMusic);

// Music button
musicToggle.addEventListener("click", async (event) => {

    event.stopPropagation();

    if (bgMusic.paused) {
        try {
            await bgMusic.play();
            musicToggle.textContent = "♫ Pause Music";
        } catch (error) {
            console.log(error);
        }
    } else {
        bgMusic.pause();
        musicToggle.textContent = "♫ Play Music";
    }

});

/* ================= FLOWER ANIMATION ================= */

const flowerLayer = document.querySelector(".flower-layer");

if (flowerLayer) {

    const flowers = ["✿", "❀", "❁", "✾"];

    for (let i = 0; i < 18; i++) {

        const flower = document.createElement("span");

        flower.className = "floating-flower";
        flower.textContent =
            flowers[Math.floor(Math.random() * flowers.length)];

        flower.style.left = Math.random() * 100 + "%";

        flower.style.fontSize =
            (16 + Math.random() * 18) + "px";

        flower.style.setProperty(
            "--duration",
            (12 + Math.random() * 15) + "s"
        );

        flower.style.setProperty(
            "--delay",
            (-Math.random() * 25) + "s"
        );

        flower.style.setProperty(
            "--drift",
            (Math.random() * 120 - 60) + "px"
        );

        flowerLayer.appendChild(flower);
    }
}