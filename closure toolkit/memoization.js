const memoizedAdd = () => {
  const obj = {};

  return function add(...args) {
    const key = JSON.stringify(args);

    if (!(key in obj)) {
      let sum = 0;
      for (let i = 0; i < args.length; i++) {
        sum = args[i] + sum;
      }
      //   console.log("Function Executed")
      console.log(sum);
      obj[key] = sum;
    } else {
      console.log(obj[key]);
    }
  };
};

const sum = memoizedAdd();

sum(5, 2, 8);
sum(1, 2, 3);
sum(1, 2, 3);
sum(1, 2, 3);

// const memoizedAdd = (() => {
//   const obj = {};

//   return function add(...args) {
//     const key = JSON.stringify(args);

//     if (!(key in obj)) {
//       let sum = 0;
//       for (let i = 0; i < args.length; i++) {
//         sum = args[i] + sum;
//       }
//     //   console.log("Function Executed")
//       console.log(sum);
//       obj[key] = sum;
//     } else {
//       console.log(obj[key]);
//     }
//   };
// })();

// memoizedAdd(123,2)
