const p = document.querySelector("p")
const button = document.querySelector("button")
const input = document.getElementById("name")
const city = document.getElementById("city")
const age = document.getElementById("age")

button.onclick = function() {
    const khodam = ["USB Type-C", "Ketela Gosong", "Sticker Hotwheels", "BINUS", "Tikus Karate", "Kuda Ngiler", "Pertamax Turbo", "Sinchan Diet"]
    let khodamrandom = khodam[Math.floor(Math.random() * khodam.length)]
    p.innerHTML = khodamrandom
    input.value = ""
    city.value = ""
    age.value = ""
}