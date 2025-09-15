function checkCondition(condition , callback){
    setTimeout(()=>{
        if(condition){
            callback("Dieu kien dung");
        }else{
            callback("Dieu kien sai");
        }
    },2000)
}
checkCondition(true, function(result){
    console.log(result);
});
checkCondition(false, function(result){
    console.log(result);
});
