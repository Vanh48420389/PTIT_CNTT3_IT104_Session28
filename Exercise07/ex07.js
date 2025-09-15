function myForEach(arr, callback){
    arr.forEach((element, index)=>{
        callback(element, index, arr);
    });

}

const number = [1,2,3,4,5];

function callback(element, index, arr){
    console.log(`Vi tri : ${index} | Phan tu : ${element} | Mang : [${arr}]`)
}

myForEach(number, callback);