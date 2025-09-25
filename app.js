// chapter:38 to 42

// Q1

// function greet() {
//     var date = new Date();
//     console.log("Date", "Time");
// }
// greet();

// Q2

// function greet() {
//     var FirstName = prompt("Enter your FirstName");
//     var LastName = prompt("Enter your LastName");
//     console.log("Iqra", "Ghazal");
// }
// greet("iqra", "ghazal");

// Q3

// function sum(a, b) {
//     var num1 = +prompt("Enter num1");
//     var num2 = +prompt("Enter num2");
//     console.log(a + b);
// }
// sum(50, 30);

// Q4

// function add(a, b) {
//     var num1 = +prompt("Enter num1");
//     var num2 = +prompt("Enter num2");
//     var operator = prompt("Enter operator");
//     console.log(a + b + "+");
//     return add
// }
// console.log(add(50, 30, "+"));

// Q5

// function square(num1, num2) {
//     var num1 = +prompt("Enter num1");
//     var num2 = +prompt("Enter num2");
//     return num1 * num2;
// }
// console.log(square(2, 10));

// Q7

// function greet(i) {
//     for (var i = 1; i <= 10; i++) {
//     }

// }
// console.log(greet(1, 10));

// Q10

// function isPalindrome(str) {

//     var cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');

//     var reversed = cleaned.split('madam').reverse('racecar').join('academy');

//     return cleaned === reversed;
// }

// console.log(isPalindrome("madam"));
// console.log(isPalindrome("racecar"));
// console.log(isPalindrome("hello"));
// console.log(isPalindrome("A man, a plan, a canal: Panama"));

// Q13

// function countLetter(str, letter) {
//     let count = 0;
//     for (let i = 0; i < str.length; i++) {
//         if (str[i] === letter) {
//             count++;
//         }
//     }
//     return count;
// }

// console.log(countLetter("javascript", "a"));
// console.log(countLetter("programming", "m"));

// "chapter:43 to 48"

// Q1 is done in html

// Q2

function greet1() {
    Swal.fire({
        title: "₹11,165!",
        text: "iPhone 16 128 GB: 5G Mobile Phone with Camera Control, A18 Chip and a Big Boost in Battery Life.!",

    });
}
function greet2() {
    Swal.fire({
        title: "$22,000!",
        text: "Apple iPhone 11, Display, iOS, Performance.!",

    });
}
function greet3() {
    Swal.fire({
        title: "₹68,999!",
        text: "16 GB RAM + 512 GB ROMMidnight Ocean!",

    });
}
function greet4() {
    Swal.fire({
        title: "₹36,999!",
        text: "Recent Launches By Vivo!",

    });
}