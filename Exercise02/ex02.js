function delayedCallBack(callback, num){
    setTimeout(()=>{
        callback();
    }, num)
}
function callBack(){
    console.log(`hoc di em `)
}
delayedCallBack(callBack, 3000);