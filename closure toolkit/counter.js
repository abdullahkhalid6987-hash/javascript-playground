const counter = (start = 0) => {
  function increment() {
    start = start + 1;
  }

  function decrement() {
    if (start !== 0) start = start - 1;
  }

  function reset() {
    start = 0;
  }

  function value() {
    console.log(start);
  }

  return { increment, decrement, reset, value };
};

const fn = counter();
