const express = require("express");
const os = require("os");
const dns = require("dns");
const readFileData = require("./read");

const app = express();
const PORT = 3000;

app.get("/test", (req, res) => {
  res.send("Test route is working!");
});

app.get("/readfile", async (req, res) => {
  try {
    const data = await readFileData();
    res.send(data);
  } catch (error) {
    res.status(500).send({ error: error });
  }
});

app.get("/systemdetails", (req, res) => {
  const platform = os.platform();
  const totalMemory = (os.totalmem() / (1024 * 1024 * 1024)).toFixed(2) + " GB";
  const freeMemory = (os.freemem() / (1024 * 1024 * 1024)).toFixed(2) + " GB";
  const cpuModel = os.cpus()[0].model;
  const cpuCores = os.cpus().length; 

  res.json({
    platform: platform,
    totalMemory: totalMemory,
    freeMemory: freeMemory,
    cpuModel: cpuModel,
    cpuCores: cpuCores
  });
});

app.get("/getip", (req, res) => {
  const hostname = "masaischool.com";

  dns.lookup(hostname, { all: true }, (err, addresses) => {
    if (err) {
      res.status(500).json({ error: "Unable to resolve DNS" });
    } else {
      res.json({
        hostname: hostname,
        addresses: addresses
      });
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
