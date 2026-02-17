const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

const TOKEN = "YOUR_BLYNK_TOKEN";

async function getValue(pin){
  const url = `https://blynk.cloud/external/api/get?token=${TOKEN}&${pin}`;
  const res = await axios.get(url);
  return res.data;
}

app.get("/data", async(req,res)=>{
  const f1 = await getValue("V1");
  const f2 = await getValue("V2");
  const f3 = await getValue("V3");

  res.json({
    flat101: f1,
    flat102: f2,
    flat103: f3
  });
});
