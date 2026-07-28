// You are building search helpers for a small product list. Some helpers should return multiple products,
// and one helper should return a single product.

function filterByCategory(products=[], category='') { // should return products in the matching category.
    let filteredArray = [];
    
    function fltrByCatHelperFunc (value) {
        if (value.category === category) {
            filteredArray.push(value);
        }
    }

    products.forEach(fltrByCatHelperFunc);

    return filteredArray;
}


function filterByMaxPrice(products=[], maxPrice) { // should return products at or below the max price.
    let filteredArray = [];
    
    function fltrByMaxHelperFunc (value) {
        if (value.price <= maxPrice) {
            filteredArray.push(value);
        }
    }

    products.forEach(fltrByMaxHelperFunc);

    return filteredArray;
}


function getInStockProducts(products=[]) { // should return products where inStock is true.
    let filteredArray = [];
    
    function getInStockHelperFunc (value) {
        if (value.inStock) {
            filteredArray.push(value);
        }
    }

    products.forEach(getInStockHelperFunc);

    return filteredArray;
}


function findProductById(products=[], productId) { // should return one matching product or undefined.
    for (const product of products) {
        if (product.id === productId){
            return product
        }
    }

    return undefined;
}


function searchProducts(products=[], searchText='') { // should return products whose name includes the search text, ignoring casing.
    let filteredArray = [];
    
    searchText = searchText.toLowerCase();

    let productName = '';
    for (const product of products) {
        productName = product.name.toLowerCase();
        if (productName.includes(searchText)) {
            filteredArray.push(product);
        }
    }

    return filteredArray;
}

// TEST

const products = [
  { id: 1, name: 'Notebook', category: 'stationery', price: 10, inStock: true },
  { id: 2, name: 'Desk Lamp', category: 'home', price: 35, inStock: false },
  { id: 3, name: 'Pen Set', category: 'stationery', price: 6, inStock: true },
  {
    id: 4,
    name: 'Water Bottle',
    category: 'fitness',
    price: 18,
    inStock: true,
  },
];


console.log(filterByCategory(products, 'stationery').map((product) => product.name));
console.log(filterByMaxPrice(products, 20).map((product) => product.name));
console.log(findProductById(products, 3));
console.log(searchProducts(products, 'pen').map((product) => product.name));
console.log(getInStockProducts(products).map((product) => product.name));
console.log(findProductById(products, 99));


// Supposed output

// ["Notebook", "Pen Set"]
// ["Notebook", "Pen Set", "Water Bottle"]
// { id: 3, name: "Pen Set", category: "stationery", price: 6, inStock: true }
// ["Pen Set"]
// ["Notebook", "Pen Set", "Water Bottle"]
// undefined