const boxen = require("boxen");
const chalk = require("chalk");

const message = "I am using my first external module!";
const title = "Hurray!!!";

const classicBox = boxen(message, {
  title: title,
  padding: 1,
  borderStyle: "classic",
  titleAlignment: "center",
});

const singleDoubleBox = boxen(message, {
  title: title,
  padding: 1,
  borderStyle: "singleDouble",
  titleAlignment: "center",
});

const roundBox = boxen("unicorns love rainbows", {
  title: title,
  borderStyle: "round",
    titleAlignment: "center",
});

console.log(classicBox);
console.log(singleDoubleBox);
console.log(roundBox);
