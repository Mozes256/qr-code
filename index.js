import inquirer from "inquirer";
import qr from "qr-image";
import fs from "fs";

inquirer
  .prompt([
    {
      message: "Type your URL",
      name: "URL",
    },
  ])
  .then((answers) => {
    const url = answers.URL;

    const qrImage = qr.image(url, { type: "png" });
    qrImage.pipe(fs.createWriteStream("qrImage.png"));

    fs.writeFile("url.text", url, (err) => {
              if (err) throw err;
              console.log("URL saved to url.text");
          });
          console.log("Qr Code generated and saved as qrImage.png");
        })
        .catch((error) => {
          console.error("Error generating QR code:", error);
        });