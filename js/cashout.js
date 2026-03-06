document.getElementById('cashout-btn')
.addEventListener('click', function(){
    // 1. get the agent number, validate


    const cashoutNumber = getValueFromInput('cashout-number');
    if(cashoutNumber.length != 11){
        alert('Invalid Agent Number');
        return
    }
    // 2. get the amount, validate and convert into number

    
    const cashoutAmount = getValueFromInput('cashout-amount');
    // 3. get the current balance, validate and convert into number
    const currentBalance = getBalance()
    // 4. calculate new balance
    const newBalance = currentBalance - Number(cashoutAmount);
    console.log('new balance', newBalance)
    if(newBalance < 0){
        alert('Invalid Amount');
        return
    }
    // 5. get the pin and varify
    const cashoutPin = getValueFromInput('cashout-pin');
    if(cashoutPin === '5884'){
        // 5-1 => true : show an alert > set balance
        alert('cashout successfully');
        setBalance(newBalance)
    }else{
        // 5-2 => false : show an error alert > return
        alert('Invalid Pin')
        return

    }
})