async function getData() {
    try {
        let response = await fetch('../../backend/main.json')
        if (!response.ok) {
            throw new Error('Error')
        }
        let data = await response.json()
        return data
    } catch (error) {
        return "Error"
    }
}
async function start() {
    let data = await getData()
    if (data != "Error") {
        read(data)
        createCategories(data)
    } else {
         document.getElementById("error-alert").classList.add("show") 
    }

}
start()
let categories = document.getElementById("categories")
let items = document.getElementById("items")
async function createCategories(data) {
    let DC = Object.keys(data)
    categories.innerHTML = ""
    categories.innerHTML += `<div onclick='read(${JSON.stringify(data)})'><img src="../imgs/Categorie/All.png" alt="All">All</div>`
    for (let i = 0; i < DC.length; i++) {
        categories.innerHTML += `<div onclick="filterItems('${DC[i]}')"><img src="../imgs/Categorie/${DC[i]}.png" alt="${DC[i]}">${DC[i]}</div>`
    }
}
async function read(data) {
    if (data != "Error") {
        let DC = Object.keys(data)
        items.innerHTML = ""
        for (let i = 0; i < DC.length; i++) {
            for (let j = 0; j < data[DC[i]].length; j++) {
                items.innerHTML += `
                    <div class="item">
                        <img src="${data[DC[i]][j].img}" alt="${data[DC[i]][j].name}">
                            <h3>${data[DC[i]][j].name}</h3>
                            <p>${data[DC[i]][j].description}</p>
                            <div class="price">
                                <span>${data[DC[i]][j].price} DH</span>
                                <button onclick="addToCart(${data[DC[i]][j].id} , '${DC[i]}')">+</button>
                            </div>
                  </div>
                `
            }
        }
    } else {
         document.getElementById("error-alert").classList.add("show") 
    }
}
async function filterItems(category) {
    let data = await getData()
    let dataread = data[category]
    items.innerHTML = ""
    for (let i = 0; i < dataread.length; i++) {
        items.innerHTML += `
            <div class="item">
                <img src="${dataread[i].img}" alt="${dataread[i].name}">
                <h3>${dataread[i].name}</h3>
                <p>${dataread[i].description}</p>
                <div class="price">
                    <span>${dataread[i].price} DH</span>
                        <button onclick="addToCart(${dataread[i].id} , '${category}')">+</button>
                </div>
            </div>`
    }
}
async function addToCart(id, category) {
    let cartAfoullous = localStorage.cartAfoullous != null? JSON.parse(localStorage.cartAfoullous) : []
    let data = await getData()
    let DC = Object.keys(data)
    let validC = DC.includes(category)
    if(!validC){ 
        return document.getElementById("error-alert").classList.add("show") 
    }
    let Produit = data[category].find(item => item.id === id)
    if(Produit === undefined){
        return document.getElementById("error-alert").classList.add("show")
    }
    let existingItem = cartAfoullous.find(item => item.id === id )
    if(existingItem) {
        existingItem.quantity += 1
    } else {
        cartAfoullous.push({ ...Produit, quantity: 1 })
    }
    localStorage.cartAfoullous = JSON.stringify(cartAfoullous)
    showAlert()
}
function closeAlert() {
    document.getElementById("error-alert").classList.remove("show")
}

const alertBox = document.getElementById("successAlert");

function showAlert() {
    alertBox.classList.add("show");

    clearTimeout(window.alertTimer);

    window.alertTimer = setTimeout(() => {
        closeAlertS();
    }, 3000);
}

function closeAlertS() {
    alertBox.classList.remove("show");
}
