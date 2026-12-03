// 实现一个 compose 函数，接受多个函数作为参数，返回一个函数，该函数接受一个参数，并返回执行结果
// 例如：
// const add = x => x + 1;
// const square = x => x * x;
// const addThenSquare = compose(square, add);
// console.log(addThenSquare(2)); // 9

// 实现思路：
// 1. 使用 reduceRight 从右向左执行
// 2. 每次执行时，将当前函数的返回值作为下一个函数的参数
// 3. 最终返回执行结果
function compose(...funcs) {
  return function (x) {
    return funcs.reduceRight((acc, cur) => cur(acc), x); // reduceRight 从右向左执行
  }
}

const add = x => x + 1;
const square = x => x * x;
const addThenSquare = compose(square, add);
console.log(addThenSquare(2)); // 9

console.log(compose(square, add)(2)); // 9