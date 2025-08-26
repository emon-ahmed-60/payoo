const validPin = 1234;
const transactionData = [];
function getInputValueNumber (id){
    return parseInt(document.getElementById(id).value);
}
function getInputValue (id){
    return document.getElementById(id).value;
}
function getInnerText(id){
    return parseInt(document.getElementById(id).innerText);
}
function setInnerText(value) {
    return document.getElementById("available-balance").innerText = value;    
}
function handleToggle(id){
    const forms = document.getElementsByClassName("form");

    for(const form of forms){
        form.style.display = "none";
    }

    document.getElementById(id).style.display = "block"
}
function activeButton(id){
     const formBtns = document.getElementsByClassName("form-btn");
    for(const formBtn of formBtns){
        formBtn.classList.remove("border-[#0874F2}","bg-[#0874F20d]");
        formBtn.classList.add("border-gray-300");
    }
    
    document.getElementById(id).classList.remove("border-gray-300");
    document.getElementById(id).classList.add("border-[#0874F2]","bg-[#0874F20d]");
}
document.getElementById("add-money-btn").addEventListener("click",(e)=>{
    e.preventDefault();
    const bank = getInputValue("bank");
    const accountNumber = getInputValue("account-number");
    const amount = getInputValueNumber("add-amount");
    if(amount <= 0){
        alert("Invalid amount number");
        return;
    }
    const pin = getInputValueNumber("add-pin");

    if(accountNumber.length < 11){
        alert("please provide a valid account number");
        return;
    }

    if(pin !== validPin){
        alert("please provide a valid pin number");
        return;
    }

    const balance = getInnerText("available-balance");
    const newBalance = balance + amount;
    setInnerText(newBalance);

    const data = {
        name:"Add Money",
        date: new Date().toLocaleTimeString()
    }
    transactionData.push(data);
})

document.getElementById("withdraw-btn").addEventListener("click",(e)=>{
    e.preventDefault();
    const accountNumber = getInputValue("withdraw-account-number");
    const amount = getInputValue("withdraw-amount");
    const pin = getInputValueNumber("withdraw");

    if(accountNumber.length < 11){
        alert("please provide a valid account number");
        return;
    }

    if(pin !== validPin){
        alert("please enter a valid pin number");
        return;
    }

    const balance = getInnerText("available-balance");
    if(amount<=0 || amount > balance){
        alert("Invalid amount number");
        return;
    }
    const newBalance = balance - amount;
    setInnerText(newBalance);

    const data = {
        name:"Cash Out",
        date: new Date().toLocaleTimeString()
    }
    transactionData.push(data);
})
// toggling 

document.getElementById("add-button").addEventListener("click",(e)=>{
    handleToggle("add-money-parent");
    activeButton("add-button");
})

document.getElementById("cash-out-button").addEventListener("click",()=>{
    handleToggle("cash-out-parent");
    activeButton("cash-out-button");
})

document.getElementById("transfer-btn").addEventListener("click",()=>{
    handleToggle("Transfer-Money-parent");
    activeButton("transfer-btn");
})

document.getElementById("getBonusBtn").addEventListener("click",()=>{
    handleToggle("Get-bonus-parent");
    activeButton("getBonusBtn");
})

document.getElementById("payBillBtn").addEventListener("click",()=>{
    handleToggle("pay-bill-parent");
    activeButton("payBillBtn");
})

document.getElementById("transaction-btn").addEventListener("click",()=>{
    handleToggle("transaction-parent");
    activeButton("transaction-btn");
    
   const allTransaction = document.getElementById("all-transaction");
    allTransaction.innerText = "";
    for(const data of transactionData){
        const div = document.createElement("div");
        div.innerHTML = `
        <div id="all-transaction" class="flex items-center justify-between p-3 mt-4 bg-white rounded-xl">
            <div class="flex items-center">
              <div class="p-3 bg-[#f4f5f7] rounded-full"><img src="./assets/wallet1.png" alt=""></div>
              <div class="ml-3">
                <h1 class="font-semibold"> ${data.name} </h1>
                <p class="text-sm text-[#080808b3]">${data.date}</p>
              </div>
            </div>
            <i class="fa-solid fa-ellipsis-vertical"></i>
          </div>
        `
        allTransaction.append(div);
    }
    
})