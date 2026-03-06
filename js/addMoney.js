document.getElementById("addMoney-btn").addEventListener("click", function () {
  // 1.get bank account

  const bankAccount = getValueFromInput("addMoney-bank");
  if (bankAccount == "Select a Bank"){
     alert("Please select a bank!!!");
  return;
  }

//   2. get bank account Number

const accNo = getValueFromInput('addMoney-number');
if(accNo.length != 11){
    alert('Invalid ACC. No.')
    return
}

// 3. get amount

const amount = getValueFromInput('addMoney-amount');
const newBalance = getBalance() + Number(amount)

const pin = getValueFromInput('addMoney-pin');
if(pin == '5884'){
    alert('add money seccessfully')
    setBalance(newBalance)
}else{
    alert('Invalid Pin')
    return
}


});


