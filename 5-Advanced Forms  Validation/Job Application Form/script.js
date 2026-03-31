const form = document.querySelector("#form");

const name = document.querySelector("#name");
const email = document.querySelector("#email");
const phone = document.querySelector("#phone");
const file = document.querySelector("#resume");

const successMsg = document.querySelector("#successMsg");

const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const phoneError = document.querySelector("#phoneError");
const fileError = document.querySelector("#fileError");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;

   
    if (name.value.trim().length < 3) {
        nameError.textContent = "Name should contain minimum 3 characters";
        isValid = false;
    } else {
        nameError.textContent = "";
    }

    
    if (!email.value.includes("@")) {
        emailError.textContent = "Enter valid email";
        isValid = false;
    } else {
        emailError.textContent = "";
    }

   
    const phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(phone.value)) {
        phoneError.textContent = "Enter exactly 10 digits";
        isValid = false;
    } else {
        phoneError.textContent = "";
    }

    
    const uploadedFile = file.files[0];

    if (!uploadedFile) {
        fileError.textContent = "Resume is required";
        isValid = false;
    } else {
        const allowedTypes = [
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        ];

        if (!allowedTypes.includes(uploadedFile.type)) {
            fileError.textContent = "Only PDF/DOC/DOCX allowed";
            isValid = false;
        } else if (uploadedFile.size > 2 * 1024 * 1024) {
            fileError.textContent = "File must be less than 2MB";
            isValid = false;
        } else {
            fileError.textContent = "";
        }
    }

   
    if (isValid) {
        successMsg.textContent = "Application submitted successfully!";
        form.reset();
    } else {
        successMsg.textContent = "";
    }
});