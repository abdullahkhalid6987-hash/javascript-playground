const debounce = (callback, ms) => {
  let timoutId;

  return function () {
    timoutId && clearTimeout(timoutId);
    timoutId = setTimeout(callback, ms);
  };
};

function greet() {
  console.log(`Hello`);
}

const fn = debounce(greet, 2000);
fn();
fn();
fn();
