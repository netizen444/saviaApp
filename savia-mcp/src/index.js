// index.js
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { BedrockRuntimeClient, InvokeModelCommand } from "@aws-sdk/client-bedrock-runtime";

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 🔐 Configuración AWS desde .env
const REGION = process.env.AWS_REGION || "us-east-1";
const client = new BedrockRuntimeClient({
  region: REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

// Modelo económico y compatible con bajo consumo
const MODEL_ID = "amazon.titan-text-lite-v1";

app.post("/invoke", async (req, res) => {
  const { prompt, history = [] } = req.body;

  // Mensaje inicial del sistema
  const systemPrompt = `
Eres AIDU, un asistente educativo empático, ético y orientado a la mejora del aprendizaje.
Ofrece recomendaciones prácticas, alentadoras y basadas en datos. Evita juicios negativos.
Sé claro y útil para docentes.
`;

  // Construimos el prompt completo concatenando historial y usuario
  const fullPrompt =
    systemPrompt +
    history.map(h => `\n${h.role}: ${h.content}`).join("") +
    `\nuser: ${prompt}\nassistant:`;

  try {
    const command = new InvokeModelCommand({
      modelId: MODEL_ID,
      contentType: "application/json",
      accept: "application/json",
      body: JSON.stringify({
        inputText: fullPrompt,
        textGenerationConfig: {
          maxTokenCount: 300,  // ajusta según cuánto quieras gastar
          temperature: 0.6,
          topP: 0.9,
        },
      }),
    });

    // Enviar request a Bedrock
    const response = await client.send(command);
    const decoded = new TextDecoder().decode(response.body);
    const data = JSON.parse(decoded);

    // Titan Lite devuelve la respuesta en results[0].outputText
    const answer = data.results?.[0]?.outputText?.trim() || "";

    res.json({ success: true, answer });
  } catch (err) {
    console.error("❌ Error en MCP:", err);
    res.status(500).json({
      success: false,
      message: "Error en el servidor de IA (Bedrock)",
      error: err.message,
    });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () =>
  console.log(`🚀 MCP server escuchando en http://localhost:${PORT}`)
);
