const form = document.getElementById("contactForm");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Demo completed. No data was sent.");
    form.reset();
});
