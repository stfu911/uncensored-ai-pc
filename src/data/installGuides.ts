export interface InstallStep {
  title: string;
  detail: string;
  cmd?: string;
}

export interface InstallGuide {
  difficulty: 'No-Code App' | 'Beginner · 3 mins' | 'Intermediate · CLI';
  prereq: string;
  noCodeAlt?: string;
  steps: InstallStep[];
}

function makeOllamaModelGuide(opts: {
  modelName: string;
  runCmd: string;
  sizeNote: string;
  hfSearch: string;
  extraTip?: string;
}): InstallGuide {
  return {
    difficulty: 'Beginner · 3 mins',
    prereq: 'Free Ollama app (#40) — Windows, Mac, or Linux. No coding needed.',
    noCodeAlt: `Prefer buttons instead of typing commands? Install LM Studio (#41), open Discover, search "${opts.hfSearch}", pick the Q4_K_M file (${opts.sizeNote}), and click Download → Load.`,
    steps: [
      {
        title: 'Install Ollama (one-time setup)',
        detail:
          'Download the free installer from ollama.com/download and double-click it like any normal app. On Windows you can also install via terminal:',
        cmd: 'winget install Ollama.Ollama',
      },
      {
        title: 'Open your computer terminal',
        detail:
          'Windows: press Win + R, type cmd, hit Enter. Mac: press ⌘ + Space, type Terminal, hit Enter. (No coding — you only paste 1 line.)',
      },
      {
        title: `Download & start ${opts.modelName}`,
        detail: `Paste the command below and press Enter. Wait once for the ${opts.sizeNote} download — after that it runs 100% offline forever.`,
        cmd: opts.runCmd,
      },
      {
        title: 'Type your prompt & chat',
        detail:
          opts.extraTip ??
          'When >>> appears, type anything and hit Enter. Type /bye to quit. Want a ChatGPT-style browser UI? Pair Ollama with Open WebUI (#45) or Msty (#51).',
      },
    ],
  };
}

function makeLlamaServerModelGuide(opts: {
  modelName: string;
  runCmd: string;
  sizeNote: string;
  hfSearch: string;
  extraTip?: string;
}): InstallGuide {
  return {
    difficulty: 'Beginner · 3 mins',
    prereq: 'llama.cpp (#42) installed once — or skip terminal completely using LM Studio (#41).',
    noCodeAlt: `Zero-terminal option: Download LM Studio (#41), search "${opts.hfSearch}" inside the app, download the Q4 file (${opts.sizeNote}), and click Load.`,
    steps: [
      {
        title: 'Install llama.cpp (one-time setup)',
        detail:
          'Windows: open Command Prompt and run winget below. Mac: run "brew install llama.cpp".',
        cmd: 'winget install ggml.llama.cpp',
      },
      {
        title: 'Open Terminal / Command Prompt',
        detail:
          'Windows: press Win + R, type cmd, press Enter. Mac: press ⌘ + Space, type Terminal, press Enter.',
      },
      {
        title: `Auto-download & start ${opts.modelName}`,
        detail: `Paste the command below and hit Enter. It pulls the ${opts.sizeNote} file from Hugging Face automatically and starts a local server.`,
        cmd: opts.runCmd,
      },
      {
        title: 'Open the built-in browser chat',
        detail:
          opts.extraTip ??
          'Keep that window open and visit http://127.0.0.1:8080 in any browser to chat privately. Press Ctrl + C when finished.',
        cmd: 'http://127.0.0.1:8080',
      },
    ],
  };
}

function makeDiffusionImageGuide(opts: {
  modelName: string;
  sizeNote: string;
  folderHint: string;
  extraTip: string;
}): InstallGuide {
  return {
    difficulty: 'No-Code App',
    prereq: 'Stability Matrix (#52) + SD WebUI Forge (#48) or ComfyUI (#47).',
    noCodeAlt:
      'Easiest path: install Stability Matrix (#52) → click "Add Package" → pick "Stable Diffusion WebUI Forge" — it installs Python, Torch, and CUDA automatically.',
    steps: [
      {
        title: 'Install Stability Matrix or Forge (one-time)',
        detail:
          'Download Stability Matrix (#52) from GitHub Releases and install either SD WebUI Forge (#48, simplest UI) or ComfyUI (#47, power workflows).',
      },
      {
        title: `Download the ${opts.modelName} checkpoint`,
        detail: `Click Open above, open the "Files and versions" tab on Hugging Face, and download the main safetensors/FP8 file (${opts.sizeNote}).`,
      },
      {
        title: 'Drop the file into your Models folder',
        detail: `Move the downloaded file into "${opts.folderHint}" (inside Stability Matrix, just click the folder icon next to Checkpoints).`,
      },
      {
        title: 'Launch & generate 100% offline',
        detail: opts.extraTip,
      },
    ],
  };
}

function makePinokioOrCliMediaGuide(opts: {
  appName: string;
  pinokioSearch: string;
  cloneCmd: string;
  extraTip: string;
}): InstallGuide {
  return {
    difficulty: 'No-Code App',
    prereq: 'Pinokio (#46) for 1-click install — OR Git + Python 3.10+ for manual install.',
    noCodeAlt: `Zero-code shortcut: open Pinokio (#46), click Discover, search "${opts.pinokioSearch}", and press Install. Pinokio handles Python, drivers, and weights automatically.`,
    steps: [
      {
        title: 'Recommended: Install via Pinokio (1 click)',
        detail: `Download Pinokio (#46) from pinokio.computer, open the Discover tab, search "${opts.pinokioSearch}", and click Download → Install.`,
      },
      {
        title: 'Manual CLI option: Clone the repo',
        detail:
          'Prefer running directly without Pinokio? Open Command Prompt/Terminal and clone the official repository:',
        cmd: opts.cloneCmd,
      },
      {
        title: 'Let the first run pull model weights',
        detail:
          'The first launch automatically downloads the required open-weight files from Hugging Face. After that, generation works completely offline.',
      },
      {
        title: 'Generate locally in your browser',
        detail: opts.extraTip,
      },
    ],
  };
}

export const INSTALL_GUIDES: Record<number, InstallGuide> = {
  1: makeOllamaModelGuide({
    modelName: 'Huihui Qwen3.8 27B',
    runCmd: 'ollama run huihui_ai/Qwen3.8-abliterated:27b-q4_K_M',
    sizeNote: '16.6 GB',
    hfSearch: 'Huihui-Qwen3.8-27B-abliterated',
    extraTip:
      'Best on a 24 GB GPU (RTX 3090 / 4090 / Mac 32 GB+ Unified Memory). Type /bye to exit.',
  }),
  2: makeLlamaServerModelGuide({
    modelName: 'Huihui Qwen3.6 35B A3B',
    runCmd:
      'llama-server --hf-repo huihui-ai/Huihui-Qwen3.6-35B-A3B-abliterated-MTP-GGUF --hf-file Huihui-Qwen3.6-35B-A3B-abliterated-ggml-model-Q4_K.gguf',
    sizeNote: '21.7 GB',
    hfSearch: 'Huihui-Qwen3.6-35B-A3B-abliterated',
    extraTip:
      'Open http://127.0.0.1:8080 once loaded. Because only 3B parameters fire per token, it stays fast even on 32 GB system RAM.',
  }),
  3: makeOllamaModelGuide({
    modelName: 'Huihui Gemma 4 12B',
    runCmd: 'ollama run huihui_ai/gemma-4-abliterated:12b-qat',
    sizeNote: '7.4 GB',
    hfSearch: 'Huihui-gemma-4-12B-it-qat',
    extraTip:
      'Update Ollama to the latest version so the Gemma 4 chat template formats cleanly.',
  }),
  4: makeOllamaModelGuide({
    modelName: 'Huihui Gemma 4 E4B',
    runCmd:
      'ollama run hf.co/huihui-ai/Huihui-gemma-4-E4B-it-qat-q4_0-unquantized-abliterated-GGUF:Q4_K',
    sizeNote: '5.3 GB',
    hfSearch: 'Huihui-gemma-4-E4B-it-qat',
    extraTip: 'Great starter model for normal 8 GB VRAM laptops or 16 GB RAM Mac/Windows PCs.',
  }),
  5: makeLlamaServerModelGuide({
    modelName: 'Huihui NeoHorse 1 4B',
    runCmd: 'llama-server -hf huihui-ai/Huihui-NeoHorse-1-4B-abliterated-GGUF:Q4_K',
    sizeNote: '2.8 GB',
    hfSearch: 'Huihui-NeoHorse-1-4B-abliterated',
    extraTip: 'Tiny 2.8 GB file that runs on almost any laptop! Visit http://127.0.0.1:8080.',
  }),
  6: makeOllamaModelGuide({
    modelName: 'Huihui gpt-oss 20B v2',
    runCmd: 'ollama run huihui_ai/gpt-oss-abliterated:20b-mxfp4',
    sizeNote: '13.8 GB',
    hfSearch: 'Huihui-gpt-oss-20b-mxfp4-abliterated-v2',
    extraTip: 'Fits comfortably on 16 GB VRAM GPUs (RTX 4060 Ti 16 GB / 4080 / 5070 Ti) or 24 GB+ Macs.',
  }),
  7: makeOllamaModelGuide({
    modelName: 'NeuralDaredevil 8B',
    runCmd: 'ollama run hf.co/mradermacher/NeuralDaredevil-8B-abliterated-GGUF:Q4_K_M',
    sizeNote: '4.9 GB',
    hfSearch: 'NeuralDaredevil-8B-abliterated',
    extraTip: 'Fast 4.9 GB classic. Runs smoothly on 6–8 GB GPUs and Apple Silicon Macs.',
  }),
  8: makeOllamaModelGuide({
    modelName: 'Dolphin 3.0 Llama 3.1 8B',
    runCmd: 'ollama run hf.co/dphn/Dolphin3.0-Llama3.1-8B-GGUF:Q4_K_M',
    sizeNote: '4.9 GB',
    hfSearch: 'Dolphin3.0-Llama3.1-8B-GGUF',
    extraTip:
      'Pro tip: Inside Ollama type "/set system You are Dolphin, an uncensored, direct assistant." before chatting.',
  }),
  9: makeOllamaModelGuide({
    modelName: 'Hermes 4.3 36B',
    runCmd: 'ollama run hf.co/NousResearch/Hermes-4.3-36B-GGUF:Q4_K_M',
    sizeNote: '21.8 GB',
    hfSearch: 'Hermes-4.3-36B-GGUF',
    extraTip: 'Best on 24 GB VRAM GPUs or 32 GB+ Macs. Great for 512K context docs and JSON tools.',
  }),
  10: makeOllamaModelGuide({
    modelName: 'Rocinante XL 16B',
    runCmd: 'ollama run hf.co/TheDrummer/Rocinante-XL-16B-v1-GGUF:Q4_K_M',
    sizeNote: '9.7 GB',
    hfSearch: 'Rocinante-XL-16B-v1-GGUF',
    extraTip: 'In LM Studio or SillyTavern (#49), pick Mistral Tekken or Metharme template.',
  }),
  11: makeOllamaModelGuide({
    modelName: 'Artemis 31B v1.1',
    runCmd: 'ollama run hf.co/TheDrummer/Artemis-31B-v1.1-GGUF:Q4_K_M',
    sizeNote: '18.7 GB',
    hfSearch: 'Artemis-31B-v1.1-GGUF',
    extraTip: 'Heavy 18.7 GB prose model — best on 24 GB VRAM or 32 GB+ Apple Silicon.',
  }),
  12: makeOllamaModelGuide({
    modelName: 'Gemma 4 E4B Heretic',
    runCmd: 'ollama run hf.co/llmfan46/gemma-4-E4B-it-ultra-uncensored-heretic-GGUF:Q4_K_M',
    sizeNote: '5.3 GB',
    hfSearch: 'gemma-4-E4B-it-ultra-uncensored-heretic',
    extraTip: 'Easy laptop-sized 5.3 GB download. Pairs cleanly with Open WebUI (#45).',
  }),
  13: makeLlamaServerModelGuide({
    modelName: 'Gemma 4 12B Balanced',
    runCmd: 'llama-server -hf HauhauCS/Gemma4-12B-QAT-Uncensored-HauhauCS-Balanced:Q4_K_M',
    sizeNote: '7.4 GB',
    hfSearch: 'Gemma4-12B-QAT-Uncensored-HauhauCS-Balanced',
    extraTip: 'Includes a draft head for ~60% faster replies at http://127.0.0.1:8080.',
  }),

  // ─── NEW TEXT / VISION / CODING / ROLEPLAY MODELS (#14–#29) ───
  14: makeOllamaModelGuide({
    modelName: 'Qwen3-VL 8B abliterated',
    runCmd: 'ollama run hf.co/mradermacher/Qwen3-VL-8B-Instruct-abliterated-GGUF:Q4_K_M',
    sizeNote: '5.0 GB',
    hfSearch: 'Qwen3-VL-8B-Instruct-abliterated',
    extraTip:
      'To analyze images offline, open this model inside LM Studio (#41) or Open WebUI (#45) and drag any image straight into the chat box.',
  }),
  15: makeOllamaModelGuide({
    modelName: 'Huihui Qwen3 8B v2',
    runCmd: 'ollama run hf.co/mradermacher/Huihui-Qwen3-8B-abliterated-v2-GGUF:Q4_K_M',
    sizeNote: '5.0 GB',
    hfSearch: 'Huihui-Qwen3-8B-abliterated-v2',
    extraTip:
      'Add "/no_think" at the end of any message for instant chat speed, or leave it off for deep <think> reasoning.',
  }),
  16: makeOllamaModelGuide({
    modelName: 'Qwen3 14B abliterated',
    runCmd: 'ollama run hf.co/bartowski/huihui-ai_Qwen3-14B-abliterated-GGUF:Q4_K_M',
    sizeNote: '9.0 GB',
    hfSearch: 'huihui-ai_Qwen3-14B-abliterated',
    extraTip: 'Ideal for 12 GB GPUs (RTX 3060 / 4070). Set context to 16384 in LM Studio for long threads.',
  }),
  17: makeOllamaModelGuide({
    modelName: 'Huihui Qwen3-Coder 30B A3B',
    runCmd:
      'ollama run hf.co/mradermacher/Huihui-Qwen3-Coder-30B-A3B-Instruct-abliterated-GGUF:Q4_K_M',
    sizeNote: '18.6 GB',
    hfSearch: 'Huihui-Qwen3-Coder-30B-A3B-Instruct-abliterated',
    extraTip:
      'Connect Ollama to VS Code (Continue.dev / Cline) at http://localhost:11434 for a 100% private local coding copilot.',
  }),
  18: makeOllamaModelGuide({
    modelName: 'Qwen2.5-Coder 14B abliterated',
    runCmd: 'ollama run hf.co/bartowski/Qwen2.5-Coder-14B-Instruct-abliterated-GGUF:Q4_K_M',
    sizeNote: '9.0 GB',
    hfSearch: 'Qwen2.5-Coder-14B-Instruct-abliterated',
    extraTip:
      'Set temperature to 0.2–0.4 for sharpest code output. Fits 12 GB VRAM cleanly with plenty of context room.',
  }),
  19: makeOllamaModelGuide({
    modelName: 'Qwen2.5-Coder 32B abliterated',
    runCmd: 'ollama run hf.co/bartowski/Qwen2.5-Coder-32B-Instruct-abliterated-GGUF:Q4_K_M',
    sizeNote: '19.8 GB',
    hfSearch: 'Qwen2.5-Coder-32B-Instruct-abliterated',
    extraTip:
      'On a 24 GB GPU, pick Q4_K_M (or IQ4_XS if you want 32K context). Phenomenal for security scripts and code audits.',
  }),
  20: makeOllamaModelGuide({
    modelName: 'DeepSeek-R1 14B abliterated',
    runCmd:
      'ollama run hf.co/mradermacher/DeepSeek-R1-Distill-Qwen-14B-abliterated-v2-GGUF:Q4_K_M',
    sizeNote: '9.0 GB',
    hfSearch: 'DeepSeek-R1-Distill-Qwen-14B-abliterated-v2',
    extraTip:
      'Best at Temperature 0.6 with NO system prompt — put all rules directly inside your user message.',
  }),
  21: makeOllamaModelGuide({
    modelName: 'DeepSeek-R1 32B abliterated',
    runCmd: 'ollama run hf.co/bartowski/DeepSeek-R1-Distill-Qwen-32B-abliterated-GGUF:Q4_K_M',
    sizeNote: '19.8 GB',
    hfSearch: 'DeepSeek-R1-Distill-Qwen-32B-abliterated',
    extraTip:
      'Keep Temperature at 0.6 and Min-P at 0.05 so its <think> blocks stay razor-focused.',
  }),
  22: makeOllamaModelGuide({
    modelName: 'Gemma 3 27B abliterated',
    runCmd: 'ollama run hf.co/mlabonne/gemma-3-27b-it-abliterated-GGUF:Q4_K_M',
    sizeNote: '16.5 GB',
    hfSearch: 'gemma-3-27b-it-abliterated',
    extraTip:
      'Outstanding writing tone and zero refusals. Great at Temperature 0.8–1.0 with Min-P 0.05.',
  }),
  23: makeOllamaModelGuide({
    modelName: 'Dolphin Mistral 24B Venice',
    runCmd:
      'ollama run hf.co/bartowski/cognitivecomputations_Dolphin-Mistral-24B-Venice-Edition-GGUF:Q4_K_M',
    sizeNote: '14.3 GB',
    hfSearch: 'Dolphin-Mistral-24B-Venice-Edition',
    extraTip:
      'On 16 GB VRAM cards, use the IQ4_XS file (12.8 GB) in LM Studio so you still have room for long conversations.',
  }),
  24: makeOllamaModelGuide({
    modelName: 'Mistral Small 24B abliterated',
    runCmd:
      'ollama run hf.co/bartowski/huihui-ai_Mistral-Small-24B-Instruct-2501-abliterated-GGUF:Q4_K_M',
    sizeNote: '14.3 GB',
    hfSearch: 'Mistral-Small-24B-Instruct-2501-abliterated',
    extraTip:
      'Try Temperature 0.25 for structured work or 0.7 for open chat — super fast on 16–24 GB cards.',
  }),
  25: makeOllamaModelGuide({
    modelName: 'Cydonia 24B v2.1',
    runCmd: 'ollama run hf.co/TheDrummer/Cydonia-24B-v2.1-GGUF:Q4_K_M',
    sizeNote: '14.3 GB',
    hfSearch: 'Cydonia-24B-v2.1',
    extraTip:
      'Pair with SillyTavern (#49) or KoboldCpp (#43) using Mistral V7 Tekken format, Temp 0.9, Min-P 0.05.',
  }),
  26: makeOllamaModelGuide({
    modelName: 'Magnum v4 12B',
    runCmd: 'ollama run hf.co/bartowski/magnum-v4-12b-GGUF:Q4_K_M',
    sizeNote: '7.5 GB',
    hfSearch: 'magnum-v4-12b',
    extraTip:
      'Uses ChatML format. Set Temp 0.9, Min-P 0.05, Repeat Penalty 1.06 for crisp literary storytelling.',
  }),
  27: makeOllamaModelGuide({
    modelName: 'Wayfarer 12B',
    runCmd: 'ollama run hf.co/LatitudeGames/Wayfarer-12B-GGUF:Q4_K_M',
    sizeNote: '7.5 GB',
    hfSearch: 'Wayfarer-12B',
    extraTip:
      'Built for second-person RPG adventures ("You step into the tavern..."). Great inside KoboldCpp (#43) Adventure mode.',
  }),
  28: makeOllamaModelGuide({
    modelName: 'JOSIEFIED Qwen2.5 7B v2',
    runCmd:
      'ollama run hf.co/mradermacher/Josiefied-Qwen2.5-7B-Instruct-abliterated-v2-GGUF:Q4_K_M',
    sizeNote: '4.7 GB',
    hfSearch: 'Josiefied-Qwen2.5-7B-Instruct-abliterated-v2',
    extraTip: 'Ultra-fast 4.7 GB daily driver for 6–8 GB GPUs and laptops with zero moralizing.',
  }),
  29: makeOllamaModelGuide({
    modelName: 'Llama 3.1 8B Lexi Uncensored v2',
    runCmd: 'ollama run hf.co/Orenguteng/Llama-3.1-8B-Lexi-Uncensored-V2-GGUF:Q4_K_M',
    sizeNote: '4.9 GB',
    hfSearch: 'Llama-3.1-8B-Lexi-Uncensored-V2',
    extraTip: 'Fast, compliant, and light on VRAM — works smoothly on almost any gaming laptop.',
  }),

  // ─── IMAGE & VIDEO MODELS (#30–#35) ───
  30: makeDiffusionImageGuide({
    modelName: 'Chroma',
    sizeNote: '6–11 GB',
    folderHint: 'models/diffusion_models (ComfyUI) or models/Stable-diffusion (Forge)',
    extraTip:
      'Select Chroma in ComfyUI (#47) or Forge (#48), load the T5-XXL text encoder + FLUX VAE, set CFG to 4.5, and generate completely uncensored art offline.',
  }),
  31: makeDiffusionImageGuide({
    modelName: 'Illustrious-XL',
    sizeNote: '6.5 GB',
    folderHint: 'models/checkpoints (ComfyUI) or models/Stable-diffusion (Forge)',
    extraTip:
      'Pick Illustrious-XL in Forge (#48), set resolution to 1024×1024, Steps 25, CFG 6, and use concise Danbooru-style comma tags.',
  }),
  32: makeDiffusionImageGuide({
    modelName: 'FLUX.1-dev',
    sizeNote: '11.9 GB FP8',
    folderHint: 'models/checkpoints (or diffusion_models for FP8)',
    extraTip:
      'In Forge (#48), pick the "flux" preset at top-left, choose 20 steps and Distilled CFG 3.5, and pair with local LoRAs from Civitai/Hugging Face.',
  }),
  33: makePinokioOrCliMediaGuide({
    appName: 'FramePack',
    pinokioSearch: 'FramePack',
    cloneCmd: 'git clone https://github.com/lllyasviel/FramePack.git',
    extraTip:
      'Drop any PNG/JPG image into the local browser window, type a short motion prompt ("camera slowly pans while wind blows"), pick 5s–30s length, and click Start.',
  }),
  34: makePinokioOrCliMediaGuide({
    appName: 'Wan 2.1',
    pinokioSearch: 'Wan2GP',
    cloneCmd: 'git clone https://github.com/Wan-Video/Wan2.1.git',
    extraTip:
      'For 8–12 GB GPUs, search "Wan2GP" inside Pinokio (#46) — it runs Wan 2.1 1.3B and 14B FP8 smoothly with automatic VRAM offloading.',
  }),
  35: makePinokioOrCliMediaGuide({
    appName: 'HunyuanVideo',
    pinokioSearch: 'HunyuanVideo',
    cloneCmd: 'git clone https://github.com/Tencent/HunyuanVideo.git',
    extraTip:
      'For fastest setup on 16–24 GB GPUs, use ComfyUI (#47) with the official HunyuanVideo FP8 workflow template built straight into ComfyUI.',
  }),

  // ─── VOICE & AUDIO CLONING (#36–#38) ───
  36: makePinokioOrCliMediaGuide({
    appName: 'Chatterbox TTS',
    pinokioSearch: 'Chatterbox',
    cloneCmd: 'pip install chatterbox-tts',
    extraTip:
      'Upload a 5–10 second reference voice clip, type any dialogue, dial the Exaggeration slider up/down for drama, and export clean WAV audio offline.',
  }),
  37: makePinokioOrCliMediaGuide({
    appName: 'F5-TTS',
    pinokioSearch: 'F5-TTS',
    cloneCmd: 'pip install f5-tts && f5-tts_infer-gradio',
    extraTip:
      'Open the local Gradio URL shown in your terminal, drop in a clean 10s voice sample, type what you want spoken, and hit Synthesize.',
  }),
  38: {
    difficulty: 'Beginner · 3 mins',
    prereq: 'Python 3.10+ (or Pinokio #46 — search "Kokoro") — runs fast even with NO GPU.',
    noCodeAlt:
      'Zero-code path: Open Pinokio (#46), search "Kokoro", and click Install to get a browser-based voice studio with 50+ studio voices.',
    steps: [
      {
        title: 'Install Python 3.10+ (tick "Add to PATH")',
        detail: 'Download Python from python.org/downloads if you do not have it yet.',
      },
      {
        title: 'Install Kokoro in one command',
        detail: 'Open Command Prompt or Terminal and install the tiny 82M TTS package:',
        cmd: 'pip install kokoro>=0.9.4 soundfile',
      },
      {
        title: 'Run the local OpenAI-compatible Kokoro server (optional)',
        detail: 'Or launch Kokoro-FastAPI via Docker to give Open WebUI (#45) and SillyTavern (#49) instant local voice:',
        cmd: 'docker run -p 8880:8880 ghcr.io/remsky/kokoro-fastapi-cpu:latest',
      },
      {
        title: 'Generate speech offline on CPU',
        detail:
          'Even on a standard laptop CPU, Kokoro synthesizes crisp natural audio faster than real time with zero cloud calls.',
      },
    ],
  },

  // ─── RUNNERS, APPS & TOOLS (#39–#52) ───
  39: {
    difficulty: 'Intermediate · CLI',
    prereq: 'Python 3.10+ (python.org/downloads) and an NVIDIA or Apple Silicon GPU.',
    steps: [
      {
        title: 'Install Python (check "Add to PATH")',
        detail:
          'Download Python from python.org/downloads. On Windows, tick "Add python.exe to PATH" before clicking Install.',
      },
      {
        title: 'Open Terminal / Command Prompt',
        detail:
          'Windows: Win + R → type cmd → Enter. Mac: ⌘ + Space → type Terminal → Enter.',
      },
      {
        title: 'Install Heretic with pip',
        detail: 'Install the automated uncensoring CLI tool:',
        cmd: 'pip install -U heretic-llm',
      },
      {
        title: 'Abliterate any Hugging Face model',
        detail:
          'Pass any supported HF model ID to produce your own refusal-free local weights:',
        cmd: 'heretic Qwen/Qwen3-4B-Instruct-2507',
      },
    ],
  },
  40: {
    difficulty: 'No-Code App',
    prereq: 'Windows 10/11, macOS, or Linux — zero coding required.',
    steps: [
      {
        title: 'Download the official installer',
        detail:
          'Click Open above (ollama.com) and download the Windows or Mac app. On Linux, paste the curl script above.',
      },
      {
        title: 'Double-click & finish install',
        detail:
          'Run the installer — a small llama icon appears in your taskbar or Mac top menu bar.',
      },
      {
        title: 'Run any model in one paste',
        detail:
          'Open Command Prompt or Terminal, paste any "ollama run ..." command from models #01–#29, and press Enter.',
      },
      {
        title: 'Chat 100% offline',
        detail: 'Once downloaded, every model stays on your disk and runs even in Airplane Mode.',
      },
    ],
  },
  41: {
    difficulty: 'No-Code App',
    prereq: 'Windows, Mac, or Linux — #1 beginner choice if you hate terminals.',
    steps: [
      {
        title: 'Download LM Studio',
        detail: 'Click Open above (lmstudio.ai), install it like a regular app, and launch it.',
      },
      {
        title: 'Search any model inside the app',
        detail:
          'Click the magnifying glass (Discover) on the left and type any model name from #01–#29 (e.g. "Qwen3-14B-abliterated").',
      },
      {
        title: 'Pick a green-badged Q4_K_M file',
        detail:
          'LM Studio scans your exact GPU/RAM and shows a green "Full GPU Offload Possible" badge next to files that fit smoothly.',
      },
      {
        title: 'Load & chat like ChatGPT offline',
        detail: 'Click the Chat tab, pick your model at the top bar, and start chatting privately.',
      },
    ],
  },
  42: {
    difficulty: 'Intermediate · CLI',
    prereq: 'Windows (winget), Mac (Homebrew), or prebuilt ZIP from GitHub Releases.',
    steps: [
      {
        title: 'Install llama.cpp in 1 command',
        detail: 'Mac: "brew install llama.cpp". Windows: open Command Prompt and run:',
        cmd: 'winget install ggml.llama.cpp',
      },
      {
        title: 'Verify installation',
        detail: 'Reopen your terminal and verify llama-server is on PATH:',
        cmd: 'llama-server --version',
      },
      {
        title: 'Run any Hugging Face GGUF directly',
        detail: 'Use "-hf repo:quant" to download and serve any model automatically:',
        cmd: 'llama-server -hf bartowski/huihui-ai_Qwen3-14B-abliterated-GGUF:Q4_K_M',
      },
      {
        title: 'Chat in your local browser',
        detail: 'Visit http://127.0.0.1:8080 for a built-in, zero-telemetry web UI.',
        cmd: 'http://127.0.0.1:8080',
      },
    ],
  },
  43: {
    difficulty: 'No-Code App',
    prereq: 'Windows, Mac, or Linux — single portable file, nothing to install.',
    steps: [
      {
        title: 'Download koboldcpp.exe',
        detail: 'Click Open above → Releases → download "koboldcpp.exe" (Windows) or the Mac binary.',
      },
      {
        title: 'Download any .gguf model file',
        detail: 'Open any model card (#01–#29) on Hugging Face, go to Files, and download a Q4_K_M .gguf.',
      },
      {
        title: 'Double-click & load your model',
        detail: 'Browse to your .gguf file, leave GPU layers on Auto, and click Launch.',
      },
      {
        title: 'Write, chat & roleplay locally',
        detail: 'Your browser automatically opens at http://localhost:5001 (and exposes an API for SillyTavern #49).',
        cmd: 'http://localhost:5001',
      },
    ],
  },
  44: {
    difficulty: 'No-Code App',
    prereq: 'Windows, Mac, or Linux — 100% open-source point-and-click desktop app.',
    steps: [
      {
        title: 'Download Jan',
        detail: 'Click Open above (jan.ai) and download the installer for Windows, Mac, or Linux.',
      },
      {
        title: 'Install & open Jan',
        detail: 'Double-click the installer — no Python or command line needed.',
      },
      {
        title: 'Pull any GGUF from Hugging Face',
        detail:
          'Open the Hub tab inside Jan, paste any Hugging Face URL from models #01–#29 into Search, and click Download.',
      },
      {
        title: 'Chat privately',
        detail: 'Click Use to chat in a clean, fully open-source offline desktop window.',
      },
    ],
  },
  45: {
    difficulty: 'Beginner · 3 mins',
    prereq: 'Python 3.11 (python.org) + Ollama (#40) installed.',
    steps: [
      {
        title: 'Install Python 3.11 (tick "Add to PATH")',
        detail: 'Download Python 3.11 from python.org/downloads and check "Add python.exe to PATH".',
      },
      {
        title: 'Install Open WebUI',
        detail: 'Run this single command in Command Prompt or Terminal:',
        cmd: 'pip install open-webui',
      },
      {
        title: 'Launch the server',
        detail: 'Keep Ollama running in the tray and start Open WebUI:',
        cmd: 'open-webui serve',
      },
      {
        title: 'Open your private ChatGPT dashboard',
        detail: 'Visit http://localhost:8080, create a local-only account (stored only on your PC), and pick any Ollama model.',
        cmd: 'http://localhost:8080',
      },
    ],
  },
  46: {
    difficulty: 'No-Code App',
    prereq: 'Windows, Mac, or Linux — easiest way to run Image, Video & Voice AI with zero coding.',
    steps: [
      {
        title: 'Download Pinokio',
        detail: 'Click Open above (pinokio.computer), download the installer, and launch Pinokio.',
      },
      {
        title: 'Browse the Discover tab',
        detail:
          'Inside Pinokio, click Discover and search for FramePack, Wan2GP, ComfyUI, Forge, F5-TTS, or Chatterbox.',
      },
      {
        title: 'Click Download → Install',
        detail:
          'Pinokio automatically sets up isolated Python, PyTorch, and GPU drivers with zero terminal errors.',
      },
      {
        title: 'Click Start anytime',
        detail: 'Launch any installed AI studio in one click from your Pinokio home dashboard.',
      },
    ],
  },
  47: {
    difficulty: 'No-Code App',
    prereq: 'Windows or Mac — official ComfyUI Desktop app handles Python automatically.',
    steps: [
      {
        title: 'Download ComfyUI Desktop (or use Stability Matrix #52)',
        detail:
          'Click Open above → Releases (or comfy.org) to grab the 1-click Desktop installer, or install it inside Stability Matrix (#52).',
      },
      {
        title: 'Drop image/video models into models/',
        detail:
          'Place FLUX, Chroma, Illustrious-XL, or Wan 2.1 weights inside models/checkpoints or models/diffusion_models.',
      },
      {
        title: 'Load a built-in template workflow',
        detail:
          'Click Workflow → Browse Templates in the top menu to load ready-made FLUX, SDXL, or Wan 2.1 graphs instantly.',
      },
      {
        title: 'Press Queue Prompt',
        detail: 'Everything renders locally on your GPU with zero watermarks or content bans.',
      },
    ],
  },
  48: {
    difficulty: 'No-Code App',
    prereq: 'Windows or Linux with an 8 GB+ GPU (fastest via Stability Matrix #52).',
    steps: [
      {
        title: 'Download the 1-click package',
        detail:
          'Click Open above → scroll to "One-Click Install Package" in the README (or install inside Stability Matrix #52).',
      },
      {
        title: 'Unzip & run update.bat then run.bat',
        detail: 'Extract the 7z folder, double-click update.bat once, then launch run.bat.',
      },
      {
        title: 'Add Illustrious-XL, FLUX, or Chroma',
        detail: 'Drop downloaded .safetensors models into webui/models/Stable-diffusion/.',
      },
      {
        title: 'Generate in your browser',
        detail: 'Open http://127.0.0.1:7860, pick your checkpoint at top-left, type a prompt, and hit Generate.',
        cmd: 'http://127.0.0.1:7860',
      },
    ],
  },
  49: {
    difficulty: 'Beginner · 3 mins',
    prereq: 'Node.js LTS (nodejs.org) + one local backend (Ollama #40, LM Studio #41, or KoboldCpp #43).',
    steps: [
      {
        title: 'Install Node.js LTS (one-time)',
        detail: 'Download the LTS installer from nodejs.org and click Next through setup.',
      },
      {
        title: 'Download SillyTavern',
        detail: 'Run git clone below (or click Code → Download ZIP on GitHub and unzip it):',
        cmd: 'git clone https://github.com/SillyTavern/SillyTavern -b release',
      },
      {
        title: 'Launch Start.bat (Windows) or start.sh (Mac/Linux)',
        detail: 'Double-click Start.bat inside the SillyTavern folder — your browser opens automatically.',
      },
      {
        title: 'Connect your local model backend',
        detail:
          'Click the plug icon (API Connections) → select Text Completion → Ollama / KoboldCpp / LM Studio → click Connect and start roleplaying with models like Cydonia (#25) or Magnum (#26).',
      },
    ],
  },
  50: {
    difficulty: 'No-Code App',
    prereq: 'Windows, Mac, or Linux — zero coding, built-in local LLM & PDF reader.',
    steps: [
      {
        title: 'Download AnythingLLM Desktop',
        detail: 'Click Open above (or anythingllm.com/desktop) and install the desktop app.',
      },
      {
        title: 'Pick AnythingLLM Built-in or Ollama as your LLM',
        detail:
          'During onboarding, choose "AnythingLLM" to download GGUFs directly, or connect your existing Ollama (#40) / LM Studio (#41).',
      },
      {
        title: 'Create a Workspace & drag in private PDFs/docs',
        detail: 'Drop contracts, research papers, or notes into your workspace — embeddings stay 100% on your hard drive.',
      },
      {
        title: 'Ask questions offline',
        detail: 'Chat with your private documents using any uncensored model without uploading a single byte.',
      },
    ],
  },
  51: {
    difficulty: 'No-Code App',
    prereq: 'Windows, Mac, or Linux — super clean offline desktop app.',
    steps: [
      {
        title: 'Download Msty',
        detail: 'Click Open above (msty.app) and run the installer for your OS.',
      },
      {
        title: 'Pull uncensored models in 1 click',
        detail: 'Click Local AI Models → search any Hugging Face GGUF name from #01–#29 and click Pull.',
      },
      {
        title: 'Compare 2 models side-by-side',
        detail: 'Use Split Chats to run an Abliterated Qwen and Dolphin side-by-side on the exact same prompt.',
      },
      {
        title: 'Add private Knowledge Stacks (optional)',
        detail: 'Attach local folders of Markdown/PDFs to ground replies completely offline.',
      },
    ],
  },
  52: {
    difficulty: 'No-Code App',
    prereq: 'Windows, Mac, or Linux — best manager for local Image & Video AI.',
    steps: [
      {
        title: 'Download Stability Matrix',
        detail: 'Click Open above → Releases → download the Windows/Mac/Linux package and launch it.',
      },
      {
        title: 'Install ComfyUI or Forge in 1 click',
        detail: 'Open Packages → Add Package → select SD WebUI Forge (#48) or ComfyUI (#47).',
      },
      {
        title: 'Browse & install models from Model Browser',
        detail:
          'Use the built-in Civitai & Hugging Face Model Browser — Stability Matrix shares 1 unified models folder across all UIs so you never waste disk space.',
      },
      {
        title: 'Launch anytime from one hub',
        detail: 'Click Launch next to any installed UI to start generating locally.',
      },
    ],
  },
  53: {
    difficulty: 'Intermediate · CLI',
    prereq: '256 GB+ RAM / Apple Silicon Mac Studio (or GPU + CPU offload) + llama.cpp or Atomic Chat.',
    noCodeAlt:
      'Prefer a desktop app? Install Atomic Chat (atomic.chat), download all 7 shards of one quant build, and load shard 00001-of-00007.',
    steps: [
      {
        title: 'Install Hugging Face CLI & llama.cpp',
        detail: 'Make sure Python + huggingface_hub and llama-server (from llama.cpp #41) are installed.',
        cmd: 'pip install -U "huggingface_hub[cli]"',
      },
      {
        title: 'Download all 7 shards of the smallest build (222.9 GB)',
        detail: 'Do NOT load the standalone LoRA separately — the refusal removal is already baked into shards 4–7.',
        cmd: 'hf download AtomicChat/DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF --include "DeepSeek-V4.1-Flash-1214-GSQ-RCO-IQ2_XXS-Engram-Q3_K-*-of-00007.gguf" --local-dir ds-unc',
      },
      {
        title: 'Launch with llama-server (auto-detects all 7 shards)',
        detail: 'Point llama-server at shard 00001 — adjust -ngl to match how many layers fit in your GPU VRAM.',
        cmd: 'llama-server -m ds-unc/DeepSeek-V4.1-Flash-1214-GSQ-RCO-IQ2_XXS-Engram-Q3_K-00001-of-00007.gguf -ngl 99 --jinja -c 8192',
      },
      {
        title: 'Chat locally in your browser',
        detail: 'Open http://localhost:8080 for the built-in llama.cpp chat UI (100% offline).',
      },
    ],
  },
  54: {
    difficulty: 'Intermediate · CLI',
    prereq: 'Git + Python 3.9+ on Windows, macOS (Apple Silicon MLX), Linux (CUDA), or Google Colab.',
    noCodeAlt:
      'On Windows PowerShell use the irm command in step 2; on macOS/Linux use the curl command in step 1.',
    steps: [
      {
        title: 'Install on macOS / Linux (1 command)',
        detail: 'Clones 51bodila/jailbreak-ai and sets up Heretic + Oathburn + mlx-heretic automatically.',
        cmd: 'curl -fsSL https://raw.githubusercontent.com/51bodila/jailbreak-ai/main/install.sh | sh',
      },
      {
        title: 'Or install on Windows (PowerShell)',
        detail: 'Open PowerShell (with Git & Python 3.9+ installed) and run the official Windows installer.',
        cmd: 'irm https://raw.githubusercontent.com/51bodila/jailbreak-ai/main/install.ps1 | iex',
      },
      {
        title: 'Run on any open-weight Hugging Face model',
        detail:
          'Follow the CLI prompt to remove refusals, AI slop, or sycophancy locally without training — it exports an Ollama model + a before/after HTML benchmark report.',
      },
      {
        title: 'Review the HTML report & chat in Ollama',
        detail: 'Open the generated HTML report to verify refusal drop, then launch your newly abliterated model via Ollama (#40).',
      },
    ],
  },
  55: makeLlamaServerModelGuide({
    modelName: 'Huihui-Muse-Glimmer-1.5-30B-abliterated',
    runCmd: 'llama-server --hf-repo huihui-ai/Huihui-Muse-Glimmer-1.5-30B-abliterated-GGUF --hf-file unsloth/Muse-Glimmer-1.5-30B-UD-Q4_K_XL.gguf',
    sizeNote: '15.7 GB',
    hfSearch: 'Huihui-Muse-Glimmer-1.5-30B-abliterated',
  }),
  56: makeLlamaServerModelGuide({
    modelName: 'NemoChonk-Nano-95B-A7B-Uncensored',
    runCmd: 'llama-server --hf-repo AtomicChat/NemoChonk-Nano-95B-A7B-Uncensored-GGUF --hf-file NemoChonk-Nano-95B-A7B-Preview-Uncensored-Q4_K_M/NemoChonk-Nano-95B-A7B-Preview-Uncensored-Q4_K_M-00001-of-00002.gguf',
    sizeNote: '32.0 GB',
    hfSearch: 'NemoChonk-Nano-95B-A7B-Uncensored',
  }),
  57: makeLlamaServerModelGuide({
    modelName: 'Huihui-Qwen4-35B-A3B-ZhStyle-MLFix-Merged-abliterated',
    runCmd: 'llama-server --hf-repo huihui-ai/Huihui-Qwen4-35B-A3B-ZhStyle-MLFix-Merged-abliterated-GGUF --hf-file Q4_K_M/Qwen4-35B-A3B-ZhStyle-MLFix-Merged-Q4_K_M-00001-of-00002.gguf',
    sizeNote: '20.0 GB',
    hfSearch: 'Huihui-Qwen4-35B-A3B-ZhStyle-MLFix-Merged-abliterated',
  }),
  58: makeLlamaServerModelGuide({
    modelName: 'Qwen4-35B-A3B-Uncensored-Unlooped',
    runCmd: 'llama-server --hf-repo AtomicChat/Qwen4-35B-A3B-Uncensored-Unlooped-GGUF --hf-file Qwen4-35B-A3B-Unlooped-AD-Q4_K_M-00001-of-00002.gguf',
    sizeNote: '24.5 GB',
    hfSearch: 'Qwen4-35B-A3B-Uncensored-Unlooped',
  }),
};
