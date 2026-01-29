
function isPalindrome(str) {

    const cleanStr = str.toLowerCase().replace(/[^a-z0.9]/g, '');
    const reverseStr = cleanStr.split('').reverse().join('');
    return cleanStr === reverseStr;

}

function palindromeChecker () {

    const inputText = document.getElementById('inputText');
    const result = document.getElementById('result');

    if(isPalindrome(inputText.value)) {
        result.textContent = `"${inputText.value}" is a  Palindrome`;
    } else {
        result.textContent = `"${inputText.value}" is a not Palindrome`;
    }

    result.classList.add('fadeIn');
    inputText.value = '';
}


document.getElementById('checkButton').
addEventListener("click", palindromeChecker);