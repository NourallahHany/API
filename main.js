
(function getApi() {
    var xhttp = new XMLHttpRequest;
    xhttp.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
            var response = this.responseText;
            var D = JSON.parse(response);
            var N = D.products;
            var basket = "";

            for(var i = 0; i < N.length; i++) {
            var cartona =   `
                             <div class="col-md-4 text-center mb-5" >
                               <img src="${N[i].images[0]}" class="w-100"  style='height: 350px;' alt="${N[i].title}">
                               <h4> Name:${N[i].title}</h4>
                               <h6> Category: ${N[i].category}</h6>
                               <h6> Brand: ${N[i].brand}</h6>
                               <h6> Price: ${N[i].price}$</h6>
                               <h6> Stock: ${N[i].stock}</h6>
                               <h6> Rating: ${N[i].rating}of 5</h6>

                             </div>

                            `;
                basket += cartona;

                        }
            document.querySelector(".test").innerHTML = basket;
    }
}
    
    xhttp.open("GET", "https://dummyjson.com/products", true);
    xhttp.send();
    
})();

//getApi();