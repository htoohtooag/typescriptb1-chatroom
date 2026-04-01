"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const ws_1 = require("ws");
const path_1 = __importDefault(require("path"));
const http_1 = require("http");
const openaiClient_1 = require("./openaiClient");
const PORT = Number(process.env.PORT || 9000);
const CHAT_MODEL = String(process.env.CHAT_MODEL || 'gpt-4.1');
const IMAGE_MODEL = String(process.env.IMAGE_MODEL || "dall-e-3");
const IMAGE_SIZE = String(process.env.IMAGE_SIZE || "256x256");
const OPENAPIKEY = String(process.env.OPENAI_API_KEY);
const app = (0, express_1.default)();
const AI = new openaiClient_1.AIClient(OPENAPIKEY);
const PUBLIC_DIR = path_1.default.join(process.cwd(), "public");
const STATIC_DIR = path_1.default.join(PUBLIC_DIR, "static");
app.use(express_1.default.static(PUBLIC_DIR));
app.use("/static", express_1.default.static('static'));
app.get("/", (req, res) => {
    res.sendFile(path_1.default.join(PUBLIC_DIR, "index.html"));
});
app.get("/image", (req, res) => res.sendFile(path_1.default.join(PUBLIC_DIR, "image.html")));
function createChatLogs() {
    return [{
            role: "system",
            content: "You are a friend of DLT, Also, you kown everything about general knowledge."
        }];
}
const server = (0, http_1.createServer)(app);
const wssText = new ws_1.WebSocketServer({ noServer: true });
const wssImage = new ws_1.WebSocketServer({ noServer: true });
wssText.on('connection', (ws, req) => {
    const chatLogs = createChatLogs();
    ws.on("message", (data) => __awaiter(void 0, void 0, void 0, function* () {
        const userInput = data.toString().trim();
        if (!userInput)
            return;
        try {
            yield AI.generateText(userInput, chatLogs, CHAT_MODEL, (token) => {
                console.log("ws readyState: ", ws.readyState);
                if (ws.readyState === 1)
                    ws.send(token);
            });
        }
        catch (err) {
            if (ws.readyState === 1)
                ws.send(`Error : ${(err === null || err === void 0 ? void 0 : err.message) || String(err)}`);
        }
    }));
});
wssImage.on("connection", (ws, req) => {
    ws.on("message", (data) => __awaiter(void 0, void 0, void 0, function* () {
        const prompt = data.toString().trim();
        if (!prompt)
            return;
        try {
            const url = yield AI.generateImage(prompt, IMAGE_MODEL, IMAGE_SIZE);
            if (ws.readyState === 1)
                ws.send(url);
        }
        catch (err) {
            if (ws.readyState === 1)
                ws.send(`Error : ${(err === null || err === void 0 ? void 0 : err.message) || String(err)}`);
        }
    }));
});
server.on('upgrade', (request, socket, head) => {
    console.log("Upgrade request = ", request.url);
    const { pathname } = new URL(request.url || "/", "wss:base.url");
    if (pathname === '/wstext') {
        wssText.handleUpgrade(request, socket, head, function done(ws) {
            wssText.emit('connection', ws, request);
        });
    }
    else if (pathname === '/wsimage') {
        wssImage.handleUpgrade(request, socket, head, function done(ws) {
            wssImage.emit('connection', ws, request);
        });
    }
    else {
        socket.destroy;
    }
});
server.listen(PORT, () => {
    console.log(`Server running: http://localhost:${PORT}`);
    console.log(`Text Generate Page: http://localhost:${PORT}/`);
    console.log(`Text Generate Page: http://localhost:${PORT}/image`);
    console.log(`WS Text: ws://localhost:${PORT}/wstext`);
    console.log(`WS Image: ws://localhost:${PORT}/wsimage`);
});
