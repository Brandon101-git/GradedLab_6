const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/protectaccess.html");
});

app.post("/protectaccess", (req, res) => {
  console.log("Form data received:", req.body); // Debugging

  const name = String(req.body.name || "");
  const pw = String(req.body.pw || "")
  const IDnumber = String(req.body.IDnumber || "");

  const correctName = name.trim() !== "" && !/^\d+$/.test(name.trim());
  const correctPassword = /^(?=.*[A-Za-z])(?=.*\d).{10,}$/.test(pw);
  const correctID = /^(\d{12}|\d{3}-\d{3}-\d{3}-\d{3}|\d{3}\s\d{3}\s\d{3}\s\d{3})$/.test(IDnumber);

  const cleanedID = IDnumber.replace(/[-.\s]/g, "");
  const maskedPw = "*".repeat(pw.length);

  let heading, headingClass;
  if (correctName && correctPassword && correctID) {
    heading = "Successful";
    headingClass = "success";
  } else {
    heading = "Access Denied Invalid Data";
    headingClass = "error";
  }

  const resultText = `${name}, ${maskedPw}, ${cleanedID}\n`;
  fs.writeFileSync("accessresults.txt", resultText);

  res.send(`
    <html>
      <head>
        <title>Result</title>
        <style>
          h1.success { color: green; }
          h1.error { color: red; }
        </style>
      </head>
      <body>
        <h1 class="${headingClass}">${heading}</h1>
        <p>${name}, ${maskedPw}, ${cleanedID}</p>
      </body>
    </html>
  `);
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
