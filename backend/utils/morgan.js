import morgan from "morgan";
import fs from "fs";
import path from "path";

const logFile = fs.createWriteStream(path.join("./", "express.log"), { flags: "a" });

export default logFile;
