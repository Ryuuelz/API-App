import fs from "fs";
import { sequelize } from "./Database.js";
import { Data, Status } from "./Model.js"
import path from "path";
import { fileURLToPath } from "url";


async function importJSON() {
  try {
    await sequelize.sync();
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const dataPath = path.join(__dirname, "db.json");
    const jsonData = JSON.parse(fs.readFileSync(dataPath, "utf-8"));
    await Data.bulkCreate(jsonData.data);
    await Status.bulkCreate(jsonData.status)
    console.log("Berhasil Impor!");
  } catch (err) {
    console.error(err);
  } finally {
    await sequelize.close();
  }
}

importJSON();
