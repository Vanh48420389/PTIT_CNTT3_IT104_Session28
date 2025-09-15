function caculate(a, b, callback) {
    let result = a+b;
            callback(result);

}
function callback(result){
    console.log(`ket qua la : ${result}`);
}
caculate(5, 6, callback);
