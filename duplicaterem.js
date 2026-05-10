let arr = [1, 2, 2, 3, 4, 4, 5];
let uniqueArray = [];

for (let i = 0; i < arr.length; i++) {
  let j;

  for (let j = 0; j < uniqueArray.length; j++) 
  {
    if (arr[i] === uniqueArray[j]) {
      break;  // duplicate found, exit loop
    }
  }

  if (j === uniqueArray.length) {
    uniqueArray.push(arr[i]);
  }
}

console.log(uniqueArray);