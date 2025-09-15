function myFilter(arr, num, callback){
    return arr.filter(element => callback(element, num))

}

const numbers =[1,2,2,3,4,5];

function callback(element, search){
    return element === search;
}

console.log(myFilter(numbers, 2, callback))
console.log(myFilter(numbers, 7, callback))
console.log(myFilter(numbers, 5, callback))