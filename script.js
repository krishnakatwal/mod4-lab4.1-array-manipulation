// Task 1: Array Manipulation Basics

//Initialize the shopping list array
let shoppingList = [];

//Define the addItem function
function addItem(item) {
  shoppingList.push(item);
  console.log(`Added ${item} to the list`);
}

// Add some items to the list
addItem("Apples, oranges, banana");

// Log the final list to the console to verify
console.log(`list after adding item in arry list:`, shoppingList);

// Define the function
function removeLastItem() {
  // Use the pop() method to remove the last item from the array
  shoppingList.pop();
}
removeLastItem();
console.log(`list after remove last item:`, shoppingList);

// Define the displayList function
function displayList() {
  console.log(shoppingList);
}
// Call the function to display the list in the console
displayList();

//Task 2: Filter and Search an Array

function newAddItem(item, shoppingList) {
  // Check if the item is already in the array using the includes() method
  if (!shoppingList.includes(item)) {
    // If the item is not present, add it to the end of the array using push()
    shoppingList.push(item);
    console.log(`item added ${item}`);
  } else {
    // If the item is already present, log a message
    console.log(`{item} is already in the list`);
  }
}
const myShoppingList = ["apple", "banana", "orange"];
console.log("Initial list:", myShoppingList);
//Attempt to add a new item
newAddItem("grape", myShoppingList);
console.log("List after adding grape:", myShoppingList);

function filterItems(SearchTerm) {
  return shoppingList.filter((item) => {
    return item.toLowerCase().includes(SearchTerm.toLowerCase());
  });
}
const results1 = filterItems("es");
console.log(results1);

// Task 3: Render the List in the Browser

// An empty array list.
let list = [];

let itemInput = document.getElementById("itemInput");
let addItemButton = document.getElementById("addItemButton");
let removeItemButton = document.getElementById("removeItemButton");
let itemList = document.getElementById("item");

addItemButton.addEventListener("click", function () {
  let newItem = itemInput.value;

  if (newItem == "") {
    alert("please enter an item");
    return;
  }

  //Add item to cart array
  list.push(newItem);
  renderCart();
  //// Clear the input field
  itemInput.value = "";
});
removeItemButton.addEventListener("click", function () {
  // Remove last item from cart array
  list.pop();
  renderCart();
});

function renderCart() {
  //Clear existing list
  itemList.innerHTML = "";
  for (let i = 0; i < list.length; i++) {
    let newlist = document.createElement("li");
    newlist.innerHTML = list[i];
    itemList.append(newlist);
  }
}
