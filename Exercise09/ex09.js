function myMap(arr, callback) {
  return arr.map((element, index, array) => callback(element, index, array));
}

const numbers = [1, 2, 3, 4, 5, 6];

function callback(element) {
  return element * 3;
}

console.log(myMap(numbers, callback)); 
