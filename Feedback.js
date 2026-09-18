const form = document.getElementById("feedback-form");
const fullname = document.getElementById("name");
const email = document.getElementById("email");
const feedback = document.getElementById("feedback");
const rating = document.getElementById("rating");
const checkbox = document.getElementById("checkbox");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  checkInputs();
});

function checkInputs() {
  const nameValue = fullname.value.trim();
  const emailValue = email.value.trim();
  const feedbackValue = feedback.value.trim();
  const ratingValue = rating.value.trim();

  if (nameValue === "") {
    setErrorFor(fullname, "Please enter your name");
  } else if (!isAlphabetical(nameValue)) {
    setErrorFor(fullname, "Name can not contain any digits");
  }

  if (emailValue === "") {
    setErrorFor(email, "Please enter your email");
  } else if (!isEmail(emailValue)) {
    setErrorFor(email, "Please enter a valid email");
  }

  if (feedbackValue === "") {
    setErrorFor(feedback, "Please enter your feedback");
  }

  if (ratingValue === "") {
    setErrorFor(rating, "Please enter your rating");
  }

  if (!checkbox.checked) {
    setErrorFor(checkbox, "Please accept the T&C");
  }
}

function isAlphabetical(string) {
  let hasDigit = false;

  for (let i = 0; i < string.length; i++) {
    const char = string.charCodeAt(i);

    if (char >= 48 && char <= 57) {
      return false;
    }
  }

  return true;
}

function isEmail(emailValue) {
  let atSymbol = emailValue.indexOf("@");
  let dotSymbol = emailValue.lastIndexOf(".");
  let spaceSymbol = emailValue.indexOf(" ");

  if (
    atSymbol != -1 &&
    dotSymbol != -1 &&
    spaceSymbol == -1 &&
    atSymbol != 0 &&
    dotSymbol != 0 &&
    emailValue.length > dotSymbol + 1 &&
    dotSymbol > atSymbol + 1
  ) {
    return true;
  } else {
    return false;
  }
}

function setErrorFor(input, message) {
  const formControl = input.parentElement;
  const small = formControl.querySelector("small");
  formControl.className = "form-group error";
  small.innerText = message;
}
