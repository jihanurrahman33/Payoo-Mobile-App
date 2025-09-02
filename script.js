// login button functionality

document.getElementById("login-btn").addEventListener("click", function (e) {
  e.preventDefault();
  const mobileNumber = 123456789;
  const pinNumber = 1234;
  const inputMobileNumber = document.getElementById("mobile-num").value;
  const mobileNUmberValue = parseInt(inputMobileNumber);
  const inputPinNumber = document.getElementById("pin-num").value;
  const pinNumberValue = parseInt(inputPinNumber);
  if (mobileNUmberValue === mobileNumber && pinNumberValue === pinNumber) {
    window.location.href = "./home.html";
  } else {
    alert("Invalid Credentials");
  }
});
