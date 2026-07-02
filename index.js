const btnEl = document.querySelector(".btn");
const inputEL = document.getElementById("input")
const copyEl = document.querySelector(".fa-copy")
const alertEL = document.querySelector(".alert-container")
btnEl.addEventListener("click", () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";
    const passwordLength = 14;
    let password = "";

    for (let index = 0; index < passwordLength; index++) {
        const randomNum = Math.floor(Math.random() * chars.length);

        password += chars[randomNum]
    }
    inputEL.value = password;
    alertEL.innerText = password + "  copied";
});

copyEl.addEventListener("click", () => {
  
        inputEL.select();
        inputEL.setSelectionRange(0, 999);
        navigator.clipboard.writeText(inputEL.value)
        
       if (inputEL.value){
        
        alertEL.classList.remove("active");
        setTimeout(() => {
            alertEL.classList.add("active")
        }, 2000);
       }

    
})






