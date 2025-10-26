const fsPromises = require("fs").promises;
const { waitForDebugger } = require("inspector");
const path = require("path");

// fs.readFile(path.join(__dirname, "Files", "hello.txt"), "utf8", (err, data) => {
//   if (err) throw err;
//   console.log(data);
// });
// console.log(path.join(__dirname, "Files", "hello.txt"));

//Callback hell
// fs.writeFile(
//   path.join(__dirname, "Files", "newfile.txt"),
//   "This line was added when the file was created.",
//   (err) => {
//     if (err) throw err;
//     console.log("Write Complete");

//     fs.appendFile(
//       path.join(__dirname, "Files", "newfile.txt"),
//       "\nThis line was appended to the file",
//       (err) => {
//         if (err) throw err;
//         console.log("Append complete");

//         fs.rename(
//           path.join(__dirname, "Files", "newfile.txt"),
//           path.join(__dirname, "Files", "renamed file.txt"),
//           (err) => {
//             if (err) throw err;
//             console.log("Rename complete");
//           }
//         );
//       }
//     );
//   }
// );

const fileOps = async () => {
  try {
    const data = await fsPromises.readFile(
      path.join(__dirname, "Files", "hello.txt"),
      "utf8"
    );
    console.log(data);

    await fsPromises.unlink(path.join(__dirname, "Files", "hello.txt"));

    await fsPromises.writeFile(
      path.join(__dirname, "Files", "Write.txt"),
      data
    );

    await fsPromises.appendFile(
      path.join(__dirname, "Files", "Write.txt"),
      "\nThis line was appended to this file"
    );

    await fsPromises.rename(
      path.join(__dirname, "Files", "Write.txt"),
      path.join(__dirname, "Files", "renamedWrite.txt")
    );

    const newData = await fsPromises.readFile(
      path.join(__dirname, "Files", "renamedWrite.txt"),
      "utf8"
    );

    console.log(newData);
  } catch (error) {
    console.error(error);
  }
};

fileOps();
