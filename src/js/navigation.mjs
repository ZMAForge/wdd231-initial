function mainMenuHandler(ev) {
    const target = ev.target;
    // toggle the show class on the global-nav
    document.querySelector(".global-nav").classList.toggle("show");
    if(document.querySelector(".global-nav").classList.contains("show")) {
        // if we opened it then set the aria-expanded attribute on the button to true
        target.setAttribute("aria-expanded", true);
    } else {
        // if we closed it then set the aria-expanded attribute on the button to false
        target.setAttribute("aria-expanded", false);
    }
    console.log("Main Menu Toggled");
}

function subMenuHandler(ev) {
    ev.currentTarget
        .closest("li")
        .querySelector(".global-nav__submenu")
        .classList.toggle("show");
    ev.currentTarget.querySelector(".icon").classList.toggle("rotate");
}

export default function enableNavigation() {
    const menuButton = document.querySelector("#global-nav-toggle");
    const subMenuToggles = document.querySelectorAll(".global-nav__split-button__toggle");
    menuButton.addEventListener("click", mainMenuHandler);
    subMenuToggles.forEach((toggle) => {
        toggle.addEventListener("click", subMenuHandler);
    });
}