function once(callback, result) {
  return function fn() {
    if (!result) result = callback();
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
