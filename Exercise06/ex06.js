function task1(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log("Task 1 duoc thuc thi");

            resolve();
        }, 2000)
    })
}
function task2(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log("Task 2 duoc thuc thi");

            resolve();
        }, 2000)
    })
}

function task3(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log("Task 3 duoc thuc thi");

            resolve();
        }, 2000)
    })
}

function runAll(){
    task1()
    .then(()=>task2())
    .then(()=>task3())
    .then(()=>{
        console.log("Haon thanh")
    })
    .catch(err=>console.log('loi cmnr'))

}
runAll();

