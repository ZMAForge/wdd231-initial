import { getParkVisitorCenterDetails, getParkData } from "./parkService.mjs";
import {setHeaderFooter} from "./setHeaderFooter.mjs";
import { parkCode } from "./main";
import { addressesTemplate, listTemplate, vcAmenityTemplate, vcContactsTemplate, vcImageTemplate, vcInfoTemplate } from "./templates.mjs";

async function init() {
    const data = await getParkData(parkCode);
    const detailsData = await getParkVisitorCenterDetails(getParam("id"));
    setHeaderFooter(data);
    setDetails(detailsData);
}

init();

function getParam(param)
{
    // console.log(location.search);
    const parameters = new URLSearchParams(location.search);
    return parameters.get(param);
}

console.log(getParam("id"));
console.log("Visitor Center Details", getParkVisitorCenterDetails(getParam("id")));

function setDetails(data)
{
    // Selects correseponding Address Locations, Formats and then Inserts the address
    document.querySelector('.vc-addresses__physical address').insertAdjacentHTML("beforeend", addressesTemplate(data.addresses[0]));
    document.querySelector('.vc-addresses__mailing address').insertAdjacentHTML("beforeend", addressesTemplate(data.addresses[1]));

    //Set Title
    document.querySelector('.vc-name').insertAdjacentHTML("beforeend", data.name);

    //Set Information
    document.querySelector('.vc-info').insertAdjacentHTML("beforeend", vcInfoTemplate(data));

    // Set Directions Text
    document.querySelector('#vcDirections').insertAdjacentHTML("beforeend", `<p>${data.directionsInfo}</p>`);

    // Sets Ammenities
    document.querySelector('#vcAmenities').insertAdjacentHTML("beforeend", listTemplate(data.amenities, vcAmenityTemplate));

    // Sets Contact Information
    document.querySelector('#vcContact').insertAdjacentHTML("beforeend", vcContactsTemplate(data.contacts));

    // Sets the Image gallery
    document.querySelector('.vc-gallery').insertAdjacentHTML("beforeend", listTemplate(data.images, vcImageTemplate));
}