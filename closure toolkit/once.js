function once(callback, result) {
  return function fn(...args) {
    if (!result) result = callback(...args);
    return result;
  };
}

const f = once(() => {
  console.log(1);
  console.log(2);
  console.log(3);
  return "Hello, The function has executed";
});

console.log(f());
console.log(f());
