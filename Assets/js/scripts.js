let allProducts =[];

//fetching data from api

fetch("https://fakestoreapi.com/products")
.then(response =>response.json())
.then(data => {
    allProducts = data;
    console.log(allProducts)

    //creates UI cards...data is parsed here

    displayProducts(data);
   
})

//this handles error handling

.catch(error => {
     document.getElementById("loading").style.display = 
    "none";
     document.getElementById("error").innerHTML =
     "Failed to load products" 
     console.log(error) 
})
//function to loop through the products

function displayProducts(products){
    //get the target element for displaying the products 
    document.getElementById("products").innerHTML ="";

    //looping through the products

    products.forEach(product => {
         
    document.getElementById("products").innerHTML +=

    `
    
     <div class="col-md-4 mb-4">
        <div class="card h-100 p-3">
            <img src="${product.image}"
            height="200"
            style="object-fit: contain;"
            alt="The product image">

            <h5>
                ${product.title}
            </h5>

            <p>
                Ksh ${product.price}
            </p>
        </div>
      </div>`
    });
}
