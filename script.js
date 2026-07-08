// task1
// function find_smallest(numbers) {
//     let smallest = numbers[0];

//     for (let i = 1; i < numbers.length; i++) {
//         if (numbers[i] < smallest) {
//             smallest = numbers[i];
//         }
//     }

//     return smallest;
// }

// task2
// function count_vowels(str) {
//     let count = 0;
//     let vowels = "aeiouAEIOU";

//     for (let i = 0; i < str.length; i++) {
//         if (vowels.includes(str[i])) {
//             count++;
//         }
//     }

//     return count;
// }


// console.log(count_vowels("Hello World")); 
// task3
// function reverse_array(arr) {
//     let reversed = [];

//     for (let i = arr.length - 1; i >= 0; i--) {
//         reversed.push(arr[i]);
//     }

//     return reversed;
// }

// console.log(reverse_array([1, 2, 3, 4, 5])); 
// task4
// function count_positive(arr) {
//     let count = 0;

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > 0) {
//             count++;
//         }
//     }

//     return count;
// }


// console.log(count_positive([-5, 10, 0, 8, -2, 15])); 
// task5
// function remove_duplicate(arr) {
//     let unique = [];

//     for (let i = 0; i < arr.length; i++) {
//         if (!unique.includes(arr[i])) {
//             unique.push(arr[i]);
//         }
//     }

//     return unique;
// }


// console.log(remove_duplicate([1, 2, 2, 3, 4, 4, 5])); 