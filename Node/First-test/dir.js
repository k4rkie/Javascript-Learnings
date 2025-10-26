//creating and deleting directories
const fs = require("fs");
const fsPromises = require("fs").promises;

if (fs.existsSync("./New")) {
  console.log("Directory Already Exists!!");
  fs.rmdir("./New", (err) => {
    if (err) throw err;
    console.log("Directory Removed");
  });
} else {
  fs.mkdir("./New", (err) => {
    if (err) throw err;
    console.log("Created New Directory");
  });
}
