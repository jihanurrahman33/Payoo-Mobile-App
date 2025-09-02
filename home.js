// add money feature
document
  .getElementById("add-money-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const bank = document.getElementById("bank").value;
    const accNumber = getIntValue("account-number");
    const depoAmount = getIntValue("deposit-amount");
    const pinNumber = getIntValue("depo-pin-number");

    const availableBalance = getAvailableBalance("available-balance");
    if (accNumber.length < 11) {
      alert("please provide valid account number");
    } else if (pinNumber != 1234) {
      alert("invalid pin number");
    } else {
      const totalNewAvailableBalance = depoAmount + availableBalance;

      document.getElementById("available-balance").innerText =
        totalNewAvailableBalance;
    }
  });

//   cashout money feature
document
  .getElementById("withdraw-money-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();

    const agentNumber = document.getElementById("agent-number").value;
    const withdrawAmount = getIntValue("withdraw-amount");
    const withdrawPinNumber = getIntValue("withdraw-pin-number");
    const availableBalance = getAvailableBalance("available-balance");

    if (agentNumber.length < 11) {
      alert("please provide valid agent number");
    } else if (withdrawPinNumber != 1234) {
      alert("invalid pin number");
    } else {
      const totalNewAvailableBalance = availableBalance - withdrawAmount;

      document.getElementById("available-balance").innerText =
        totalNewAvailableBalance;
    }
  });

//toggling feature
showButtonSection("addmoney-btn", "add-money-parent");
showButtonSection("cashout-btn", "cashout-parent");
showButtonSection("transfer-money-icn-btn", "transfer-money-parent");
showButtonSection("get-bonus-icn-btn", "get-bonus-parent");
showButtonSection("pay-bill-icn-btn", "pay-bill-parent");
//toggling feature function
function showButtonSection(btnId, parentId) {
  document.getElementById(btnId).addEventListener("click", function () {
    const forms = document.getElementsByClassName("form");
    for (const form of forms) {
      form.style.display = "none";
    }
    document.getElementById(parentId).style.display = "block";

    // Reset all buttons
    document
      .querySelectorAll(".icn-btn")
      .forEach((btn) => btn.classList.remove("active"));

    // Activate clicked button
    document.getElementById(btnId).classList.add("active");
  });
}

// get input field value function
function getIntValue(id) {
  return parseInt(document.getElementById(id).value);
}

//get available balance
function getAvailableBalance(id) {
  return parseInt(document.getElementById("available-balance").innerText);
}
