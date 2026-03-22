const hb = document.querySelector('#hamburgerBtn');
const pw = document.querySelector('#pageWrapper');

hb.addEventListener('click',() => {
    pw.classList.toggle('moveOver');
});


import { hotels } from './hoteldata1.js';

const hotelList = document.querySelector('#hotelList');

if (!hotelList) {
    throw new Error('Missing #hotelList element in the HTML.');
}

hotels.forEach((hotel) => {
    const mySection = document.createElement('section');


    const myImage = document.createElement('img');
    myImage.src = hotel.image.startsWith('images/') ? hotel.image : `images/${hotel.image}`;
    myImage.alt = hotel.name;
     

    const theName = document.createElement('h2');
    theName.textContent = hotel.name;
    

    const thePhone = document.createElement('button');
    thePhone.type = 'button';
    thePhone.onclick = () => window.location.href = `tel:${hotel.phone}`;
    thePhone.textContent = hotel.phone;
    

    const theAddress = document.createElement('address');
    theAddress.innerHTML = `${hotel.address[0]}<br>${hotel.address[1]}`;
    

    
     mySection.appendChild(myImage); 
    mySection.appendChild(theName); 
    mySection.appendChild(theAddress);
    mySection.appendChild(thePhone);
     hotelList.appendChild(mySection);
});