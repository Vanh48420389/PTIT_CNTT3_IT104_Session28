function getDataFormApil1(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log("lay data tu API 1 render ra trinh duyet");

            resolve();
        }, 2000)
    })
}
function getDataFormApil2(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log("lay data tu API 2 render ra trinh duyet");

            resolve();
        }, 2000)
    })
}
function getDataFormApil3(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log("lay data tu API 3 render ra trinh duyet");

            resolve();
        }, 2000)
    })
}
function getDataFormApil4(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log("lay data tu API 4 render ra trinh duyet");

            resolve();
        }, 2000)
    })
}

async function runAllTask(){
    try{
        await getDataFormApil1();
        await getDataFormApil2();
        await getDataFormApil3();
        await getDataFormApil4();
        console.log("tat ca da dc in")

    }catch(err){
        console.log('loi cmnr')
    }
    
}
runAllTask();