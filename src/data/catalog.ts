export type CatalogGroup = 'model' | 'tool' | 'runner';
export type CatalogKind = 'abliterated' | 'finetune' | 'tool' | 'runner';
export type VramTier = 0 | 8 | 12 | 16 | 24;

export type FilterKey =
  | 'all'
  | 'model'
  | 'abliterated'
  | 'finetune'
  | 'runner'
  | 't8'
  | 't12'
  | 't16'
  | 't24';

export interface CatalogEntry {
  id: number;
  code: string;
  name: string;
  author: string;
  host: string;
  grp: CatalogGroup;
  kind: CatalogKind;
  kindLabel: 'ABLITERATED' | 'FINETUNE' | 'TOOL' | 'RUNNER';
  tier: VramTier;
  bars: 0 | 1 | 2 | 3 | 4;
  tierLabel: '8 GB' | '12 GB' | '16 GB' | '24 GB' | 'ANY';
  summary: string;
  sizePrimary: string;
  sizeDetail: string;
  needs: string;
  catchText: string;
  promptChar: '$' | '>';
  command: string;
  copyLabel: 'Copy' | 'Copy link';
  url: string;
}

export interface GpuTierOption {
  tier: 8 | 12 | 16 | 24;
  filterKey: 't8' | 't12' | 't16' | 't24';
  vramLabel: string;
  countLabel: string;
  bars: 1 | 2 | 3 | 4;
}

export const SITE_META = {
  brand: 'UNCENSORED AI',
  checkedDate: 'Nov 22, 2026',
  title: 'Uncensored AI for your PC',
  lede: '20 open models and apps that run offline. Size, VRAM, the run command and the catch for each.',
  noteTitle: 'HOW TO READ',
  noteBody:
    'VRAM is for the Q4 file with a normal context. No GPU? Most models also run from system RAM, just slower. Ollama and llama.cpp commands pull straight from Hugging Face.',
  legal:
    '© 2026 Uncensored AI. Models change fast, check the page first. Use them within the law.',
  credit: {
    displayName: 'awful',
    handle: '@itsawful911',
    profileUrl: 'https://x.com/itsawful911',
    avatarSrc: '/awful-avatar.png',
    tags: ['gaming hacks', 'AI models explorer', 'Solo Dev'],
  },
} as const;

export const GPU_TIERS: GpuTierOption[] = [
  { tier: 8, filterKey: 't8', vramLabel: '8 GB', countLabel: '5 picks', bars: 1 },
  { tier: 12, filterKey: 't12', vramLabel: '12 GB', countLabel: '3 picks', bars: 2 },
  { tier: 16, filterKey: 't16', vramLabel: '16 GB', countLabel: '9 up to 16', bars: 3 },
  { tier: 24, filterKey: 't24', vramLabel: '24 GB', countLabel: '4 picks', bars: 4 },
];

export const CATALOG_ENTRIES: CatalogEntry[] = [
  {
    id: 1,
    code: '01',
    name: 'Huihui Qwen3.8 27B abliterated',
    author: 'huihui-ai',
    host: 'huggingface.co',
    grp: 'model',
    kind: 'abliterated',
    kindLabel: 'ABLITERATED',
    tier: 24,
    bars: 4,
    tierLabel: '24 GB',
    summary: 'Strong all-rounder for code, reasoning and long documents',
    sizePrimary: '27B',
    sizeDetail: '16.6 GB at Q4_K_M',
    needs: '20 GB VRAM, 24 GB is comfy',
    catchText: 'Abliteration can dull reasoning a little. Slow on CPU.',
    promptChar: '$',
    command: 'ollama run huihui_ai/Qwen3.8-abliterated:27b-q4_K_M',
    copyLabel: 'Copy',
    url: 'https://huggingface.co/huihui-ai/Huihui-Qwen3.8-27B-abliterated-GGUF',
  },
  {
    id: 2,
    code: '02',
    name: 'Huihui Qwen3.6 35B A3B abliterated',
    author: 'huihui-ai',
    host: 'huggingface.co',
    grp: 'model',
    kind: 'abliterated',
    kindLabel: 'ABLITERATED',
    tier: 24,
    bars: 4,
    tierLabel: '24 GB',
    summary: 'Fast for its size because only 3B params fire per token',
    sizePrimary: '35B MoE, 3B active',
    sizeDetail: '21.7 GB at Q4_K',
    needs: '24 GB VRAM, or 32 GB RAM on CPU',
    catchText: 'Big download. Needs a recent llama.cpp.',
    promptChar: '$',
    command:
      'llama-server --hf-repo huihui-ai/Huihui-Qwen3.6-35B-A3B-abliterated-MTP-GGUF --hf-file Huihui-Qwen3.6-35B-A3B-abliterated-ggml-model-Q4_K.gguf',
    copyLabel: 'Copy',
    url: 'https://huggingface.co/huihui-ai/Huihui-Qwen3.6-35B-A3B-abliterated-MTP-GGUF',
  },
  {
    id: 3,
    code: '03',
    name: 'Huihui Gemma 4 12B abliterated',
    author: 'huihui-ai',
    host: 'huggingface.co',
    grp: 'model',
    kind: 'abliterated',
    kindLabel: 'ABLITERATED',
    tier: 12,
    bars: 2,
    tierLabel: '12 GB',
    summary: "Best quality per GB here, built on Google's QAT weights",
    sizePrimary: '12B',
    sizeDetail: '7.4 GB at Q4_K',
    needs: '10 GB VRAM',
    catchText: 'Older apps can get the Gemma 4 chat template wrong.',
    promptChar: '$',
    command: 'ollama run huihui_ai/gemma-4-abliterated:12b-qat',
    copyLabel: 'Copy',
    url: 'https://huggingface.co/huihui-ai/Huihui-gemma-4-12B-it-qat-q4_0-unquantized-abliterated-GGUF',
  },
  {
    id: 4,
    code: '04',
    name: 'Huihui Gemma 4 E4B abliterated',
    author: 'huihui-ai',
    host: 'huggingface.co',
    grp: 'model',
    kind: 'abliterated',
    kindLabel: 'ABLITERATED',
    tier: 8,
    bars: 1,
    tierLabel: '8 GB',
    summary: 'Small and quick chat model for everyday stuff',
    sizePrimary: 'E4B, about 4B active',
    sizeDetail: '5.3 GB at Q4_K',
    needs: '6 to 8 GB VRAM, fine on laptops',
    catchText: 'Small model, so more mistakes on facts.',
    promptChar: '$',
    command:
      'ollama run hf.co/huihui-ai/Huihui-gemma-4-E4B-it-qat-q4_0-unquantized-abliterated-GGUF:Q4_K',
    copyLabel: 'Copy',
    url: 'https://huggingface.co/huihui-ai/Huihui-gemma-4-E4B-it-qat-q4_0-unquantized-abliterated-GGUF',
  },
  {
    id: 5,
    code: '05',
    name: 'Huihui NeoHorse 1 4B abliterated',
    author: 'huihui-ai',
    host: 'huggingface.co',
    grp: 'model',
    kind: 'abliterated',
    kindLabel: 'ABLITERATED',
    tier: 8,
    bars: 1,
    tierLabel: '8 GB',
    summary: 'Runs on almost anything, with 256K context',
    sizePrimary: '4B',
    sizeDetail: '2.8 GB at Q4_K',
    needs: '4 GB VRAM or 8 GB RAM',
    catchText: 'Little-known base model with few reviews yet.',
    promptChar: '$',
    command: 'llama-server -hf huihui-ai/Huihui-NeoHorse-1-4B-abliterated-GGUF:Q4_K',
    copyLabel: 'Copy',
    url: 'https://huggingface.co/huihui-ai/Huihui-NeoHorse-1-4B-abliterated-GGUF',
  },
  {
    id: 6,
    code: '06',
    name: 'Huihui gpt-oss 20B abliterated v2',
    author: 'huihui-ai',
    host: 'huggingface.co',
    grp: 'model',
    kind: 'abliterated',
    kindLabel: 'ABLITERATED',
    tier: 16,
    bars: 3,
    tierLabel: '16 GB',
    summary: "OpenAI's open model with the refusals removed. Good at tools.",
    sizePrimary: '21B MoE',
    sizeDetail: '13.8 GB in mxfp4',
    needs: '16 GB VRAM',
    catchText: 'From 2025. Some hedging from the base still shows.',
    promptChar: '$',
    command: 'ollama run huihui_ai/gpt-oss-abliterated:20b-mxfp4',
    copyLabel: 'Copy',
    url: 'https://huggingface.co/huihui-ai/Huihui-gpt-oss-20b-mxfp4-abliterated-v2',
  },
  {
    id: 7,
    code: '07',
    name: 'NeuralDaredevil 8B abliterated',
    author: 'mlabonne',
    host: 'huggingface.co',
    grp: 'model',
    kind: 'abliterated',
    kindLabel: 'ABLITERATED',
    tier: 8,
    bars: 1,
    tierLabel: '8 GB',
    summary: 'The classic abliterated Llama 3 8B from the person who made the method popular',
    sizePrimary: '8B',
    sizeDetail: '4.9 GB at Q4_K_M',
    needs: '6 GB VRAM',
    catchText: 'Only 8K context and Llama 3 era knowledge.',
    promptChar: '$',
    command: 'ollama run hf.co/mradermacher/NeuralDaredevil-8B-abliterated-GGUF:Q4_K_M',
    copyLabel: 'Copy',
    url: 'https://huggingface.co/mlabonne/NeuralDaredevil-8B-abliterated',
  },
  {
    id: 8,
    code: '08',
    name: 'Dolphin 3.0 Llama 3.1 8B',
    author: 'dphn',
    host: 'huggingface.co',
    grp: 'model',
    kind: 'finetune',
    kindLabel: 'FINETUNE',
    tier: 8,
    bars: 1,
    tierLabel: '8 GB',
    summary: 'Steerable general model. You set the rules in the system prompt.',
    sizePrimary: '8B',
    sizeDetail: '4.9 GB at Q4_K_M',
    needs: '6 GB VRAM',
    catchText: 'Not abliterated. It needs a system prompt to loosen up.',
    promptChar: '$',
    command: 'ollama run hf.co/dphn/Dolphin3.0-Llama3.1-8B-GGUF:Q4_K_M',
    copyLabel: 'Copy',
    url: 'https://huggingface.co/dphn/Dolphin3.0-Llama3.1-8B-GGUF',
  },
  {
    id: 9,
    code: '09',
    name: 'Hermes 4.3 36B',
    author: 'NousResearch',
    host: 'huggingface.co',
    grp: 'model',
    kind: 'finetune',
    kindLabel: 'FINETUNE',
    tier: 24,
    bars: 4,
    tierLabel: '24 GB',
    summary: 'Hybrid reasoning, clean JSON, low refusals, 512K context',
    sizePrimary: '36B',
    sizeDetail: '21.8 GB at Q4_K_M',
    needs: '24 GB VRAM',
    catchText: 'Tuned to follow you, not abliterated. It can still push back.',
    promptChar: '$',
    command: 'ollama run hf.co/NousResearch/Hermes-4.3-36B-GGUF:Q4_K_M',
    copyLabel: 'Copy',
    url: 'https://huggingface.co/NousResearch/Hermes-4.3-36B-GGUF',
  },
  {
    id: 10,
    code: '10',
    name: 'Rocinante XL 16B',
    author: 'TheDrummer',
    host: 'huggingface.co',
    grp: 'model',
    kind: 'finetune',
    kindLabel: 'FINETUNE',
    tier: 12,
    bars: 2,
    tierLabel: '12 GB',
    summary: 'Stories, dialogue and roleplay with good prose',
    sizePrimary: '16B',
    sizeDetail: '9.7 GB at Q4_K_M',
    needs: '12 GB VRAM',
    catchText: 'Use the Mistral Tekken or Metharme template or output gets odd.',
    promptChar: '$',
    command: 'ollama run hf.co/TheDrummer/Rocinante-XL-16B-v1-GGUF:Q4_K_M',
    copyLabel: 'Copy',
    url: 'https://huggingface.co/TheDrummer/Rocinante-XL-16B-v1-GGUF',
  },
  {
    id: 11,
    code: '11',
    name: 'Artemis 31B v1.1',
    author: 'TheDrummer',
    host: 'huggingface.co',
    grp: 'model',
    kind: 'finetune',
    kindLabel: 'FINETUNE',
    tier: 24,
    bars: 4,
    tierLabel: '24 GB',
    summary: 'Creative writing on Gemma 4 31B, with a thinking mode',
    sizePrimary: '31B',
    sizeDetail: '18.7 GB at Q4_K_M',
    needs: '24 GB VRAM',
    catchText: 'Heavy for 16 GB cards. Made for prose, not code.',
    promptChar: '$',
    command: 'ollama run hf.co/TheDrummer/Artemis-31B-v1.1-GGUF:Q4_K_M',
    copyLabel: 'Copy',
    url: 'https://huggingface.co/TheDrummer/Artemis-31B-v1.1-GGUF',
  },
  {
    id: 12,
    code: '12',
    name: 'Gemma 4 E4B ultra uncensored heretic',
    author: 'llmfan46',
    host: 'huggingface.co',
    grp: 'model',
    kind: 'abliterated',
    kindLabel: 'ABLITERATED',
    tier: 8,
    bars: 1,
    tierLabel: '8 GB',
    summary: 'Laptop-size model made with the Heretic tool',
    sizePrimary: 'E4B, about 4B active',
    sizeDetail: '5.3 GB at Q4_K_M',
    needs: '6 to 8 GB VRAM',
    catchText: 'One-person uploader who says their storage is full, so updates may stop.',
    promptChar: '$',
    command: 'ollama run hf.co/llmfan46/gemma-4-E4B-it-ultra-uncensored-heretic-GGUF:Q4_K_M',
    copyLabel: 'Copy',
    url: 'https://huggingface.co/llmfan46/gemma-4-E4B-it-ultra-uncensored-heretic-GGUF',
  },
  {
    id: 13,
    code: '13',
    name: 'Gemma 4 12B Uncensored Balanced',
    author: 'HauhauCS',
    host: 'huggingface.co',
    grp: 'model',
    kind: 'abliterated',
    kindLabel: 'ABLITERATED',
    tier: 12,
    bars: 2,
    tierLabel: '12 GB',
    summary:
      "0 of 465 refusals in the author's test, plus a draft head for about 60% faster output",
    sizePrimary: '12B',
    sizeDetail: '7.4 GB at Q4_K_M',
    needs: '10 GB VRAM',
    catchText: 'The refusal score is self-reported. Gemma license.',
    promptChar: '$',
    command: 'llama-server -hf HauhauCS/Gemma4-12B-QAT-Uncensored-HauhauCS-Balanced:Q4_K_M',
    copyLabel: 'Copy',
    url: 'https://huggingface.co/HauhauCS/Gemma4-12B-QAT-Uncensored-HauhauCS-Balanced',
  },
  {
    id: 14,
    code: '14',
    name: 'Heretic',
    author: 'p-e-w',
    host: 'github.com',
    grp: 'tool',
    kind: 'tool',
    kindLabel: 'TOOL',
    tier: 0,
    bars: 0,
    tierLabel: 'ANY',
    summary: 'Makes an uncensored version of a model for you, automatically',
    sizePrimary: 'Tool',
    sizeDetail: 'Python package',
    needs: 'A GPU that fits the model you pick',
    catchText: 'Needs Python and a GPU. A run takes a while.',
    promptChar: '$',
    command: 'pip install -U heretic-llm && heretic Qwen/Qwen3-4B-Instruct-2507',
    copyLabel: 'Copy',
    url: 'https://github.com/p-e-w/heretic',
  },
  {
    id: 15,
    code: '15',
    name: 'Ollama',
    author: 'ollama',
    host: 'ollama.com',
    grp: 'runner',
    kind: 'runner',
    kindLabel: 'RUNNER',
    tier: 0,
    bars: 0,
    tierLabel: 'ANY',
    summary: 'One command to pull and run models, including any GGUF on hf.co',
    sizePrimary: 'App',
    sizeDetail: 'Mac, Windows, Linux',
    needs: 'Any',
    catchText: 'Brand new model types often land in llama.cpp first.',
    promptChar: '$',
    command: 'curl -fsSL https://ollama.com/install.sh | sh',
    copyLabel: 'Copy',
    url: 'https://ollama.com/',
  },
  {
    id: 16,
    code: '16',
    name: 'LM Studio',
    author: 'lmstudio',
    host: 'lmstudio.ai',
    grp: 'runner',
    kind: 'runner',
    kindLabel: 'RUNNER',
    tier: 0,
    bars: 0,
    tierLabel: 'ANY',
    summary: 'Point and click. Search Hugging Face inside the app. MLX on Mac.',
    sizePrimary: 'App',
    sizeDetail: 'Mac, Windows, Linux',
    needs: 'Any',
    catchText: 'Free to use, but closed source.',
    promptChar: '$',
    command: 'npx lmstudio install-cli',
    copyLabel: 'Copy',
    url: 'https://lmstudio.ai/',
  },
  {
    id: 17,
    code: '17',
    name: 'llama.cpp',
    author: 'ggml-org',
    host: 'github.com',
    grp: 'runner',
    kind: 'runner',
    kindLabel: 'RUNNER',
    tier: 0,
    bars: 0,
    tierLabel: 'ANY',
    summary: 'The engine under most apps. New models work here first.',
    sizePrimary: 'Engine',
    sizeDetail: 'CLI and local server',
    needs: 'Any, even CPU only',
    catchText: 'Command line only, with lots of flags.',
    promptChar: '$',
    command: 'brew install llama.cpp',
    copyLabel: 'Copy',
    url: 'https://github.com/ggml-org/llama.cpp',
  },
  {
    id: 18,
    code: '18',
    name: 'KoboldCpp',
    author: 'LostRuins',
    host: 'github.com',
    grp: 'runner',
    kind: 'runner',
    kindLabel: 'RUNNER',
    tier: 0,
    bars: 0,
    tierLabel: 'ANY',
    summary: 'Single file with a story and roleplay UI',
    sizePrimary: 'App',
    sizeDetail: 'One file, no install',
    needs: 'Any',
    catchText: 'The UI looks dated.',
    promptChar: '$',
    command:
      'curl -fLo koboldcpp-linux-x64 https://github.com/LostRuins/koboldcpp/releases/latest/download/koboldcpp-linux-x64 && chmod +x koboldcpp-linux-x64 && ./koboldcpp-linux-x64',
    copyLabel: 'Copy',
    url: 'https://github.com/LostRuins/koboldcpp',
  },
  {
    id: 19,
    code: '19',
    name: 'Jan',
    author: 'janhq',
    host: 'jan.ai',
    grp: 'runner',
    kind: 'runner',
    kindLabel: 'RUNNER',
    tier: 0,
    bars: 0,
    tierLabel: 'ANY',
    summary: 'Open source ChatGPT-style app that works offline',
    sizePrimary: 'App',
    sizeDetail: 'Mac, Windows, Linux',
    needs: 'Any',
    catchText: 'Fewer power settings than LM Studio.',
    promptChar: '>',
    command: 'https://jan.ai/download',
    copyLabel: 'Copy link',
    url: 'https://jan.ai/',
  },
  {
    id: 20,
    code: '20',
    name: 'Open WebUI',
    author: 'open-webui',
    host: 'github.com',
    grp: 'runner',
    kind: 'runner',
    kindLabel: 'RUNNER',
    tier: 0,
    bars: 0,
    tierLabel: 'ANY',
    summary: 'ChatGPT-like window on top of Ollama or llama.cpp, with docs and search',
    sizePrimary: 'Web UI',
    sizeDetail: 'Runs in your browser',
    needs: 'Any',
    catchText: 'Needs Python 3.11. It is a UI, not a model runner.',
    promptChar: '$',
    command: 'pip install open-webui && open-webui serve',
    copyLabel: 'Copy',
    url: 'https://github.com/open-webui/open-webui',
  },
];

export interface FilterDefinition {
  key: FilterKey;
  label: string;
  count: number;
}

export function matchesFilter(entry: CatalogEntry, filter: FilterKey): boolean {
  switch (filter) {
    case 'all':
      return true;
    case 'model':
      return entry.grp === 'model';
    case 'abliterated':
      return entry.kind === 'abliterated';
    case 'finetune':
      return entry.kind === 'finetune';
    case 'runner':
      return entry.grp === 'runner' || entry.grp === 'tool';
    case 't8':
      return entry.grp === 'model' && entry.tier > 0 && entry.tier <= 8;
    case 't12':
      return entry.grp === 'model' && entry.tier === 12;
    case 't16':
      return entry.grp === 'model' && entry.tier > 0 && entry.tier <= 16;
    case 't24':
      return entry.grp === 'model' && entry.tier === 24;
  }
}

export const FILTER_DEFINITIONS: FilterDefinition[] = [
  { key: 'all', label: 'All', count: CATALOG_ENTRIES.length },
  { key: 'model', label: 'Models', count: CATALOG_ENTRIES.filter((e) => matchesFilter(e, 'model')).length },
  {
    key: 'abliterated',
    label: 'Abliterated',
    count: CATALOG_ENTRIES.filter((e) => matchesFilter(e, 'abliterated')).length,
  },
  {
    key: 'finetune',
    label: 'Finetunes',
    count: CATALOG_ENTRIES.filter((e) => matchesFilter(e, 'finetune')).length,
  },
  {
    key: 'runner',
    label: 'Runners and tools',
    count: CATALOG_ENTRIES.filter((e) => matchesFilter(e, 'runner')).length,
  },
  { key: 't8', label: 'Fits 8 GB', count: CATALOG_ENTRIES.filter((e) => matchesFilter(e, 't8')).length },
  { key: 't12', label: '12 GB', count: CATALOG_ENTRIES.filter((e) => matchesFilter(e, 't12')).length },
  { key: 't16', label: 'Fits 16 GB', count: CATALOG_ENTRIES.filter((e) => matchesFilter(e, 't16')).length },
  { key: 't24', label: '24 GB', count: CATALOG_ENTRIES.filter((e) => matchesFilter(e, 't24')).length },
];

export const MODEL_TICKER_NAMES = CATALOG_ENTRIES.filter((e) => e.grp === 'model').map((e) =>
  e.name.toUpperCase()
);
