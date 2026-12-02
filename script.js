
// ==========================================
// SARASHYA COMPUTER INSTITUTE - JAVASCRIPT
// ==========================================


// WAIT FOR HTML TO LOAD
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // MOBILE MENU
    // ==========================================

    const menuBtn = document.getElementById("menu-btn");
    const navLinks = document.getElementById("nav-links");

    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            menuBtn.textContent =
                navLinks.classList.contains("active") ? "✕" : "☰";

        });

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");
                menuBtn.textContent = "☰";

            });

        });
    }


    // ==========================================
    // CURRENT YEAR
    // ==========================================

    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // ==========================================
    // ADMISSION ENQUIRY THROUGH WHATSAPP
    // ==========================================

    const admissionForm = document.getElementById("admission-form");

    if (admissionForm) {

        admissionForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("studentName").value.trim();
            const phone = document.getElementById("studentPhone").value.trim();
            const email = document.getElementById("studentEmail").value.trim();
            const course = document.getElementById("studentCourse").value;
            const message = document.getElementById("enquiryMessage").value.trim();

            if (!name || !phone || !course) {
                alert("Please fill in all required fields.");
                return;
            }

            if (!/^[0-9]{10}$/.test(phone)) {
                alert("Please enter a valid 10-digit mobile number.");
                return;
            }

            const whatsappMessage =
                "NEW ADMISSION ENQUIRY\n\n" +
                "Student Name: " + name + "\n" +
                "Mobile Number: " + phone + "\n" +
                "Email: " + (email || "Not provided") + "\n" +
                "Selected Course: " + course + "\n" +
                "Message: " + (message || "No message");

            const whatsappURL =
                "https://wa.me/919771891280?text=" +
                encodeURIComponent(whatsappMessage);

            window.open(whatsappURL, "_blank");

            alert("Your enquiry is ready. Please tap Send on WhatsApp to submit it.");

            admissionForm.reset();

        });

    }


    // ==========================================
    // LANGUAGE BUTTON
    // ==========================================

    const languageBtn = document.getElementById("language-btn");

    if (languageBtn) {

        languageBtn.addEventListener("click", function () {

            alert(
                "Hindi and English language support will be added in the next development step."
            );

        });

    }


    // ==========================================
    // CERTIFICATE VERIFICATION
    // ==========================================

    const certificateForm = document.getElementById("certificate-form");

    if (certificateForm) {

        certificateForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const certificateNumber =
                document.getElementById("certificate-number").value.trim();

            const result =
                document.getElementById("certificate-result");

            if (result) {

                result.textContent =
                    "Online certificate verification is not connected yet. Please contact the institute.";

            }

        });

    }


    // ==========================================
    // LOGO POPUP FUNCTIONALITY
    // ==========================================

    const instituteLogo = document.getElementById("institute-logo");
    const logoModal = document.getElementById("logo-modal");
    const logoClose = document.getElementById("logo-close");

    if (instituteLogo && logoModal && logoClose) {

        // OPEN LOGO
        instituteLogo.addEventListener("click", function () {

            logoModal.classList.add("active");

        });


        // CLOSE BUTTON
        logoClose.addEventListener("click", function () {

            logoModal.classList.remove("active");

        });


        // CLOSE BY CLICKING OUTSIDE
        logoModal.addEventListener("click", function (event) {

            if (event.target === logoModal) {

                logoModal.classList.remove("active");

            }

        });


        // CLOSE WITH ESCAPE KEY
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                logoModal.classList.remove("active");

            }

        });

    } else {

        console.warn(
            "Logo popup: Required HTML elements were not found. Check the logo IDs in index.html."
        );

    }

});
