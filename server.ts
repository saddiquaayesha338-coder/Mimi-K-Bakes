import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, ".data");
const STORE_PATH = path.resolve(DATA_DIR, "store.json");

interface WaitlistSignup {
  id: string;
  name: string;
  email: string;
  roastPreference: string;
  cupcakePairing: string;
  createdAt: string;
}

interface CustomEnquiry {
  id: string;
  reference: string;
  name: string;
  contact: string;
  boxOption: string;
  flavours: string[];
  eventDate: string;
  notes: string;
  createdAt: string;
}

interface StoreData {
  waitlist: WaitlistSignup[];
  enquiries: CustomEnquiry[];
}

function readStore(): StoreData {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      return { waitlist: [], enquiries: [] };
    }
    const raw = fs.readFileSync(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      waitlist: Array.isArray(parsed.waitlist) ? parsed.waitlist : [],
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
    };
  } catch {
    return { waitlist: [], enquiries: [] };
  }
}

function writeStore(data: StoreData): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), "utf-8");
}

function createImageBetaClient(): GoogleGenAI {
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    apiVersion: "v1beta",
    httpOptions: {
      timeout: 300_000,
      headers: { "User-Agent": "aistudio-build" },
    },
  });
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: "2mb" }));

  // Layered SVG studio endpoint using Nano Banana 3 (v1beta, svg_layering)
  app.post("/api/svg-layers", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        res.status(400).json({
          error:
            "A paid Gemini API key is required for Nano Banana 3 layered SVG generation. Add your key in Settings > Secrets to generate new designs, or continue editing the studio template below.",
          code: "API_KEY_MISSING",
        });
        return;
      }

      const body = req.body as {
        prompt?: string;
        occasion?: string;
        palette?: string[];
      };
      const rawPrompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
      if (!rawPrompt || rawPrompt.length > 500) {
        res.status(400).json({
          error: "Please enter a short design description (between 1 and 500 characters).",
        });
        return;
      }

      const occasion =
        typeof body.occasion === "string" && body.occasion.trim()
          ? body.occasion.trim()
          : "Celebration Gift Card";

      const composedPrompt = [
        `Luxury European patisserie flat vector graphic for Mimi K. Bakes (${occasion}).`,
        `Design brief: ${rawPrompt}.`,
        `Use a warm refined palette of warm ivory (#F5EFE5), soft beige (#E5D5C1), latte (#B99A7B), mocha (#76513B), and deep espresso (#382419).`,
        `Organize into distinct clean <g> layers (background frame, botanical or ribbon accents, cupcake/pastry illustration, and editable <text> typography).`,
      ].join(" ");

      const imageBetaAi = createImageBetaClient();
      const interaction = await imageBetaAi.interactions.create({
        model: "gemini-nano-banana-3",
        input: composedPrompt,
        generation_config: {
          image_config: { task: "svg_layering" },
          thinking_level: "medium",
        },
        store: false,
      });

      let svgContent = "";
      let previewDataUrl = "";

      for (const step of interaction.steps ?? []) {
        if (step.type === "model_output") {
          for (const block of step.content ?? []) {
            if (block.type === "image" && block.data) {
              if (block.mime_type === "image/svg+xml") {
                svgContent = Buffer.from(block.data, "base64").toString("utf-8");
              } else if (!previewDataUrl) {
                const mime = block.mime_type || "image/png";
                previewDataUrl = `data:${mime};base64,${block.data}`;
              }
            }
          }
        }
      }

      if (!svgContent) {
        res.status(502).json({
          error: "The layered SVG generator did not return an SVG layer document. Please try again.",
        });
        return;
      }

      res.json({ svg: svgContent, previewDataUrl });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to generate layered SVG design.";
      const lower = message.toLowerCase();
      if (lower.includes("resource_exhausted") || lower.includes("429")) {
        res.status(429).json({
          error:
            "Paid tier quota is required or rate limit reached for Nano Banana 3. Check your key in Settings > Secrets.",
        });
        return;
      }
      if (lower.includes("permission_denied") || lower.includes("api_key_invalid")) {
        res.status(403).json({
          error: "Please verify your paid Gemini API key in Settings > Secrets.",
        });
        return;
      }
      res.status(500).json({ error: message });
    }
  });

  // Neighborhood coffee roastery pairing waitlist endpoints
  app.get("/api/waitlist", (_req, res) => {
    const store = readStore();
    res.json({
      count: store.waitlist.length,
      recentFirstNames: store.waitlist
        .slice(-4)
        .reverse()
        .map((entry) => entry.name.split(" ")[0]),
    });
  });

  app.post("/api/waitlist", (req, res) => {
    const body = req.body as {
      name?: string;
      email?: string;
      roastPreference?: string;
      cupcakePairing?: string;
    };
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const roastPreference =
      typeof body.roastPreference === "string" && body.roastPreference.trim()
        ? body.roastPreference.trim()
        : "Medium Espresso Roast";
    const cupcakePairing =
      typeof body.cupcakePairing === "string" && body.cupcakePairing.trim()
        ? body.cupcakePairing.trim()
        : "Tiramisu";

    if (!name || name.length > 100) {
      res.status(400).json({ error: "Please enter your name." });
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: "Please enter a valid email address." });
      return;
    }

    const store = readStore();
    const existingIndex = store.waitlist.findIndex((item) => item.email === email);
    const entry: WaitlistSignup = {
      id: existingIndex >= 0 ? store.waitlist[existingIndex].id : `wl_${Date.now()}`,
      name,
      email,
      roastPreference,
      cupcakePairing,
      createdAt: new Date().toISOString(),
    };

    if (existingIndex >= 0) {
      store.waitlist[existingIndex] = entry;
    } else {
      store.waitlist.push(entry);
    }
    writeStore(store);

    res.status(201).json({
      message:
        existingIndex >= 0
          ? "Your waitlist preferences have been updated."
          : "You are on the neighborhood roastery waitlist.",
      count: store.waitlist.length,
      signup: {
        name: entry.name,
        roastPreference: entry.roastPreference,
        cupcakePairing: entry.cupcakePairing,
      },
    });
  });

  // Custom order enquiries endpoint
  app.get("/api/enquiries", (_req, res) => {
    const store = readStore();
    res.json({ count: store.enquiries.length });
  });

  app.post("/api/enquiries", (req, res) => {
    const body = req.body as {
      name?: string;
      contact?: string;
      boxOption?: string;
      flavours?: unknown;
      eventDate?: string;
      notes?: string;
    };
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const contact = typeof body.contact === "string" ? body.contact.trim() : "";
    const boxOption = typeof body.boxOption === "string" ? body.boxOption.trim() : "";
    const flavours = Array.isArray(body.flavours)
      ? body.flavours.filter((f): f is string => typeof f === "string").slice(0, 2)
      : [];
    const eventDate = typeof body.eventDate === "string" ? body.eventDate.trim() : "";
    const notes = typeof body.notes === "string" ? body.notes.trim().slice(0, 1000) : "";

    if (!name || !contact || !boxOption) {
      res.status(400).json({
        error: "Please include your name, contact details, and preferred box option.",
      });
      return;
    }

    const store = readStore();
    const reference = `MKB-${1040 + store.enquiries.length + 1}`;
    const enquiry: CustomEnquiry = {
      id: `enq_${Date.now()}`,
      reference,
      name,
      contact,
      boxOption,
      flavours,
      eventDate,
      notes,
      createdAt: new Date().toISOString(),
    };
    store.enquiries.push(enquiry);
    writeStore(store);

    res.status(201).json({
      reference,
      message: `Enquiry ${reference} received. Mimi will confirm availability shortly.`,
    });
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Mimi K. Bakes server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
