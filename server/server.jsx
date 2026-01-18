import express from "express";
import fs from "fs";
import { createServer } from "vite";

const app = express();

const vite = await createServer({
    server: { middlewareMode: true },
    appType: "custom",
});

app.use(vite.middlewares);

app.use("*", async (req, res) => {
    const template = fs.readFileSync("index.html", "utf-8");
    const { render } = await vite.ssrLoadModule("/src/main.ssr.jsx");

    const html = template.replace(
        "<!--app-->",
        await render(req.originalUrl)
    );

    res.status(200).set({ "Content-Type": "text/html" }).end(html);
});

app.listen(5173);