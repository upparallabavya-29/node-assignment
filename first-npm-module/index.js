const boxen = require("boxen");

const message = "I am using my first external module!";

const classicBox = boxen(message, {
  title: "Hurray!!!",
  padding: 1,
  margin: 1,
});

const singleDoubleBox = boxen(message, {
  title: "Hurray!!!",
  padding: 1,
  margin: 1,
  borderStyle: "singleDouble",
});

const roundBox = boxen("Unicorns love rainbows", {
  title: "Hurray!!!",
  padding: 1,
  margin: 1,
  borderStyle: "round",
});


console.log(classicBox);
console.log(singleDoubleBox);
console.log(roundBox);
