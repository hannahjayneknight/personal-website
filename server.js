import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const port = process.env.PORT || 8080;

// Serve this repo regardless of the directory the process was started from.
const root = path.dirname(fileURLToPath(import.meta.url));

const app = express();

app.use(express.static(root));

app.listen(port, function () {
    console.log("Listening on http://localhost:" + port);
});
