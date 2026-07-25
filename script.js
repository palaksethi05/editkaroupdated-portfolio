const API_URL = "https://sheetdb.io/api/v1/9jlpo8smjl2al";
// ========================================
// MOBILE MENU
// ========================================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// ========================================
// CLOSE MENU ON LINK CLICK
// ========================================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });

});

// ========================================
// ACTIVE NAVBAR
// ========================================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(item => {

        item.classList.remove("active");

        if (item.getAttribute("href") === "#" + current) {

            item.classList.add("active");

        }

    });

});

// ========================================
// STICKY HEADER
// ========================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.classList.add("sticky");

    }else{

        header.classList.remove("sticky");

    }

});

// ========================================
// PORTFOLIO FILTER
// ========================================

const filterButtons = document.querySelectorAll(".filter-buttons button");
const cards = document.querySelectorAll(".portfolio-grid .card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.dataset.filter;

        cards.forEach(card => {

            if(filter === "all"){

                card.style.display = "block";

            }

            else if(card.classList.contains(filter)){

                card.style.display = "block";

            }

            else{

                card.style.display = "none";

            }

        });

    });

});

// ========================================
// COUNTER
// ========================================

const counters = document.querySelectorAll(".counter");

const runCounter = () => {

    counters.forEach(counter => {

        counter.innerText = "0";

        const target = +counter.dataset.target;

        const update = () => {

            const current = +counter.innerText;

            const increment = target / 120;

            if(current < target){

                counter.innerText = Math.ceil(current + increment);

                requestAnimationFrame(update);

            }else{

                counter.innerText = target;

            }

        };

        update();

    });

};

runCounter();
// ========================================
// SMOOTH SCROLL
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

// ========================================
// SCROLL TO TOP BUTTON
// ========================================

const topBtn = document.createElement("button");

topBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';

topBtn.classList.add("top-btn");

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY > 500){

        topBtn.style.display = "flex";

    }

    else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ========================================
// NEWSLETTER FORM
// ========================================
const subscribeForm = document.getElementById("subscribeForm");

subscribeForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = subscribeForm.querySelector("input").value;

    const data = {
        data: [{
            Timestamp: new Date().toLocaleString(),
            Type: "Newsletter",
            Name: "",
            Email: email,
            Phone: "",
            Message: ""
        }]
    };

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if(response.ok){
        alert("Subscribed Successfully!");
        subscribeForm.reset();
    }else{
        alert("Something went wrong!");
    }

});

// ========================================
// CONTACT FORM
// ========================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const inputs = contactForm.querySelectorAll("input");
    const message = contactForm.querySelector("textarea").value;

    const data = {
        data: [{
            Timestamp: new Date().toLocaleString(),
            Type: "Contact",
            Name: inputs[0].value,
            Email: inputs[1].value,
            Phone: inputs[2].value,
            Message: message
        }]
    };

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if(response.ok){
        alert("Message Sent Successfully!");
        contactForm.reset();
    }else{
        alert("Something went wrong!");
    }

});

// ========================================
// BUTTON RIPPLE EFFECT
// ========================================

document.querySelectorAll(".btn").forEach(button=>{

button.addEventListener("click",function(e){

const circle=document.createElement("span");

const diameter=Math.max(this.clientWidth,this.clientHeight);

const radius=diameter/2;

circle.style.width=circle.style.height=diameter+"px";

circle.style.left=e.clientX-this.offsetLeft-radius+"px";

circle.style.top=e.clientY-this.offsetTop-radius+"px";

circle.classList.add("ripple");

const ripple=this.getElementsByClassName("ripple")[0];

if(ripple){

ripple.remove();

}

this.appendChild(circle);

});

});

// ========================================
// FADE IN ANIMATION
// ========================================

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:0.2
});

document.querySelectorAll(".service-card,.team-card,.card").forEach(el=>{

observer.observe(el);

});

// ========================================
// LOADING ANIMATION
// ========================================

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});

// ========================================
// CURRENT YEAR
// ========================================

const year=document.getElementById("year");

if(year){

year.textContent=new Date().getFullYear();

}

// ========================================
// AOS INITIALIZE
// ========================================

if(typeof AOS!=="undefined"){

AOS.init({

duration:1000,

once:true,

offset:100

});

}

console.log("Editkaro Website Loaded Successfully 🚀");