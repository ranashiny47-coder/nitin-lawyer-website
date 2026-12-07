
// Smooth reveal animation
const sections = document.querySelectorAll(
    ".hero, .about, .practice, .contact"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.15 });

sections.forEach((section) => {
    observer.observe(section);
});

// WhatsApp Enquiry Form

const enquiryForm = document.getElementById("enquiryForm");

if (enquiryForm) {
    enquiryForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = enquiryForm.querySelector('input[type="text"]').value;
        const email = enquiryForm.querySelector('input[type="email"]').value;
        const phone = enquiryForm.querySelector('input[type="tel"]').value;
        const message = enquiryForm.querySelector("textarea").value;

        const whatsappMessage =
            `Hello Advocate Nitin Dhanderwal,

Name: ${name}
Email: ${email}
Phone: ${phone}

Legal Concern:
${message}`;

        const whatsappURL =
            "https://wa.me/919311656237?text=" +
            encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank");
    });
}
