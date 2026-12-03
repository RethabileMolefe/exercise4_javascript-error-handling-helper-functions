// TODO: Create a function that validates user input//
function userInput(input) {
  if(typeof input !== "string") {
    throw new Error("Input must be a string");
  }
  return input
}
console.log(userInput(""));

// TODO: Create a function that demonstrates multiple error types
function errorTypes(input) {
  try{
    if(input === "type"){
    throw new TypeError("This is a TypeError")

  }else if(input === "range"){
    throw new RangeError("This is a RangeError")
  }else if(input === "syntax"){
    throw new SyntaxError("This is a SyntaxError")
  }else{
    throw new Error("This is a generic error")
}
  }catch(error){
    console.error(error.message);
  }
}
errorTypes("type");
errorTypes("range");
errorTypes("syntax");
errorTypes("other");

// TODO: Create a collection of helper functions for string manipulation
function removesWhiteSpace(str){
  return str.trim();
}
function toUpperCase(str){
  return str.toUpperCase();
}
function toLowerCase(str){
  return str.toLowerCase();
}
function capitalizeFirstLetter(str){
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// TODO: Create helper functions for array operations
function removeDuplicates(array){
  return [...new Set(array)];
}
function findMax(array){
  return Math.max(...array);
}
function findMin(array){
  return Math.min(...array);
}  
function sumArray(array){
  return array.reduce((acc, curr) => acc + curr, 0);
}
function averageArray(array){
  return sumArray(array) / array.length;
} 
function findEvenNumbers(array){
  return array.filter(num => num % 2 === 0);
}
