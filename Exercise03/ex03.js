// ...existing code...
function processArray(arr, callback) {
  // simulate async work then pass array to callback
  setTimeout(() => {
    callback(arr);
  }, 1000);
}

function callback(arr) {
  for (let i = 0; i < arr.length; i++) {
        setTimeout(()=>{
                console.log(`Phần tử thứ:`, arr[i]);

        },i * 1000)
  }
}

const arr = [1, 2, 3, 4, 5];
processArray(arr, callback);