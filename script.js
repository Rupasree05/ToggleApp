var container = document.querySelector("#container")
var icon = document.querySelector("#icon")
var btn = document.querySelector("#btn")

btn.addEventListener("click", () => {

    container.classList.toggle("light")

    if(container.classList.contains("light")){
        icon.className = "ri-lightbulb-flash-fill bounce"
        btn.innerText = "OFF"
    }else{
        icon.className = "ri-lightbulb-flash-line"
        btn.innerText = "ON"
    }

})