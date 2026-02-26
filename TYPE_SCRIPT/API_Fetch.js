function fetchProduct() {
    fetch("https://fakestoreapi.com/products/1")
        .then(function (response) {
        return response.json(); // convert response to JSON
    })
        .then(function (data) {
        console.log("Product Title:", data.title);
        console.log("Product Price:", data.price);
    })
        .catch(function (error) {
        console.log("Something went wrong:", error);
    })
        .finally(function () {
        console.log("API request finished");
    });
}
fetchProduct();
