console.log('shoplane script running')

  async function hompageDetails(){
    try{

    const response = await fetch("https://5d76bf96515d1a0014085cf9.mockapi.io/product")
    const data = await response.json();
    console.log(data);
    const clothSection = document.querySelector('#clothing_section');
    const accessories_section = document.querySelector('#accessories_section')
      
    // loop through all data 
    data.forEach(product => {
        console.log(product)
        // create product card container
         if(product.isAccessory === false){
        const productCard = document.createElement('div');
        productCard.className ="productCard";
        //add elements to the card 
        productCard.innerHTML = `
            <img src="${product.preview}">
            <div class="productDetails" >
                <h4 class="productName">${product.name}</h4>
                <h5 class ="productDescription">${product.brand}</h5>
                <p class="productPrice">${product.price}</p>
            </div>
        `
        productCard.addEventListener('click',(e)=>{
            console.log(product.id)
            async function productDetail (){
                const res = await fetch(`https://5d76bf96515d1a0014085cf9.mockapi.io/product/${product.id}`)
                console.log(res);
                const data = await res.json();
                console.log(data);
                window.location.href ='./productDetails.html';
                
            }
            productDetail();
        })
        // append a container
        clothSection.appendChild(productCard);
         }else{
             const productCard = document.createElement('div');
        productCard.className ="productCard";
        //add elements to the card 
        productCard.innerHTML = `
            <img src="${product.preview}">
            <div class="productDetails" >
                <h4 class="productName">${product.name}</h4>
                <h5 class ="productDescription">${product.brand}</h5>
                <p class="productPrice">${product.price}</p>
            </div>
        `
        // append a container
        accessories_section.appendChild(productCard)
         }
        
    });
}catch(err){
    console.log(err,"error occordddd")
}    
}
    
hompageDetails();