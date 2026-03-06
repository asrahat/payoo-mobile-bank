function getValueFromInput(id){
    const input = document.getElementById(id);
    const value = input.value;
    return value;
}


function getBalance(){
    const balanceElement = document.getElementById('balance');
    const balance = balanceElement.innerText;
    return Number(balance);
}

// machine value --> set balance
function setBalance(value){
    const balanceElement = document.getElementById('balance');
    balanceElement.innerText = value;
}

// machine id > hide all > show id

function showOnly(id){
    const addMoney = document.getElementById('addMoney');
    const cashOut = document.getElementById('cashout') ;

    // Hide all section
    addMoney.classList.add('hidden');
    cashOut.classList.add('hidden');

    // show only clicked section

    const selected = document.getElementById(id);
    selected.classList.remove('hidden');
}