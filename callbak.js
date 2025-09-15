// callback al ham , dc chuyen lam doi so cua ham khac 
// function xin sodienthoai

function askPhoneNumber(callback1){
    console.log("Xin so dien thoai di ban oi");
    setTimeout(()=>{
        console.log("Day :")
        sdt = "082334978"
        callback1(sdt)
    },3000)

}
function processPhoneNumber(result){
        console.log(`goi theo so : ${sdt}`)

}

askPhoneNumber(processPhoneNumber);