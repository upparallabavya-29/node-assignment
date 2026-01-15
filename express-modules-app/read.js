const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "Data.txt");

function readFileData() {
  return new Promise((resolve, reject) => {
    fs.readFile(filePath, "utf-8", (err, data) => {
      if (err) {
        reject("Error reading file. File may be missing or unreadable.");
      } else {
        resolve(data);
      }
    });
  });
}

module.exports = readFileData;
