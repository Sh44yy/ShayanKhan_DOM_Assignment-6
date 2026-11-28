const form = document.getElementById("form");
const name = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const msg = document.getElementById("msg");
const resetBtn = document.getElementById("resetBtn");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nameValue = name.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value;

    if(nameValue == "") {
        msg.innerText = "Name is required";
    } else if(!emailValue.includes("@")) {
        msg.innerText = "Invalid Email";
    } else if(passwordValue.length < 6) {
        msg.innerText = "Password must be at least 6 characters";
    } else {
        msg.innerText = "";
        alert("Form Submitted Successfully");
    }
});

name.addEventListener("input", function() {
    if(name !== "") {
        msg.innerText = "";
    }
});
email.addEventListener("input", function() {
    if(email.value.includes("@")) {
        msg.innerText = "";
    }
});
password.addEventListener("input", function() {
    if(password.value.length >= 6) {
        msg.innerText = "";
    }
});

resetBtn.addEventListener("click", function() {
    name.value = "";
    email.value = "";
    password.value = "";
    msg.innerText = "";
});