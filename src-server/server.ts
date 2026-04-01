import "dotenv/config"
import express from "express"
import { WebSocketServer } from "ws"
import { fileURLToPath } from "url";
import path from "path";
import http, { createServer } from "http";
import { AIClient, type ChatMessage } from "./openaiClient";


const PORT = Number(process.env.PORT || 9000);
const CHAT_MODEL = String(process.env.CHAT_MODEL || 'gpt-4.1');
const IMAGE_MODEL = String(process.env.IMAGE_MODEL || "dall-e-3");
const IMAGE_SIZE = String(process.env.IMAGE_SIZE || "256x256"); //.  must be string
const OPENAPIKEY = String(process.env.OPENAI_API_KEY);

const app = express();
const AI = new AIClient(OPENAPIKEY);


//=> Middleware
const PUBLIC_DIR = path.join(process.cwd(), "public");
const STATIC_DIR = path.join(PUBLIC_DIR, "static");

//=> Static Files
app.use(express.static(PUBLIC_DIR));
app.use("/static", express.static('static'));

//=> Routes 
app.get("/", (req, res) => {
    res.sendFile(path.join(PUBLIC_DIR, "index.html"));
});

app.get("/image", (req, res) => res.sendFile(path.join(PUBLIC_DIR, "image.html")));

//=> Pre-connection memory train 
function createChatLogs(): ChatMessage[] {
    return [{
        role: "system",
        content: "You are a friend of DLT, Also, you kown everything about general knowledge."
    }];
}

//=> http server 
const server = createServer(app);
const wssText = new WebSocketServer({ noServer: true });
const wssImage = new WebSocketServer({ noServer: true });

wssText.on('connection', (ws, req) => {
    const chatLogs = createChatLogs();

    ws.on("message", async (data) => {
        const userInput = data.toString().trim();
        if (!userInput) return;
        try {
            await AI.generateText(userInput, chatLogs, CHAT_MODEL, (token: string) => {
                console.log("ws readyState: ", ws.readyState);
                if (ws.readyState === 1) ws.send(token);
            });
        } catch (err: any) {
            if (ws.readyState === 1) ws.send(`Error : ${err?.message || String(err)}`);
        }
    });
});

wssImage.on("connection", (ws, req) => {
    ws.on("message", async (data) => {
        const prompt = data.toString().trim();
        if (!prompt) return;

        try {
            const url = await AI.generateImage(
                prompt,
                IMAGE_MODEL,
                IMAGE_SIZE
            );

            if(ws.readyState === 1) ws.send(url);
        } catch (err: any) {
            if (ws.readyState === 1) ws.send(`Error : ${err?.message || String(err)}`);
        }
    });
});

server.on('upgrade', (request, socket, head) => {

    console.log("Upgrade request = ", request.url); // /wstest or /wsimage

    // const { pathname } = new URL(String(request.url), "wss:base.url");
    const { pathname } = new URL(request.url || "/", "wss:base.url");

    if (pathname === '/wstext') {
        wssText.handleUpgrade(request, socket, head, function done(ws) {
            wssText.emit('connection', ws, request);
        })
    } else if (pathname === '/wsimage') {
        wssImage.handleUpgrade(request, socket, head, function done(ws) {
            wssImage.emit('connection', ws, request);
        })
    } else {
        socket.destroy
    }
});


server.listen(PORT, () => {
    console.log(`Server running: http://localhost:${PORT}`);
    console.log(`Text Generate Page: http://localhost:${PORT}/`);
    console.log(`Text Generate Page: http://localhost:${PORT}/image`);
    console.log(`WS Text: ws://localhost:${PORT}/wstext`);
    console.log(`WS Image: ws://localhost:${PORT}/wsimage`);

})