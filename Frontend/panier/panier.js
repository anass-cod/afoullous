let cart = localStorage.getItem("cartAfoullous") ? JSON.parse(localStorage.getItem("cartAfoullous")) : []
let table = document.getElementById("table")
let totalPrice = document.getElementById("total-price")
let emptyAlert = document.getElementById("emptyAlert")
function read(){
    let total = 0
    let CMDS = document.getElementById("CMDS")
    let confirmTotal = document.getElementById("confirm-total")
    table.innerHTML = ""
    CMDS.innerHTML = ""
    if(cart.length === 0){
        table.innerHTML = "<tr><td colspan='5'> <p>Votre panier est vide</p></td></tr>"
    } else {
        for (let i = 0; i < cart.length; i++) {
            CMDS.innerHTML += `<p>${cart[i].name} × <strong>${cart[i].quantity}DH</strong> = ${cart[i].price * cart[i].quantity}DH</p>`
            table.innerHTML += `
                <tr>
                    <td><img src="${cart[i].img}" alt="${cart[i].name}"></td>
                    <td class="name">${cart[i].name}</td>
                    <td class="price">${cart[i].price}DH</td>
                    <td> <div class="action"><button onclick="Action(${cart[i].id} , -1)">-</button> ${cart[i].quantity} <button onclick="Action(${cart[i].id} , 1)">+</button> </div></td>
                    <td>${cart[i].price * cart[i].quantity} DH</td>
                </tr>
            `
            total += cart[i].price * cart[i].quantity
        }
    }
    totalPrice.textContent = total.toFixed(2) + "DH"
    confirmTotal.textContent = total.toFixed(2) + "DH"
}
let errorAlert = document.getElementById("error-alert")
function Action(id, action){
    let item = cart.find(item => item.id === id)
    if(item){
        item.quantity += action
        if(item.quantity <= 0){
            cart = cart.filter(item => item.id !== id)
        }
        localStorage.setItem("cartAfoullous", JSON.stringify(cart))
        read()
    } else {
        errorAlert.classList.add("show")
    }
}
function closeAlert(){
    errorAlert.classList.remove("show")
}
let confirmeContainer = document.getElementById("confirme-container")
function cancelOrder(){
    confirmeContainer.style.display = "none"
}
function ShowConfirme(){
    if(cart.length === 0){
        emptyAlert.classList.add("show")
        return
    }
    confirmeContainer.style.display = "flex"
}
function closeEmptyAlert(){
    emptyAlert.classList.remove("show")
}
function confirmOrder(){
    let total = 0
    const Phone = "212779267612"
    let message = "Bonjour Afoullous, je souhaite confirmer ma commande :";
    for (let i = 0; i < cart.length; i++) {
        total += cart[i].quantity * cart[i].price
        message += `\n${cart[i].name} × ${cart[i].quantity} = ${cart[i].quantity * cart[i].price}DH`
    }
    message += `\nTotal : ${total}DH`
    let url = `https://wa.me/${Phone}?text=${encodeURIComponent(message)}`
    open(url , "_blank")
    cart = []
    localStorage.setItem("cartAfoullous" , JSON.stringify(cart))
    read()
    cancelOrder()
}
read()