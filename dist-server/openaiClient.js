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
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AIClient = void 0;
const openai_1 = __importDefault(require("openai"));
class AIClient {
    constructor(apiKey) {
        if (!apiKey)
            throw new Error("Missing OPENAI_API_KEY in env");
        this.client = new openai_1.default({ apiKey });
    }
    generateText(userInput, chatLogs, model, callback) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, e_1, _b, _c;
            var _d, _e, _f;
            chatLogs.push({ role: "user", content: userInput });
            let fullresponse = "";
            try {
                const completion = yield this.client.chat.completions.create({
                    model,
                    messages: chatLogs,
                    temperature: 0.6,
                    stream: true
                });
                try {
                    for (var _g = true, completion_1 = __asyncValues(completion), completion_1_1; completion_1_1 = yield completion_1.next(), _a = completion_1_1.done, !_a; _g = true) {
                        _c = completion_1_1.value;
                        _g = false;
                        const chunk = _c;
                        const botresponse = (_f = (_e = (_d = chunk.choices[0]) === null || _d === void 0 ? void 0 : _d.delta) === null || _e === void 0 ? void 0 : _e.content) !== null && _f !== void 0 ? _f : "";
                        if (botresponse) {
                            fullresponse += botresponse;
                            callback(botresponse);
                        }
                    }
                }
                catch (e_1_1) { e_1 = { error: e_1_1 }; }
                finally {
                    try {
                        if (!_g && !_a && (_b = completion_1.return)) yield _b.call(completion_1);
                    }
                    finally { if (e_1) throw e_1.error; }
                }
                chatLogs.push({ role: "assistant", content: fullresponse });
                return fullresponse;
            }
            catch (err) {
                throw new Error(err === null || err === void 0 ? void 0 : err.message);
            }
        });
    }
    generateImage(prompt, model, size) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b, _c;
            try {
                const completion = yield this.client.images.generate({
                    model,
                    prompt,
                    size: size,
                    n: 1
                });
                const botresponse = (_c = (_b = (_a = completion.data) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.url) !== null && _c !== void 0 ? _c : "";
                if (!botresponse)
                    throw new Error("No image generated");
                return botresponse;
            }
            catch (err) {
                throw new Error(err === null || err === void 0 ? void 0 : err.message);
            }
        });
    }
}
exports.AIClient = AIClient;
