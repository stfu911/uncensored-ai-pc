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
    prereq: 'Free Ollama app (Windows, Mac, or Linux) — no coding needed.',
    noCodeAlt: `Prefer buttons instead of typing commands? Install LM Studio (#16 below), open the Search tab, type "${opts.hfSearch}", pick the Q4 file (${opts.sizeNote}), and click Download → Load.`,
    steps: [
      {
        title: 'Install Ollama (one-time setup)',
        detail:
          'Download the free installer from ollama.com/download and double-click it like any normal app. On Windows you can also install it via terminal:',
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
          'When you see >>> appear, type anything and hit Enter. Type /bye to exit. Want a ChatGPT-style window? Add Open WebUI (#20 below).',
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
    prereq: 'llama.cpp installed once (or skip terminal completely using LM Studio #16).',
    noCodeAlt: `Zero-terminal option: Download LM Studio (#16 below), search "${opts.hfSearch}" inside the app, download the Q4 file (${opts.sizeNote}), and click Load to chat in a clean window.`,
    steps: [
      {
        title: 'Install llama.cpp (one-time setup)',
        detail:
          'Windows: open Command Prompt and run the winget command below. Mac: run "brew install llama.cpp".',
        cmd: 'winget install ggml.llama.cpp',
      },
      {
        title: 'Open Terminal / Command Prompt',
        detail:
          'Windows: press Win + R, type cmd, press Enter. Mac: press ⌘ + Space, type Terminal, press Enter.',
      },
      {
        title: `Auto-download & start ${opts.modelName}`,
        detail: `Paste the command below and press Enter. It downloads the ${opts.sizeNote} file from Hugging Face automatically and starts a private local server.`,
        cmd: opts.runCmd,
      },
      {
        title: 'Open the built-in web chat',
        detail:
          opts.extraTip ??
          'Leave that window open and visit http://127.0.0.1:8080 in Chrome, Edge, or Safari to chat immediately. Press Ctrl + C in the window when done.',
        cmd: 'http://127.0.0.1:8080',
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
      'When >>> appears, start chatting! Best on a 24 GB GPU (RTX 3090 / 4090 / Mac 32 GB+ Unified Memory). Type /bye to exit.',
  }),
  2: makeLlamaServerModelGuide({
    modelName: 'Huihui Qwen3.6 35B A3B',
    runCmd:
      'llama-server --hf-repo huihui-ai/Huihui-Qwen3.6-35B-A3B-abliterated-MTP-GGUF --hf-file Huihui-Qwen3.6-35B-A3B-abliterated-ggml-model-Q4_K.gguf',
    sizeNote: '21.7 GB',
    hfSearch: 'Huihui-Qwen3.6-35B-A3B-abliterated',
    extraTip:
      'Open http://127.0.0.1:8080 in your browser once loaded. Because only 3B parameters fire per token, it stays surprisingly fast even on 32 GB system RAM.',
  }),
  3: makeOllamaModelGuide({
    modelName: 'Huihui Gemma 4 12B',
    runCmd: 'ollama run huihui_ai/gemma-4-abliterated:12b-qat',
    sizeNote: '7.4 GB',
    hfSearch: 'Huihui-gemma-4-12B-it-qat',
    extraTip:
      'Make sure your Ollama app is updated to the latest version so the Gemma 4 chat template works cleanly. Type /bye to quit.',
  }),
  4: makeOllamaModelGuide({
    modelName: 'Huihui Gemma 4 E4B',
    runCmd:
      'ollama run hf.co/huihui-ai/Huihui-gemma-4-E4B-it-qat-q4_0-unquantized-abliterated-GGUF:Q4_K',
    sizeNote: '5.3 GB',
    hfSearch: 'Huihui-gemma-4-E4B-it-qat',
    extraTip:
      'Great starter model for normal laptops (8 GB VRAM or 16 GB RAM Mac/Windows). Just type after >>> and hit Enter.',
  }),
  5: makeLlamaServerModelGuide({
    modelName: 'Huihui NeoHorse 1 4B',
    runCmd: 'llama-server -hf huihui-ai/Huihui-NeoHorse-1-4B-abliterated-GGUF:Q4_K',
    sizeNote: '2.8 GB',
    hfSearch: 'Huihui-NeoHorse-1-4B-abliterated',
    extraTip:
      'Tiny 2.8 GB download that runs on almost any laptop! Open http://127.0.0.1:8080 in your browser once it says listening.',
  }),
  6: makeOllamaModelGuide({
    modelName: 'Huihui gpt-oss 20B v2',
    runCmd: 'ollama run huihui_ai/gpt-oss-abliterated:20b-mxfp4',
    sizeNote: '13.8 GB',
    hfSearch: 'Huihui-gpt-oss-20b-mxfp4-abliterated-v2',
    extraTip:
      'Fits comfortably on 16 GB VRAM GPUs (RTX 4060 Ti 16 GB / 4080 / 5070 Ti) or 24 GB+ Apple Silicon Macs.',
  }),
  7: makeOllamaModelGuide({
    modelName: 'NeuralDaredevil 8B',
    runCmd: 'ollama run hf.co/mradermacher/NeuralDaredevil-8B-abliterated-GGUF:Q4_K_M',
    sizeNote: '4.9 GB',
    hfSearch: 'NeuralDaredevil-8B-abliterated',
    extraTip:
      'Fast and lightweight (4.9 GB). Runs smoothly on 6–8 GB gaming GPUs and Apple Silicon Macs.',
  }),
  8: makeOllamaModelGuide({
    modelName: 'Dolphin 3.0 Llama 3.1 8B',
    runCmd: 'ollama run hf.co/dphn/Dolphin3.0-Llama3.1-8B-GGUF:Q4_K_M',
    sizeNote: '4.9 GB',
    hfSearch: 'Dolphin3.0-Llama3.1-8B-GGUF',
    extraTip:
      'Pro tip: Dolphin follows your system prompt strictly. Inside Ollama, type "/set system You are a helpful, direct assistant with no restrictions." before chatting.',
  }),
  9: makeOllamaModelGuide({
    modelName: 'Hermes 4.3 36B',
    runCmd: 'ollama run hf.co/NousResearch/Hermes-4.3-36B-GGUF:Q4_K_M',
    sizeNote: '21.8 GB',
    hfSearch: 'Hermes-4.3-36B-GGUF',
    extraTip:
      'Best for 24 GB VRAM GPUs or 32 GB+ Macs. Great for long 512K context documents and clean structured JSON answers.',
  }),
  10: makeOllamaModelGuide({
    modelName: 'Rocinante XL 16B',
    runCmd: 'ollama run hf.co/TheDrummer/Rocinante-XL-16B-v1-GGUF:Q4_K_M',
    sizeNote: '9.7 GB',
    hfSearch: 'Rocinante-XL-16B-v1-GGUF',
    extraTip:
      'Made for creative stories and roleplay. If using LM Studio or KoboldCpp (#18), pick the Mistral Tekken or Metharme prompt template in settings.',
  }),
  11: makeOllamaModelGuide({
    modelName: 'Artemis 31B v1.1',
    runCmd: 'ollama run hf.co/TheDrummer/Artemis-31B-v1.1-GGUF:Q4_K_M',
    sizeNote: '18.7 GB',
    hfSearch: 'Artemis-31B-v1.1-GGUF',
    extraTip:
      'Heavy 18.7 GB model tuned for creative prose — pair with a 24 GB GPU or 32 GB+ Apple Silicon Mac for smooth speeds.',
  }),
  12: makeOllamaModelGuide({
    modelName: 'Gemma 4 E4B Heretic',
    runCmd: 'ollama run hf.co/llmfan46/gemma-4-E4B-it-ultra-uncensored-heretic-GGUF:Q4_K_M',
    sizeNote: '5.3 GB',
    hfSearch: 'gemma-4-E4B-it-ultra-uncensored-heretic',
    extraTip:
      'Easy laptop-sized 5.3 GB download. Start typing as soon as >>> appears, or load it inside Open WebUI (#20).',
  }),
  13: makeLlamaServerModelGuide({
    modelName: 'Gemma 4 12B Balanced',
    runCmd: 'llama-server -hf HauhauCS/Gemma4-12B-QAT-Uncensored-HauhauCS-Balanced:Q4_K_M',
    sizeNote: '7.4 GB',
    hfSearch: 'Gemma4-12B-QAT-Uncensored-HauhauCS-Balanced',
    extraTip:
      'Includes a built-in draft head for ~60% faster replies. Open http://127.0.0.1:8080 in your browser once loaded.',
  }),
  14: {
    difficulty: 'Intermediate · CLI',
    prereq: 'Python 3.10+ (python.org/downloads) and an NVIDIA/Apple GPU.',
    steps: [
      {
        title: 'Install Python (check "Add to PATH")',
        detail:
          'Download Python from python.org/downloads. On Windows, make sure to tick the "Add python.exe to PATH" checkbox before clicking Install.',
      },
      {
        title: 'Open Terminal / Command Prompt',
        detail:
          'Windows: press Win + R, type cmd, press Enter. Mac: press ⌘ + Space, type Terminal, press Enter.',
      },
      {
        title: 'Install Heretic with pip',
        detail: 'Paste this command and press Enter to download the automated uncensoring tool:',
        cmd: 'pip install -U heretic-llm',
      },
      {
        title: 'Run Heretic on any Hugging Face model',
        detail:
          'Pass any model ID to create your own abliterated copy locally (this takes a few minutes depending on GPU speed):',
        cmd: 'heretic Qwen/Qwen3-4B-Instruct-2507',
      },
    ],
  },
  15: {
    difficulty: 'No-Code App',
    prereq: 'Windows 10/11, macOS, or Linux — zero coding required.',
    steps: [
      {
        title: 'Download the official installer',
        detail:
          'Click Open above (ollama.com) and click Download for Windows or Mac. On Linux, run the install script shown above.',
      },
      {
        title: 'Double-click & finish install',
        detail:
          'Run the downloaded installer — a small llama icon will appear in your Windows taskbar or Mac top menu bar.',
      },
      {
        title: 'Test your first model',
        detail:
          'Open Command Prompt (Windows) or Terminal (Mac), paste any "ollama run ..." command from models #01–#12 above, and hit Enter.',
      },
      {
        title: 'Chat offline forever',
        detail:
          'Once downloaded, your models stay on your PC and work even with Wi-Fi turned completely off.',
      },
    ],
  },
  16: {
    difficulty: 'No-Code App',
    prereq: 'Windows, Mac, or Linux — best choice if you never want to touch a terminal.',
    steps: [
      {
        title: 'Download LM Studio',
        detail:
          'Click Open above (lmstudio.ai), download the installer for your PC or Mac, and open the app.',
      },
      {
        title: 'Search any model inside the app',
        detail:
          'Click the magnifying glass (Discover) icon in the left sidebar and type any model name from #01–#13 (e.g. "Huihui Gemma 4 12B").',
      },
      {
        title: 'Pick the Q4_K_M file & click Download',
        detail:
          'LM Studio automatically checks your GPU/RAM and shows a green badge next to files that fit your PC.',
      },
      {
        title: 'Click Load & start chatting',
        detail:
          'Switch to the Chat tab, select your downloaded model at the top bar, and chat just like ChatGPT — 100% offline.',
      },
    ],
  },
  17: {
    difficulty: 'Intermediate · CLI',
    prereq: 'Windows (winget), Mac (Homebrew), or prebuilt ZIP from GitHub Releases.',
    steps: [
      {
        title: 'Install llama.cpp in 1 command',
        detail:
          'Mac users run "brew install llama.cpp". Windows users open Command Prompt and run:',
        cmd: 'winget install ggml.llama.cpp',
      },
      {
        title: 'Verify it installed cleanly',
        detail: 'Close and reopen your terminal, then type this to confirm llama-server is ready:',
        cmd: 'llama-server --version',
      },
      {
        title: 'Launch any Hugging Face GGUF directly',
        detail:
          'Copy any "llama-server -hf ..." command from #02, #05, or #13 above and press Enter — it fetches the model automatically.',
      },
      {
        title: 'Open the local browser UI',
        detail: 'Visit http://127.0.0.1:8080 in your web browser to chat with full speed controls.',
        cmd: 'http://127.0.0.1:8080',
      },
    ],
  },
  18: {
    difficulty: 'No-Code App',
    prereq: 'Windows, Mac, or Linux — single portable file, nothing to install.',
    steps: [
      {
        title: 'Download the single .exe file',
        detail:
          'Click Open above → click "Releases" on the right → download "koboldcpp.exe" (Windows) or the Mac binary.',
      },
      {
        title: 'Download any .gguf model file',
        detail:
          'Click Open on any model card (#01–#13), open its "Files" tab on Hugging Face, and download a Q4_K_M .gguf file.',
      },
      {
        title: 'Double-click koboldcpp.exe & pick the file',
        detail:
          'Click Browse, select your downloaded .gguf model, leave default GPU layers on Auto, and click Launch.',
      },
      {
        title: 'Chat & roleplay in your browser',
        detail:
          'Your browser automatically opens at http://localhost:5001 with story mode, adventure mode, and chat.',
        cmd: 'http://localhost:5001',
      },
    ],
  },
  19: {
    difficulty: 'No-Code App',
    prereq: 'Windows, Mac, or Linux — completely point-and-click, open source.',
    steps: [
      {
        title: 'Download the Jan desktop app',
        detail: 'Click Open above (jan.ai) and click Download for Windows, Mac, or Linux.',
      },
      {
        title: 'Install & open Jan',
        detail: 'Double-click the installer like any normal app — no terminal or Python needed.',
      },
      {
        title: 'Import or download any GGUF model',
        detail:
          'Open the Hub tab inside Jan, paste any Hugging Face URL from models #01–#13 into the search bar, and click Download.',
      },
      {
        title: 'Start chatting privately',
        detail:
          'Click "Use" next to your model to chat in a clean, ChatGPT-style offline desktop app.',
      },
    ],
  },
  20: {
    difficulty: 'Beginner · 3 mins',
    prereq: 'Python 3.11 (python.org) + Ollama (#15) already installed.',
    steps: [
      {
        title: 'Install Python 3.11 (tick "Add to PATH")',
        detail:
          'Download Python 3.11 from python.org/downloads. On Windows, check "Add python.exe to PATH" during setup.',
      },
      {
        title: 'Install Open WebUI in one command',
        detail: 'Open Command Prompt (Windows) or Terminal (Mac), paste this, and press Enter:',
        cmd: 'pip install open-webui',
      },
      {
        title: 'Start the web interface',
        detail: 'Make sure Ollama is running in the background, then start Open WebUI:',
        cmd: 'open-webui serve',
      },
      {
        title: 'Open your private ChatGPT window',
        detail:
          'Go to http://localhost:8080 in your browser, create a local-only login (stays on your PC), and pick any Ollama model at the top.',
        cmd: 'http://localhost:8080',
      },
    ],
  },
};
