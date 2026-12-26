    const SITE_CONTENT = {
      contact: {
        email: 'ferdinand72389@gmail.com',
        github: 'https://github.com/SV-Ferdinand',
        instagram: 'https://www.instagram.com/sv.ferdinand/',
        linkedin: '',
      },
      education: {
        gpa: 'TBA',
      },
      abstract:
        'A relatively new phenomenon known as Hubungan Tanpa Status (HTS), or situationship, refers to a relationship between two individuals who behave like a romantic couple but without clarity of status or commitment. This research was conducted to examine the influence of Hubungan Tanpa Status (HTS) on the psychological and academic aspects of 12th grade students at Atisa Dipamkara High School for the 2025/2026 Academic Year, with a focus on their subjective experiences regarding the level of ambiguity and emotional uncertainty within HTS relationships. This study employs a qualitative approach with a phenomenological method design. The subjects of this study consisted of 15 Grade XII students of Atisa Dipamkara High School for the 2025/2026 Academic Year, selected using purposive sampling, conducted from October 13 to November 10, 2025. The results showed that the relationship between HTS status and academic achievement had a moderate positive correlation, whereby the presence of HTS increased motivation such that academic achievement tended to improve. The study also explored participants\' interpretations of the experiences and lessons obtained from HTS relationships. Some participants defined HTS as "a relationship without status — like a friend, but too close." This research may serve as a reference for parents, teachers, and students alike in understanding the psychological conditions that arise during adolescent development.',

      projects: [
        {
          id: 'fynn-ai',
          index: '01',
          indexLabel: 'Fynn AI',
          shortTitle: 'Fynn AI',
          title: 'Fynn AI — Multi-Tenant AI Personal Finance Assistant',
          oneLiner: 'Telegram personal finance bot powered by n8n, 9Router, Gemini Vision, and isolated Google Sheets.',
          category: 'AI Assistant · Workflow',
          statusKey: 'operational',
          statusLabel: 'Operational',
          cardScreenshot: './assets/fynn-telegram-demo.png',
          keyPoints: [
            'Auto-provisions isolated per-user Google Sheets via Drive API',
            'Extracts text & receipt photos into structured JSON via Gemini Vision + 9Router',
            'Built-in /saldo, /goal, /roast, and guarded /undo commands in Telegram',
          ],
          problemPoints: [
            'Manual expense tracking creates daily logging friction.',
            'Single-prompt bots fail on multi-item receipts, tenant isolation, and LLM limits.',
          ],
          solutionPoints: [
            'Event-driven self-hosted n8n workflow with 8 deterministic + AI branches.',
            'New Telegram Chat IDs automatically get an isolated Google Sheet template.',
            'Local 9Router gateway handles LLM provider routing and usage fallback.',
          ],
          architecture:
            'Telegram Trigger → Master_User → Auto-Provision (Drive API) or 8-Branch Switch → 9Router + Gemini Multimodal → Parse & Pecah JSON → Per-User Google Sheets.',
          decisions: [
            'Per-user Google Sheets for transparent, user-auditable financial ledgers.',
            'Local 9Router gateway for model routing and rate-limit resilience.',
            'Separated deterministic queries (/saldo, /goal, /undo) from LLM branches.',
            'Added JSON fan-out validation + "Aman Dihapus?" rollback check.',
          ],
          limitations: [
            'Depends on self-hosted n8n and Ngrok tunnel uptime.',
            'Sheets storage targets personal tracking, not high-concurrency scale.',
            'Damaged/blurry receipts can occasionally need /undo edits.',
          ],
          stackDetails: [
            { name: 'n8n', role: 'Self-hosted workflow orchestration and 8-branch command router.' },
            { name: 'Gemini Multimodal API', role: 'Extracts structured transaction JSON from chat text & Base64 receipts.' },
            { name: '9Router', role: 'Local LLM gateway for provider routing and limit fallback.' },
            { name: 'Telegram Bot API', role: 'Chat UI for /start, /saldo, /goal, /roast, /undo & receipt uploads.' },
            { name: 'JavaScript', role: 'n8n Code nodes for JSON fan-out parsing, anti-spam & 7-day recaps.' },
            { name: 'Google Sheets & Drive API (OAuth2)', role: 'Auto-duplicates templates and stores Dashboard, Ledger & Goals.' },
            { name: 'Ngrok', role: 'Exposes local self-hosted n8n webhook to Telegram.' },
          ],
          screenshots: [
            { label: 'WORKFLOW', title: 'Fynn AI n8n Multi-Branch Canvas', src: './assets/fynn-n8n-workflow.png' },
            { label: 'TELEGRAM', title: 'Fynn Telegram Commands (/start, /saldo, /goal)', src: './assets/fynn-telegram-demo.png' },
          ],
          githubUrl: '',
          liveUrl: '',
          interactiveType: 'fynn',
        },
        {
          id: 'building-material-dss',
          index: '02',
          indexLabel: 'Flooring Recommender',
          shortTitle: 'Flooring Recommender KNN',
          title: 'Flooring Recommender — Hybrid Rule-Based & Weighted KNN DSS',
          oneLiner: '2-stage room filter + 3:1 weighted KNN recommender across 26 flooring materials.',
          category: 'Machine Learning · Live Web App',
          statusKey: 'deployed',
          statusLabel: 'Live on Streamlit',
          cardScreenshot: './assets/material-dss.png',
          keyPoints: [
            '2-stage hybrid: Room hard filter (WR/SR/TR/D + 1.10× ceiling) → Weighted KNN',
            'Expanded from 12-material coursework prototype to 26 materials (9 categories)',
            'Includes material + labor + adhesive cost transparency; live on Streamlit',
          ],
          problemPoints: [
            'Consumers compare raw tile prices while ignoring hidden labor & adhesive costs.',
            'Wrong material picks for wet/high-traffic rooms cause early damage.',
          ],
          solutionPoints: [
            'Stage 1 filters materials by room rules (WR, SR, TR, min D) & 1.10× ceiling.',
            'Stage 2 runs StandardScaler + 3:1 weighted Euclidean KNN (Cost vs Maintenance).',
            'Returns top-3 ranked materials with full installed cost breakdown.',
          ],
          architecture:
            'Budget/Room/Durability Input → Stage 1 Hard Filter + 1.10× Ceiling → Stage 2 StandardScaler (26 Materials) → Weighted KNN [3:1] → Top-3 Ranked UI.',
          decisions: [
            'Refactored 12-row Colab prototype (216 test scenarios, 0 rule violations) to 26 live rows.',
            'Applied StandardScaler so rupiah scale does not drown out maintenance scores.',
            'Preferred Hybrid KNN over Decision Tree for continuous budget similarity search.',
          ],
          limitations: [
            'Explainable 26-item catalog search (heuristic 3:1 weights), not a predictive classifier.',
            'Euclidean distance treats under-budget and over-budget symmetrically within 1.10×.',
            'Free Streamlit tier can take ~10–30s to wake from sleep.',
          ],
          stackDetails: [
            { name: 'Python', role: 'Core catalog processing, rule filter, and KNN inference.' },
            { name: 'scikit-learn', role: 'StandardScaler normalization and NearestNeighbors (Euclidean, k=3).' },
            { name: 'Rule-Based Filter', role: 'Enforces wet-zone, slip, traffic, durability, and 1.10× budget limits.' },
            { name: 'Streamlit', role: 'Live interactive web app at flooring-recommender-knn.streamlit.app.' },
          ],
          screenshots: [
            { label: 'LIVE APP', title: 'Flooring Recommender KNN (Streamlit)', src: './assets/material-dss.png' },
          ],
          githubUrl: 'https://github.com/SV-Ferdinand/flooring-recommender-knn',
          liveUrl: 'https://flooring-recommender-knn.streamlit.app/',
          interactiveType: 'knn',
        },
        {
          id: 'exercise-form-classification',
          index: '03',
          indexLabel: 'Exercise Form Classification',
          shortTitle: 'Exercise Form Classification',
          title: 'Exercise Form Classification — MediaPipe Pose & ML',
          oneLiner: 'Pose estimation & ML prototype analyzing human exercise movements via skeletal landmarks.',
          category: 'Computer Vision · Prototype',
          statusKey: 'development',
          statusLabel: 'In Development',
          cardScreenshot: './assets/exercise-pose-overlay.png',
          keyPoints: [
            'Extracts normalized human body landmarks per frame with MediaPipe Pose',
            'Computes camera-resilient joint-angle features (hip/knee geometry)',
            'Active ML pipeline experiments (no finalized accuracy claim yet)',
          ],
          problemPoints: [
            'Raw exercise video is sensitive to lighting, camera distance, and body scale.',
            'Needs compact geometric features before reliable form classification.',
          ],
          solutionPoints: [
            'Extracts skeletal coordinates via MediaPipe Pose in Python.',
            'Derives relative joint angles for movement classification experiments.',
          ],
          architecture:
            'Video Frames → MediaPipe Pose Landmarks → Joint-Angle Features → Experimental ML Classifiers (Planned: Sequence Form Feedback).',
          decisions: [
            'Uses skeletal landmarks instead of raw pixels to keep features lightweight.',
            'Prioritizes relative joint angles over raw screen coordinates.',
          ],
          limitations: [
            'Early prototype—no benchmark accuracy or multi-exercise generalization claimed.',
            'Full repetition sequence evaluation remains planned work.',
          ],
          stackDetails: [
            { name: 'Python', role: 'Video frame processing, angle math, and ML pipeline.' },
            { name: 'MediaPipe', role: 'Real-time human pose landmark extraction.' },
            { name: 'Machine Learning', role: 'Experimental movement classification over pose features.' },
          ],
          screenshots: [
            { label: 'POSE OVERLAY', title: 'MediaPipe Skeleton Extraction (Placeholder)', src: './assets/exercise-pose-overlay.png' },
          ],
          githubUrl: '',
          liveUrl: '',
          interactiveType: 'exercise',
        },
        {
          id: 'lifeos',
          index: '04',
          indexLabel: 'LifeOS',
          shortTitle: 'LifeOS',
          title: 'LifeOS — Personal Performance CLI',
          oneLiner: 'Keyboard-first Python CLI for logging study, running, and fitness progress locally.',
          category: 'Personal Software · CLI',
          statusKey: 'development',
          statusLabel: 'In Development',
          cardScreenshot: './assets/lifeos-cli.png',
          keyPoints: [
            'Single Python CLI for study blocks, running sessions, and workouts',
            'Unified local structured log schema built for fast daily capture',
            'CLI-first foundation before any dashboard or automation layer',
          ],
          problemPoints: [
            'Splitting study, running, and workout logs across separate apps adds friction.',
          ],
          solutionPoints: [
            'Lightweight Python CLI with short commands for immediate post-session logging.',
            'Clean local schema kept versioned via Git.',
          ],
          architecture:
            'Terminal Input → Python CLI Parser → Activity Modules (Study / Run / Fitness) → Local Structured Log.',
          decisions: [
            'Started CLI-first to lock down ergonomics and schema before UI work.',
            'Kept input syntax minimal so daily logging takes seconds.',
          ],
          limitations: [
            'Local Python CLI only—no web dashboard or cloud sync yet.',
          ],
          stackDetails: [
            { name: 'Python CLI', role: 'Command parsing, modular activity tracking, and local log I/O.' },
            { name: 'Git & GitHub', role: 'Incremental version control across iterations.' },
          ],
          screenshots: [
            { label: 'CLI CAPTURE', title: 'LifeOS Terminal Workflow (Placeholder)', src: './assets/lifeos-cli.png' },
          ],
          githubUrl: '',
          liveUrl: '',
          interactiveType: 'lifeos',
        },
      ],

      /* Interactive Playground Data (Used inside Dedicated Project Views) */
      fynnSimulator: [
        { id: 'start', cmd: '/start', activeNodes: ['tg', 'master', 'router', 'sheets'], input: '/start', reply: 'Personal Google Sheet link ready (auto-provisioned via Drive API if new user) + command list.' },
        { id: 'receipt', cmd: 'Receipt Photo', activeNodes: ['tg', 'master', 'router', 'llm', 'sheets'], input: '[Photo] Store receipt / transfer', reply: 'Base64 → 9Router + Gemini Vision → Parse & Pecah JSON → rows appended to Ledger.' },
        { id: 'saldo', cmd: '/saldo', activeNodes: ['tg', 'master', 'router', 'sheets'], input: '/saldo', reply: 'Reads Dashboard tab directly (no LLM call): account balances, available to spend, monthly metrics.' },
        { id: 'goal', cmd: '/goal', activeNodes: ['tg', 'master', 'router', 'sheets'], input: '/goal', reply: 'Reads Sinking Funds tab directly: savings progress bars, gap, and target dates.' },
        { id: 'roast', cmd: '/roast', activeNodes: ['tg', 'master', 'router', 'sheets', 'llm'], input: '/roast', reply: 'Aggregates 7-day Ledger rows in JS → sends to AI Roasting via 9Router → weekly evaluation.' },
        { id: 'undo', cmd: '/undo', activeNodes: ['tg', 'master', 'router', 'sheets'], input: '/undo', reply: 'Checks latest Ledger row via "Aman Dihapus?" guardrail → safely deletes last transaction.' },
      ],

      exerciseStages: [
        { id: 'landmarks', step: '01', name: 'Pose Landmarks', planned: false, desc: 'MediaPipe extracts 2D/3D normalized coordinates (shoulder, hip, knee, ankle) per frame.', joints: ['shoulder', 'hip', 'knee', 'ankle'] },
        { id: 'features', step: '02', name: 'Joint Angles', planned: false, desc: 'Computes relative hip/knee flexion angles to stay robust across camera distances.', joints: ['hip', 'knee'] },
        { id: 'classify', step: '03', name: 'ML Classification', planned: false, desc: 'Experimental Python classifiers trained on pose feature vectors (no finalized accuracy claim yet).', joints: ['shoulder', 'hip', 'knee'] },
        { id: 'sequence', step: '04', name: 'Form Feedback', planned: true, desc: 'Planned next stage: evaluating full repetition sequences and posture deviations.', joints: ['shoulder', 'hip', 'knee', 'ankle'] },
      ],

      lifeosFlows: [
        { id: 'study', cmd: 'log study', planned: false, prompt: '$ python lifeos.py log study --topic "System Architecture" --duration 60m', out: '[SAVED] Study block recorded in local log.' },
        { id: 'run', cmd: 'log run', planned: false, prompt: '$ python lifeos.py log run --distance 5km --notes "easy pace"', out: '[SAVED] Running session recorded under unified schema.' },
        { id: 'fit', cmd: 'log fitness', planned: false, prompt: '$ python lifeos.py log fitness --session "strength"', out: '[SAVED] Workout logged locally.' },
        { id: 'plan', cmd: 'export (planned)', planned: true, prompt: '# Planned roadmap — not built yet', out: '[PLANNED] Weekly CLI summaries and CSV/JSON export.' },
      ],

      /* Live 26-Material Flooring Dataset (9 Categories) */
      knnDemo: {
        presets: [
          { id: 'kitchen', label: 'Kitchen · Rp420k', budget: 420, rule: 'WR ≥ 7 · D ≥ 8 · ≤ Rp462k', check: (p) => p.wr >= 7 && p.d >= 8 },
          { id: 'bathroom', label: 'Bathroom · Rp480k', budget: 480, rule: 'WR ≥ 8 · SR ≥ 8 · D ≥ 7 · ≤ Rp528k', check: (p) => p.wr >= 8 && p.sr >= 8 && p.d >= 7 },
          { id: 'garage', label: 'Garage · Rp580k', budget: 580, rule: 'TR ≥ 8 · D ≥ 9 · ≤ Rp638k', check: (p) => p.tr >= 8 && p.d >= 9 },
          { id: 'living', label: 'Living · Rp750k', budget: 750, rule: 'D ≥ 7 · ≤ Rp825k', check: (p) => p.d >= 7 },
        ],
        points: [
          { id: 'porcelain', label: 'Porcelain Tile', cat: 'Ceramic & Tile', cost: 388, wr: 9, m: 9, d: 9, sr: 8, tr: 9 },
          { id: 'quarry', label: 'Quarry Tile', cat: 'Ceramic & Tile', cost: 338, wr: 7, m: 7, d: 8, sr: 9, tr: 8 },
          { id: 'terracotta', label: 'Terracotta', cat: 'Ceramic & Tile', cost: 328, wr: 5, m: 5, d: 7, sr: 8, tr: 7 },
          { id: 'cement-tile', label: 'Cement Tile', cat: 'Ceramic & Tile', cost: 485, wr: 7, m: 6, d: 8, sr: 8, tr: 8 },
          { id: 'mosaic', label: 'Mosaic Tile', cat: 'Ceramic & Tile', cost: 523, wr: 9, m: 6, d: 7, sr: 9, tr: 7 },
          { id: 'granite', label: 'Granite', cat: 'Natural Stone', cost: 575, wr: 9, m: 8, d: 10, sr: 7, tr: 10 },
          { id: 'marble', label: 'Marble', cat: 'Natural Stone', cost: 1020, wr: 6, m: 5, d: 8, sr: 6, tr: 8 },
          { id: 'travertine', label: 'Travertine', cat: 'Natural Stone', cost: 920, wr: 6, m: 5, d: 8, sr: 8, tr: 7 },
          { id: 'limestone', label: 'Limestone', cat: 'Natural Stone', cost: 795, wr: 5, m: 5, d: 7, sr: 8, tr: 7 },
          { id: 'slate', label: 'Slate', cat: 'Natural Stone', cost: 525, wr: 7, m: 6, d: 8, sr: 9, tr: 8 },
          { id: 'quartzite', label: 'Quartzite', cat: 'Natural Stone', cost: 1235, wr: 8, m: 6, d: 10, sr: 8, tr: 10 },
          { id: 'sandstone', label: 'Sandstone', cat: 'Natural Stone', cost: 525, wr: 6, m: 5, d: 7, sr: 8, tr: 7 },
          { id: 'solid-hardwood', label: 'Solid Hardwood', cat: 'Wood', cost: 773, wr: 4, m: 4, d: 9, sr: 7, tr: 7 },
          { id: 'engineered-wood', label: 'Engineered Wood', cat: 'Wood', cost: 530, wr: 5, m: 6, d: 8, sr: 7, tr: 7 },
          { id: 'parquet', label: 'Parquet', cat: 'Wood', cost: 628, wr: 4, m: 5, d: 8, sr: 7, tr: 7 },
          { id: 'bamboo', label: 'Bamboo Flooring', cat: 'Bio-based', cost: 480, wr: 5, m: 7, d: 8, sr: 7, tr: 7 },
          { id: 'cork', label: 'Cork', cat: 'Bio-based', cost: 513, wr: 5, m: 7, d: 6, sr: 8, tr: 6 },
          { id: 'lvt', label: 'LVT', cat: 'Synthetic', cost: 310, wr: 9, m: 9, d: 7, sr: 8, tr: 8 },
          { id: 'spc', label: 'SPC Flooring', cat: 'Synthetic', cost: 318, wr: 9, m: 9, d: 8, sr: 7, tr: 8 },
          { id: 'rubber', label: 'Rubber Flooring', cat: 'Synthetic', cost: 458, wr: 8, m: 8, d: 9, sr: 9, tr: 9 },
          { id: 'polished-concrete', label: 'Polished Concrete', cat: 'Cement', cost: 515, wr: 8, m: 8, d: 9, sr: 5, tr: 9 },
          { id: 'microcement', label: 'Microcement', cat: 'Cement', cost: 700, wr: 7, m: 7, d: 8, sr: 7, tr: 8 },
          { id: 'terrazzo', label: 'Terrazzo', cat: 'Composite', cost: 640, wr: 8, m: 7, d: 9, sr: 7, tr: 9 },
          { id: 'epoxy', label: 'Epoxy Flooring', cat: 'Resin', cost: 595, wr: 10, m: 10, d: 9, sr: 7, tr: 9 },
          { id: 'linoleum', label: 'Linoleum', cat: 'Resilient', cost: 375, wr: 7, m: 8, d: 8, sr: 8, tr: 8 },
          { id: 'prem-stone', label: 'Premium Natural Stone', cat: 'Natural Stone', cost: 1185, wr: 7, m: 5, d: 9, sr: 8, tr: 9 },
        ],
      },

      exploring: [
        {
          id: 'ai-agents',
          code: '01 / 04',
          label: 'AI Agents & Workflows',
          short: 'AI Agents',
          desc: 'Orchestrating tool-calling workflows with clear routing, deterministic guardrails, and state isolation.',
          linkedProjects: ['fynn-ai'],
          tools: [
            { name: 'n8n', short: 'n8n', role: 'Event-driven 8-branch workflow engine orchestrating Telegram triggers, AI calls, and sheet writes.', projects: ['fynn-ai'] },
            { name: 'Telegram Bot API', short: 'Telegram API', role: 'Conversational front-end handling commands (/saldo, /goal, /roast, /undo) and receipt uploads.', projects: ['fynn-ai'] },
            { name: 'JavaScript', short: 'JavaScript', role: 'Custom Code nodes for JSON fan-out parsing, anti-spam checks, and 7-day summaries.', projects: ['fynn-ai'] },
            { name: 'OAuth2', short: 'OAuth2', role: 'Authenticated Google Drive & Sheets access for multi-tenant workspace provisioning.', projects: ['fynn-ai'] },
          ],
        },
        {
          id: 'llm-eng',
          code: '02 / 04',
          label: 'LLM Engineering',
          short: 'LLM Eng',
          desc: 'Multimodal extraction (text + receipt images), structured JSON outputs, and gateway fallback routing.',
          linkedProjects: ['fynn-ai'],
          tools: [
            { name: 'Gemini Multimodal API', short: 'Gemini API', role: 'Parses natural-language messages and Base64 receipt photos into structured transaction arrays.', projects: ['fynn-ai'] },
            { name: '9Router', short: '9Router', role: 'Local LLM gateway routing inference requests across providers to manage availability and limits.', projects: ['fynn-ai'] },
            { name: 'JSON Guardrails', short: 'JSON Guardrails', role: 'Validation and fan-out/fan-in schema normalization before appending records to ledgers.', projects: ['fynn-ai'] },
          ],
        },
        {
          id: 'sys-arch',
          code: '03 / 04',
          label: 'System Architecture & Backend',
          short: 'Sys Arch',
          desc: 'Multi-tenant data boundaries, clean schemas, CLI ergonomics, and web deployment foundations.',
          linkedProjects: ['fynn-ai', 'building-material-dss', 'lifeos'],
          tools: [
            { name: 'Google Drive & Sheets API', short: 'Drive & Sheets', role: 'Auto-duplicates spreadsheet templates per Chat ID to isolate user workspaces.', projects: ['fynn-ai'] },
            { name: 'Ngrok', short: 'Ngrok', role: 'Webhook tunneling connecting Telegram updates to local self-hosted n8n.', projects: ['fynn-ai'] },
            { name: 'Streamlit', short: 'Streamlit', role: 'Live web deployment layer for the 26-material Flooring Recommender KNN app.', projects: ['building-material-dss'] },
            { name: 'Python CLI', short: 'Python CLI', role: 'Modular local command-line tracker powering LifeOS study, running, and fitness logs.', projects: ['lifeos'] },
            { name: 'Git & GitHub', short: 'Git & GitHub', role: 'Source control and iterative version management across projects.', projects: ['building-material-dss', 'lifeos'] },
          ],
        },
        {
          id: 'ml',
          code: '04 / 04',
          label: 'Machine Learning & Vision',
          short: 'ML & CV',
          desc: 'Hybrid rule + distance-based recommendation systems and pose-based feature extraction.',
          linkedProjects: ['building-material-dss', 'exercise-form-classification'],
          tools: [
            { name: 'Python', short: 'Python', role: 'Primary language for ML pipelines, feature engineering, and recommender logic.', projects: ['building-material-dss', 'exercise-form-classification', 'lifeos'] },
            { name: 'scikit-learn', short: 'scikit-learn', role: 'StandardScaler + weighted Euclidean NearestNeighbors (k=3) across 26 flooring materials.', projects: ['building-material-dss'] },
            { name: 'Rule-Based Hard Filter', short: 'Rule Filter', role: 'Domain-knowledge architectural constraints (WR, SR, TR, Durability & 1.10× ceiling).', projects: ['building-material-dss'] },
            { name: 'MediaPipe', short: 'MediaPipe', role: 'Extracts normalized human skeletal landmarks for exercise posture feature experiments.', projects: ['exercise-form-classification'] },
          ],
        },
      ],
    };

    const state = {
      activeProjectId: null,
      selectedWorkId: 'fynn-ai',
      projectTab: 'overview',
      fynnCmdId: 'receipt',
      exerciseStageId: 'landmarks',
      exerciseFlexed: false,
      lifeosCmdId: 'study',
      knnPresetId: 'kitchen',
      knnK: 3,
      knnViewMode: 'concept',
      knnMobileEmbed: false,
      activeExploreId: 'ai-agents',
      activeToolName: 'n8n',
      orbitSelectionKind: 'topic',
      orbitPaused: false,
      cmdIndex: 0,
      lastFocus: null,
    };

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

    /* Multi-format profile photo loader so ./assets/profile.jpg, .png, or original WhatsApp filename all work automatically */
    const PROFILE_PHOTO_PATHS = [
      './assets/profile.jpg',
      './assets/profile.jpeg',
      './assets/profile.png',
      './assets/WhatsApp Image 2026-12-26 at 9.46.06 PM.jpeg',
      './profile.jpg',
      './profile.jpeg',
      './profile.png',
      './WhatsApp Image 2026-12-26 at 9.46.06 PM.jpeg',
      './assets/image_2ea82c.png',
    ];
    window.handleProfileImgError = function handleProfileImgError(img) {
      const nextStep = parseInt(img.getAttribute('data-fallback-step') || '0', 10) + 1;
      if (nextStep < PROFILE_PHOTO_PATHS.length) {
        img.setAttribute('data-fallback-step', String(nextStep));
        img.src = encodeURI(PROFILE_PHOTO_PATHS[nextStep]);
      } else {
        img.style.display = 'none';
        const ph = document.getElementById('profilePhotoPlaceholder');
        if (ph) ph.style.display = 'flex';
      }
    };

    function bindProfileLocalPreview() {
      const input = document.getElementById('profileLocalPreviewInput');
      const img = document.getElementById('profilePhotoImg');
      const ph = document.getElementById('profilePhotoPlaceholder');
      if (!input || !img) return;
      input.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        img.onerror = null;
        img.src = url;
        img.style.display = 'block';
        if (ph) ph.style.display = 'none';
        showToast('Preview foto aktif (simpan ke folder assets/profile.jpg untuk Vercel)');
      });
    }

    function esc(s) {
      return String(s ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function statusDot(key, label) {
      const dotClass =
        key === 'operational'
          ? 'bg-emerald-600'
          : key === 'deployed'
          ? 'bg-gold'
          : 'bg-rulestrong';
      return `
        <span class="inline-flex items-center gap-1.5 max-w-full font-mono text-[10px] uppercase tracking-[0.08em] text-slatewarm leading-snug">
          <span class="w-1.5 h-1.5 rounded-full shrink-0 ${dotClass}"></span>
          <span class="break-words">${esc(label)}</span>
        </span>
      `;
    }

    /* Authentic mini App UI previews (automatically replaced if real screenshot exists in ./assets/) */
    function renderAppPreview(p) {
      let mockup = '';
      if (p.interactiveType === 'fynn') {
        mockup = `
          <div class="w-full h-full bg-[#171A1F] text-[#E6E4DF] p-4 sm:p-5 flex flex-col justify-between font-mono text-[10px] select-none">
            <div class="flex items-center justify-between border-b border-white/10 pb-2">
              <div class="flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-gold"></span>
                <span class="font-bold text-[11px] text-white">Fynn Bot</span>
                <span class="text-white/40 text-[9px]">Telegram · n8n</span>
              </div>
              <span class="text-gold text-[9px]">9Router</span>
            </div>
            <div class="space-y-2 my-auto py-2">
              <div class="flex justify-end">
                <span class="px-2.5 py-1 rounded-md bg-[#2B5278] text-white text-[10px]">/saldo</span>
              </div>
              <div class="rounded-md bg-[#222831] border border-white/10 p-3 space-y-1.5 max-w-[86%]">
                <p class="text-gold font-bold text-[10px]">RINGKASAN KEUANGAN</p>
                <div class="grid grid-cols-2 gap-x-3 gap-y-1 text-[9.5px] text-white/80">
                  <span>• Ledger Sync</span><span class="text-right text-emerald-400">Isolated</span>
                  <span>• Gemini Vision</span><span class="text-right text-gold">JSON Ready</span>
                </div>
              </div>
            </div>
            <div class="flex items-center justify-between text-[9px] text-white/45 border-t border-white/10 pt-2">
              <span>/goal · /roast · /undo</span>
              <span class="text-gold/90">Multi-Tenant</span>
            </div>
          </div>
        `;
      } else if (p.interactiveType === 'knn') {
        mockup = `
          <div class="w-full h-full bg-paper text-ink flex select-none font-mono text-[9.5px]">
            <div class="w-[34%] bg-linen/90 border-r border-rule p-3 sm:p-4 flex flex-col justify-between">
              <div class="space-y-2">
                <p class="text-[8.5px] uppercase text-golddark font-bold">Filters</p>
                <div class="px-2 py-1 rounded bg-paper border border-rule text-[9px]">Kitchen</div>
                <div class="px-2 py-1 rounded bg-paper border border-rule text-[9px]">Rp420k/m²</div>
                <div class="px-2 py-1 rounded bg-paper border border-rule text-[9px]">K = 3 · 3:1</div>
              </div>
              <span class="text-[8.5px] text-muted">26 Materials</span>
            </div>
            <div class="flex-1 p-3 sm:p-4 flex flex-col justify-between bg-ivory/40">
              <div class="flex items-center justify-between">
                <span class="font-sans font-bold text-xs text-ink">Top-3 Matches</span>
                <span class="text-[8.5px] text-golddark font-bold">KNN + Rules</span>
              </div>
              <div class="space-y-1.5">
                <div class="px-2.5 py-1.5 rounded bg-paper border border-gold flex items-center justify-between">
                  <span class="font-bold text-ink">#1 Porcelain Tile</span>
                  <span class="text-golddark">Rp388k</span>
                </div>
                <div class="px-2.5 py-1.5 rounded bg-paper border border-rule flex items-center justify-between">
                  <span class="text-slatewarm">#2 Linoleum</span>
                  <span class="text-muted">Rp375k</span>
                </div>
                <div class="px-2.5 py-1.5 rounded bg-paper border border-rule flex items-center justify-between">
                  <span class="text-slatewarm">#3 Rubber Floor</span>
                  <span class="text-muted">Rp458k</span>
                </div>
              </div>
              <div class="text-[8.5px] text-muted flex justify-between">
                <span>StandardScaler</span>
                <span class="text-ink font-bold">Streamlit Live</span>
              </div>
            </div>
          </div>
        `;
      } else if (p.interactiveType === 'exercise') {
        mockup = `
          <div class="w-full h-full bg-[#1C1B19] text-ivory p-4 sm:p-5 flex items-center justify-between gap-4 font-mono select-none">
            <div class="space-y-2 max-w-[56%]">
              <span class="inline-block px-2 py-0.5 rounded bg-gold/20 text-gold text-[8.5px] font-bold">MEDIAPIPE POSE</span>
              <p class="font-sans font-semibold text-xs sm:text-sm text-white leading-tight">Skeletal Joint Angle Extractor</p>
              <div class="space-y-0.5 text-[9.5px] text-white/65">
                <p>HIP_ANGLE : <span class="text-gold">78°</span></p>
                <p>KNEE_FLEX : <span class="text-gold">84°</span></p>
                <p>PIPELINE  : <span class="text-white/90">Prototype</span></p>
              </div>
            </div>
            <svg viewBox="0 0 100 100" class="w-28 h-28 sm:w-32 sm:h-32 shrink-0 bg-white/[0.04] rounded-md border border-white/10">
              <circle cx="54" cy="22" r="6" fill="none" stroke="#F9F7F2" stroke-width="1.6" />
              <line x1="52" y1="28" x2="40" y2="54" stroke="#F9F7F2" stroke-width="2" />
              <line x1="40" y1="54" x2="64" y2="64" stroke="#B88E35" stroke-width="2.2" />
              <line x1="64" y1="64" x2="48" y2="88" stroke="#B88E35" stroke-width="2.2" />
              <circle cx="52" cy="28" r="2.8" fill="#F9F7F2" />
              <circle cx="40" cy="54" r="3.4" fill="#B88E35" />
              <circle cx="64" cy="64" r="3.4" fill="#B88E35" />
              <circle cx="48" cy="88" r="2.8" fill="#F9F7F2" />
            </svg>
          </div>
        `;
      } else {
        mockup = `
          <div class="w-full h-full bg-ink text-ivory p-4 sm:p-5 flex flex-col justify-between font-mono text-[10px] select-none">
            <div class="flex items-center justify-between border-b border-white/10 pb-2">
              <div class="flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-gold"></span>
                <span class="text-white/80 text-[9.5px]">lifeos-cli — python</span>
              </div>
              <span class="text-white/40 text-[8.5px]">local log</span>
            </div>
            <div class="space-y-2 my-auto py-2 text-[9.5px] leading-snug">
              <p class="text-gold truncate">$ python lifeos.py log study -t "Sys Arch" 60m</p>
              <p class="text-emerald-400">[SAVED] study_block → logs/2026.json</p>
              <p class="text-gold truncate">$ python lifeos.py log run --dist 5km</p>
              <p class="text-white/75">[SAVED] run_session → unified schema</p>
            </div>
            <div class="flex items-center justify-between text-[8.5px] text-white/45 border-t border-white/10 pt-2">
              <span>study · run · fitness</span>
              <span class="text-gold">CLI-First</span>
            </div>
          </div>
        `;
      }

      const imgOverlay = p.cardScreenshot
        ? `<img src="${esc(p.cardScreenshot)}" alt="${esc(p.shortTitle)} preview" loading="lazy" class="absolute inset-0 w-full h-full object-cover object-top bg-ivory" onerror="this.remove()" />`
        : '';

      return `<div class="relative w-full h-full">${mockup}${imgOverlay}</div>`;
    }

    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('opacity-0', 'translate-y-2');
      clearTimeout(showToast._t);
      showToast._t = setTimeout(() => el.classList.add('opacity-0', 'translate-y-2'), 2300);
    }

    function copyText(text, label) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(`${label} copied: ${text}`);
      } catch (e) {
        showToast(text);
      }
    }

    /* =========================================================================
       02 · EDITORIAL COVER FLOW × TYPOGRAPHIC PROJECT INDEX (SELECTED WORKS)
       ========================================================================= */
    function renderWorkIndex() {
      const mount = document.getElementById('workIndexList');
      if (!mount) return;

      mount.innerHTML = SITE_CONTENT.projects
        .map((p) => {
          const isSelected = p.id === state.selectedWorkId;
          const isLead = p.statusKey === 'operational';
          return `
            <button
              type="button"
              role="tab"
              id="work-tab-${p.id}"
              aria-selected="${isSelected}"
              aria-controls="workFeaturedStage"
              tabindex="${isSelected ? '0' : '-1'}"
              data-work-select="${p.id}"
              class="work-index-item w-full text-left py-3.5 pl-4 pr-3 lg:py-3.5 lg:pl-3.5 lg:pr-2 block focus-visible:outline-none ${
                isSelected ? 'bg-paper/85' : 'hover:bg-paper/45'
              }"
            >
              <div class="flex items-baseline justify-between gap-3">
                <div class="flex items-baseline gap-2.5 min-w-0">
                  <span class="font-serif italic text-xl lg:text-2xl leading-none shrink-0 ${
                    isSelected ? 'text-golddark' : 'text-muted'
                  }">${esc(p.index)}</span>
                  <span class="font-sans tracking-[-0.015em] leading-snug break-words ${
                    isSelected ? 'font-bold text-[15.5px] lg:text-[16.5px] text-ink' : 'font-medium text-[14.5px] lg:text-[15px] text-slatewarm'
                  }">${esc(p.indexLabel || p.shortTitle)}</span>
                </div>
                <span class="font-mono text-[10px] shrink-0 transition-transform ${
                  isSelected ? 'text-golddark font-bold translate-x-0' : 'text-rulestrong'
                }">${isSelected ? 'ACTIVE' : '→'}</span>
              </div>

              <div class="mt-1.5 pl-7 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 min-w-0">
                <span class="font-mono text-[9.5px] uppercase tracking-[0.09em] text-muted leading-snug">
                  ${esc(p.category)}
                </span>
                <div class="flex flex-wrap items-center gap-1.5 min-w-0">
                  ${isLead ? '<span class="font-mono text-[9px] uppercase tracking-wider text-golddark font-bold">Lead ·</span>' : ''}
                  ${statusDot(p.statusKey, p.statusLabel)}
                </div>
              </div>
            </button>
          `;
        })
        .join('');
    }

    function renderWorkStage(animate = true) {
      const mount = document.getElementById('workFeaturedStage');
      if (!mount) return;

      const idx = Math.max(
        0,
        SITE_CONTENT.projects.findIndex((x) => x.id === state.selectedWorkId)
      );
      const p = SITE_CONTENT.projects[idx] || SITE_CONTENT.projects[0];
      const prevP = SITE_CONTENT.projects[(idx - 1 + SITE_CONTENT.projects.length) % SITE_CONTENT.projects.length];
      const nextP = SITE_CONTENT.projects[(idx + 1) % SITE_CONTENT.projects.length];
      const stackSummary = p.stackDetails.slice(0, 5).map((s) => s.name).join(' · ');

      mount.setAttribute('aria-labelledby', `work-tab-${p.id}`);
      mount.innerHTML = `
        <article class="${animate ? 'cover-reveal' : ''} space-y-3.5">
          <!-- Editorial Metadata & Cover Step Header -->
          <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-rule font-mono text-[10px] uppercase tracking-[0.1em]">
            <div class="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
              <span class="text-golddark font-bold">COVER ${esc(p.index)} / 0${SITE_CONTENT.projects.length}</span>
              <span class="text-rulestrong">·</span>
              <span class="text-muted">${esc(p.category)}</span>
              <span class="text-rulestrong hidden sm:inline">·</span>
              <span class="hidden sm:inline-flex">${statusDot(p.statusKey, p.statusLabel)}</span>
            </div>

            <div class="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                data-work-select="${prevP.id}"
                aria-label="Previous project: ${esc(prevP.shortTitle)}"
                class="min-w-[34px] min-h-[30px] px-2 py-0.5 border border-rule bg-paper/80 text-slatewarm hover:border-golddark hover:text-ink transition-colors"
              >←</button>
              <button
                type="button"
                data-work-select="${nextP.id}"
                aria-label="Next project: ${esc(nextP.shortTitle)}"
                class="min-w-[34px] min-h-[30px] px-2 py-0.5 border border-rule bg-paper/80 text-slatewarm hover:border-golddark hover:text-ink transition-colors"
              >→</button>
            </div>
          </div>

          <!-- Editorial Cover Flow Preview Stage (Spacious on Mobile, Controlled 1-Viewport on Desktop) -->
          <div class="relative pt-0.5 pb-1.5">
            <!-- Subtle editorial back-folio sheets hinting at cover-flow depth -->
            <div aria-hidden="true" class="hidden sm:block pointer-events-none absolute top-2.5 -right-2 bottom-3.5 w-5 border-y border-r border-rule/80 bg-linen/70"></div>
            <div aria-hidden="true" class="hidden sm:block pointer-events-none absolute top-4 -right-3.5 bottom-5 w-3 border-y border-r border-rule/55 bg-ivory/80"></div>

            <button
              type="button"
              data-open-project="${p.id}"
              aria-label="Open case study for ${esc(p.shortTitle)}"
              class="cover-plate group relative z-10 block w-full h-[205px] sm:h-[240px] lg:h-[clamp(200px,31svh,295px)] border border-rule bg-ivory overflow-hidden text-left"
            >
              <span aria-hidden="true" class="pointer-events-none absolute top-2 left-2 z-20 w-2.5 h-2.5 border-t border-l border-gold/85"></span>
              <span aria-hidden="true" class="pointer-events-none absolute bottom-2 right-2 z-20 w-2.5 h-2.5 border-b border-r border-gold/85"></span>
              <div class="cover-preview-zoom w-full h-full">
                ${renderAppPreview(p)}
              </div>
              <span class="pointer-events-none absolute bottom-2 left-2.5 right-2.5 max-w-max z-20 px-2 py-0.5 bg-ink/85 text-ivory font-mono text-[9.5px] uppercase tracking-[0.09em] truncate">
                FIG ${esc(p.index)} · ${esc(p.statusLabel)}
              </span>
            </button>
          </div>

          <!-- Editorial Title, Narrative & Compact Technical Ledger (Integrated, Unboxed) -->
          <div class="space-y-3">
            <div class="space-y-1.5">
              <div class="sm:hidden">
                ${statusDot(p.statusKey, p.statusLabel)}
              </div>
              <h3 class="font-sans font-bold text-[21px] sm:text-[26px] lg:text-[28px] tracking-[-0.025em] leading-[1.15] text-ink">
                <button type="button" data-open-project="${p.id}" class="text-left hover:text-golddark transition-colors">
                  ${esc(p.title)}
                </button>
              </h3>
              <p class="text-[13.5px] sm:text-[14.5px] text-slatewarm leading-relaxed max-w-[64ch]">
                ${esc(p.oneLiner)}
              </p>
            </div>

            <!-- Concise 3-Point Engineering Highlights -->
            <ul class="grid grid-cols-1 sm:grid-cols-3 gap-y-2 sm:gap-y-0 sm:gap-x-4 pt-2.5 border-t border-rule text-[12.5px] text-slatewarm leading-snug">
              ${p.keyPoints
                .slice(0, 3)
                .map(
                  (kp, kIdx) => `
                  <li class="flex items-baseline gap-2 ${kIdx > 0 ? 'sm:border-l sm:border-rule sm:pl-3.5' : ''}">
                    <span class="font-mono text-[10px] font-bold text-golddark shrink-0">0${kIdx + 1}</span>
                    <span>${esc(kp)}</span>
                  </li>
                `
                )
                .join('')}
            </ul>

            <!-- Action Row & Stack Metadata (Always Visible Inside Composition) -->
            <div class="pt-3 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div class="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  data-open-project="${p.id}"
                  class="min-h-[42px] px-4 sm:px-5 py-2 rounded-md bg-ink text-ivory font-mono text-[11px] uppercase tracking-wider hover:bg-golddark transition-colors"
                >
                  Open Case Study →
                </button>
                ${
                  p.liveUrl
                    ? `<a href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="py-1 font-mono text-xs text-ink underline decoration-gold hover:text-golddark underline-offset-4 transition-colors">Live App ↗</a>`
                    : ''
                }
                ${
                  p.githubUrl
                    ? `<a href="${esc(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="py-1 font-mono text-xs text-slatewarm underline decoration-rule hover:decoration-gold hover:text-golddark underline-offset-4 transition-colors">GitHub ↗</a>`
                    : ''
                }
              </div>

              <span class="font-mono text-[10px] text-muted leading-snug sm:truncate max-w-full sm:max-w-[260px]" title="${esc(stackSummary)}">
                ${esc(stackSummary)}
              </span>
            </div>
          </div>
        </article>
      `;
    }

    function selectWorkProject(projectId, focusTab = false) {
      if (!SITE_CONTENT.projects.some((p) => p.id === projectId)) return;
      const changed = state.selectedWorkId !== projectId;
      state.selectedWorkId = projectId;
      renderWorkIndex();
      if (changed) renderWorkStage(true);
      if (focusTab) {
        const tabEl = document.getElementById(`work-tab-${projectId}`);
        if (tabEl) tabEl.focus();
      }
    }

    /* =========================================================================
       VIEW B: DEDICATED PROJECT DETAIL PAGE, INTERACTIVE PLAYGROUNDS & ROUTING
       ========================================================================= */
    function renderInteractivePlayground(p) {
      if (p.interactiveType === 'fynn') {
        const cmd = SITE_CONTENT.fynnSimulator.find((c) => c.id === state.fynnCmdId) || SITE_CONTENT.fynnSimulator[0];
        const nodes = [
          { id: 'tg', label: 'Telegram', sub: 'Trigger' },
          { id: 'master', label: 'Master_User', sub: 'Tenant Map' },
          { id: 'router', label: 'n8n Switch', sub: '8 Branches' },
          { id: 'llm', label: '9Router + AI', sub: 'Gemini Vision' },
          { id: 'sheets', label: 'Google Sheets', sub: 'Per-User DB' },
        ];
        return `
          <div class="sheet-editorial p-5 sm:p-7 space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-rule">
              <div>
                <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-golddark font-bold block">Interactive Architecture Trace</span>
                <p class="text-xs text-slatewarm mt-0.5">Select a Telegram command to trace its execution path across Fynn AI’s n8n workflow.</p>
              </div>
              <span class="font-mono text-[10px] text-muted uppercase">Live Workflow Map</span>
            </div>

            <div class="flex flex-wrap gap-2">
              ${SITE_CONTENT.fynnSimulator
                .map(
                  (c) => `
                  <button
                    type="button"
                    data-fynn-cmd="${c.id}"
                    class="px-3 py-1.5 rounded-md border font-mono text-[11px] transition-colors ${
                      c.id === cmd.id
                        ? 'bg-ink text-ivory border-ink font-bold'
                        : 'bg-paper text-slatewarm border-rule hover:border-golddark hover:text-ink'
                    }"
                  >${esc(c.cmd)}</button>
                `
                )
                .join('')}
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              ${nodes
                .map((n, idx) => {
                  const active = cmd.activeNodes.includes(n.id);
                  return `
                    <div class="p-3 rounded-lg border transition-colors ${
                      active ? 'bg-goldtint/70 border-gold text-ink' : 'bg-ivory/50 border-rule text-muted opacity-60'
                    }">
                      <span class="font-mono text-[9px] uppercase tracking-wider block ${active ? 'text-golddark font-bold' : 'text-muted'}">0${idx + 1}</span>
                      <span class="font-sans font-bold text-xs block mt-0.5">${esc(n.label)}</span>
                      <span class="font-mono text-[9.5px] block mt-0.5">${esc(n.sub)}</span>
                    </div>
                  `;
                })
                .join('')}
            </div>

            <div class="rounded-xl bg-ink text-ivory p-4 font-mono text-xs space-y-2">
              <div class="flex items-center justify-between text-[10px] text-white/50 border-b border-white/10 pb-2">
                <span>TELEGRAM SIMULATED TRACE</span>
                <span class="text-gold">${cmd.activeNodes.includes('llm') ? 'AI + 9Router Path' : 'Deterministic Direct Path'}</span>
              </div>
              <p><span class="text-gold font-bold">USER &gt;</span> ${esc(cmd.input)}</p>
              <p class="text-ivory/85"><span class="text-emerald-400 font-bold">FYNN &gt;</span> ${esc(cmd.reply)}</p>
            </div>
          </div>
        `;
      }

      if (p.interactiveType === 'knn') {
        const isLive = state.knnViewMode === 'live';
        const liveUrl = p.liveUrl || 'https://flooring-recommender-knn.streamlit.app/';
        const embedUrl = `${liveUrl.replace(/\/$/, '')}/?embed=true`;

        const headerToggle = `
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-rule">
            <div>
              <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-golddark font-bold block">Hybrid Interactive Demo · 26 Materials</span>
              <p class="text-xs text-slatewarm mt-0.5">Inspect the instant 2-stage KNN algorithm or launch the deployed Streamlit application on demand.</p>
            </div>
            <div class="inline-flex rounded-md border border-rule bg-ivory p-0.5 font-mono text-[11px] shrink-0 self-start">
              <button
                type="button"
                data-knn-view="concept"
                class="px-3 py-1.5 rounded transition-colors ${!isLive ? 'bg-ink text-ivory font-bold' : 'text-slatewarm hover:text-ink'}"
              >KNN Concept</button>
              <button
                type="button"
                data-knn-view="live"
                class="px-3 py-1.5 rounded transition-colors ${isLive ? 'bg-ink text-ivory font-bold' : 'text-slatewarm hover:text-ink'}"
              >Live Streamlit App</button>
            </div>
          </div>
        `;

        if (isLive) {
          const showIframeOnMobile = state.knnMobileEmbed;
          return `
            <div class="sheet-editorial p-5 sm:p-7 space-y-4">
              ${headerToggle}
              <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                <span class="text-muted">Free Streamlit instances may take ~10–30s to wake on first load.</span>
                <a href="${esc(liveUrl)}" target="_blank" rel="noopener noreferrer" class="text-golddark font-bold underline underline-offset-4 hover:text-ink">Open Fullscreen ↗</a>
              </div>

              ${
                !showIframeOnMobile
                  ? `
                  <div class="sm:hidden p-4 rounded-xl border border-rule bg-ivory/70 space-y-3">
                    <p class="text-xs text-slatewarm leading-relaxed">For the smoothest mobile experience without nested scrolling, launch the Streamlit app in a dedicated tab—or embed it inline below.</p>
                    <div class="flex flex-wrap gap-2">
                      <a href="${esc(liveUrl)}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-md bg-ink text-ivory font-mono text-[11px]">Open Streamlit App ↗</a>
                      <button type="button" data-knn-mobile-embed="true" class="px-3.5 py-2 rounded-md border border-rulestrong bg-paper font-mono text-[11px] text-ink">Load Inline Anyway</button>
                    </div>
                  </div>
                `
                  : ''
              }

              <div class="${showIframeOnMobile ? 'block' : 'hidden sm:block'} rounded-xl overflow-hidden border border-rule bg-paper">
                <iframe
                  src="${esc(embedUrl)}"
                  title="Flooring Recommender KNN — Live Streamlit Application"
                  class="w-full h-[540px] border-0"
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          `;
        }

        const { presets, points } = SITE_CONTENT.knnDemo;
        const preset = presets.find((x) => x.id === state.knnPresetId) || presets[0];

        const n = points.length;
        const meanCost = points.reduce((a, b) => a + b.cost, 0) / n;
        const meanM = points.reduce((a, b) => a + b.m, 0) / n;
        const stdCost = Math.sqrt(points.reduce((a, b) => a + Math.pow(b.cost - meanCost, 2), 0) / n) || 1;
        const stdM = Math.sqrt(points.reduce((a, b) => a + Math.pow(b.m - meanM, 2), 0) / n) || 1;

        const zCostQ = (preset.budget - meanCost) / stdCost;
        const zMQ = (10 - meanM) / stdM;
        const ceiling = preset.budget * 1.1;

        const evaluated = points
          .map((pt) => {
            const pass = preset.check(pt) && pt.cost <= ceiling;
            const zc = (pt.cost - meanCost) / stdCost;
            const zm = (pt.m - meanM) / stdM;
            const dist = Math.sqrt(3 * Math.pow(zc - zCostQ, 2) + 1 * Math.pow(zm - zMQ, 2));
            return { ...pt, pass, dist };
          })
          .sort((a, b) => a.dist - b.dist);

        const passed = evaluated.filter((pt) => pt.pass);
        const topK = passed.slice(0, Math.min(state.knnK, passed.length));

        return `
          <div class="sheet-editorial p-5 sm:p-7 space-y-5">
            ${headerToggle}

            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="flex flex-wrap gap-2">
                ${presets
                  .map(
                    (pr) => `
                    <button
                      type="button"
                      data-knn-preset="${pr.id}"
                      class="px-3 py-1.5 rounded-md border font-mono text-[11px] transition-colors ${
                        pr.id === preset.id
                          ? 'bg-ink text-ivory border-ink font-bold'
                          : 'bg-paper text-slatewarm border-rule hover:border-golddark hover:text-ink'
                      }"
                    >${esc(pr.label)}</button>
                  `
                  )
                  .join('')}
              </div>

              <div class="inline-flex items-center gap-1.5 font-mono text-[11px]">
                <span class="text-muted">K =</span>
                ${[1, 3, 5]
                  .map(
                    (kVal) => `
                    <button
                      type="button"
                      data-knn-k="${kVal}"
                      class="w-7 h-7 rounded border font-bold transition-colors ${
                        state.knnK === kVal
                          ? 'bg-gold text-ink border-golddark'
                          : 'bg-paper text-slatewarm border-rule hover:border-golddark'
                      }"
                    >${kVal}</button>
                  `
                  )
                  .join('')}
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
              <div class="md:col-span-5 p-4 rounded-xl border border-rule bg-ivory/70 space-y-2.5 font-mono text-[11px]">
                <span class="text-[10px] uppercase tracking-wider text-golddark font-bold block">Stage 1 · Hard Filter</span>
                <p class="text-ink font-bold">${esc(preset.rule)}</p>
                <p class="text-slatewarm text-[10.5px]">Passed: <strong class="text-ink">${passed.length} / ${n}</strong> materials</p>
                <p class="text-muted text-[10px]">Stage 2: StandardScaler (μ=${Math.round(meanCost)}k, σ=${Math.round(stdCost)}k) + Weighted Euclidean [3:1] Cost vs Maintenance (target M=10).</p>
                <button type="button" data-knn-view="live" class="mt-1 inline-block text-golddark font-bold underline underline-offset-4 hover:text-ink">
                  Load Live Streamlit App →
                </button>
              </div>

              <div class="md:col-span-7 space-y-2">
                ${
                  topK.length
                    ? topK
                        .map(
                          (item, idx) => `
                          <div class="p-3.5 rounded-xl border ${
                            idx === 0 ? 'border-gold bg-goldtint/45' : 'border-rule bg-paper'
                          } flex items-center justify-between gap-3">
                            <div class="min-w-0">
                              <div class="flex items-center gap-2">
                                <span class="font-mono text-[10px] font-bold text-golddark">#${idx + 1}</span>
                                <span class="font-sans font-bold text-sm text-ink truncate">${esc(item.label)}</span>
                                <span class="font-mono text-[9.5px] text-muted hidden sm:inline">· ${esc(item.cat)}</span>
                              </div>
                              <p class="font-mono text-[10px] text-slatewarm mt-1">
                                WR ${item.wr} · M ${item.m} · D ${item.d} · SR ${item.sr} · TR ${item.tr}
                              </p>
                            </div>
                            <div class="text-right shrink-0 font-mono">
                              <span class="text-xs font-bold text-ink block">Rp${item.cost}k/m²</span>
                              <span class="text-[10px] text-golddark">d = ${item.dist.toFixed(3)}</span>
                            </div>
                          </div>
                        `
                        )
                        .join('')
                    : `<p class="p-4 rounded-xl border border-rule bg-ivory text-xs text-slatewarm">No materials satisfied all hard constraints for this scenario.</p>`
                }
              </div>
            </div>
          </div>
        `;
      }

      if (p.interactiveType === 'exercise') {
        const st = SITE_CONTENT.exerciseStages.find((s) => s.id === state.exerciseStageId) || SITE_CONTENT.exerciseStages[0];
        const flexed = state.exerciseFlexed;
        const hip = flexed ? { x: 42, y: 58 } : { x: 50, y: 52 };
        const knee = flexed ? { x: 66, y: 66 } : { x: 54, y: 72 };
        const ankle = { x: 49, y: 90 };
        const shoulder = flexed ? { x: 56, y: 30 } : { x: 50, y: 26 };

        return `
          <div class="sheet-editorial p-5 sm:p-7 space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-rule">
              <div>
                <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-golddark font-bold block">Conceptual Pose-Estimation Pipeline</span>
                <p class="text-xs text-slatewarm mt-0.5">Illustrative walkthrough distinguishing active MediaPipe prototype stages from planned work.</p>
              </div>
              <div class="inline-flex rounded-md border border-rule bg-ivory p-0.5 font-mono text-[10.5px]">
                <button type="button" data-ex-posture="upright" class="px-2.5 py-1 rounded ${!flexed ? 'bg-ink text-ivory font-bold' : 'text-slatewarm'}">Upright</button>
                <button type="button" data-ex-posture="flexed" class="px-2.5 py-1 rounded ${flexed ? 'bg-ink text-ivory font-bold' : 'text-slatewarm'}">Squat Flex</button>
              </div>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
              ${SITE_CONTENT.exerciseStages
                .map(
                  (s) => `
                  <button
                    type="button"
                    data-ex-stage="${s.id}"
                    class="p-3 rounded-lg border text-left transition-colors ${
                      s.id === st.id
                        ? 'bg-ink text-ivory border-ink'
                        : 'bg-paper text-slatewarm border-rule hover:border-golddark'
                    }"
                  >
                    <div class="flex items-center justify-between font-mono text-[9.5px]">
                      <span class="${s.id === st.id ? 'text-gold' : 'text-muted'}">${esc(s.step)}</span>
                      <span class="${s.planned ? 'text-amber-500' : 'text-emerald-500'}">${s.planned ? 'Planned' : 'Active'}</span>
                    </div>
                    <span class="font-sans font-bold text-xs block mt-1">${esc(s.name)}</span>
                  </button>
                `
                )
                .join('')}
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div class="sm:col-span-4 rounded-xl bg-ink p-4 flex items-center justify-center">
                <svg viewBox="0 0 100 105" class="w-36 h-36">
                  <circle cx="${shoulder.x}" cy="${shoulder.y - 10}" r="6" fill="none" stroke="#F9F7F2" stroke-width="1.6" />
                  <line x1="${shoulder.x}" y1="${shoulder.y}" x2="${hip.x}" y2="${hip.y}" stroke="#F9F7F2" stroke-width="2" />
                  <line x1="${hip.x}" y1="${hip.y}" x2="${knee.x}" y2="${knee.y}" stroke="#B88E35" stroke-width="2.4" />
                  <line x1="${knee.x}" y1="${knee.y}" x2="${ankle.x}" y2="${ankle.y}" stroke="#B88E35" stroke-width="2.4" />
                  <circle cx="${shoulder.x}" cy="${shoulder.y}" r="3" fill="${st.joints.includes('shoulder') ? '#B88E35' : '#F9F7F2'}" />
                  <circle cx="${hip.x}" cy="${hip.y}" r="3.6" fill="${st.joints.includes('hip') ? '#B88E35' : '#F9F7F2'}" />
                  <circle cx="${knee.x}" cy="${knee.y}" r="3.6" fill="${st.joints.includes('knee') ? '#B88E35' : '#F9F7F2'}" />
                  <circle cx="${ankle.x}" cy="${ankle.y}" r="3" fill="${st.joints.includes('ankle') ? '#B88E35' : '#F9F7F2'}" />
                </svg>
              </div>
              <div class="sm:col-span-8 space-y-2">
                <div class="flex items-center gap-2 font-mono text-[10px] uppercase">
                  <span class="text-golddark font-bold">Stage ${esc(st.step)} · ${esc(st.name)}</span>
                  <span class="px-2 py-0.5 rounded border border-rule bg-ivory text-slatewarm">${st.planned ? 'Planned Work' : 'Active Exploration'}</span>
                </div>
                <p class="text-sm text-slatewarm leading-relaxed">${esc(st.desc)}</p>
                <p class="font-mono text-[11px] text-ink">
                  Conceptual Geometry (${flexed ? 'Flexed' : 'Upright'}): Hip ≈ ${flexed ? '78°' : '168°'} · Knee ≈ ${flexed ? '84°' : '174°'}
                </p>
              </div>
            </div>
          </div>
        `;
      }

      const flow = SITE_CONTENT.lifeosFlows.find((f) => f.id === state.lifeosCmdId) || SITE_CONTENT.lifeosFlows[0];
      return `
        <div class="sheet-editorial p-5 sm:p-7 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-rule">
            <div>
              <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-golddark font-bold block">Python CLI Workflow</span>
              <p class="text-xs text-slatewarm mt-0.5">Select a command to inspect LifeOS’s current local CLI behavior vs. planned roadmap.</p>
            </div>
            <span class="font-mono text-[10px] text-muted uppercase">CLI-First Scope</span>
          </div>

          <div class="flex flex-wrap gap-2">
            ${SITE_CONTENT.lifeosFlows
              .map(
                (f) => `
                <button
                  type="button"
                  data-lifeos-cmd="${f.id}"
                  class="px-3 py-1.5 rounded-md border font-mono text-[11px] transition-colors ${
                    f.id === flow.id
                      ? 'bg-ink text-ivory border-ink font-bold'
                      : 'bg-paper text-slatewarm border-rule hover:border-golddark hover:text-ink'
                  }"
                >${esc(f.cmd)}</button>
              `
              )
              .join('')}
          </div>

          <div class="rounded-xl bg-ink text-ivory p-4 font-mono text-xs space-y-2">
            <div class="flex items-center justify-between text-[10px] text-white/50 border-b border-white/10 pb-2">
              <span>lifeos-cli — python</span>
              <span class="${flow.planned ? 'text-amber-400' : 'text-emerald-400'}">${flow.planned ? 'Planned Scope' : 'Current CLI'}</span>
            </div>
            <p class="text-gold break-all">${esc(flow.prompt)}</p>
            <p class="text-ivory/85">${esc(flow.out)}</p>
          </div>
        </div>
      `;
    }

    function renderProjectDetailPage(projectId) {
      const p = SITE_CONTENT.projects.find((x) => x.id === projectId);
      if (!p) return;

      const crumb = document.getElementById('projectViewCrumb');
      if (crumb) crumb.textContent = `${p.index} / ${p.shortTitle}`;

      const body = document.getElementById('projectViewBody');
      if (!body) return;

      const tab = state.projectTab || 'overview';
      let tabPanel = '';

      if (tab === 'overview') {
        tabPanel = `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="sheet-editorial p-5 sm:p-6 space-y-3">
              <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-golddark font-bold block">Problem</span>
              <ul class="space-y-2 text-sm text-slatewarm leading-relaxed">
                ${p.problemPoints.map((pt) => `<li class="flex items-start gap-2"><span class="text-gold font-bold">•</span><span>${esc(pt)}</span></li>`).join('')}
              </ul>
            </div>
            <div class="sheet-editorial p-5 sm:p-6 space-y-3">
              <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-golddark font-bold block">Solution</span>
              <ul class="space-y-2 text-sm text-slatewarm leading-relaxed">
                ${p.solutionPoints.map((pt) => `<li class="flex items-start gap-2"><span class="text-gold font-bold">•</span><span>${esc(pt)}</span></li>`).join('')}
              </ul>
            </div>
            <div class="md:col-span-2 sheet-editorial p-5 sm:p-6 space-y-2.5">
              <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-golddark font-bold block">System Architecture</span>
              <p class="font-mono text-xs sm:text-[13px] text-ink leading-relaxed">${esc(p.architecture)}</p>
            </div>
            <div class="md:col-span-2 sheet-editorial p-5 sm:p-6 space-y-3">
              <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-golddark font-bold block">Engineering Decisions</span>
              <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slatewarm leading-relaxed">
                ${p.decisions.map((d) => `<li class="flex items-start gap-2"><span class="text-gold font-bold">•</span><span>${esc(d)}</span></li>`).join('')}
              </ul>
            </div>
          </div>
        `;
      } else if (tab === 'stack') {
        tabPanel = `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            ${p.stackDetails
              .map(
                (s) => `
                <div class="sheet-editorial p-5 space-y-1.5">
                  <span class="font-mono text-xs font-bold text-ink block">${esc(s.name)}</span>
                  <p class="text-sm text-slatewarm leading-relaxed">${esc(s.role)}</p>
                </div>
              `
              )
              .join('')}
          </div>
        `;
      } else {
        tabPanel = `
          <div class="space-y-6">
            <div class="sheet-editorial p-5 sm:p-6 space-y-3">
              <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-golddark font-bold block">Known Limitations</span>
              <ul class="space-y-2 text-sm text-slatewarm leading-relaxed">
                ${p.limitations.map((l) => `<li class="flex items-start gap-2"><span class="text-gold font-bold">•</span><span>${esc(l)}</span></li>`).join('')}
              </ul>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              ${p.screenshots
                .map(
                  (sc) => `
                  <figure class="sheet-editorial overflow-hidden">
                    <div class="relative aspect-[16/10] bg-linen/70 flex flex-col items-center justify-center p-4 text-center">
                      <span class="font-mono text-[10px] uppercase tracking-wider text-golddark font-bold">${esc(sc.label)}</span>
                      <span class="text-xs text-slatewarm mt-1">${esc(sc.title)}</span>
                      <span class="font-mono text-[9.5px] text-muted mt-1">${esc(sc.src)}</span>
                      <img
                        src="${esc(sc.src)}"
                        alt="${esc(sc.title)}"
                        loading="lazy"
                        class="absolute inset-0 w-full h-full object-cover object-top bg-ivory"
                        onerror="this.remove()"
                      />
                    </div>
                    <figcaption class="px-4 py-2.5 border-t border-rule font-mono text-[10px] text-muted flex items-center justify-between">
                      <span>${esc(sc.title)}</span>
                      <span class="text-golddark font-bold">${esc(sc.label)}</span>
                    </figcaption>
                  </figure>
                `
                )
                .join('')}
            </div>
          </div>
        `;
      }

      body.innerHTML = `
        <header class="space-y-4 pb-6 border-b border-rule">
          <div class="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em]">
            <span class="text-golddark font-bold">CASE STUDY ${esc(p.index)}</span>
            <span class="text-rulestrong">·</span>
            <span class="text-muted">${esc(p.category)}</span>
            <span class="text-rulestrong">·</span>
            ${statusDot(p.statusKey, p.statusLabel)}
          </div>
          <h1 class="font-sans font-bold text-3xl sm:text-4xl lg:text-[42px] tracking-[-0.03em] leading-[1.08] text-ink">${esc(p.title)}</h1>
          <p class="text-base text-slatewarm leading-relaxed max-w-[65ch]">${esc(p.oneLiner)}</p>

          <div class="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs">
            ${
              p.liveUrl
                ? `<a href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-md bg-ink text-ivory hover:bg-golddark transition-colors">Launch Live App ↗</a>`
                : ''
            }
            ${
              p.githubUrl
                ? `<a href="${esc(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-md border border-rulestrong bg-paper text-ink hover:border-golddark hover:text-golddark transition-colors">GitHub Repository ↗</a>`
                : `<span class="px-3 py-2 rounded-md border border-dashed border-rulestrong text-muted text-[11px]">GitHub URL · Pending</span>`
            }
          </div>
        </header>

        <section id="projectPlaygroundMount">
          ${renderInteractivePlayground(p)}
        </section>

        <section class="space-y-5">
          <div class="flex flex-wrap items-center gap-2 border-b border-rule pb-3 font-mono text-xs" role="tablist">
            <button type="button" data-project-tab="overview" class="px-3.5 py-2 rounded-md transition-colors ${tab === 'overview' ? 'bg-ink text-ivory font-bold' : 'text-slatewarm hover:text-ink'}">Overview &amp; Architecture</button>
            <button type="button" data-project-tab="stack" class="px-3.5 py-2 rounded-md transition-colors ${tab === 'stack' ? 'bg-ink text-ivory font-bold' : 'text-slatewarm hover:text-ink'}">Tech Stack (${p.stackDetails.length})</button>
            <button type="button" data-project-tab="notes" class="px-3.5 py-2 rounded-md transition-colors ${tab === 'notes' ? 'bg-ink text-ivory font-bold' : 'text-slatewarm hover:text-ink'}">Limitations &amp; Assets</button>
          </div>
          ${tabPanel}
        </section>
      `;
    }

    function openProjectPage(projectId, pushHash = true) {
      const p = SITE_CONTENT.projects.find((x) => x.id === projectId);
      if (!p) return;
      state.activeProjectId = p.id;
      state.selectedWorkId = p.id;
      state.projectTab = 'overview';

      document.getElementById('homeView').classList.add('hidden');
      document.getElementById('projectView').classList.remove('hidden');
      renderProjectDetailPage(p.id);
      syncOrbitLoop();

      if (pushHash) {
        const targetHash = `#project/${p.id}`;
        if (window.location.hash !== targetHash) {
          history.pushState(null, '', targetHash);
        }
      }
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    }

    function showHomePage(scrollSelector = null) {
      const wasInProject = Boolean(state.activeProjectId);
      state.activeProjectId = null;

      document.getElementById('projectView').classList.add('hidden');
      document.getElementById('homeView').classList.remove('hidden');

      renderWorkIndex();
      renderWorkStage(false);

      if (wasInProject && window.location.hash.startsWith('#project/')) {
        history.pushState(null, '', scrollSelector || '#top');
      }

      requestAnimationFrame(() => {
        resizeOrbitCanvas();
        syncOrbitLoop();
        if (scrollSelector) {
          const target = document.querySelector(scrollSelector);
          if (target) {
            target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
          }
        }
      });
    }

    function syncRouteFromHash() {
      const h = window.location.hash || '';
      if (h.startsWith('#project/')) {
        const id = h.replace('#project/', '').trim();
        if (SITE_CONTENT.projects.some((p) => p.id === id)) {
          openProjectPage(id, false);
          return;
        }
      }
      if (state.activeProjectId) {
        showHomePage(h && h.startsWith('#') ? h : null);
      }
    }

    /* =========================================================================
       03 · EXPLORING COMPACT INSPECTOR & TOUCH/KEYBOARD TABS
       ========================================================================= */
    function renderExploreInspector() {
      const tabsEl = document.getElementById('orbitA11yTopics');
      const detailEl = document.getElementById('exploreToolDetail');
      if (!tabsEl || !detailEl) return;

      const isCore = state.orbitSelectionKind === 'core';
      const isTool = state.orbitSelectionKind === 'tool';
      const topic = SITE_CONTENT.exploring.find((t) => t.id === state.activeExploreId) || SITE_CONTENT.exploring[0];
      const tool = topic.tools.find((tl) => tl.name === state.activeToolName) || topic.tools[0];

      tabsEl.innerHTML = `
        <button
          type="button"
          role="tab"
          aria-selected="${isCore}"
          data-orbit-core="true"
          class="px-2.5 py-1.5 sm:px-0 sm:py-1 rounded sm:rounded-none border sm:border-0 sm:border-b-2 transition-colors ${
            isCore
              ? 'bg-ink text-ivory border-ink sm:bg-transparent sm:text-ink sm:border-gold font-bold'
              : 'bg-paper/80 border-rule text-muted sm:bg-transparent sm:border-transparent hover:text-golddark'
          }"
        >AI + SYS</button>
        ${SITE_CONTENT.exploring
          .map((t) => {
            const active = !isCore && t.id === topic.id;
            return `
              <button
                type="button"
                role="tab"
                aria-selected="${active}"
                data-explore-pick="${t.id}"
                class="px-2.5 py-1.5 sm:px-0 sm:py-1 rounded sm:rounded-none border sm:border-0 sm:border-b-2 transition-colors ${
                  active
                    ? 'bg-ink text-ivory border-ink sm:bg-transparent sm:text-ink sm:border-gold font-bold'
                    : 'bg-paper/80 border-rule text-muted sm:bg-transparent sm:border-transparent hover:text-ink'
                }"
              >${esc(t.short)}</button>
            `;
          })
          .join('')}
      `;

      const projectButtons = (ids) =>
        ids
          .map((pid) => SITE_CONTENT.projects.find((p) => p.id === pid))
          .filter(Boolean)
          .map(
            (pr) => `
            <button
              type="button"
              data-open-project="${pr.id}"
              class="min-h-[36px] px-3 py-1.5 rounded-md border border-rule bg-paper font-mono text-[11px] text-ink hover:border-golddark hover:text-golddark transition-colors"
            >${esc(pr.index)} · ${esc(pr.shortTitle)} →</button>
          `
          )
          .join('');

      if (isCore) {
        const totalTools = SITE_CONTENT.exploring.reduce((sum, t) => sum + t.tools.length, 0);
        detailEl.innerHTML = `
          <div class="space-y-4 fade-up">
            <div class="space-y-1">
              <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-golddark font-bold block">System Core · Full Network Active</span>
              <h3 class="font-sans font-bold text-xl sm:text-2xl text-ink">AI + Systems Integration</h3>
              <p class="text-[13.5px] sm:text-sm text-slatewarm leading-relaxed">
                Connecting ${SITE_CONTENT.exploring.length} active exploration domains and ${totalTools} practical tools across real prototypes—from multi-tenant AI workflows to hybrid ML recommenders.
              </p>
            </div>

            <div class="space-y-2">
              <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-muted block">Explore Any Domain</span>
              <div class="flex flex-wrap gap-2">
                ${SITE_CONTENT.exploring
                  .map(
                    (t) => `
                    <button
                      type="button"
                      data-explore-pick="${t.id}"
                      class="min-h-[36px] px-3 py-1.5 rounded-md border border-rule bg-paper font-mono text-[11px] text-ink hover:border-golddark hover:text-golddark transition-colors"
                    >${esc(t.short)} (${t.tools.length})</button>
                  `
                  )
                  .join('')}
              </div>
            </div>

            <div class="space-y-2 pt-1">
              <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-muted block">Connected Projects</span>
              <div class="flex flex-wrap gap-2">${projectButtons(SITE_CONTENT.projects.map((p) => p.id))}</div>
            </div>
          </div>
        `;
        return;
      }

      if (isTool && tool) {
        detailEl.innerHTML = `
          <div class="space-y-4 fade-up">
            <div class="space-y-1">
              <div class="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                <span class="text-golddark font-bold">Outer Ring · Tech Stack</span>
                <button type="button" data-explore-pick="${topic.id}" class="py-1 text-muted hover:text-ink underline underline-offset-4">← ${esc(topic.short)}</button>
              </div>
              <h3 class="font-sans font-bold text-xl sm:text-2xl text-ink">${esc(tool.name)}</h3>
              <p class="text-[13.5px] sm:text-sm text-slatewarm leading-relaxed">${esc(tool.role)}</p>
            </div>

            <div class="space-y-2">
              <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-muted block">Tools in ${esc(topic.short)} (${topic.tools.length})</span>
              <div class="flex flex-wrap gap-2">
                ${topic.tools
                  .map(
                    (tl) => `
                    <button
                      type="button"
                      data-tool-pick="${esc(tl.name)}"
                      data-tool-topic="${topic.id}"
                      class="min-h-[34px] px-2.5 py-1 rounded-md border font-mono text-[10.5px] transition-colors ${
                        tl.name === tool.name
                          ? 'bg-ink text-ivory border-ink font-bold'
                          : 'bg-paper text-slatewarm border-rule hover:border-golddark hover:text-ink'
                      }"
                    >${esc(tl.short || tl.name)}</button>
                  `
                  )
                  .join('')}
              </div>
            </div>

            <div class="space-y-2 pt-1">
              <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-muted block">Used In</span>
              <div class="flex flex-wrap gap-2">${projectButtons(tool.projects)}</div>
            </div>
          </div>
        `;
        return;
      }

      // Inner Topic Selected — Clearly displays Associated Tech Stack on both Mobile & Desktop
      detailEl.innerHTML = `
        <div class="space-y-4 fade-up">
          <div class="space-y-1">
            <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-golddark font-bold block">Inner Ring · ${esc(topic.code)}</span>
            <h3 class="font-sans font-bold text-xl sm:text-2xl text-ink">${esc(topic.label)}</h3>
            <p class="text-[13.5px] sm:text-sm text-slatewarm leading-relaxed">${esc(topic.desc)}</p>
          </div>

          <div class="p-3.5 sm:p-0 rounded-lg sm:rounded-none border border-rule sm:border-0 bg-paper/75 sm:bg-transparent space-y-2.5">
            <div class="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.11em]">
              <span class="text-golddark sm:text-muted font-bold sm:font-normal">Associated Tech Stack (${topic.tools.length})</span>
              <span class="text-muted text-[9.5px]">Tap to inspect</span>
            </div>
            <div class="flex flex-wrap gap-2">
              ${topic.tools
                .map(
                  (tl) => `
                  <button
                    type="button"
                    data-tool-pick="${esc(tl.name)}"
                    data-tool-topic="${topic.id}"
                    class="min-h-[36px] px-3 py-1.5 rounded-md border border-rule bg-ivory/70 sm:bg-paper font-mono text-[11px] text-ink hover:border-golddark hover:bg-goldtint/40 transition-colors"
                  >${esc(tl.name)}</button>
                `
                )
                .join('')}
            </div>
          </div>

          <div class="space-y-2 pt-0.5">
            <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-muted block">Linked Projects</span>
            <div class="flex flex-wrap gap-2">${projectButtons(topic.linkedProjects)}</div>
          </div>
        </div>
      `;
    }

    /* =========================================================================
       06 · INTERACTIVE CONTACT TERMINAL
       ========================================================================= */
    const TERMINAL_RESPONSES = {
      whoami: {
        cmd: '$ whoami',
        lines: [
          'Suta Viriya Ferdinand Oey',
          'Artificial Intelligence Undergraduate · Universitas Multimedia Nusantara (UMN)',
          'Focus: AI Agents, LLM Engineering, System Architecture & Machine Learning',
        ],
      },
      email: {
        cmd: '$ contact --email',
        lines: [
          'Primary Email: ferdinand72389@gmail.com',
          'Tip: Use the COPY button on the right or click Open Email Client.',
        ],
      },
      links: {
        cmd: '$ links --profiles',
        lines: [
          'GitHub    → https://github.com/SV-Ferdinand',
          'Instagram → https://www.instagram.com/sv.ferdinand/',
          'LinkedIn  → [placeholder — URL to be added]',
        ],
      },
      status: {
        cmd: '$ status --collab',
        lines: [
          'Status: Active Undergraduate Student (UMN, Indonesia)',
          'Open to: Technical projects, AI/backend experiments, and learning collaborations.',
        ],
      },
    };

    function appendTerminalBlock(cmdKey) {
      const out = document.getElementById('terminalOutput');
      if (!out) return;
      if (cmdKey === 'clear') {
        out.innerHTML = `<p class="text-ivory/45">// terminal cleared — select a command below</p>`;
        return;
      }
      const entry = TERMINAL_RESPONSES[cmdKey];
      if (!entry) return;

      const block = document.createElement('div');
      block.className = 'space-y-1 fade-up';
      block.innerHTML = `
        <p class="text-gold font-bold">${esc(entry.cmd)}</p>
        ${entry.lines.map((line) => `<p class="text-ivory/85 break-words">${esc(line)}</p>`).join('')}
      `;
      out.appendChild(block);
      out.scrollTop = out.scrollHeight;
    }

    /* =========================================================================
       CANVAS 1: RESTORED NEURAL MESH BACKGROUND (MATCHING DEPLOYED REFERENCE)
       Calm connected nodes & subtle lines — no pulses, flashes, or bursts
       ========================================================================= */
    const meshCanvas = document.getElementById('globalNeuralCanvas');
    const meshCtx = meshCanvas.getContext('2d');
    const pointer = { x: null, y: null };
    let meshEnabled = !prefersReduced;
    let meshRafId = null;
    let meshW = 0;
    let meshH = 0;
    let meshNodes = [];
    let lastMeshTimestamp = 0;

    function initMeshNodes(w, h) {
      const isCompact = isCoarsePointer || w < 640;
      const count = isCompact
        ? Math.min(28, Math.max(22, Math.round((w * h) / 14500)))
        : Math.min(58, Math.max(42, Math.round((w * h) / 25000)));
      meshNodes = [];
      for (let i = 0; i < count; i++) {
        const depth = 0.45 + (i % 4) * 0.22;
        const isGold = i % 4 === 0;
        meshNodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 11 * depth,
          vy: (Math.random() - 0.5) * 11 * depth,
          r: (isGold ? 2.1 : 1.5) + depth * 1.15,
          gold: isGold,
          alpha: isGold ? 0.42 + depth * 0.2 : 0.2 + depth * 0.16,
        });
      }
    }

    function resizeMeshCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      meshW = window.innerWidth;
      meshH = window.innerHeight;
      meshCanvas.width = meshW * dpr;
      meshCanvas.height = meshH * dpr;
      meshCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initMeshNodes(meshW, meshH);
      drawMesh(0);
    }

    function drawMesh(dt) {
      if (!meshW || !meshH) return;
      meshCtx.clearRect(0, 0, meshW, meshH);

      const isCompact = isCoarsePointer || meshW < 640;
      const move = dt > 0 && meshEnabled && !prefersReduced;
      const maxDist = isCompact ? 132 : 168;
      const maxDistSq = maxDist * maxDist;

      // Update slow organic node drift + gentle desktop cursor proximity attraction
      for (let i = 0; i < meshNodes.length; i++) {
        const n = meshNodes[i];
        if (move) {
          n.x += n.vx * dt;
          n.y += n.vy * dt;
          if (n.x < -14) n.x = meshW + 14;
          else if (n.x > meshW + 14) n.x = -14;
          if (n.y < -14) n.y = meshH + 14;
          else if (n.y > meshH + 14) n.y = -14;

          if (!isCoarsePointer && pointer.x !== null && pointer.y !== null) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 20 && dist < 155) {
              const pull = (1 - dist / 155) * 7.5 * dt;
              n.x += (dx / dist) * pull;
              n.y += (dy / dist) * pull;
            }
          }
        }
      }

      // Draw subtle connected network lines (reference ivory/charcoal/muted-gold aesthetic)
      for (let i = 0; i < meshNodes.length; i++) {
        const a = meshNodes[i];
        for (let j = i + 1; j < meshNodes.length; j++) {
          const b = meshNodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < maxDistSq) {
            const t = 1 - Math.sqrt(dSq) / maxDist;
            const warm = a.gold || b.gold;
            meshCtx.beginPath();
            meshCtx.moveTo(a.x, a.y);
            meshCtx.lineTo(b.x, b.y);
            meshCtx.strokeStyle = warm
              ? `rgba(184,142,53,${(t * 0.24).toFixed(3)})`
              : `rgba(21,20,18,${(t * 0.135).toFixed(3)})`;
            meshCtx.lineWidth = warm ? 0.95 : 0.78;
            meshCtx.stroke();
          }
        }
      }

      // Subtle desktop pointer proximity connections (calm, no flashes)
      if (!isCoarsePointer && pointer.x !== null && pointer.y !== null) {
        const pDist = 145;
        const pDistSq = pDist * pDist;
        for (let i = 0; i < meshNodes.length; i++) {
          const n = meshNodes[i];
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < pDistSq) {
            const t = 1 - Math.sqrt(dSq) / pDist;
            meshCtx.beginPath();
            meshCtx.moveTo(n.x, n.y);
            meshCtx.lineTo(pointer.x, pointer.y);
            meshCtx.strokeStyle = `rgba(184,142,53,${(t * 0.16).toFixed(3)})`;
            meshCtx.lineWidth = 0.75;
            meshCtx.stroke();
          }
        }
      }

      // Draw network nodes with subtle restrained halos on muted-gold anchors (matches reference screenshots)
      for (let i = 0; i < meshNodes.length; i++) {
        const n = meshNodes[i];
        if (n.gold) {
          meshCtx.beginPath();
          meshCtx.arc(n.x, n.y, n.r + 3.2, 0, Math.PI * 2);
          meshCtx.fillStyle = 'rgba(184,142,53,0.09)';
          meshCtx.fill();
        }
        meshCtx.beginPath();
        meshCtx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        meshCtx.fillStyle = n.gold
          ? `rgba(184,142,53,${Math.min(0.72, n.alpha).toFixed(3)})`
          : `rgba(21,20,18,${Math.min(0.42, n.alpha).toFixed(3)})`;
        meshCtx.fill();
      }
    }

    function animateMesh(now) {
      if (!meshEnabled || prefersReduced || document.hidden) {
        meshRafId = null;
        lastMeshTimestamp = 0;
        return;
      }
      const dt = lastMeshTimestamp ? Math.min((now - lastMeshTimestamp) / 1000, 0.05) : 0.016;
      lastMeshTimestamp = now;
      drawMesh(dt);
      meshRafId = requestAnimationFrame(animateMesh);
    }

    function syncMeshLoop() {
      const btn = document.getElementById('toggleMeshBtn');
      if (btn) {
        btn.setAttribute('aria-pressed', String(meshEnabled));
        btn.textContent = meshEnabled ? 'Field: On' : 'Field: Off';
      }
      const shouldRun = meshEnabled && !prefersReduced && !document.hidden;
      if (shouldRun) {
        if (!meshRafId) {
          lastMeshTimestamp = 0;
          meshRafId = requestAnimationFrame(animateMesh);
        }
      } else {
        if (meshRafId) {
          cancelAnimationFrame(meshRafId);
          meshRafId = null;
          lastMeshTimestamp = 0;
        }
        drawMesh(0);
      }
    }

    /* =========================================================================
       CANVAS 2: 3D SOLAR-SYSTEM TWO-RING ORBITAL VISUALIZATION (PERSPECTIVE)
       ========================================================================= */
    const orbitCanvas = document.getElementById('orbitCanvas');
    const orbitCtx = orbitCanvas.getContext('2d');
    let orbitRafId = null;
    let orbitVisible = false;
    let orbitW = 0;
    let orbitH = 0;
    let lastOrbitTimestamp = 0;
    let orbitAngle = -0.35;
    let orbitClock = 0;
    let ambientPulseCooldown = 2.6;
    let orbitHoverTarget = null;
    let orbitHitTargets = [];

    const orbitModel = { topics: [], tools: [], particles: [] };
    const orbitPulses = [];
    const orbitArrivalGlows = Object.create(null);

    const orbitSystemWave = {
      active: false,
      elapsed: 0,
      duration: 3.45,
      topicTriggered: Object.create(null),
      toolTriggered: Object.create(null),
    };

    function initOrbitModel() {
      orbitModel.topics = [];
      orbitModel.tools = [];
      orbitModel.particles = [];

      const topics = SITE_CONTENT.exploring;
      const sectorSpan = (Math.PI * 2) / topics.length;
      const toolSpread = sectorSpan * 0.74;

      topics.forEach((t, tIdx) => {
        const baseAngle = tIdx * sectorSpan;
        orbitModel.topics.push({
          key: `topic:${t.id}`,
          id: t.id,
          short: t.short,
          baseAngle,
          breathPhase: tIdx * 1.55,
        });

        const count = t.tools.length;
        t.tools.forEach((tool, idx) => {
          const offset = count === 1 ? 0 : ((idx / (count - 1)) - 0.5) * toolSpread;
          orbitModel.tools.push({
            key: `tool:${t.id}:${tool.name}`,
            topicId: t.id,
            parentKey: `topic:${t.id}`,
            name: tool.name,
            short: tool.short || tool.name,
            baseAngle: baseAngle + offset,
            labelTier: count >= 4 ? (idx % 2 === 0 ? 0 : 1) : 0,
            breathPhase: tIdx * 1.4 + idx * 0.85,
          });
        });
      });

      for (let i = 0; i < 12; i++) {
        orbitModel.particles.push({
          ring: i % 3 === 0 ? 'inner' : 'outer',
          angle: (i / 12) * Math.PI * 2 + (i % 2) * 0.18,
          speed: (i % 2 === 0 ? 1 : -1) * (0.04 + (i % 4) * 0.011),
          r: 1.1 + (i % 3) * 0.32,
          alpha: 0.16 + (i % 3) * 0.06,
          gold: i % 2 === 0,
        });
      }
    }

    // Independent mobile vs desktop 3D camera & orbital proportions
    // Mobile preserves tilted 3D solar-system perspective with extra vertical separation between core & inner ring
    function getOrbitMetrics(w, h) {
      const compact = w < 480;
      const outerR = compact
        ? Math.min(w * 0.39, h * 0.54, 152)
        : Math.min(w * 0.405, h * 0.68, 226);
      const innerR = outerR * (compact ? 0.54 : 0.5);
      const elev = compact ? 0.55 : 0.455;
      const roll = compact ? -0.10 : -0.155;
      const camDist = compact ? outerR * 4.4 : outerR * 4.25;

      return {
        compact,
        cx: w / 2,
        cy: h / 2 + (compact ? 4 : 8),
        innerR,
        outerR,
        elev,
        sinElev: Math.sin(elev),
        cosElev: Math.cos(elev),
        sinRoll: Math.sin(roll),
        cosRoll: Math.cos(roll),
        camDist,
      };
    }

    function projectOrbitPoint(x, y, z, m) {
      const yTilt = y * m.cosElev + z * m.sinElev;
      const zDepth = -y * m.sinElev + z * m.cosElev;
      const persp = m.camDist / Math.max(120, m.camDist - zDepth);
      const sx = x * m.cosRoll - yTilt * m.sinRoll;
      const sy = x * m.sinRoll + yTilt * m.cosRoll;
      return {
        x: m.cx + sx * persp,
        y: m.cy + sy * persp,
        z: zDepth,
        scale: persp,
      };
    }

    function drawProjectedRingArc(radius, isFront, strokeStyle, lineWidth, m, dash = null) {
      const segs = 44;
      const startA = isFront ? 0 : Math.PI;
      const endA = isFront ? Math.PI : Math.PI * 2;
      orbitCtx.save();
      if (dash) orbitCtx.setLineDash(dash);
      orbitCtx.beginPath();
      for (let i = 0; i <= segs; i++) {
        const a = startA + (i / segs) * (endA - startA);
        const pt = projectOrbitPoint(Math.cos(a) * radius, 0, Math.sin(a) * radius, m);
        if (i === 0) orbitCtx.moveTo(pt.x, pt.y);
        else orbitCtx.lineTo(pt.x, pt.y);
      }
      orbitCtx.strokeStyle = strokeStyle;
      orbitCtx.lineWidth = lineWidth;
      orbitCtx.stroke();
      orbitCtx.restore();
    }

    function spawnDirectionalPulse(fromKey, toKey, options = {}) {
      if (prefersReduced) return;
      if (orbitPulses.length > 24) orbitPulses.splice(0, orbitPulses.length - 24);
      orbitPulses.push({
        fromKey,
        toKey,
        elapsed: -(options.delay || 0),
        duration: options.duration || 0.72,
        ambient: Boolean(options.ambient),
        originBurst: !options.ambient,
      });
    }

    function triggerToolToTopicPulse(topicId, toolName) {
      orbitSystemWave.active = false;
      spawnDirectionalPulse(`tool:${topicId}:${toolName}`, `topic:${topicId}`, { duration: 0.7 });
    }

    function triggerTopicToToolsPulses(topicId) {
      orbitSystemWave.active = false;
      const related = orbitModel.tools.filter((t) => t.topicId === topicId);
      related.forEach((tool, idx) => {
        spawnDirectionalPulse(`topic:${topicId}`, tool.key, {
          delay: idx * 0.055,
          duration: 0.7,
        });
      });
    }

    function triggerSystemActivation() {
      if (prefersReduced || state.orbitPaused) {
        orbitSystemWave.active = false;
        return;
      }
      orbitPulses.length = 0;
      orbitSystemWave.active = true;
      orbitSystemWave.elapsed = 0;
      orbitSystemWave.topicTriggered = Object.create(null);
      orbitSystemWave.toolTriggered = Object.create(null);

      orbitModel.topics.forEach((t, idx) => {
        spawnDirectionalPulse('core:ai-sys', t.key, {
          delay: 0.12 + idx * 0.075,
          duration: 0.52,
        });
      });
    }

    function resizeOrbitCanvas() {
      const p = orbitCanvas.parentElement;
      if (!p || p.offsetWidth === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      orbitW = p.clientWidth;
      orbitH = p.clientHeight;
      orbitCanvas.width = orbitW * dpr;
      orbitCanvas.height = orbitH * dpr;
      orbitCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawOrbit(orbitW, orbitH, 0);
    }

    function measureOrbitPill(text, active, compact) {
      orbitCtx.font = active
        ? `700 ${compact ? 8.2 : 9.5}px "Space Mono", monospace`
        : `400 ${compact ? 7.6 : 8.6}px "Space Mono", monospace`;
      const padX = compact ? 5 : 6.5;
      return {
        w: orbitCtx.measureText(text).width + padX * 2,
        h: compact ? 14.5 : 16.5,
      };
    }

    // Light collision resolution keeps active topic + outer tech stack labels legible & inside canvas bounds on narrow phones
    function resolveLabelCollisions(labels, w, h, compact) {
      const topSafe = compact ? 26 : 24;
      const bottomSafe = compact ? 22 : 8;
      labels.forEach((lbl) => {
        const dims = measureOrbitPill(lbl.text, lbl.active, compact);
        lbl.pw = dims.w;
        lbl.ph = dims.h;
        lbl.x = Math.max(dims.w / 2 + 6, Math.min(w - dims.w / 2 - 6, lbl.x));
        lbl.y = Math.max(dims.h / 2 + topSafe, Math.min(h - dims.h / 2 - bottomSafe, lbl.y));
      });

      const passes = compact ? 3 : 2;
      for (let pass = 0; pass < passes; pass++) {
        for (let i = 0; i < labels.length; i++) {
          for (let j = i + 1; j < labels.length; j++) {
            const a = labels[i];
            const b = labels[j];
            const dx = Math.abs(a.x - b.x);
            const dy = Math.abs(a.y - b.y);
            const minX = (a.pw + b.pw) * 0.5 + 3;
            const minY = (a.ph + b.ph) * 0.5 + 2.5;
            if (dx < minX && dy < minY) {
              const push = (minY - dy) * 0.55;
              if (a.y <= b.y) {
                a.y = Math.max(a.ph / 2 + topSafe, a.y - push);
                b.y = Math.min(h - b.ph / 2 - bottomSafe, b.y + push);
              } else {
                a.y = Math.min(h - a.ph / 2 - bottomSafe, a.y + push);
                b.y = Math.max(b.ph / 2 + topSafe, b.y - push);
              }
            }
          }
        }
      }
    }

    function drawOrbitPill(lbl, compact) {
      orbitCtx.font = lbl.active
        ? `700 ${compact ? 8.2 : 9.5}px "Space Mono", monospace`
        : `400 ${compact ? 7.6 : 8.6}px "Space Mono", monospace`;
      const tw = lbl.pw;
      const th = lbl.ph;
      const x = lbl.x;
      const y = lbl.y;

      orbitCtx.save();
      orbitCtx.globalAlpha = lbl.opacity;
      orbitCtx.fillStyle = lbl.active ? '#151412' : 'rgba(255,255,255,0.95)';
      orbitCtx.fillRect(x - tw / 2, y - th / 2, tw, th);
      orbitCtx.strokeStyle = lbl.active ? '#B88E35' : '#DCD5C7';
      orbitCtx.lineWidth = lbl.active ? 1.15 : 0.85;
      orbitCtx.strokeRect(x - tw / 2, y - th / 2, tw, th);
      orbitCtx.fillStyle = lbl.active ? '#F9F7F2' : '#151412';
      orbitCtx.textAlign = 'center';
      orbitCtx.textBaseline = 'middle';
      orbitCtx.fillText(lbl.text, x, y + 0.5);
      orbitCtx.restore();

      return { x, y, w: tw, h: th };
    }

    function drawOrbit(w, h, dt) {
      if (!w || !h) return;
      orbitCtx.clearRect(0, 0, w, h);
      orbitHitTargets = [];

      const activeMotion = dt > 0 && !state.orbitPaused && !prefersReduced;
      if (activeMotion) {
        orbitAngle += dt * 0.08;
        orbitClock += dt;

        if (orbitSystemWave.active) {
          orbitSystemWave.elapsed += dt;
          const we = orbitSystemWave.elapsed;

          orbitModel.topics.forEach((t, idx) => {
            const arriveTime = 0.12 + idx * 0.075 + 0.48;
            if (we >= arriveTime && !orbitSystemWave.topicTriggered[t.id]) {
              orbitSystemWave.topicTriggered[t.id] = true;
              orbitArrivalGlows[t.key] = 1.0;
              const children = orbitModel.tools.filter((tl) => tl.topicId === t.id);
              children.forEach((tool, cIdx) => {
                spawnDirectionalPulse(t.key, tool.key, {
                  delay: cIdx * 0.04,
                  duration: 0.56,
                });
              });
            }
          });

          if (we >= orbitSystemWave.duration) orbitSystemWave.active = false;
        } else {
          ambientPulseCooldown -= dt;
          if (ambientPulseCooldown <= 0 && orbitPulses.length === 0) {
            const activeTools = orbitModel.tools.filter((t) => t.topicId === state.activeExploreId);
            if (activeTools.length) {
              const pick = activeTools[Math.floor(orbitClock * 5) % activeTools.length];
              spawnDirectionalPulse(`topic:${state.activeExploreId}`, pick.key, {
                duration: 1.25,
                ambient: true,
              });
            }
            ambientPulseCooldown = 3.6;
          }
        }
      }

      let sysCoreBoost = 0;
      let sysInnerBoost = 0;
      let sysOuterBoost = 0;
      let sysLinkBoost = 0;
      if (orbitSystemWave.active) {
        const we = orbitSystemWave.elapsed;
        const fadeOut = we > 2.25 ? Math.max(0, 1 - Math.pow((we - 2.25) / (orbitSystemWave.duration - 2.25), 1.6)) : 1;
        sysCoreBoost = (we < 0.3 ? we / 0.3 : 1) * fadeOut;
        sysInnerBoost = (we < 0.55 ? 0 : we < 1.15 ? (we - 0.55) / 0.6 : 1) * fadeOut;
        sysOuterBoost = (we < 1.1 ? 0 : we < 1.65 ? (we - 1.1) / 0.55 : 1) * fadeOut;
        sysLinkBoost = (we < 0.25 ? 0 : we < 1.35 ? (we - 0.25) / 1.1 : 1) * fadeOut;
      } else if (state.orbitSelectionKind === 'core' && (prefersReduced || state.orbitPaused)) {
        sysCoreBoost = 0.85;
        sysInnerBoost = 0.72;
        sysOuterBoost = 0.65;
        sysLinkBoost = 0.68;
      }

      if (dt > 0) {
        for (const k in orbitArrivalGlows) {
          orbitArrivalGlows[k] = Math.max(0, orbitArrivalGlows[k] - dt / 0.78);
          if (orbitArrivalGlows[k] <= 0) delete orbitArrivalGlows[k];
        }
      }

      const m = getOrbitMetrics(w, h);
      const ringBreath = 0.5 + 0.5 * Math.sin(orbitClock * 0.85);
      const activeTopicId = state.activeExploreId;
      const isCoreFocus = state.orbitSelectionKind === 'core';
      const isToolFocus = state.orbitSelectionKind === 'tool';
      const activeToolKey = `tool:${activeTopicId}:${state.activeToolName}`;
      const hoveredKey = orbitHoverTarget ? orbitHoverTarget.key : null;

      const pos3DByKey = Object.create(null);
      pos3DByKey['core:ai-sys'] = { x: 0, y: 0, z: 0 };

      const topicNodes = orbitModel.topics.map((t) => {
        const angle = orbitAngle + t.baseAngle;
        const x3 = Math.cos(angle) * m.innerR;
        const z3 = Math.sin(angle) * m.innerR;
        pos3DByKey[t.key] = { x: x3, y: 0, z: z3 };
        const proj = projectOrbitPoint(x3, 0, z3, m);
        const depth01 = (Math.sin(angle) + 1) * 0.5;
        return { ...t, kind: 'topic', angle, x3, z3, px: proj.x, py: proj.y, pz: proj.z, scale: proj.scale, depth01 };
      });

      const toolNodes = orbitModel.tools.map((tool) => {
        const angle = orbitAngle + tool.baseAngle;
        const x3 = Math.cos(angle) * m.outerR;
        const z3 = Math.sin(angle) * m.outerR;
        pos3DByKey[tool.key] = { x: x3, y: 0, z: z3 };
        const proj = projectOrbitPoint(x3, 0, z3, m);
        const depth01 = (Math.sin(angle) + 1) * 0.5;
        return { ...tool, kind: 'tool', angle, x3, z3, px: proj.x, py: proj.y, pz: proj.z, scale: proj.scale, depth01 };
      });

      const topicById = Object.create(null);
      topicNodes.forEach((t) => { topicById[t.id] = t; });

      const particlesProj = orbitModel.particles.map((pt) => {
        if (activeMotion) pt.angle += dt * pt.speed;
        const rad = pt.ring === 'inner' ? m.innerR : m.outerR;
        const proj = projectOrbitPoint(Math.cos(pt.angle) * rad, 0, Math.sin(pt.angle) * rad, m);
        return { ...pt, px: proj.x, py: proj.y, pz: proj.z, scale: proj.scale, depth01: (Math.sin(pt.angle) + 1) * 0.5 };
      });

      const planeGlow = orbitCtx.createRadialGradient(m.cx, m.cy, 8, m.cx, m.cy, m.outerR * 0.85);
      planeGlow.addColorStop(0, `rgba(184,142,53,${(0.055 + sysCoreBoost * 0.08).toFixed(3)})`);
      planeGlow.addColorStop(1, 'rgba(184,142,53,0)');
      orbitCtx.save();
      orbitCtx.translate(m.cx, m.cy);
      orbitCtx.rotate(m.sinRoll);
      orbitCtx.scale(1, Math.max(0.36, m.sinElev * 1.05));
      orbitCtx.beginPath();
      orbitCtx.arc(0, 0, m.outerR * 0.85, 0, Math.PI * 2);
      orbitCtx.fillStyle = planeGlow;
      orbitCtx.fill();
      orbitCtx.restore();

      const drawConnectorsHalf = (isFront) => {
        topicNodes.forEach((t) => {
          if ((t.pz >= 0) !== isFront) return;
          const isActiveTopic = !isCoreFocus && t.id === activeTopicId;
          const depthAlpha = 0.55 + t.depth01 * 0.45;
          orbitCtx.beginPath();
          orbitCtx.moveTo(m.cx, m.cy);
          orbitCtx.lineTo(t.px, t.py);
          if (sysLinkBoost > 0.04 || isCoreFocus) {
            orbitCtx.strokeStyle = `rgba(184,142,53,${((0.34 + sysLinkBoost * 0.5) * depthAlpha).toFixed(3)})`;
            orbitCtx.lineWidth = (1.05 + sysLinkBoost * 0.55) * (isFront ? 1.08 : 0.88);
          } else {
            orbitCtx.strokeStyle = isActiveTopic
              ? `rgba(184,142,53,${(0.62 * depthAlpha).toFixed(3)})`
              : `rgba(21,20,18,${(0.095 * depthAlpha).toFixed(3)})`;
            orbitCtx.lineWidth = isActiveTopic ? 1.2 : 0.75;
          }
          orbitCtx.stroke();
        });

        toolNodes.forEach((tool) => {
          const parent = topicById[tool.topicId];
          if (!parent) return;
          const midZ = (parent.pz + tool.pz) * 0.5;
          if ((midZ >= 0) !== isFront) return;
          const isInActiveSector = !isCoreFocus && tool.topicId === activeTopicId;
          const isPrimaryToolLink = isToolFocus && tool.key === activeToolKey;
          const isHoveredLink = hoveredKey === tool.key || hoveredKey === tool.parentKey;
          const depthAlpha = 0.5 + tool.depth01 * 0.5;

          orbitCtx.beginPath();
          orbitCtx.moveTo(parent.px, parent.py);
          orbitCtx.lineTo(tool.px, tool.py);
          if (sysLinkBoost > 0.04) {
            orbitCtx.strokeStyle = `rgba(184,142,53,${((0.24 + sysLinkBoost * 0.54) * depthAlpha).toFixed(3)})`;
            orbitCtx.lineWidth = 0.9 + sysLinkBoost * 0.6;
          } else if (isPrimaryToolLink) {
            orbitCtx.strokeStyle = 'rgba(184,142,53,0.92)';
            orbitCtx.lineWidth = 1.6;
          } else if (isInActiveSector) {
            orbitCtx.strokeStyle = isHoveredLink
              ? `rgba(184,142,53,${(0.76 * depthAlpha).toFixed(3)})`
              : `rgba(184,142,53,${(0.52 * depthAlpha).toFixed(3)})`;
            orbitCtx.lineWidth = 1.1;
          } else if (isCoreFocus) {
            orbitCtx.strokeStyle = isHoveredLink
              ? 'rgba(184,142,53,0.68)'
              : `rgba(184,142,53,${(0.28 * depthAlpha).toFixed(3)})`;
            orbitCtx.lineWidth = 0.9;
          } else {
            orbitCtx.strokeStyle = isHoveredLink
              ? 'rgba(135,98,23,0.5)'
              : `rgba(21,20,18,${(0.08 * depthAlpha).toFixed(3)})`;
            orbitCtx.lineWidth = 0.7;
          }
          orbitCtx.stroke();
        });
      };

      const drawTicksHalf = (isFront) => {
        for (let i = 0; i < 4; i++) {
          const a = (i * Math.PI) / 2;
          const sinA = Math.sin(a);
          if ((sinA >= 0) !== isFront) continue;
          const p1 = projectOrbitPoint(Math.cos(a) * (m.outerR - 5), 0, sinA * (m.outerR - 5), m);
          const p2 = projectOrbitPoint(Math.cos(a) * (m.outerR + 5), 0, sinA * (m.outerR + 5), m);
          orbitCtx.beginPath();
          orbitCtx.moveTo(p1.x, p1.y);
          orbitCtx.lineTo(p2.x, p2.y);
          orbitCtx.strokeStyle = isFront ? 'rgba(135,98,23,0.28)' : 'rgba(135,98,23,0.14)';
          orbitCtx.lineWidth = isFront ? 1.0 : 0.75;
          orbitCtx.stroke();
        }
      };

      const drawParticlesHalf = (isFront) => {
        particlesProj.forEach((pt) => {
          if ((pt.pz >= 0) !== isFront) return;
          const a = pt.alpha * (0.48 + pt.depth01 * 0.58);
          orbitCtx.beginPath();
          orbitCtx.arc(pt.px, pt.py, pt.r * pt.scale, 0, Math.PI * 2);
          orbitCtx.fillStyle = pt.gold
            ? `rgba(184,142,53,${Math.min(0.75, a + sysOuterBoost * 0.3).toFixed(3)})`
            : `rgba(21,20,18,${(a * 0.6).toFixed(3)})`;
          orbitCtx.fill();
        });
      };

      const pendingLabels = [];

      const renderOrbitNode = (node) => {
        const depthFade = 0.56 + node.depth01 * 0.44;
        const touchMinR = m.compact || isCoarsePointer ? 19 : 15;

        if (node.kind === 'tool') {
          const isInActiveSector = !isCoreFocus && node.topicId === activeTopicId;
          const isSelected = isToolFocus && node.key === activeToolKey;
          const isHovered = hoveredKey === node.key;
          const arrival = Math.max(orbitArrivalGlows[node.key] || 0, sysOuterBoost);
          const breath = 0.5 + 0.5 * Math.sin(orbitClock * 1.6 + node.breathPhase);

          const baseR = (isSelected ? 6.4 : isInActiveSector ? 5.1 : isCoreFocus ? 4.4 : 3.6) * node.scale;
          const r = baseR + arrival * 2.0 * node.scale;
          const nodeAlpha = isSelected || isInActiveSector || isHovered || arrival > 0.15 ? 1 : Math.max(0.46, depthFade);

          orbitCtx.save();
          orbitCtx.globalAlpha = nodeAlpha;

          if (isSelected || arrival > 0.02 || isHovered) {
            const glowR = r + (9 + (isSelected ? breath * 3.5 : 0) + arrival * 8) * node.scale;
            const g = orbitCtx.createRadialGradient(node.px, node.py, r * 0.35, node.px, node.py, glowR);
            const gAlpha = isSelected ? 0.38 : Math.max(arrival * 0.46, isHovered ? 0.24 : 0);
            g.addColorStop(0, `rgba(184,142,53,${gAlpha.toFixed(3)})`);
            g.addColorStop(1, 'rgba(184,142,53,0)');
            orbitCtx.beginPath();
            orbitCtx.arc(node.px, node.py, glowR, 0, Math.PI * 2);
            orbitCtx.fillStyle = g;
            orbitCtx.fill();
          }

          orbitCtx.beginPath();
          orbitCtx.arc(node.px, node.py, r, 0, Math.PI * 2);
          if (isSelected) {
            orbitCtx.fillStyle = '#151412';
            orbitCtx.strokeStyle = '#B88E35';
            orbitCtx.lineWidth = 1.9;
          } else if (arrival > 0.08) {
            orbitCtx.fillStyle = '#F5EDD8';
            orbitCtx.strokeStyle = '#B88E35';
            orbitCtx.lineWidth = 1.55;
          } else if (isInActiveSector || isCoreFocus) {
            orbitCtx.fillStyle = '#FFFFFF';
            orbitCtx.strokeStyle = '#876217';
            orbitCtx.lineWidth = 1.35;
          } else {
            orbitCtx.fillStyle = isHovered ? '#FFFFFF' : '#F9F7F2';
            orbitCtx.strokeStyle = isHovered ? '#876217' : 'rgba(110,104,94,0.58)';
            orbitCtx.lineWidth = isHovered ? 1.2 : 0.9;
          }
          orbitCtx.fill();
          orbitCtx.stroke();
          orbitCtx.restore();

          const hitEntry = {
            kind: 'tool',
            key: node.key,
            topicId: node.topicId,
            name: node.name,
            x: node.px,
            y: node.py,
            z: node.pz,
            r: Math.max(r + 10, touchMinR),
            box: null,
          };
          orbitHitTargets.push(hitEntry);

          // FIXED: Show all associated outer-ring tech stack labels for the selected topic on BOTH desktop and mobile
          const showToolLabel = isInActiveSector || isSelected || isHovered;
          if (showToolLabel) {
            const dx = node.px - m.cx;
            const dy = node.py - m.cy;
            const len = Math.hypot(dx, dy) || 1;
            const dirX = dx / len;
            const dirY = dy / len;
            const radialPad = m.compact
              ? (node.labelTier === 1 ? 21 : 13)
              : (node.labelTier === 1 ? 26 : 16);
            const lx = node.px + dirX * (radialPad + 4);
            const ly = node.py + dirY * (radialPad + 5);

            pendingLabels.push({
              x: lx,
              y: ly,
              fromX: node.px + dirX * r,
              fromY: node.py + dirY * r,
              leader: node.labelTier === 1 || m.compact,
              text: node.short,
              active: isSelected,
              opacity: isSelected || isHovered ? 1 : Math.max(0.84, depthFade),
              hitEntry,
            });
          }
        } else {
          const isActiveTopic = !isCoreFocus && node.id === activeTopicId;
          const isDominant = isActiveTopic && !isToolFocus;
          const isHovered = hoveredKey === node.key;
          const arrival = Math.max(orbitArrivalGlows[node.key] || 0, sysInnerBoost);
          const breath = 0.5 + 0.5 * Math.sin(orbitClock * 1.4 + node.breathPhase);

          const baseR = (isDominant ? 10.6 : isActiveTopic || isCoreFocus ? 9.4 : 7.6) * node.scale;
          const r = baseR + arrival * 2.2 * node.scale;
          const nodeAlpha = isActiveTopic || isHovered || arrival > 0.12 || isCoreFocus ? 1 : Math.max(0.54, depthFade);

          orbitCtx.save();
          orbitCtx.globalAlpha = nodeAlpha;

          if (isActiveTopic || arrival > 0.02 || isHovered || isCoreFocus) {
            const glowR = r + (13 + (isDominant ? breath * 4.5 : 0) + arrival * 10) * node.scale;
            const g = orbitCtx.createRadialGradient(node.px, node.py, r * 0.35, node.px, node.py, glowR);
            const gAlpha = isDominant ? 0.38 : Math.max(arrival * 0.5, isActiveTopic ? 0.24 : isCoreFocus ? 0.22 : 0.16);
            g.addColorStop(0, `rgba(184,142,53,${gAlpha.toFixed(3)})`);
            g.addColorStop(1, 'rgba(184,142,53,0)');
            orbitCtx.beginPath();
            orbitCtx.arc(node.px, node.py, glowR, 0, Math.PI * 2);
            orbitCtx.fillStyle = g;
            orbitCtx.fill();
          }

          orbitCtx.beginPath();
          orbitCtx.arc(node.px, node.py, r, 0, Math.PI * 2);
          orbitCtx.fillStyle = isActiveTopic || arrival > 0.1 || isCoreFocus ? '#B88E35' : '#FFFFFF';
          orbitCtx.fill();
          orbitCtx.strokeStyle = '#151412';
          orbitCtx.lineWidth = isDominant || arrival > 0.25 ? 1.85 : 1.3;
          orbitCtx.stroke();

          if (isActiveTopic || arrival > 0.25 || isCoreFocus) {
            orbitCtx.beginPath();
            orbitCtx.arc(node.px, node.py, 2.5 * node.scale, 0, Math.PI * 2);
            orbitCtx.fillStyle = '#F9F7F2';
            orbitCtx.fill();
          }
          orbitCtx.restore();

          const hitEntry = {
            kind: 'topic',
            key: node.key,
            id: node.id,
            x: node.px,
            y: node.py,
            z: node.pz,
            r: Math.max(r + 12, touchMinR + 2),
            box: null,
          };
          orbitHitTargets.push(hitEntry);

          const labelOffset = r + (m.compact ? 11 : 13);
          const labelY = node.py < m.cy ? node.py - labelOffset : node.py + labelOffset;
          pendingLabels.push({
            x: node.px,
            y: labelY,
            leader: false,
            text: node.short,
            active: isDominant || sysInnerBoost > 0.35,
            opacity: isActiveTopic || isHovered || isCoreFocus || sysInnerBoost > 0.2 ? 1 : Math.max(0.7, depthFade),
            hitEntry,
          });
        }
      };

      const allNodes = [...topicNodes, ...toolNodes];
      const backNodes = allNodes.filter((n) => n.pz < 0).sort((a, b) => a.pz - b.pz);
      const frontNodes = allNodes.filter((n) => n.pz >= 0).sort((a, b) => a.pz - b.pz);

      // PASS 1: BACK HALF OF 3D SOLAR SYSTEM
      drawProjectedRingArc(
        m.outerR,
        false,
        `rgba(184,142,53,${(0.16 + (1 - ringBreath) * 0.06 + sysOuterBoost * 0.26).toFixed(3)})`,
        0.95 + sysOuterBoost * 0.35,
        m
      );
      drawProjectedRingArc(
        m.innerR,
        false,
        sysInnerBoost > 0.05
          ? `rgba(184,142,53,${(0.18 + sysInnerBoost * 0.34).toFixed(3)})`
          : `rgba(21,20,18,${(0.095 + ringBreath * 0.035).toFixed(3)})`,
        0.9 + sysInnerBoost * 0.35,
        m
      );
      drawTicksHalf(false);
      drawParticlesHalf(false);
      drawConnectorsHalf(false);
      backNodes.forEach(renderOrbitNode);

      // PASS 2: SPATIALLY INTEGRATED 3D SYSTEM CORE (AI + SYS)
      const coreHovered = hoveredKey === 'core:ai-sys';
      const corePulse = 0.5 + 0.5 * Math.sin(orbitClock * 1.25);
      const baseCoreR = m.compact ? 16.5 : 21.5;
      const coreR = baseCoreR + sysCoreBoost * 2.5 + (coreHovered ? 1.2 : 0);

      const coreGlowRadius = coreR + 15 + corePulse * 4 + sysCoreBoost * 22 + (coreHovered ? 6 : 0);
      const coreGlow = orbitCtx.createRadialGradient(m.cx, m.cy, coreR * 0.7, m.cx, m.cy, coreGlowRadius);
      coreGlow.addColorStop(0, `rgba(184,142,53,${(0.22 + sysCoreBoost * 0.45 + (coreHovered ? 0.14 : 0)).toFixed(3)})`);
      coreGlow.addColorStop(1, 'rgba(184,142,53,0)');
      orbitCtx.beginPath();
      orbitCtx.arc(m.cx, m.cy, coreGlowRadius, 0, Math.PI * 2);
      orbitCtx.fillStyle = coreGlow;
      orbitCtx.fill();

      if (orbitSystemWave.active && orbitSystemWave.elapsed < 1.05) {
        const rip = orbitSystemWave.elapsed / 1.05;
        const easeRip = 1 - Math.pow(1 - rip, 3);
        const waveR = baseCoreR + easeRip * (m.outerR - baseCoreR + 6);
        const waveStroke = `rgba(184,142,53,${((1 - rip) * 0.48).toFixed(3)})`;
        drawProjectedRingArc(waveR, false, waveStroke, 1.15, m);
        drawProjectedRingArc(waveR, true, waveStroke, 1.5, m);
      }

      const sphereGrad = orbitCtx.createRadialGradient(
        m.cx - coreR * 0.3,
        m.cy - coreR * 0.3,
        coreR * 0.12,
        m.cx,
        m.cy,
        coreR
      );
      sphereGrad.addColorStop(0, '#36322C');
      sphereGrad.addColorStop(0.65, '#1B1916');
      sphereGrad.addColorStop(1, '#0F0E0C');

      orbitCtx.beginPath();
      orbitCtx.arc(m.cx, m.cy, coreR, 0, Math.PI * 2);
      orbitCtx.fillStyle = sphereGrad;
      orbitCtx.fill();
      orbitCtx.strokeStyle = sysCoreBoost > 0.1 || isCoreFocus || coreHovered ? '#D4A843' : '#B88E35';
      orbitCtx.lineWidth = isCoreFocus || sysCoreBoost > 0.1 ? 2.15 : coreHovered ? 1.8 : 1.35;
      orbitCtx.stroke();

      orbitCtx.font = `700 ${m.compact ? 7.2 : 8.5}px "Space Mono", monospace`;
      orbitCtx.textAlign = 'center';
      orbitCtx.textBaseline = 'middle';
      orbitCtx.fillStyle = sysCoreBoost > 0.25 ? '#F5EDD8' : '#F9F7F2';
      orbitCtx.fillText('AI+SYS', m.cx, m.cy + 0.5);

      orbitHitTargets.push({
        kind: 'core',
        key: 'core:ai-sys',
        x: m.cx,
        y: m.cy,
        z: 0,
        r: Math.max(coreR + 3, m.compact ? 20 : 27),
        box: null,
      });

      // PASS 3: FRONT HALF OF 3D SOLAR SYSTEM
      drawProjectedRingArc(
        m.innerR,
        true,
        sysInnerBoost > 0.05
          ? `rgba(184,142,53,${(0.28 + sysInnerBoost * 0.48).toFixed(3)})`
          : `rgba(21,20,18,${(0.19 + ringBreath * 0.06).toFixed(3)})`,
        1.2 + sysInnerBoost * 0.55,
        m
      );
      drawProjectedRingArc(
        m.outerR,
        true,
        `rgba(184,142,53,${(0.36 + (1 - ringBreath) * 0.12 + sysOuterBoost * 0.36).toFixed(3)})`,
        1.3 + sysOuterBoost * 0.55,
        m
      );
      drawTicksHalf(true);
      drawParticlesHalf(true);
      drawConnectorsHalf(true);
      frontNodes.forEach(renderOrbitNode);

      // PASS 4: 3D-PROJECTED DIRECTIONAL RELATIONSHIP PULSES
      for (let i = orbitPulses.length - 1; i >= 0; i--) {
        const p = orbitPulses[i];
        if (dt > 0) p.elapsed += dt;
        if (p.elapsed < 0) continue;

        const rawT = p.elapsed / p.duration;
        if (rawT >= 1) {
          if (!p.ambient) orbitArrivalGlows[p.toKey] = 1.0;
          orbitPulses.splice(i, 1);
          continue;
        }

        const from3 = pos3DByKey[p.fromKey];
        const to3 = pos3DByKey[p.toKey];
        if (!from3 || !to3) continue;

        const easeT = 1 - Math.pow(1 - rawT, 3);
        const tailRaw = Math.max(0, rawT - 0.3);
        const tailEase = 1 - Math.pow(1 - tailRaw, 3);

        const head = projectOrbitPoint(
          from3.x + (to3.x - from3.x) * easeT,
          0,
          from3.z + (to3.z - from3.z) * easeT,
          m
        );
        const tail = projectOrbitPoint(
          from3.x + (to3.x - from3.x) * tailEase,
          0,
          from3.z + (to3.z - from3.z) * tailEase,
          m
        );
        const originProj = projectOrbitPoint(from3.x, 0, from3.z, m);
        const alpha = p.ambient ? Math.sin(rawT * Math.PI) * 0.42 : Math.sin(rawT * Math.PI) * 0.96;

        if (p.originBurst && rawT < 0.42) {
          const ripT = rawT / 0.42;
          orbitCtx.beginPath();
          orbitCtx.arc(originProj.x, originProj.y, (5.5 + ripT * 14) * originProj.scale, 0, Math.PI * 2);
          orbitCtx.strokeStyle = `rgba(184,142,53,${((1 - ripT) * 0.56).toFixed(3)})`;
          orbitCtx.lineWidth = 1.2;
          orbitCtx.stroke();
        }

        const grad = orbitCtx.createLinearGradient(tail.x, tail.y, head.x, head.y);
        grad.addColorStop(0, 'rgba(184,142,53,0)');
        grad.addColorStop(1, `rgba(184,142,53,${alpha.toFixed(3)})`);
        orbitCtx.beginPath();
        orbitCtx.moveTo(tail.x, tail.y);
        orbitCtx.lineTo(head.x, head.y);
        orbitCtx.strokeStyle = grad;
        orbitCtx.lineWidth = (p.ambient ? 1.45 : 2.35) * head.scale;
        orbitCtx.lineCap = 'round';
        orbitCtx.stroke();

        const headR = (p.ambient ? 2.2 : 3.3) * head.scale;
        const halo = orbitCtx.createRadialGradient(head.x, head.y, 0.4, head.x, head.y, headR * 3);
        halo.addColorStop(0, `rgba(184,142,53,${(alpha * 0.7).toFixed(3)})`);
        halo.addColorStop(1, 'rgba(184,142,53,0)');
        orbitCtx.beginPath();
        orbitCtx.arc(head.x, head.y, headR * 3, 0, Math.PI * 2);
        orbitCtx.fillStyle = halo;
        orbitCtx.fill();

        orbitCtx.beginPath();
        orbitCtx.arc(head.x, head.y, headR, 0, Math.PI * 2);
        orbitCtx.fillStyle = p.ambient ? 'rgba(184,142,53,0.82)' : '#F5EDD8';
        orbitCtx.fill();
        if (!p.ambient) {
          orbitCtx.strokeStyle = '#B88E35';
          orbitCtx.lineWidth = 1.15;
          orbitCtx.stroke();
        }
      }

      // PASS 5: CRISP UPRIGHT 2D LABELS WITH COLLISION RESOLUTION
      resolveLabelCollisions(pendingLabels, w, h, m.compact);
      pendingLabels.forEach((lbl) => {
        if (lbl.leader && lbl.fromX !== undefined) {
          orbitCtx.beginPath();
          orbitCtx.moveTo(lbl.fromX, lbl.fromY);
          orbitCtx.lineTo(lbl.x, lbl.y);
          orbitCtx.strokeStyle = lbl.active ? 'rgba(184,142,53,0.75)' : 'rgba(184,142,53,0.35)';
          orbitCtx.lineWidth = 0.85;
          orbitCtx.stroke();
        }
        lbl.hitEntry.box = drawOrbitPill(lbl, m.compact);
      });
    }

    // Distance-based hit detection prevents center core from hijacking nearby inner-ring topic taps on mobile
    function findOrbitHit(x, y) {
      // 1. Direct label pill tap/click (checked top-down)
      for (let i = orbitHitTargets.length - 1; i >= 0; i--) {
        const t = orbitHitTargets[i];
        if (
          t.box &&
          x >= t.box.x - t.box.w / 2 - 4 &&
          x <= t.box.x + t.box.w / 2 + 4 &&
          y >= t.box.y - t.box.h / 2 - 4 &&
          y <= t.box.y + t.box.h / 2 + 4
        ) {
          return t;
        }
      }

      // 2. Closest node circle center within its touch radius
      let best = null;
      let bestDist = Infinity;
      for (let i = 0; i < orbitHitTargets.length; i++) {
        const t = orbitHitTargets[i];
        const d = Math.hypot(x - t.x, y - t.y);
        if (d <= t.r && d < bestDist) {
          bestDist = d;
          best = t;
        }
      }
      return best;
    }

    function animateOrbit(now) {
      if (state.activeProjectId || state.orbitPaused || prefersReduced || !orbitVisible || document.hidden) {
        orbitRafId = null;
        lastOrbitTimestamp = 0;
        return;
      }
      const dt = lastOrbitTimestamp ? Math.min((now - lastOrbitTimestamp) / 1000, 0.05) : 0.016;
      lastOrbitTimestamp = now;
      if (orbitW > 0 && orbitH > 0) drawOrbit(orbitW, orbitH, dt);
      orbitRafId = requestAnimationFrame(animateOrbit);
    }

    function syncOrbitLoop() {
      const run = !state.activeProjectId && !state.orbitPaused && !prefersReduced && orbitVisible && !document.hidden;
      if (run) {
        if (!orbitRafId) {
          lastOrbitTimestamp = 0;
          orbitRafId = requestAnimationFrame(animateOrbit);
        }
      } else if (orbitRafId) {
        cancelAnimationFrame(orbitRafId);
        orbitRafId = null;
        lastOrbitTimestamp = 0;
      }
    }

    function selectOrbitNodeFromUI(kind, payload) {
      orbitVisible = true;
      if (kind === 'core') {
        state.orbitSelectionKind = 'core';
        triggerSystemActivation();
      } else if (kind === 'topic') {
        state.activeExploreId = payload.id;
        state.orbitSelectionKind = 'topic';
        const topic = SITE_CONTENT.exploring.find((t) => t.id === payload.id);
        if (topic && topic.tools.length) state.activeToolName = topic.tools[0].name;
        triggerTopicToToolsPulses(payload.id);
      } else if (kind === 'tool') {
        state.activeExploreId = payload.topicId;
        state.activeToolName = payload.name;
        state.orbitSelectionKind = 'tool';
        triggerToolToTopicPulse(payload.topicId, payload.name);
      }
      renderExploreInspector();
      syncOrbitLoop();
      if (orbitW > 0 && orbitH > 0) drawOrbit(orbitW, orbitH, 0);
    }

    /* =========================================================================
       COMMAND PALETTE
       ========================================================================= */
    const PALETTE_ITEMS = [
      { label: '01 · Profile', hint: 'Section', run: () => showHomePage('#top') },
      { label: '02 · Selected Work', hint: 'Section', run: () => showHomePage('#work') },
      ...SITE_CONTENT.projects.map((p) => ({ label: `Project ${p.index}: ${p.indexLabel || p.shortTitle}`, hint: p.statusLabel, run: () => openProjectPage(p.id) })),
      { label: '03 · Exploring (Orbit)', hint: 'Section', run: () => showHomePage('#exploring') },
      { label: '04 · Research & Publication', hint: 'Section', run: () => showHomePage('#research') },
      { label: '05 · Leadership & Education', hint: 'Section', run: () => showHomePage('#campus') },
      { label: '06 · Contact Terminal', hint: 'Section', run: () => showHomePage('#contact') },
      { label: 'Copy Email (ferdinand72389@gmail.com)', hint: 'Action', run: () => copyText(SITE_CONTENT.contact.email, 'Email') },
    ];

    function filteredPalette() {
      const q = (document.getElementById('paletteInput').value || '').trim().toLowerCase();
      return q ? PALETTE_ITEMS.filter((i) => i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q)) : PALETTE_ITEMS;
    }

    function renderPalette() {
      const items = filteredPalette();
      if (state.cmdIndex >= items.length) state.cmdIndex = 0;
      document.getElementById('paletteList').innerHTML = items.length
        ? items
            .map(
              (it, i) => `
              <button type="button" data-pal-idx="${i}" class="w-full px-4 py-3 text-left flex items-center justify-between text-xs ${
                i === state.cmdIndex ? 'bg-goldtint text-ink font-semibold' : 'bg-paper text-slatewarm hover:bg-ivory'
              }">
                <span>${esc(it.label)}</span>
                <span class="font-mono text-[10px] text-golddark uppercase">${esc(it.hint)}</span>
              </button>
            `
            )
            .join('')
        : `<p class="p-5 font-mono text-xs text-muted text-center">No matches.</p>`;
    }

    function openPalette() {
      const el = document.getElementById('commandPalette');
      state.lastFocus = document.activeElement;
      state.cmdIndex = 0;
      el.classList.remove('hidden');
      el.classList.add('flex');
      const inp = document.getElementById('paletteInput');
      inp.value = '';
      renderPalette();
      inp.focus();
    }

    function closePalette() {
      const el = document.getElementById('commandPalette');
      if (el.classList.contains('hidden')) return;
      el.classList.add('hidden');
      el.classList.remove('flex');
      if (state.lastFocus && typeof state.lastFocus.focus === 'function') state.lastFocus.focus();
    }

    /* =========================================================================
       EVENTS & BOOTSTRAP
       ========================================================================= */
    function bindEvents() {
      window.addEventListener('hashchange', syncRouteFromHash);
      window.addEventListener('popstate', syncRouteFromHash);

      let rTimer = null;
      window.addEventListener('resize', () => {
        clearTimeout(rTimer);
        rTimer = setTimeout(() => {
          resizeMeshCanvas();
          if (!state.activeProjectId) resizeOrbitCanvas();
        }, 140);
      });

      document.addEventListener('visibilitychange', () => { syncMeshLoop(); syncOrbitLoop(); });

      if (!isCoarsePointer) {
        window.addEventListener('mousemove', (e) => { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
        window.addEventListener('mouseleave', () => { pointer.x = null; pointer.y = null; });

        orbitCanvas.addEventListener('mousemove', (e) => {
          const r = orbitCanvas.getBoundingClientRect();
          const hit = findOrbitHit(e.clientX - r.left, e.clientY - r.top);
          const prevKey = orbitHoverTarget ? orbitHoverTarget.key : null;
          const nextKey = hit ? hit.key : null;
          orbitHoverTarget = hit;
          orbitCanvas.style.cursor = hit ? 'pointer' : 'default';
          if (prevKey !== nextKey && !orbitRafId && orbitW > 0 && orbitH > 0) {
            drawOrbit(orbitW, orbitH, 0);
          }
        });

        orbitCanvas.addEventListener('mouseleave', () => {
          if (orbitHoverTarget) {
            orbitHoverTarget = null;
            orbitCanvas.style.cursor = 'default';
            if (!orbitRafId && orbitW > 0 && orbitH > 0) drawOrbit(orbitW, orbitH, 0);
          }
        });
      }

      orbitCanvas.addEventListener('click', (e) => {
        const r = orbitCanvas.getBoundingClientRect();
        const hit = findOrbitHit(e.clientX - r.left, e.clientY - r.top);
        if (!hit) return;
        if (hit.kind === 'core') {
          selectOrbitNodeFromUI('core');
        } else if (hit.kind === 'topic') {
          selectOrbitNodeFromUI('topic', { id: hit.id });
        } else if (hit.kind === 'tool') {
          selectOrbitNodeFromUI('tool', { topicId: hit.topicId, name: hit.name });
        }
      });

      document.getElementById('toggleMeshBtn').addEventListener('click', () => { meshEnabled = !meshEnabled; syncMeshLoop(); });
      document.getElementById('openPaletteBtn').addEventListener('click', openPalette);
      document.getElementById('paletteInput').addEventListener('input', () => { state.cmdIndex = 0; renderPalette(); });

      const mBtn = document.getElementById('mobileMenuBtn');
      const mNav = document.getElementById('mobileNavDrawer');
      mBtn.addEventListener('click', () => {
        const open = !mNav.classList.contains('hidden');
        mNav.classList.toggle('hidden', open);
        mBtn.setAttribute('aria-expanded', String(!open));
        mBtn.textContent = open ? 'Menu' : 'Close';
      });

      document.getElementById('toggleAbstractBtn').addEventListener('click', (e) => {
        const panel = document.getElementById('abstractPanel');
        const open = !panel.classList.contains('hidden');
        panel.classList.toggle('hidden', open);
        e.currentTarget.setAttribute('aria-expanded', String(!open));
        document.getElementById('abstractToggleLabel').textContent = open ? 'Expand +' : 'Collapse −';
      });

      document.getElementById('pauseOrbitBtn').addEventListener('click', (e) => {
        state.orbitPaused = !state.orbitPaused;
        e.currentTarget.setAttribute('aria-pressed', String(state.orbitPaused));
        e.currentTarget.textContent = state.orbitPaused ? 'Resume Orbit' : 'Pause Orbit';
        syncOrbitLoop();
      });

      document.addEventListener('click', (e) => {
        const homeAnchor = e.target.closest('[data-home-anchor]');
        if (homeAnchor) {
          e.preventDefault();
          mNav.classList.add('hidden');
          mBtn.textContent = 'Menu';
          showHomePage(homeAnchor.getAttribute('data-home-anchor'));
          return;
        }

        if (e.target.closest('[data-go-home]')) {
          e.preventDefault();
          showHomePage(state.activeProjectId ? '#work' : '#top');
          return;
        }

        const openProj = e.target.closest('[data-open-project]');
        if (openProj) {
          openProjectPage(openProj.getAttribute('data-open-project'));
          return;
        }

        const workPick = e.target.closest('[data-work-select]');
        if (workPick) {
          selectWorkProject(workPick.getAttribute('data-work-select'));
          return;
        }

        const projTab = e.target.closest('[data-project-tab]');
        if (projTab && state.activeProjectId) {
          state.projectTab = projTab.getAttribute('data-project-tab');
          renderProjectDetailPage(state.activeProjectId);
          return;
        }

        const activeProj = SITE_CONTENT.projects.find((x) => x.id === state.activeProjectId);
        const rerenderPlayground = () => {
          const mount = document.getElementById('projectPlaygroundMount');
          if (mount && activeProj) mount.innerHTML = renderInteractivePlayground(activeProj);
        };

        const fynnCmd = e.target.closest('[data-fynn-cmd]');
        if (fynnCmd) { state.fynnCmdId = fynnCmd.getAttribute('data-fynn-cmd'); rerenderPlayground(); return; }

        const exStage = e.target.closest('[data-ex-stage]');
        if (exStage) { state.exerciseStageId = exStage.getAttribute('data-ex-stage'); rerenderPlayground(); return; }

        const exPos = e.target.closest('[data-ex-posture]');
        if (exPos) { state.exerciseFlexed = exPos.getAttribute('data-ex-posture') === 'flexed'; rerenderPlayground(); return; }

        const lCmd = e.target.closest('[data-lifeos-cmd]');
        if (lCmd) { state.lifeosCmdId = lCmd.getAttribute('data-lifeos-cmd'); rerenderPlayground(); return; }

        const knnPre = e.target.closest('[data-knn-preset]');
        if (knnPre) { state.knnPresetId = knnPre.getAttribute('data-knn-preset'); rerenderPlayground(); return; }

        const knnK = e.target.closest('[data-knn-k]');
        if (knnK) { state.knnK = parseInt(knnK.getAttribute('data-knn-k'), 10); rerenderPlayground(); return; }

        const knnView = e.target.closest('[data-knn-view]');
        if (knnView) { state.knnViewMode = knnView.getAttribute('data-knn-view'); rerenderPlayground(); return; }

        if (e.target.closest('[data-knn-mobile-embed]')) { state.knnMobileEmbed = true; rerenderPlayground(); return; }

        const toolPick = e.target.closest('[data-tool-pick]');
        if (toolPick) {
          selectOrbitNodeFromUI('tool', {
            topicId: toolPick.getAttribute('data-tool-topic') || state.activeExploreId,
            name: toolPick.getAttribute('data-tool-pick'),
          });
          return;
        }

        const expPick = e.target.closest('[data-explore-pick]');
        if (expPick) {
          selectOrbitNodeFromUI('topic', { id: expPick.getAttribute('data-explore-pick') });
          return;
        }

        if (e.target.closest('[data-orbit-core]')) {
          selectOrbitNodeFromUI('core');
          return;
        }

        const termBtn = e.target.closest('[data-term-cmd]');
        if (termBtn) {
          appendTerminalBlock(termBtn.getAttribute('data-term-cmd'));
          return;
        }

        if (e.target.closest('[data-copy-email]')) { copyText(SITE_CONTENT.contact.email, 'Email'); return; }
        if (e.target.closest('[data-close-palette]')) { closePalette(); return; }

        const pal = e.target.closest('[data-pal-idx]');
        if (pal) {
          const chosen = filteredPalette()[parseInt(pal.getAttribute('data-pal-idx'), 10)];
          closePalette();
          if (chosen) chosen.run();
        }
      });

      document.addEventListener('keydown', (e) => {
        const palOpen = !document.getElementById('commandPalette').classList.contains('hidden');
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          palOpen ? closePalette() : openPalette();
          return;
        }
        if (e.key === 'Escape') {
          if (palOpen) closePalette();
          else if (state.activeProjectId) showHomePage('#work');
          return;
        }
        if (palOpen) {
          const items = filteredPalette();
          if (e.key === 'ArrowDown' && items.length) { e.preventDefault(); state.cmdIndex = (state.cmdIndex + 1) % items.length; renderPalette(); }
          else if (e.key === 'ArrowUp' && items.length) { e.preventDefault(); state.cmdIndex = (state.cmdIndex - 1 + items.length) % items.length; renderPalette(); }
          else if (e.key === 'Enter' && items[state.cmdIndex]) { e.preventDefault(); const c = items[state.cmdIndex]; closePalette(); c.run(); }
          return;
        }

        // Keyboard navigation for the Selected Works typographic index
        const focusedWork = document.activeElement && document.activeElement.closest('[data-work-select]');
        if (focusedWork && !state.activeProjectId) {
          const projs = SITE_CONTENT.projects;
          const currIdx = projs.findIndex((p) => p.id === state.selectedWorkId);
          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            e.preventDefault();
            selectWorkProject(projs[(currIdx + 1) % projs.length].id, true);
          } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            selectWorkProject(projs[(currIdx - 1 + projs.length) % projs.length].id, true);
          } else if (e.key === 'Home') {
            e.preventDefault();
            selectWorkProject(projs[0].id, true);
          } else if (e.key === 'End') {
            e.preventDefault();
            selectWorkProject(projs[projs.length - 1].id, true);
          }
        }
      });
    }

    window.addEventListener('DOMContentLoaded', () => {
      document.getElementById('footerYear').textContent = new Date().getFullYear();
      document.getElementById('gpaReadout').textContent = SITE_CONTENT.education.gpa;
      document.getElementById('abstractText').textContent = SITE_CONTENT.abstract;

      renderWorkIndex();
      renderWorkStage(false);
      bindProfileLocalPreview();
      initOrbitModel();
      renderExploreInspector();
      appendTerminalBlock('whoami');
      bindEvents();

      const exploreSection = document.getElementById('exploring');
      if ('IntersectionObserver' in window && exploreSection) {
        const obs = new IntersectionObserver(
          (entries) => {
            orbitVisible = entries[0].isIntersecting;
            syncOrbitLoop();
          },
          { threshold: 0.05 }
        );
        obs.observe(exploreSection);
      } else {
        orbitVisible = true;
      }

      resizeMeshCanvas();
      syncMeshLoop();
      resizeOrbitCanvas();
      syncOrbitLoop();
      syncRouteFromHash();
    });
  
