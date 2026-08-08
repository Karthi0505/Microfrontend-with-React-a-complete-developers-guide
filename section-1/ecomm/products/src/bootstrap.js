import faker from 'faker'; //faker library is used to generate fake data


const mount = (el)=>{
    let products = '';

    for(let i = 0; i<5; i++){
        const name = faker.commerce.productName();
        products += `<div>${name}</div>`;
    }

    el.innerHTML = products;
}

// Context Situation #1
// We are running this file in development in isolation
// We are using our local index.html file 
// Which definitely has an element with an id of 'dev-products
// We want to immediately render our app into that element
if(process.env.NODE_ENV === 'development'){
    const el = document.querySelector('#dev-products');

    // Assuming that our container doesn't have an element with id 'dev-products'
    if(el){
        // We are probably running in isolation
        mount(el);
    }

}

// Contect/Situation #2
// We are running this file in development or production through the container app
// NO GUARANTEE that an element with an id of 'dev-products' exists
// We do NOT want try to immediately render our app into that element
export {mount};