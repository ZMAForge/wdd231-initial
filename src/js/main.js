import { getParkData } from "./parkService.mjs";
import { getLinkData } from "./parkService.mjs";
import { setHeaderFooter } from "./setHeaderFooter.mjs";
import { mediaCardTemplate } from "./templates.mjs";
export const parkCode = "glac";

function setIntro(data) {
    console.log("SetIntro Called", data);
    const intro = document.querySelector(".intro");
    const content = `<h1>${data.fullName}</h1>
    <p>${data.description}</p>`;
    intro.innerHTML = content;
}

function setInfo(data) {
    console.log("SetInfo Called", data);
    const infoBox = document.querySelector(".info");
    const cardArray = data.map(mediaCardTemplate);
    console.log(cardArray);
    cardArray.forEach(card => {
        infoBox.appendChild(card);
    });
}

async function renderPage() {
    const parkData = await getParkData(parkCode);
    const linkData = await getLinkData(parkData.images);
    
    const disclaimer = document.querySelector(".disclaimer > a");
    disclaimer.href = parkData.url;
    disclaimer.innerHTML = parkData.fullName;

    setHeaderFooter(parkData);
    setIntro(parkData);
    setInfo(linkData);
}

renderPage();