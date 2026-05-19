function sumArr(arr) {
    let sum = arr.reduce(function(acc, curr){
    return acc += curr;
    }, 0);
    return sum;
}

const arr1 = [1, 2, 3, 4, 5, 6];
const arr2 = [10, 20, 30, 40, 50];
const arr3 = [1, 3, 5, 7, 9];

console.log(sumArr(arr1));
console.log(sumArr(arr2));
console.log(sumArr(arr3));