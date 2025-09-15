function displayNumbers(callback,delay){
    let count = 1;
    setInterval(()=>{
        callback(count);
        count++;
    },delay)
}
displayNumbers((num)=>{
    console.log(`So hien tai : ${num}`)
},1000)