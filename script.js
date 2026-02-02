const form = document.querySelector('#form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (nameInput.value.trim() === "") {
        alert("Name is required");
        return;
    }

    if (nameInput.value.length < 4) {
        alert("Name must be at least 4 characters");
        return;
    }

    if (emailInput.value.trim() === "") {
        alert("Email is required");
        return;
    }

    if (messageInput.value.trim() === "") {
        alert("Message is required");
        return;
    }

    alert("Form submitted successfully!");
    form.reset();
});
