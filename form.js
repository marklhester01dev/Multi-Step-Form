const steps = document.querySelectorAll(".btn");
let buttonBack = document.querySelectorAll(".nav_button_back");
let buttonNext = document.querySelectorAll(".nav_button_next");

let step_number = document.getElementById("step_number");
const formContainers = document.querySelectorAll(".form-container");
let restartFormButton = document.querySelector(".start_over_button");

// Inputs
let age = document.getElementById("age");
let fullname = document.getElementById("fullname");
let email = document.getElementById("email");
let phoneNumber = document.getElementById("phonenumber");
let password = document.getElementById("password");
let passwordConfirm = document.getElementById("confirm_password");
let agreements = document.getElementById("agreements");
let error_message = document.getElementsByClassName("error_message");
// getElementsByClassName returns an array
// error_message[0] = fullname
// error_message[1] = age
// error_message[2] = email
// error_message[3] = phoneNumber
// error_message[4] = password
// error_message[5] = passwordConfirm
// error_message[6] = agreements

// Loop of Forms
let currentIndex = 0;

function stepCount(currentIndex) {
  steps.forEach(function (step, index) {
    if (index === currentIndex) {
      step.classList.add("active");
    } else {
      step.classList.remove("active");
    }
    if (currentIndex !== 4) {
      step_number.textContent = currentIndex + 1;
    }
  });
}

// Validations
function fullNameValidation() {
  const regex = /^[A-Za-z\.]+\s[A-Za-z\s\.]+$/;

  if (regex.test(fullname.value.trim())) {
    // fullname_input.setCustomValidity("");
    error_message[0].style.display = "none";
    error_message[0].textContent = "";
    // fullname.reportValidity();
    return true;
  } else {
    error_message[0].style.display = "block";
    error_message[0].style.color = "whitesmoke";
    error_message[0].textContent =
      "Full name must contain only letters and at least a first and last name.";
    // fullname.reportValidity();
    // Checks on Input
    // Check on submit, pop-up notif on input
    return false;
    // fullname_input.setCustomValidity("Please enter a valid full name.");
  }
}

function ageValidation() {
  const regex = /^\d+$/;

  if (regex.test(age.value.trim())) {
    error_message[1].style.display = "none";
    error_message[1].textContent = "";
    return true;
  } else {
    error_message[1].style.display = "block";
    error_message[1].textContent = "Age must be a number.";
    return false;
  }
}

function emailValidation() {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (regex.test(email.value.trim())) {
    error_message[2].style.display = "none";
    error_message[2].textContent = "";
    return true;
  } else {
    error_message[2].style.display = "block";
    error_message[2].style.color = "whitesmoke";
    error_message[2].textContent =
      "Please enter a valid email (example@email.com).";
    return false;
  }
}

function phoneNumberValidation() {
  const regex = /^\d{11}$/;

  if (regex.test(phoneNumber.value.trim())) {
    error_message[3].style.display = "none";
    error_message[3].textContent = "";
    return true;
  } else {
    error_message[3].style.display = "block";
    error_message[3].style.color = "whitesmoke";
    error_message[3].textContent = "Phone number must be 11 digits.";
    return false;
  }
}

function passwordValidation() {
  const regex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  if (regex.test(password.value.trim())) {
    error_message[4].style.display = "none";
    error_message[4].textContent = "";
    return true;
  } else {
    error_message[4].style.display = "block";
    error_message[4].textContent =
      "Password must be at least 8 characters, include uppercase, lowercase, number, and special character.";
    return false;
  }
}

function passwordConfirmValidation() {
  const regex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  if (regex.test(passwordConfirm.value.trim())) {
    error_message[5].style.display = "none";
    error_message[5].textContent = "";
    return true;
  } else {
    error_message[5].style.display = "block";
    error_message[5].textContent =
      "Confirm password must match the password rules.";
    return false;
  }
}

function agreementsValidation() {
  if (agreements.checked) {
    return true;
  } else {
    return false;
  }
}

// Attach once on the input of their respective forms
fullname.addEventListener("input", fullNameValidation);
age.addEventListener("input", ageValidation);
email.addEventListener("input", emailValidation);
phoneNumber.addEventListener("input", phoneNumberValidation);
password.addEventListener("input", passwordValidation);
passwordConfirm.addEventListener("input", passwordConfirmValidation);
agreements.addEventListener("change", agreementsValidation);
// Passes a function and goes to that function

// Button Next
buttonNext.forEach(function (btn_next) {
  btn_next.addEventListener("click", function () {
    if (currentIndex === 0) {
      const isValid = fullNameValidation() && ageValidation();
      if (!isValid) {
        return;
      }
    }

    if (currentIndex === 1) {
      const isValid = emailValidation() && phoneNumberValidation();
      if (!isValid) {
        return;
      }
    }

    if (currentIndex === 2) {
      if (password.value === passwordConfirm.value) {
        const isValid = passwordValidation() && passwordConfirmValidation();
        if (!isValid) {
          return;
        }
      } else {
        error_message[5].style.display = "block";
        error_message[5].style.color = "whitesmoke";
        error_message[5].textContent = "Please enter the same password.";
        return;
      }
    }

    if (currentIndex === 3) {
      const isValid = agreementsValidation();
      if (!isValid) {
        error_message[6].style.display = "block";
        error_message[6].style.color = "whitesmoke";
        error_message[6].textContent =
          "You must agree to the terms and conditions.";
        return;
      }
    }

    // if isValid = true
    currentIndex++;
    formContainers.forEach(function (form, index) {
      if (index === currentIndex) {
        form.style.display = "flex";
      } else {
        form.style.display = "none";
      }
    });
    stepCount(currentIndex);
  });
});

// Button Back
buttonBack.forEach(function (btn_back) {
  btn_back.addEventListener("click", function () {
    currentIndex--;
    formContainers.forEach(function (form, index) {
      if (index === currentIndex) {
        form.style.display = "flex";
      } else {
        form.style.display = "none";
      }
    });
    stepCount(currentIndex);
  });
});

// Form Reset
restartFormButton.addEventListener("click", function () {
  formContainers.forEach(function (form, index) {
    if (index === 0) {
      currentIndex = 0;
      form.style.display = "flex";
    } else {
      form.style.display = "none";
    }
  });
  stepCount(0);
});
