window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if(window.scrollY > 50){
        navbar.style.background = "#000";
    }else{
        navbar.style.background = "rgba(0,0,0,.7)";
    }
});
const hamburger =
document.querySelector(".hamburger");
const navLinks =
document.querySelector(".nav-links");
hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
const counters = document.querySelectorAll(".counter");
counters.forEach(counter => {
    const updateCounter = () => {
        const target =
        +counter.getAttribute("data-target");
        const suffix =
        counter.getAttribute("data-suffix");
        const current =
        parseInt(counter.innerText) || 0;
        const increment =
        Math.ceil(target / 80);
        if(current < target){
            counter.innerText =
            (current + increment) + suffix;
            setTimeout(updateCounter,20);
        }else{
            counter.innerText =
            target + suffix;
        }
    };
    updateCounter();
});