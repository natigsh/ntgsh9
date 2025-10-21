let rConNavI = document.querySelectorAll(".rightNav .navItem");
let menu = document.querySelector(".rightNavIcon i");
let nav = document.querySelector(".nav");

menu.addEventListener('click', () => {
    if (window.innerWidth > 800) {
        if (nav.style.height === "120px") {
            nav.style.height = nav.scrollHeight + "px";
            requestAnimationFrame(() => {
                nav.style.height = "100px";
            });

            menu.classList.remove("fa-xmark");
            menu.classList.add("fa-bars");
            rConNavI.forEach(item => item.style.display = "none");

        } else {
            nav.style.height = "100px";
            requestAnimationFrame(() => {
                nav.style.height = "120px";
            });

            menu.classList.remove("fa-bars");
            menu.classList.add("fa-xmark");
            rConNavI.forEach(item => item.style.display = "flex");
        }

    } else {
        if (rConNavI[0].style.display === "flex") {
            menu.classList.remove("fa-xmark");
            menu.classList.add("fa-bars");
            rConNavI.forEach(item => item.style.display = "none");
            document.querySelector(".rightNav").style.backgroundColor = ""
        } else {
            menu.classList.remove("fa-bars");
            menu.classList.add("fa-xmark");
            rConNavI.forEach(item => item.style.display = "flex");
            document.querySelector(".rightNav").style.backgroundColor = "#0a0e23de"
        }
        nav.style.height = "100px";

    }
});

// more text

let moreText = document.querySelector('.moreButton');
let popUp = document.querySelector('.aboutPopUpCon');
let exitPopUp = document.querySelector(".exitAboutPopUp");
let innerPopUp = document.querySelector('.aboutPopUp');

moreText.addEventListener("click", () => {
    if (window.innerWidth > 800) {
        popUp.style.display = "flex";
        popUp.style.position = "fixed";
        popUp.style.top = nav.scrollHeight + "px";
        popUp.style.height = `calc(100vh - ${nav.scrollHeight}px)`;
        document.body.style.overflow = "hidden";
    } else {
        popUp.style.display = "flex";
        popUp.style.position = "fixed"; 
        popUp.style.top = "0";
        popUp.style.height = "100vh";
        document.body.style.overflow = "hidden";
    }
});

exitPopUp.addEventListener("click", () => {
    popUp.style.display = "none";
    document.body.style.overflow = "";
});

popUp.addEventListener("click", (e) => {
    if (innerPopUp.contains(e.target)) return;
    e.stopPropagation();
    e.preventDefault();
});


// whhatsapp and email
let whhatsapp = document.querySelector(".whatsapps")
let email = document.querySelector(".emails")
let hiddenWhhatsapp = document.querySelector(".hiddenButtonsW")
let hiddenEmail = document.querySelector(".hiddenButtonsE")
let arrowW = document.querySelector(".whatsapps i:nth-child(2)")
let arrowE = document.querySelector(".emails i:nth-child(2)")
whhatsapp.addEventListener("click", () => {
    const check = Boolean(hiddenWhhatsapp.style.display)
    if (!check || hiddenWhhatsapp.style.display === "none") {
        hiddenWhhatsapp.style.display = "flex"
        hiddenEmail.style.display = "none"
        arrowW.classList.remove('fa-chevron-down')
        arrowW.classList.add('fa-chevron-up')

        arrowE.classList.remove('fa-chevron-up')
        arrowE.classList.add('fa-chevron-down')
    } else {
        hiddenWhhatsapp.style.display = "none"
        arrowW.classList.remove('fa-chevron-up')
        arrowW.classList.add('fa-chevron-down')
    }


})

email.addEventListener("click", () => {
    const check = Boolean(hiddenEmail.style.display)
    if (!check || hiddenEmail.style.display === "none") {
        hiddenEmail.style.display = "flex"
        hiddenWhhatsapp.style.display = "none"
        arrowE.classList.remove('fa-chevron-down')
        arrowE.classList.add('fa-chevron-up')

        arrowW.classList.remove('fa-chevron-up')
        arrowW.classList.add('fa-chevron-down')
    } else {
        hiddenEmail.style.display = "none"
        arrowE.classList.remove('fa-chevron-up')
        arrowE.classList.add('fa-chevron-down')
    }
})

const textarea = document.querySelector(".contactMeMessage");
textarea.addEventListener("input", () => {
    textarea.style.height = "auto";
    textarea.style.height = textarea.scrollHeight + "px";
});


// umumi

window.addEventListener("scroll", () => {
    let upArrow = document.querySelector(".upArrow");
    let scrollTop = window.scrollY || document.documentElement.scrollTop;

    if (scrollTop > 900) {
        upArrow.style.display = "flex";
    } else {
        upArrow.style.display = "none";
    }

    upArrow.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        })
    })
});
let pageNameSpan = document.querySelector('.navItemName');
let aboutPage = document.querySelector('.aboutPage');
let skillPage = document.querySelector('.skillsPage');
let projectsPage = document.querySelector('.projectsPage');
let contactMePage = document.querySelector('.contactMePage');
let homePage = document.querySelector('.homePage');


window.addEventListener("scroll", () => {
    let scrollPos = window.scrollY + window.innerHeight / 2 - 80;

    if (scrollPos >= aboutPage.offsetTop && scrollPos < skillPage.offsetTop) {
        pageNameSpan.textContent = "Haqqında";
    } else if (scrollPos >= skillPage.offsetTop && scrollPos < projectsPage.offsetTop) {
        pageNameSpan.textContent = "Bacarıqlar";
    } else if (scrollPos >= projectsPage.offsetTop && scrollPos < contactMePage.offsetTop) {
        pageNameSpan.textContent = "Layihələr";
    } else if (scrollPos >= contactMePage.offsetTop) {
        pageNameSpan.textContent = "Əlaqə";
    } else {
        pageNameSpan.textContent = "Ana Səhifə";
    }
});

let about = document.querySelector('.about');
let skill = document.querySelector('.skills');
let project = document.querySelector('.projects');
let contactMe = document.querySelector('.contactMe');
let home = document.querySelectorAll('.homeRight');

function scrollToSection(section) {
    const navHeight = parseInt(window.getComputedStyle(nav).height);
    const offsetTop = section.offsetTop - navHeight;
    window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
    });
}

home.forEach(btn => {
    btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});

about.addEventListener("click", () => scrollToSection(aboutPage));
skill.addEventListener("click", () => scrollToSection(skillPage));
project.addEventListener("click", () => scrollToSection(projectsPage));
contactMe.addEventListener("click", () => scrollToSection(contactMePage));



const themeBtn = document.getElementById("themeBtn");
const body = document.body;

// Bu kod yalnız brauzerdə işləsin (Vercel SSR-də yox)
if (typeof window !== "undefined" && themeBtn) {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
        body.classList.add("light-mode");
        themeBtn.innerHTML = "☀️";
    } else {
        themeBtn.innerHTML = "🌙";
    }

    themeBtn.addEventListener("click", () => {
        body.classList.toggle("light-mode");

        if (body.classList.contains("light-mode")) {
            themeBtn.innerHTML = "☀️";
            localStorage.setItem("theme", "light");
        } else {
            themeBtn.innerHTML = "🌙";
            localStorage.setItem("theme", "dark");
        }
    });
}

