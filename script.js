```javascript
/* =========================================================
   RS PHOTOGRAPHY
   CUSTOMER WEBSITE
   MAIN JAVASCRIPT
========================================================= */

"use strict";


/* =========================================================
   DOM READY
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* -----------------------------------------------------
       ELEMENTS
    ----------------------------------------------------- */

    const loader =
        document.getElementById("loader");

    const header =
        document.getElementById("header");

    const menuBtn =
        document.getElementById("menuBtn");

    const mobileMenu =
        document.getElementById("mobileMenu");

    const themeBtn =
        document.getElementById("themeBtn");

    const topBtn =
        document.getElementById("topBtn");

    const year =
        document.getElementById("year");

    const bookingForm =
        document.getElementById("bookingForm");

    const bookingMessage =
        document.getElementById("bookingMessage");

    const loadMoreBtn =
        document.getElementById("loadMore");

    const lightbox =
        document.getElementById("lightbox");

    const lightboxImage =
        document.getElementById("lightboxImage");

    const lightboxClose =
        document.getElementById("lightboxClose");

    const lightboxPrev =
        document.getElementById("lightboxPrev");

    const lightboxNext =
        document.getElementById("lightboxNext");


    /* =====================================================
       SIMPLE LOADER
    ===================================================== */

    const hideLoader = () => {

        if (!loader) {
            return;
        }

        loader.classList.add("hide");

        document.body.classList.remove("no-scroll");

        setTimeout(() => {

            loader.remove();

        }, 600);

    };


    /*
       Hide after the page is ready.

       The timeout is only a safety fallback.
       We never keep the user trapped behind the loader.
    */

    window.addEventListener(
        "load",
        hideLoader,
        { once: true }
    );


    setTimeout(
        hideLoader,
        1800
    );


    /* =====================================================
       HEADER SCROLL EFFECT
    ===================================================== */
/* =====================================================
   SMART HEADER
   Hide while scrolling DOWN
   Show while scrolling UP
===================================================== */

let lastScrollY = window.scrollY;

const updateHeader = () => {

    if (!header) {
        return;
    }

    const currentScrollY = window.scrollY;


    /* ---------------------------------------------
       TOP OF PAGE
    --------------------------------------------- */

    if (currentScrollY <= 20) {

        header.classList.remove("scrolled");
        header.classList.remove("header-hidden");

        lastScrollY = currentScrollY;

        return;
    }


    /* ---------------------------------------------
       HEADER BACKGROUND
    --------------------------------------------- */

    if (currentScrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }


    /* ---------------------------------------------
       SCROLL DIRECTION
    --------------------------------------------- */

    if (currentScrollY > lastScrollY) {

        /* Scrolling DOWN */

        header.classList.add("header-hidden");

    } else if (currentScrollY < lastScrollY) {

        /* Scrolling UP */

        header.classList.remove("header-hidden");

    }


    lastScrollY = currentScrollY;

};


/* Passive = smoother scrolling */

window.addEventListener(
    "scroll",
    updateHeader,
    { passive: true }
);

updateHeader();

    /* =====================================================
       MOBILE MENU
    ===================================================== */

    const closeMobileMenu = () => {

        if (!mobileMenu || !menuBtn) {
            return;
        }

        mobileMenu.classList.remove("open");

        menuBtn.setAttribute(
            "aria-expanded",
            "false"
        );

        menuBtn.textContent = "☰";

    };


    if (menuBtn && mobileMenu) {

        menuBtn.addEventListener(
            "click",
            () => {

                const isOpen =
                    mobileMenu.classList.toggle("open");

                menuBtn.setAttribute(
                    "aria-expanded",
                    String(isOpen)
                );

                menuBtn.textContent =
                    isOpen ? "×" : "☰";

            }
        );


        const mobileLinks =
            mobileMenu.querySelectorAll("a");


        mobileLinks.forEach(link => {

            link.addEventListener(
                "click",
                closeMobileMenu
            );

        });

    }


    /* =====================================================
       CLOSE MENU WHEN CLICKING OUTSIDE
    ===================================================== */

    document.addEventListener(
        "click",
        event => {

            if (!mobileMenu || !menuBtn) {
                return;
            }

            const clickedInsideMenu =
                mobileMenu.contains(event.target);

            const clickedButton =
                menuBtn.contains(event.target);

            if (
                !clickedInsideMenu &&
                !clickedButton
            ) {

                closeMobileMenu();

            }

        }
    );


    /* =====================================================
       DARK / LIGHT MODE
    ===================================================== */

    const savedTheme =
        localStorage.getItem(
            "rsPhotographyTheme"
        );


    const setThemeIcon = () => {

        if (!themeBtn) {
            return;
        }

        themeBtn.textContent =
            document.body.classList.contains("dark")
                ? "☀"
                : "☾";

    };


    if (savedTheme === "dark") {

        document.body.classList.add("dark");

    }


    setThemeIcon();


    if (themeBtn) {

        themeBtn.addEventListener(
            "click",
            () => {

                const isDark =
                    document.body.classList.toggle("dark");


                localStorage.setItem(
                    "rsPhotographyTheme",
                    isDark
                        ? "dark"
                        : "light"
                );


                setThemeIcon();

            }
        );

    }


    /* =====================================================
       CURRENT YEAR
    ===================================================== */

    if (year) {

        year.textContent =
            new Date().getFullYear();

    }


    /* =====================================================
       GALLERY FILTER
    ===================================================== */

    const filters =
        document.querySelectorAll(".filter");

    const galleryItems =
        document.querySelectorAll(".gallery-item");


    filters.forEach(filter => {

        filter.addEventListener(
            "click",
            () => {

                filters.forEach(item => {

                    item.classList.remove(
                        "active"
                    );

                });


                filter.classList.add(
                    "active"
                );


                const selected =
                    filter.dataset.filter;


                galleryItems.forEach(item => {

                    const category =
                        item.dataset.category;


                    if (
                        selected === "all" ||
                        selected === category
                    ) {

                        item.style.display = "";

                    } else {

                        item.style.display =
                            "none";

                    }

                });

            }
        );

    });


    /* =====================================================
       GALLERY LIGHTBOX
    ===================================================== */

    let galleryImages = [];

    let currentImageIndex = 0;


    const refreshGalleryImages = () => {

        galleryImages =
            Array.from(
                document.querySelectorAll(
                    ".gallery-item img"
                )
            );

    };


    const showLightboxImage = index => {

        refreshGalleryImages();


        if (
            !lightbox ||
            !lightboxImage ||
            galleryImages.length === 0
        ) {

            return;

        }


        if (index < 0) {

            index =
                galleryImages.length - 1;

        }


        if (
            index >=
            galleryImages.length
        ) {

            index = 0;

        }


        currentImageIndex = index;


        const image =
            galleryImages[currentImageIndex];


        lightboxImage.src =
            image.src;


        lightboxImage.alt =
            image.alt || "RS Photography";


        lightbox.classList.add("open");

        lightbox.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.classList.add(
            "no-scroll"
        );

    };


    const closeLightbox = () => {

        if (!lightbox) {
            return;
        }


        lightbox.classList.remove(
            "open"
        );

        lightbox.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.classList.remove(
            "no-scroll"
        );


        if (lightboxImage) {

            lightboxImage.src = "";

        }

    };


    galleryItems.forEach(
        (item, index) => {

            const image =
                item.querySelector("img");


            if (!image) {
                return;
            }


            item.addEventListener(
                "click",
                () => {

                    showLightboxImage(index);

                }
            );

        }
    );


    if (lightboxClose) {

        lightboxClose.addEventListener(
            "click",
            closeLightbox
        );

    }


    if (lightbox) {

        lightbox.addEventListener(
            "click",
            event => {

                if (
                    event.target ===
                    lightbox
                ) {

                    closeLightbox();

                }

            }
        );

    }


    if (lightboxPrev) {

        lightboxPrev.addEventListener(
            "click",
            event => {

                event.stopPropagation();

                showLightboxImage(
                    currentImageIndex - 1
                );

            }
        );

    }


    if (lightboxNext) {

        lightboxNext.addEventListener(
            "click",
            event => {

                event.stopPropagation();

                showLightboxImage(
                    currentImageIndex + 1
                );

            }
        );

    }


    /* =====================================================
       LIGHTBOX KEYBOARD CONTROLS
    ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            if (
                !lightbox ||
                !lightbox.classList.contains("open")
            ) {

                return;

            }


            if (event.key === "Escape") {

                closeLightbox();

            }


            if (event.key === "ArrowLeft") {

                showLightboxImage(
                    currentImageIndex - 1
                );

            }


            if (event.key === "ArrowRight") {

                showLightboxImage(
                    currentImageIndex + 1
                );

            }

        }
    );


    /* =====================================================
       VIDEO CONTROLS
    ===================================================== */

    const videoCards =
        document.querySelectorAll(
            ".video-card"
        );


    videoCards.forEach(card => {

        const video =
            card.querySelector("video");

        const playButton =
            card.querySelector(".play-btn");


        if (!video || !playButton) {
            return;
        }


        const updateButton = () => {

            playButton.textContent =
                video.paused
                    ? "▶"
                    : "Ⅱ";

        };


        const toggleVideo = event => {

            if (event) {

                event.stopPropagation();

            }


            if (video.paused) {

                /*
                   Stop every other video first.
                */

                document
                    .querySelectorAll(
                        ".video-card video"
                    )
                    .forEach(otherVideo => {

                        if (
                            otherVideo !== video
                        ) {

                            otherVideo.pause();

                        }

                    });


                video.play()
                    .catch(() => {

                        /*
                           Browser may block autoplay.
                           User interaction normally fixes it.
                        */

                    });

            } else {

                video.pause();

            }


            updateButton();

        };


        playButton.addEventListener(
            "click",
            toggleVideo
        );


        video.addEventListener(
            "click",
            toggleVideo
        );


        video.addEventListener(
            "play",
            updateButton
        );


        video.addEventListener(
            "pause",
            updateButton
        );


        video.addEventListener(
            "ended",
            updateButton
        );


        updateButton();

    });
    /* =====================================================
   VIDEO PLAYER
===================================================== */

const videos =
    document.querySelectorAll(
        ".video-card video"
    );


videos.forEach(video => {

    video.addEventListener(
        "play",
        () => {

            videos.forEach(otherVideo => {

                if (otherVideo !== video) {
                    otherVideo.pause();
                }

            });

        }
    );


    video.addEventListener(
        "error",
        () => {

            console.error(
                "Video could not be loaded:",
                video.currentSrc || video.src
            );

        }
    );

});


    /* =====================================================
       LOAD MORE PHOTOS
    ===================================================== */

    if (loadMoreBtn) {

        loadMoreBtn.addEventListener(
            "click",
            () => {

                /*
                   Future Supabase gallery loading
                   will be connected here.

                   For now the existing local gallery
                   is already visible.
                */

                loadMoreBtn.textContent =
                    "More Photos Coming Soon";

                loadMoreBtn.disabled = true;

                loadMoreBtn.style.opacity =
                    "0.6";

            }
        );

    }


    /* =====================================================
       BOOKING FORM
    ===================================================== */

  /* =====================================================
   BOOKING FORM → SUPABASE
===================================================== */

if (bookingForm) {

    bookingForm.addEventListener(
        "submit",
        async event => {

            event.preventDefault();


            if (!bookingMessage) {
                return;
            }


            /* ---------------------------------------------
               SHOW SENDING STATE
            --------------------------------------------- */

            bookingMessage.textContent =
                "Sending your booking...";

            bookingMessage.className =
                "booking-message";


            /* ---------------------------------------------
               COLLECT FORM DATA
            --------------------------------------------- */

            const formData =
                new FormData(bookingForm);


            const customerName =
                String(
                    formData.get("name") || ""
                ).trim();


            const phone =
                String(
                    formData.get("phone") || ""
                ).trim();


            const location =
                String(
                    formData.get("location") || ""
                ).trim();


            const bookingDate =
                String(
                    formData.get("date") || ""
                ).trim();


            const functionType =
                String(
                    formData.get("function") || ""
                ).trim();


            const bookingTime =
                String(
                    formData.get("time") || ""
                ).trim();


            const expectedMoneyValue =
                String(
                    formData.get(
                        "expected_money"
                    ) || ""
                ).trim();


            const notes =
                String(
                    formData.get("notes") || ""
                ).trim();


            /* ---------------------------------------------
               VALIDATION
            --------------------------------------------- */

            if (
                !customerName ||
                !phone ||
                !location ||
                !bookingDate ||
                !functionType ||
                !bookingTime
            ) {

                bookingMessage.textContent =
                    "Please fill in all required fields.";

                bookingMessage.className =
                    "booking-message error";

                return;

            }


            /* ---------------------------------------------
               PHONE VALIDATION
            --------------------------------------------- */

            const phoneDigits =
                phone.replace(
                    /\D/g,
                    ""
                );


            if (
                phoneDigits.length < 8 ||
                phoneDigits.length > 15
            ) {

                bookingMessage.textContent =
                    "Please enter a valid phone number.";

                bookingMessage.className =
                    "booking-message error";

                return;

            }


            /* ---------------------------------------------
               EXPECTED MONEY

               Empty = null
               Otherwise convert to number.
            --------------------------------------------- */

            let expectedMoney = null;


            if (expectedMoneyValue !== "") {

                expectedMoney =
                    Number(
                        expectedMoneyValue
                    );


                if (
                    !Number.isFinite(
                        expectedMoney
                    ) ||
                    expectedMoney < 0
                ) {

                    bookingMessage.textContent =
                        "Please enter a valid expected amount.";

                    bookingMessage.className =
                        "booking-message error";

                    return;

                }

            }


            /* ---------------------------------------------
               SUPABASE CHECK
            --------------------------------------------- */

            if (
                typeof supabaseClient ===
                "undefined"
            ) {

                bookingMessage.textContent =
                    "Database connection is not available.";

                bookingMessage.className =
                    "booking-message error";

                console.error(
                    "supabaseClient is undefined."
                );

                return;

            }


            /* ---------------------------------------------
               CREATE BOOKING
            --------------------------------------------- */

            const {
                data,
                error
            } = await supabaseClient
                .from("orders")
                .insert({

                    customer_name:
                        customerName,

                    phone:
                        phone,

                    location:
                        location,

                    booking_date:
                        bookingDate,

                    booking_time:
                        bookingTime,

                    function_type:
                        functionType,

                    expected_money:
                        expectedMoney,

                    notes:
                        notes || null,

                    status:
                        "pending"

                })
                .select()
                .single();


            /* ---------------------------------------------
               HANDLE DATABASE ERROR
            --------------------------------------------- */

            if (error) {

                console.error(
                    "Booking error:",
                    error
                );


                bookingMessage.textContent =
                    "We could not submit the booking. Please try again.";

                bookingMessage.className =
                    "booking-message error";

                return;

            }


            /* ---------------------------------------------
               SUCCESS
            --------------------------------------------- */

            console.log(
                "Booking created:",
                data
            );


            bookingMessage.textContent =
                "Booking request submitted successfully.";

            bookingMessage.className =
                "booking-message success";


            bookingForm.reset();

        }
    );

}


    /* =====================================================
       BACK TO TOP
    ===================================================== */

    const updateTopButton = () => {

        if (!topBtn) {
            return;
        }


        if (window.scrollY > 500) {

            topBtn.classList.add("show");

        } else {

            topBtn.classList.remove("show");

        }

    };


    window.addEventListener(
        "scroll",
        updateTopButton,
        { passive: true }
    );


    updateTopButton();


    if (topBtn) {

        topBtn.addEventListener(
            "click",
            () => {

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }
        );

    }


    /* =====================================================
       CLOSE LIGHTBOX WITH BACK BUTTON
    ===================================================== */

    window.addEventListener(
        "popstate",
        () => {

            if (
                lightbox &&
                lightbox.classList.contains("open")
            ) {

                closeLightbox();

            }

        }
    );


    /* =====================================================
       PREVENT EMPTY IMAGE ERRORS
    ===================================================== */

    document
        .querySelectorAll(
            "img"
        )
        .forEach(image => {

            image.addEventListener(
                "error",
                () => {

                    image.classList.add(
                        "image-error"
                    );

                }
            );

        });


    /* =====================================================
       FINISHED INITIALIZATION
    ===================================================== */

    console.log(
        "RS Photography website initialized."
    );

});
```
/* =====================================================
   SUPABASE CONNECTION TEST
===================================================== */

async function testSupabaseConnection() {

    if (!supabaseClient) {

        console.error(
            "Supabase client was not created."
        );

        return;

    }

    const { data, error } =
        await supabaseClient
            .from("orders")
            .select("id")
            .limit(1);


    if (error) {

        console.error(
            "Supabase connection/database error:",
            error
        );

        return;

    }


    console.log(
        "RS Photography Supabase connection working.",
        data
    );
}


testSupabaseConnection();