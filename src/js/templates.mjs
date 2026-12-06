import spritePath from '../images/sprite.symbol.svg';

export function mediaCardTemplate(info) {
    const card = document.createElement("article");
    card.innerHTML = `<a href="${info.link}"><img src="${info.image}" alt=""></a>
          <a href="${info.link}"><h2>${info.name}</h2></a>
          <p>${info.description}</p>`;
    return card;
}

export function AlertTemplate(info) {
    const alert = document.createElement("li");
    alert.classList.add(convertCategoryToClass(info), "alerts");
    alert.innerHTML = `
    <svg class="icon" focusable="false" aria-hidden="true"><use xlink:href="${spritePath}#${convertCategoryToClass(info)}"></use></svg>
    <h3>${info.title}</h3>
    <p>${info.description}</p>`;
    return alert;
}

function convertCategoryToClass(info) {
    if (info.category === "Park Closure")
    {
        return "alert-closure";
    }
    else if (info.category === "Information")
    {
        return "alert-information";
    }
    else if (info.category === "Caution")
    {
        return "alert-caution";
    }
    else
    {
        return "alert-danger";
    }
}

export function visitorCenterTemplate(data)
{
    const visit = document.createElement("li");
    visit.classList.add("visit-center");
    visit.innerHTML = `
        <a href="visitor-center.html?id=${data.id}"><h3>${data.name}</h3></a>
        <p>${data.description}</p>
        <p>${data.directionsInfo}</p>`;
    return visit;
}

export function activityTemplate(data)
{
    const visit = document.createElement("li");
    visit.classList.add("activity");
    visit.innerHTML = `
        <p>${data.name}</p>`;
    return visit;
}

export function listTemplate(data, contentTemplate) {
  const html = data.map(contentTemplate);
  return `<ul>${html.join("")}</ul>`;
}

export function vcImageTemplate(data) {
  return `<li><img src="${data.url}" alt="${data.altText}" ></li>`;
}

export function vcAmenityTemplate(data) {
  return `<li>${data}</li>`;
}

export function addressesTemplate(data) 
{
    return `<address>
        ${data.line1}<br />
        ${data.city}, ${data.stateCode} ${data.postalCode}
    </address>`;
}
export function vcContactsTemplate(data) {
  return `<section class="vc-contact__email">
            <h3>Email Address</h3>
            <a href="email:${data.emailAddresses[0].emailAddress}">Send this visitor center an email</a>
          </section>
          <section class="vc-contact__phone">
            <h3>Phone numbers</h3>
            <a href="tel:+1${data.phoneNumbers[0].phoneNumber}">${data.phoneNumbers[0].phoneNumber}</a>
          </section>`;
}

export function vcInfoTemplate(data)
{
    const image = data.images[0];
    return `<figure>
                <img src="${image.url}" alt="${image.altText}" />
                <figcaption>
                    <span>${image.caption}</span>
                </figcaption>
            </figure>
            <p>${data.description}</p>`;
}