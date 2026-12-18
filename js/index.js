




// nav


let navlink = document.querySelectorAll(".nav-links a")
let sections = document.querySelectorAll("section")

window.addEventListener("scroll", function () {
    sections.forEach(function (section) {
        let top = section.offsetTop
        let hieght = section.offsetHeight
        let id = section.getAttribute("id")
        if (window.scrollY >= top && window.scrollY < top + hieght) {
            navlink.forEach(function (link) {
                link.classList.remove("active")
            })

            let currentLink = document.querySelector(`.nav-link[href="#${id}"]`)
            currentLink.classList.add("active")

        }

    })
})


// darkmode


let mode = document.getElementById("theme-toggle-button")
let html = document.getElementById("htmll")

mode.addEventListener("click", function () {

    if (html.classList == "dark") {
        html.classList.remove("dark")
        html.classList.add("light")

    }
    else {
        html.classList.add("dark")
        html.classList.remove("light")

    }

})










// protfolio


let prot = document.getElementById("portfolio-grid")
let divs = document.querySelectorAll("#portfolio-grid [data-category]")
let filter = document.querySelectorAll("#portfolio-filters button")



for (let i = 0; i < filter.length; i++) {
    filter[i].addEventListener("click", function (e) {
        let currentBtn = e.currentTarget
        for (let z = 0; z < filter.length; z++) {
            filter[z].classList.remove("active1")


        }
        currentBtn.classList.add("active1")

    })
}


for (let i = 0; i < filter.length; i++) {
    filter[i].addEventListener("click", function (e) {


        let btnId = e.target.id

        divs.forEach(function (cur) {
            let currentdata = cur.getAttribute("data-category")
            if (currentdata === btnId || btnId === "all") {
                cur.classList.remove("hidden")



            }
            else {
                cur.classList.add("hidden")


            }
        })




    })
}





// testimonials


let cartbtn = document.querySelectorAll(".carousel-indicator")
let card = document.querySelectorAll(".testimonial-card")
let cardiv = document.getElementById('testimonials-carousel')
let btnNext = document.getElementById("next-testimonial")
let btnPrev = document.getElementById("prev-testimonial")

let startIndex = 0
btnNext.addEventListener("click", function () {
    startIndex++
    if (startIndex >= card.length - 2) {
        startIndex = 0
    }


    let move = card[0].offsetWidth * startIndex
    cardiv.style.transform = `translateX(${move}px)`



})

btnPrev.addEventListener("click", function () {

    startIndex--
    if (startIndex < 0) {
        startIndex = card.length - 3
    }


    let move = card[0].offsetWidth * startIndex
    cardiv.style.transform = `translateX(${move}px)`



})

for (let i = 0; i < cartbtn.length; i++) {
    cartbtn[i].addEventListener("click", function () {
        startIndex = i * 3
        let move = card[0].offsetWidth * i
        cardiv.style.transform = `translateX(${move}px)`



    });

}



// gear


let gear = document.getElementById("settings-toggle")
let settingGear = document.getElementById("settings-sidebar")
let closebtn = document.getElementById("close-settings")


closebtn.addEventListener("click", function () {
    gear.setAttribute("style", "right :0; transform :translateY(-50%);")
    settingGear.classList.add("translate-x-full")
    settingGear.setAttribute("aria-hidden", "true")


})

gear.addEventListener("click", function () {
    gear.setAttribute("style", "right :20rem; transform :translateY(-50%);")
    settingGear.classList.remove("translate-x-full")
    settingGear.setAttribute("aria-hidden", "false")

})



// gear color 

let btnColor = document.querySelectorAll("#theme-colors-grid button")

for (let i = 0; i < btnColor.length; i++) {
    btnColor[i].addEventListener("click", function (e) {

        for (let i = 0; i < btnColor.length; i++) {
            btnColor[i].classList.remove("ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900")

            e.currentTarget.classList.add("ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900")


        }
        let primecolor = e.currentTarget.getAttribute("data-primary")
        let secondcolor = e.currentTarget.getAttribute("data-secondary")

        document.documentElement.style.setProperty("--color-primary", primecolor)
        document.documentElement.style.setProperty("--color-secondary", secondcolor)








    })
}



// gear font


let bod = document.querySelector("body")

let fontBtn = document.querySelectorAll("#fontSec button")
for (let i = 0; i < fontBtn.length; i++) {
    fontBtn[i].addEventListener("click", function (e) {

        for (let i = 0; i < fontBtn.length; i++) {
            fontBtn[i].classList.remove("active")
            let btn = e.currentTarget
            btn.classList.add("active")

        }



        let curfont = e.currentTarget.getAttribute("data-font")
        bod.style.fontFamily = curfont



    })



}





// gear default

let defBTn = document.getElementById("reset-settings")

defBTn.addEventListener("click", function () {

    for (let i = 0; i < btnColor.length; i++) {
        btnColor[i].classList.remove("ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900")

        btnColor[0].classList.add("ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900")


    }
    bod.style.fontFamily = "alexandria"
    document.documentElement.style.setProperty("--color-primary", "#6366f1")
    document.documentElement.style.setProperty("--color-secondary", "#8b5cf6")

    gear.setAttribute("style", "right :0; transform :translateY(-50%);")
    settingGear.classList.add("translate-x-full")
    settingGear.setAttribute("aria-hidden", "true")
})










// rocket


let rocket = document.getElementById("scroll-to-topscroll-to-top")


window.addEventListener("scroll", function () {
    sections.forEach(function (section) {
        if (window.scrollY > 780) {
            rocket.classList.remove("opacity-0", "invisible")

        }
        else {

            rocket.classList.add("opacity-0", "invisible")


        }

    })
})







