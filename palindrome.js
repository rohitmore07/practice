function isPalindrome(str) {
  let left = 0;
  let right = str.length - 1;

  while (left < right) {
    if (str[left] !== str[right]) {
      return false; // Exit early if characters don't match
    }
    left++;
    right--;
  }
  return true;
}

console.log(isPalindrome("123"));

/* function isPalindromeNumber(num) {
  let str = num.toString();

  let left = 0;
  let right = str.length - 1;

  while (left < right) {
    if (str[left] !== str[right]) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}

console.log(isPalindromeNumber(121)); // true
console.log(isPalindromeNumber(12321)); // true
console.log(isPalindromeNumber(123)); // false */
