/* ==========================================================================
   CONFIGURABLE WEDDING DETAILS (GROOM FIRST)
   Customize all personal names, dates, times, venue details, and Google Map
   link from this central configuration object.
   ========================================================================== */
const weddingDetails = {
    groomName: "Shiva",
    brideName: "Indu Nalini",
    groomParents: "Mr.Veera Venkata Ramana & Mrs.Godatha Bujji Groom's Parents Name",
    brideParents: "Mr.Sri Mortha Veera Venkata Satyanarayana & Mrs.Srimati Nagalakshmi Bride's Parents Name",
    groomResidence: "Residing at Family Vetlapalem",
    brideResidence: "Residing at Family Chitrada",
    
    // Wedding Date Parameters (Format: YYYY-MM-DDTHH:MM:SS)
    weddingDateISO: "2026-08-27T10:00:00",
    weddingDay: "THURSDAY",
    weddingDateNum: "27",
    weddingMonthYear: "AUGUST 2026",
    weddingTime: "10:00 AM",
    
    venueName: "Gudaparthi Christ Church / CHURCH NAME",
    venueAddress: "At our home, Vetlapalem village/Samarlakota mandal, Kakinada, Andhra Pradesh, India",
    
    // REPLACE WITH YOUR ACTUAL GOOGLE MAPS URL
    mapsUrl: "https://maps.google.com/?q=St+Marks+Cathedral"
};

/* ==========================================================================
   DOM INITIALIZATION & EVENT LISTENERS
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    populateConfigDetails();
    initCountdown();
    initMusicPlayer();
    initNavigation();
    initScrollReveal();
    initGalleryLightbox();
    initPetalAnimation();
    initActionButtons();
});

/* 1. POPULATE CONFIGURATION DETAILS */
function populateConfigDetails() {
    // Update Groom & Bride Names (Groom First)
    const groomHero = document.getElementById("hero-groom-name");
    const brideHero = document.getElementById("hero-bride-name");
    const groomProfile = document.getElementById("profile-groom-name");
    const brideProfile = document.getElementById("profile-bride-name");
    const closingNames = document.getElementById("closing-couple-names");
    const navInitials = document.getElementById("nav-initials");

    if (groomHero) groomHero.textContent = weddingDetails.groomName;
    if (brideHero) brideHero.textContent = weddingDetails.brideName;
    if (groomProfile) groomProfile.textContent = weddingDetails.groomName;
    if (brideProfile) brideProfile.textContent = weddingDetails.brideName;
    if (closingNames) closingNames.textContent = `${weddingDetails.groomName} & ${weddingDetails.brideName}`;
    if (navInitials) navInitials.textContent = `✝ ${weddingDetails.groomName.charAt(0)} & ${weddingDetails.brideName.charAt(0)}`;

    // Update Family & Venue
    const groomParentsElem = document.getElementById("groom-parents");
    const brideParentsElem = document.getElementById("bride-parents");
    const groomResElem = document.getElementById("groom-residence");
    const brideResElem = document.getElementById("bride-residence");

    if (groomParentsElem) groomParentsElem.textContent = weddingDetails.groomParents;
    if (brideParentsElem) brideParentsElem.textContent = weddingDetails.brideParents;
    if (groomResElem) groomResElem.textContent = weddingDetails.groomResidence;
    if (brideResElem) brideResElem.textContent = weddingDetails.brideResidence;

    const dayElem = document.getElementById("wedding-day-name");
    const dateNumElem = document.getElementById("wedding-date-num");
    const monthYearElem = document.getElementById("wedding-month-year");
    const timeDisplayElem = document.getElementById("wedding-time-display");

    if (dayElem) dayElem.textContent = weddingDetails.weddingDay;
    if (dateNumElem) dateNumElem.textContent = weddingDetails.weddingDateNum;
    if (monthYearElem) monthYearElem.textContent = weddingDetails.weddingMonthYear;
    if (timeDisplayElem) timeDisplayElem.textContent = weddingDetails.weddingTime;

    const venueTitleElem = document.getElementById("venue-title");
    const venueAddrElem = document.getElementById("venue-address-text");

    if (venueTitleElem) venueTitleElem.textContent = weddingDetails.venueName;
    if (venueAddrElem) venueAddrElem.textContent = weddingDetails.venueAddress;
}

/* 2. COUNTDOWN TIMER */
function initCountdown() {
    const weddingTime = new Date(weddingDetails.weddingDateISO).getTime();

    const timerInterval = setInterval(() => {
        const now = new Date().getTime();
        const distance = weddingTime - now;

        const countdownContainer = document.getElementById("countdown-container");
        const todayMsg = document.getElementById("wedding-today-msg");

        if (distance < 0) {
            clearInterval(timerInterval);
            if (countdownContainer) countdownContainer.classList.add("hidden");
            if (todayMsg) todayMsg.classList.remove("hidden");
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const daysElem = document.getElementById("days");
        const hoursElem = document.getElementById("hours");
        const minutesElem = document.getElementById("minutes");
        const secondsElem = document.getElementById("seconds");

        if (daysElem) daysElem.textContent = days < 10 ? '0' + days : days;
        if (hoursElem) hoursElem.textContent = hours < 10 ? '0' + hours : hours;
        if (minutesElem) minutesElem.textContent = minutes < 10 ? '0' + minutes : minutes;
        if (secondsElem) secondsElem.textContent = seconds < 10 ? '0' + seconds : seconds;
    }, 1000);
}

/* 3. MUSIC PLAYER */
function initMusicPlayer() {
    const openBtn = document.getElementById("open-invitation-btn");
    const heroSection = document.getElementById("hero");
    const mainContent = document.getElementById("main-content");
    const audio = document.getElementById("wedding-audio");
    const musicBtn = document.getElementById("music-toggle");
    let isPlaying = false;

    if (openBtn && heroSection && mainContent) {
        openBtn.addEventListener("click", () => {
            heroSection.style.transition = "opacity 0.8s ease, transform 0.8s ease";
            heroSection.style.opacity = "0";
            heroSection.style.transform = "scale(0.95)";

            setTimeout(() => {
                heroSection.classList.add("hidden");
                mainContent.classList.remove("hidden");
                if (musicBtn) musicBtn.classList.remove("hidden");
                window.scrollTo(0, 0);

                if (audio) {
                    audio.play().then(() => {
                        isPlaying = true;
                        if (musicBtn) musicBtn.classList.add("playing");
                    }).catch(err => console.log("Autoplay restricted:", err));
                }
            }, 800);
        });
    }

    if (musicBtn && audio) {
        musicBtn.addEventListener("click", () => {
            if (isPlaying) {
                audio.pause();
                musicBtn.classList.remove("playing");
            } else {
                audio.play();
                musicBtn.classList.add("playing");
            }
            isPlaying = !isPlaying;
        });
    }
}

/* 4. SCROLL REVEAL ANIMATION */
function initScrollReveal() {
    const reveals = document.querySelectorAll(".reveal");

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        reveals.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - 100) {
                element.classList.add("active");
            }
        });
    };

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();
}

/* 5. FLOATING PETALS ANIMATION */
function initPetalAnimation() {
    const container = document.getElementById("petals-container");
    if (!container) return;

    for (let i = 0; i < 15; i++) {
        const petal = document.createElement("div");
        petal.classList.add("petal");
        const size = Math.random() * 15 + 10;
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        petal.style.left = `${Math.random() * 100}vw`;
        petal.style.animationDuration = `${Math.random() * 5 + 7}s`;
        petal.style.animationDelay = `${Math.random() * 5}s`;
        container.appendChild(petal);
    }
}

/* 6. LIGHTBOX GALLERY */
function initGalleryLightbox() {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const galleryImgs = document.querySelectorAll(".gallery-img");
    const closeBtn = document.querySelector(".lightbox-close");
    const prevBtn = document.querySelector(".lightbox-prev");
    const nextBtn = document.querySelector(".lightbox-next");

    let currentIndex = 0;

    galleryImgs.forEach((img, index) => {
        img.parentElement.addEventListener("click", () => {
            currentIndex = index;
            if (lightboxImg) lightboxImg.src = galleryImgs[currentIndex].src;
            if (lightbox) lightbox.style.display = "flex";
        });
    });

    if (closeBtn) closeBtn.addEventListener("click", () => { if (lightbox) lightbox.style.display = "none"; });
    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            currentIndex = (currentIndex - 1 + galleryImgs.length) % galleryImgs.length;
            if (lightboxImg) lightboxImg.src = galleryImgs[currentIndex].src;
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            currentIndex = (currentIndex + 1) % galleryImgs.length;
            if (lightboxImg) lightboxImg.src = galleryImgs[currentIndex].src;
        });
    }

    if (lightbox) {
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) lightbox.style.display = "none";
        });
    }
}

/* 7. NAVIGATION & MOBILE MENU */
function initNavigation() {
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
        });
    }

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (navMenu) navMenu.classList.remove("active");
        });
    });
}

/* 8. ACTION BUTTONS (MAPS, SHARE, CALENDAR) */
function initActionButtons() {
    const mapsBtn = document.getElementById("maps-btn");
    const shareBtn = document.getElementById("share-btn");
    const saveDateBtn = document.getElementById("save-date-btn");

    if (mapsBtn) {
        mapsBtn.addEventListener("click", () => {
            window.open(weddingDetails.mapsUrl, "_blank");
        });
    }

    if (shareBtn) {
        shareBtn.addEventListener("click", async () => {
            const shareData = {
                title: `${weddingDetails.groomName} & ${weddingDetails.brideName} Wedding Invitation`,
                text: `Join us in celebrating the wedding of ${weddingDetails.groomName} & ${weddingDetails.brideName} on ${weddingDetails.weddingDateNum} ${weddingDetails.weddingMonthYear}.`,
                url: window.location.href
            };

            if (navigator.share) {
                try {
                    await navigator.share(shareData);
                } catch (err) {
                    console.log("Share cancelled/failed:", err);
                }
            } else {
                navigator.clipboard.writeText(window.location.href);
                alert("Invitation link copied to clipboard!");
            }
        });
    }

    if (saveDateBtn) {
        saveDateBtn.addEventListener("click", () => {
            const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Wedding Invitation//EN
BEGIN:VEVENT
SUMMARY:${weddingDetails.groomName} & ${weddingDetails.brideName} Wedding
DESCRIPTION:Holy Matrimony of ${weddingDetails.groomName} and ${weddingDetails.brideName}.
LOCATION:${weddingDetails.venueName}, ${weddingDetails.venueAddress}
DTSTART:20260827T043000Z
DTEND:20260827T083000Z
END:VEVENT
END:VCALENDAR`;

            const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
            const link = document.createElement("a");
            link.href = window.URL.createObjectURL(blob);
            link.setAttribute("download", "wedding-save-the-date.ics");
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
    }
}