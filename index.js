const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/run", async (req, res) => {
  const user = req.body;

  if (!user) {
    return res.status(400).send("Missing JSON");
  }

  // генерируем JS код прямо на лету
  const code = `
(async () => {
    document.getElementById("langSK")?.click();
    await new Promise(r=>setTimeout(r,300));

    document.getElementById("fs3-name-10").value = "${user.name}";
    document.getElementById("fs1-surname-10").value = "${user.surname}";
    document.getElementById("fs7-date-of-birth0").value = "${user.birth}";
    document.getElementById("s41-delivery-phone-captcha").value = "${user.phone}";
    document.getElementById("email0").value = "${user.email}";
    document.getElementById("doc-number-auth").value = "${user.passport}";

    // время
    while (true) {
        const now = new Date();
        if (now.getMinutes() === ${user.time.min} &&
            now.getSeconds() === ${user.time.sec} &&
            now.getMilliseconds() >= ${user.time.ms}) break;
    }

    console.log("Injected OK");
})();
`;

  res.type("text/javascript").send(code);
});

app.listen(3000, () => console.log("SERVER OK on port 3000"));
