// =========================
// CONTACT FORM
// =========================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !phone || !service || !message) {
        alert("Please fill in all the fields.");
        return;
    }

    // Create the WhatsApp message
    const whatsappMessage =
        "Hello Pakima254 Printers!%0A%0A" +
        "Name: " + encodeURIComponent(name) + "%0A" +
        "Phone: " + encodeURIComponent(phone) + "%0A" +
        "Service: " + encodeURIComponent(service) + "%0A" +
        "Message: " + encodeURIComponent(message);

    // Pakima254 Printers WhatsApp number
    const whatsappNumber = "254740148477";

    // Open WhatsApp
    const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        whatsappMessage;

    window.open(whatsappURL, "_blank");

    // Clear the form
    contactForm.reset();

});