document.getElementById('login-btn')
.addEventListener('click', function(){
    // 1. get the mobile number:
    const numberInput = document.getElementById('input-number');
    const numberValue= numberInput.value;
    // 1. get the password:
    const passInput = document.getElementById('input-pass');
    const passValue= passInput.value;
    // console.log(numberValue, passValue) 

    // condition
    // 3-1: true > alert:success > homepage
    if(numberValue == "01338280387" && passValue == "5884"){
        alert('Login Successfully');
        window.location.assign("/home.html")
    }else{
        // 3-2: flase > alert:try again > return
        alert('Try Again');
        return
    }
})