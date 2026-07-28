const read = require ("readline-sync");

const products = [
  {
    name: "Laptop",
    category: "Electronics",
    price: 85000
  },
  {
    name: "Smartphone",
    category: "Electronics",
    price: 35000
  },
  {
    name: "Office Chair",
    category: "Furniture",
    price: 12000
  },
  {
    name: "Coffee Mug",
    category: "Kitchen",
    price: 450
  },
  {
    name: "Notebook",
    category: "Stationery",
    price: 120
  },
  {
    name: "Running Shoes",
    category: "Footwear",
    price: 6500
  },
  {
    name: "Backpack",
    category: "Accessories",
    price: 2200
  },
  {
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 4800
  },
  {
    name: "Water Bottle",
    category: "Kitchen",
    price: 750
  },
  {
    name: "Desk Lamp",
    category: "Home Decor",
    price: 1800
  }
  
];

// const name =read.question("Enter the name: ");    

//display product
 function showProduct(){
    
  }

  //add product
   function addProduct(){
    console.log("New product details: ");
    const name= read.question("Enter product name");
    const category= read.question("Enter product category");
    const price= read.question("Enter product price");
    // price= Number(price);
    const newProduct={
        name: name,
        category: category,
        price: price
    }
    products.push(newProduct);
  }


  

   function removeProduct(){
    
  }

   function filteProductCategory(){
    const categoryName= read.question("Enter category: ");
    const filteredProducts= products.function((item)=>{
        return item.category.toLowerCase()==categoryName.toLowerCase()
    });
    console.log("Filtered products: \n");
    filteredProducts.forEach((item)=>{
        console.log("name: ",item.name, "category: ",item.category, "price: ",item.price)
    });
  }

  while(true){
    console.log("============================================")
    console.log("1. Add Produced");
    console.log("2. Filter Product");
    console.log("3. Exit");
    const choice= read.question("Enter your choice:");

    //switch implementation
    

  }

   function filterProductPrice(){
    
  }


