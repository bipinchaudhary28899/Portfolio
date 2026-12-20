export const personalInfo = {
  name: "Bipin Kumar Chaudhary",
  firstName: "Bipin",
  lastName: "Chaudhary",
  role: "Full Stack AI Engineer",
  tagline: "Building scalable web systems that drive results and turn visitors into customers.",
  bio: "Full Stack Engineer with 4+ years of experience designing and shipping production-grade applications, distributed backend systems and cloud-native products. Currently a Senior Software Engineer at KVS Headquarters, helping rebuild a 10-service multi-tenant education platform for 1,400+ schools and 1.4M+ students. Before that: freelance product work, SAP Labs and 2+ years as a Full Stack Developer at Nagarro. I've built geospatial real estate discovery systems, AI-powered data pipelines and scalable REST APIs, with strong expertise in Node.js, TypeScript, PostgreSQL, AWS, system design and end-to-end product engineering. M.Tech (CSE) from MNNIT Allahabad.",
  achievements: [
    "One of ~8 engineers rebuilding KVS's Samagam platform - 10 TypeScript microservices serving 1.4M+ students and 56K+ staff",
    "Cut authorisation calls per request from 17 to 1, and a permission check from 13.2 ms to 0.42 ms (~31× faster)",
    "Improved video playback startup time by 40% via serverless HLS adaptive streaming (S3 → Lambda → FFmpeg)",
    "Reduced frontend TBT by 20% at Nagarro using Angular OnPush - 60 FPS on a platform managing 170K+ rail assets",
  ],
  stats: [
    { value: "4+",    label: "Years experience" },
    { value: "1.4M+", label: "Students served" },
    { value: "500+",  label: "DSA problems" },
  ],
  email: "bkumar28899@gmail.com",
  phone: "+91-8787230009",
  github: "https://github.com/bipinchaudhary28899",
  linkedin: "https://www.linkedin.com/in/bipin-chaudhary-39781b152/",
  leetcode: "https://leetcode.com/u/bkumar28899/",
  resumeUrl: "/resume/resume.pdf",
  location: "New Delhi, India",
};

export interface CaseStudy {
  origin: string;
  problem: string;
  decisions: { title: string; detail: string }[];
  challenges: { title: string; detail: string }[];
  metrics: { value: string; label: string; detail: string }[];
  architecture: string;
}

export const projects = [
  {
    id: 1,
    title: "StreamSphere",
    description:
      "A full-stack YouTube-style video platform built with Angular 17 and Node.js/Express. StreamSphere supports Google OAuth login, direct-to-S3 video uploads, HLS adaptive streaming, a fully serverless AI pipeline (Whisper transcription + GPT-4o-mini vision + synthesis + HuggingFace categorization), comments, likes, watch history, a Netflix-style hero carousel, and a layered performance architecture that keeps the feed fast at scale.",
    tech: ["Angular", "Node.js", "AWS S3", "Lambda", "FFmpeg", "MongoDB", "Redis"],
    liveUrl: "https://stream-sphere-blru.vercel.app/home",
    githubUrl: "https://github.com/bipinchaudhary28899/StreamSphere",
    image: "/images/StreamSphere.png",
    cardMetrics: [
      { value: "40%", label: "faster startup" },
      { value: "3", label: "adaptive bitrates" },
      { value: "3", label: "caching layers" },
    ],
    caseStudy: {
      origin:
        "StreamSphere began as a way to upskill on AWS. I set out to build a simple YouTube clone - a hands-on excuse to learn S3, Lambda, CloudFront, and the wider serverless ecosystem. But as I kept adding features, swapping in new tech, and reworking the architecture, it outgrew the clone entirely and became its own product: a streaming platform with a serverless AI enrichment pipeline and a layered performance design. The steepest learning curve was AWS itself - wiring Lambda, S3, and CloudFront into one coherent serverless pipeline.",
      problem:
        "Most video platforms transcode on upload but still suffer from cold-start latency because segments aren't cached at the edge. Users abandon streams that take over 3 seconds to start - a direct hit to engagement. I needed a pipeline that produced edge-ready HLS segments the moment a video was uploaded, with zero server idle cost between uploads.",
      decisions: [
        {
          title: "HLS over WebRTC",
          detail:
            "WebRTC's peer topology doesn't scale for VOD. HLS with adaptive bitrate (360p / 720p / 1080p) lets CloudFront cache segments globally - the client auto-selects quality based on bandwidth, with no server involvement after upload.",
        },
        {
          title: "Lambda + FFmpeg over Elastic Transcoder",
          detail:
            "AWS Elastic Transcoder costs $0.015/min and has limited format control. A custom FFmpeg Lambda layer gave full control over segment duration, keyframe intervals, and audio normalization at a fraction of the cost - roughly 70% cheaper for my workload.",
        },
        {
          title: "Redis cursor cache over offset pagination",
          detail:
            "Offset pagination degrades to O(n) scans on large collections. A Redis-backed cursor cache stores the last seen ObjectId per session, keeping infinite-scroll feed queries at constant O(1) lookup regardless of feed depth.",
        },
      ],
      challenges: [
        {
          title: "Lambda cold-start on FFmpeg layer",
          detail:
            "The FFmpeg binary is 90 MB. Cold starts were hitting 4-6s, negating the latency benefit. Fixed by using a scheduled pre-warm Lambda invocation every 5 minutes and compressing the binary with UPX - reduced cold start to under 800ms.",
        },
        {
          title: "HLS segment drift on variable-frame-rate input",
          detail:
            "User-uploaded videos had inconsistent framerates (29.97, 25, 24). FFmpeg's default segmenter drifted on non-keyframe boundaries, causing playback stutter on seek. Solved by forcing keyframe intervals with -force_key_frames and using -segment_time_delta.",
        },
        {
          title: "Cache invalidation on re-upload",
          detail:
            "When a user replaced a video, CloudFront still served stale segments. Implemented a post-upload Lambda that calls CloudFront's invalidation API with the video's prefix path, combined with versioned S3 keys to ensure zero stale-content window.",
        },
      ],
      metrics: [
        { value: "40%", label: "Startup latency reduction", detail: "From ~3.2s to ~1.9s average first-frame time, measured across 50 test uploads on varied network conditions." },
        { value: "70%", label: "Transcoding cost cut", detail: "Lambda + FFmpeg vs AWS Elastic Transcoder on equivalent workload - from $0.015/min to ~$0.004/min equivalent." },
        { value: "<800ms", label: "Lambda cold start", detail: "After UPX compression of the FFmpeg binary and scheduled pre-warm Lambda invocations." },
        { value: "3", label: "Caching layers", detail: "Browser Cache-Control → CloudFront CDN edge → Redis app cache, before a request ever reaches MongoDB." },
      ],
      architecture:
        "Upload → S3 (raw) → S3 Event → Lambda (FFmpeg) → S3 (HLS segments) → CloudFront CDN → Angular Player\n\nParallel: S3 Event → Lambda (Whisper + GPT) → MongoDB (metadata)\n\nFeed API: Angular → Node.js → Redis (cursor) → MongoDB → Response",
    } satisfies CaseStudy,
    diagrams: [
      {
        src: "/images/streamsphere-architecture/01-hld.png",
        title: "High-Level Design",
        caption: "The full system at a glance - Angular SPA, a stateless Express API, MongoDB/Redis, and the S3 → Lambda → CloudFront media path alongside the AI services.",
      },
      {
        src: "/images/streamsphere-architecture/02-upload-transcode.png",
        title: "Upload + HLS Transcoding",
        caption: "The browser uploads straight to S3 via a presigned URL; an S3 event triggers Lambda transcoding, which webhooks the backend once HLS renditions are ready.",
      },
      {
        src: "/images/streamsphere-architecture/03-ai-pipeline.png",
        title: "AI Enrichment Pipeline",
        caption: "All five Lambda phases - FFmpeg outputs, audio detection, parallel Whisper transcription + GPT-4o vision, synthesis, and zero-shot categorization.",
      },
      {
        src: "/images/streamsphere-architecture/04-category-generation.png",
        title: "Video Category Generation",
        caption: "HuggingFace BART-MNLI scores the aiSummary against 44 genre-framed categories, with retries on 429/503 and a 'General' fallback.",
      },
      {
        src: "/images/streamsphere-architecture/05-description-synthesis.png",
        title: "Description (aiSummary) Generation",
        caption: "GPT-4o-mini merges title, uploader description, transcript, and visual summary into one rich paragraph, falling back to concatenation on error.",
      },
      {
        src: "/images/streamsphere-architecture/06-auth.png",
        title: "Authentication - Google OAuth + JWT",
        caption: "Google verifies the ID token, the backend upserts the user and issues an HS256 JWT that an interceptor attaches to every subsequent request.",
      },
      {
        src: "/images/streamsphere-architecture/07-feed-pagination.png",
        title: "Feed - Cursor Pagination",
        caption: "Keyset pagination on _id keeps deep-scroll queries O(1) and insert-stable, prefetched 800px early via an IntersectionObserver sentinel.",
      },
      {
        src: "/images/streamsphere-architecture/08-caching-invalidation.png",
        title: "Redis Caching + Invalidation",
        caption: "Cache-aside reads with tuned TTLs and targeted busting on writes; a Redis outage silently falls through to MongoDB as the source of truth.",
      },
      {
        src: "/images/streamsphere-architecture/09-view-dedup.png",
        title: "View Counting with Deduplication",
        caption: "A 24-hour Redis key per user (or anonymous UUID) stops refreshes and back-navigation from inflating a video's view count.",
      },
      {
        src: "/images/streamsphere-architecture/10-reactions.png",
        title: "Like / Dislike Toggle",
        caption: "Mutually exclusive reactions are resolved server-side in a single document save, then the video and top-liked caches are invalidated.",
      },
      {
        src: "/images/streamsphere-architecture/11-resilience.png",
        title: "Resilience & Fallbacks",
        caption: "Every subsystem degrades gracefully - AI, Redis, and player failures are isolated so a single fault never takes the whole app down.",
      },
      {
        src: "/images/streamsphere-architecture/12-caching-layers.png",
        title: "Three-Layer Caching Architecture",
        caption: "Requests are served from the earliest cache hit: L1 Browser (instant, Cache-Control), L2 CloudFront edge (~10–30 ms, HLS segments + thumbnails), or L3 Redis (~30–60 ms, feed/video/search keys). Only a full miss reaches MongoDB.",
      },
    ],
  },
  {
    id: 2,
    title: "Chaudhary Dental Care",
    description:
      "Full-stack appointment platform for a dental clinic. WhatsApp OTP patient login and bcrypt doctor auth, a slot-availability engine reconciling weekly hours, blocked dates and slots, a real-time doctor dashboard with live queue and walk-in management, a WhatsApp notification pipeline, review moderation, and a /dev console for API observability with cron-based tiered log retention.",
    tech: ["Next.js", "PostgreSQL", "Supabase", "Vercel", "WhatsApp API", "Zod", "JWT"],
    liveUrl: "https://www.chaudharydentalcare.com/",
    githubUrl: "https://github.com/bipinchaudhary28899/DentalConnect",
    image: "/images/DentalCare.png",
    cardMetrics: [
      { value: "0", label: "double bookings" },
      { value: "100%", label: "WhatsApp delivery" },
      { value: "Live", label: "queue management" },
    ],
    caseStudy: {
      origin:
        "Chaudhary Dental Care started from a real need in my own family. A close family member is a dentist who wanted a website where patients could book appointments online. That single, concrete use case became the seed for a full platform - a scheduling engine, live queue management, and WhatsApp-based OTP auth all grew around it. The learning curve here was Next.js and PostgreSQL, plus a complete end-to-end integration of the WhatsApp API for real-world messaging.",
      problem:
        "The clinic was running appointments on paper and WhatsApp messages - slots got double-booked, patients showed up at wrong times, and there was no visibility into the live queue or the day's walk-ins. No-show rates sat around 25-30%, typical for clinics with no automated reminders. The core challenge was modeling a scheduling engine complex enough to handle the doctor's leaves, emergency slot blocks, partial-day blocks, and recurring weekly availability without creating a maintenance nightmare.",
      decisions: [
        {
          title: "WhatsApp OTP over SMS",
          detail:
            "SMS delivery failure rates in India run 15-20% due to DND filters. WhatsApp has near-100% delivery for registered numbers and patients are already in the app. Chose the WhatsApp Business API with a 6-digit OTP flow - zero password friction and implicit phone verification in one step.",
        },
        {
          title: "PostgreSQL + Supabase over MongoDB",
          detail:
            "Scheduling is inherently relational: doctors, slots, appointments, blocks, and overrides all have hard referential constraints. A slot must belong to exactly one doctor; an appointment must reference exactly one slot. MongoDB's flexible schema would have pushed those constraints into application code, which is a bug farm. Supabase's hosted Postgres also gave Row-Level Security for free.",
        },
        {
          title: "Row-Level Security at the DB layer",
          detail:
            "Rather than filtering in the API layer (where a bug leaks data), patients can only SELECT their own appointments, and doctors only see their own queues - enforced by Postgres RLS policies. Even if the API is compromised, the database refuses unauthorized reads at the query level.",
        },
        {
          title: "Zod for end-to-end validation",
          detail:
            "Booking a slot involves 6 fields that all need to be consistent (date, doctor, duration, slot type, patient id, time). A single Zod schema validates the API request, generates TypeScript types for the handler, and produces user-facing error messages - one source of truth instead of three.",
        },
      ],
      challenges: [
        {
          title: "Conflict-free scheduling engine",
          detail:
            "The hardest part: a doctor has weekly recurring availability, but also holiday blocks, emergency overrides, and existing appointments - all of which can overlap. Built a slot resolver that materializes available slots on-the-fly by taking the weekly schedule, subtracting blocks and existing appointments within the requested window, and returning only conflict-free options. Zero SQL date-range overlap using the exclusion constraint pattern.",
        },
        {
          title: "WhatsApp webhook reliability",
          detail:
            "WhatsApp webhooks retry on non-200 responses, which caused duplicate OTP sends if the DB write was slow. Added idempotency keys (hash of phone + timestamp rounded to 30s) to deduplicate incoming webhook events before processing - solved duplicate OTP complaints on day 2 of launch.",
        },
        {
          title: "Live queue without a WebSocket server",
          detail:
            "A full WebSocket server felt like over-engineering for a single-doctor clinic. The dashboard keeps a real-time queue of today's appointments - cards advance through a Waiting → In Consultation → In Treatment → Done stepper, overdue appointments are highlighted, and walk-ins can be registered straight into the queue - all driven off lightweight polling against the appointment status lifecycle. Zero additional infrastructure.",
        },
        {
          title: "Observability without a third-party APM",
          detail:
            "Paid APM tools were overkill for one clinic, but flying blind in production was not an option. A withLogging() wrapper around every API route writes an api_logs row with a computed severity, and a password-protected /dev console surfaces a DB overview, API metrics, and a searchable log explorer. A daily Vercel Cron job (authorized with CRON_SECRET) then prunes api_logs on a tiered retention policy - CRITICAL kept 30 days down to NORMAL at 3 - so the table never grows unbounded.",
        },
      ],
      metrics: [
        { value: "0", label: "Double bookings since launch", detail: "Conflict detection runs at the database level with exclusion constraints - no two appointments can share the same doctor + time slot." },
        { value: "100%", label: "WhatsApp delivery rate", detail: "Compared to ~80% for SMS in India due to DND filters. Zero failed OTP deliveries." },
      ],
      architecture:
        "Patient → Next.js → /api/otp/send → WhatsApp OTP → /api/otp/verify → JWT session cookie\n\nBooking: service + date → /api/slots (availability − blocks − existing appts × service duration) → /api/appointments (session-gated insert) → WhatsApp confirmation\n\nDoctor → bcrypt login → middleware-guarded /dashboard → live queue + walk-ins + schedule/blocking editors\n\nObservability: withLogging() → api_logs (severity) → /dev console (DB overview · API metrics · log explorer)\n\nVercel Cron → /api/cron/cleanup-logs (CRON_SECRET) → tiered log retention (CRITICAL 30d → NORMAL 3d)",
    } satisfies CaseStudy,
    diagrams: [
      {
        src: "/images/chaudhary-dental-care-architecture/01-high-level-design.png",
        title: "High-Level Design",
        caption:
          "The whole system at a glance: patient, doctor and developer clients hit a Next.js app on Vercel, backed by Supabase Postgres, with the WhatsApp Business API and Vercel Cron as external services.",
      },
      {
        src: "/images/chaudhary-dental-care-architecture/02-patient-otp-authentication.png",
        title: "Patient OTP Authentication",
        caption:
          "Patients sign in with a 6-digit WhatsApp OTP (hashed, 5-minute expiry, max 3 attempts) that mints a JWT patient session in an httpOnly cookie.",
      },
      {
        src: "/images/chaudhary-dental-care-architecture/03-doctor-authentication.png",
        title: "Doctor Authentication",
        caption:
          "Doctors log in with email and password verified against a bcrypt hash; the resulting JWT lets middleware guard every /dashboard route.",
      },
      {
        src: "/images/chaudhary-dental-care-architecture/04-appointment-booking-flow.png",
        title: "Appointment Booking Flow",
        caption:
          "The multi-step booking journey from service and date selection through live slot lookup to a session-gated appointment insert plus a WhatsApp confirmation.",
      },
      {
        src: "/images/chaudhary-dental-care-architecture/05-slot-availability-engine.png",
        title: "Slot Availability Engine",
        caption:
          "How /api/slots computes open times by cross-referencing weekly availability, blocked dates, blocked slots, existing appointments and multi-slot service durations.",
      },
      {
        src: "/images/chaudhary-dental-care-architecture/06-appointment-status-lifecycle.png",
        title: "Appointment Status Lifecycle",
        caption:
          "The status machine from upcoming through in_consultation, in_treatment and completed, plus cancellation and the frontend-only overdue (due) state.",
      },
      {
        src: "/images/chaudhary-dental-care-architecture/07-live-queue-walkin.png",
        title: "Live Queue & Walk-in Management",
        caption:
          "The doctor's real-time queue: today's cards, overdue highlighting, the Waiting → In Consultation → In Treatment → Done workflow stepper, patient search and walk-in registration.",
      },
      {
        src: "/images/chaudhary-dental-care-architecture/08-whatsapp-notification-pipeline.png",
        title: "WhatsApp Notification Pipeline",
        caption:
          "Five appointment and OTP events map to Meta-approved templates through lib/whatsapp.ts, with sends gated on whether Meta credentials are configured.",
      },
      {
        src: "/images/chaudhary-dental-care-architecture/09-review-submission-moderation.png",
        title: "Review Submission & Moderation",
        caption:
          "Patients can only review completed appointments; reviews stay pending until the doctor approves them, after which high-rated ones surface on the homepage carousel.",
      },
      {
        src: "/images/chaudhary-dental-care-architecture/10-schedule-blocking-management.png",
        title: "Schedule & Blocking Management",
        caption:
          "The doctor's editors for weekly hours, blocked date ranges, partial-day blocked slots and service CRUD — all feeding back into the slot availability engine.",
      },
      {
        src: "/images/chaudhary-dental-care-architecture/11-api-observability-dev-console.png",
        title: "API Observability & Dev Console",
        caption:
          "Every wrapped route logs an api_logs row with a computed severity; the password-protected /dev console surfaces DB overview, API metrics and a log explorer.",
      },
      {
        src: "/images/chaudhary-dental-care-architecture/12-log-cleanup-cron.png",
        title: "Log Cleanup Cron",
        caption:
          "A daily Vercel Cron call, authorized with CRON_SECRET, applies a tiered retention policy that prunes api_logs by severity (CRITICAL 30d down to NORMAL 3d).",
      },
    ],
  },
  {
    id: 3,
    title: "Argumint",
    description:
      "A multiplayer debate platform where players join rooms, argue for or against a motion, and get scored by an AI judge - with optional human judges whose reliability is itself scored. Supports two debate modes: Alternate (structured turn-by-turn) and Buzzer (grab-the-mic free-for-all). Live audio runs over WebRTC; everything else flows over Socket.IO.",
    tech: ["React.js", "Socket.io", "Node.js", "MongoDB", "Whisper API", "Zod", "JWT"],
    liveUrl: "https://argumint-frontend.vercel.app/",
    githubUrl: "https://github.com/bipinchaudhary28899/Argumint",
    image: "/images/Argumint.png",
    cardMetrics: [
      { value: "<2s", label: "AI judge latency" },
      { value: "10+", label: "concurrent rooms" },
      { value: "GPT-4", label: "AI scorer" },
    ],
    caseStudy: {
      origin:
        "With Argumint I wanted to build something genuinely useful - production-ready and valuable to real people. The goal was a platform that helps anyone sharpen how they argue: practising communication, prepping for a group-discussion round, or running structured debates. It scales from a solo learner all the way to a large IT firm organising debates at scale. The learning curve was real-time systems - Socket.IO, live data sync, and race-free room creation that keeps every participant's debate state consistent.",
      problem:
        "Traditional debate forums are static - you post an argument and wait hours for another human to respond. This creates echo chambers: only users who already agree engage, while the original poster never stress-tests their reasoning. The goal was to build a platform where every argument gets an immediate, intelligent, steelmanned counterpoint - making the act of forming an argument genuinely harder and more productive.",
      decisions: [
        {
          title: "GPT-4 over fine-tuned model",
          detail:
            "A fine-tuned model would need a large, high-quality debate dataset to match GPT-4's reasoning depth. Given the project scope, the quality gap was too large. GPT-4 with a carefully crafted judging prompt (evaluate logic, evidence, and delivery; stay neutral) produced scores that beta users rated significantly more credible than GPT-3.5 verdicts.",
        },
        {
          title: "Socket.io over polling",
          detail:
            "In a live debate room, seeing other participants type and post arguments in real time is core to the feel of the product. Polling at 2s intervals would have introduced visible lag and unnecessary server load. Socket.io with room-based namespaces keeps each debate isolated - a message in room A never touches room B.",
        },
        {
          title: "MongoDB over SQL for debate schemas",
          detail:
            "Debate topics have a flexible structure: some have media, some have sub-threads, some have voting. A rigid SQL schema would require migrations every time the debate format changed during early iteration. MongoDB's document model let me iterate on the debate schema daily without downtime.",
        },
        {
          title: "JWT with refresh token rotation",
          detail:
            "Users return to ongoing debates hours later. Short-lived access tokens (15min) with rotating refresh tokens (7 days) keep sessions active without security risk - each refresh invalidates the previous refresh token, so token theft has a narrow window.",
        },
      ],
      challenges: [
        {
          title: "Prompt engineering for quality AI judging",
          detail:
            "Early prompts produced vague verdicts with no clear reasoning. After 30+ iterations, settled on a structured scoring prompt:\n\n  1. identify the core claim each side made\n  2. evaluate logical consistency and evidence quality\n  3. assess delivery and clarity\n  4. return a structured score with per-criterion breakdown\n\nScoring quality jumped from ~3/5 to ~4.5/5 in user ratings.",
        },
        {
          title: "AI rate limiting per user",
          detail:
            "Without limits, a single user could run up hundreds of GPT-4 calls in minutes. Implemented a Redis sliding window counter (5 AI requests per user per minute, 50 per hour) with graceful degradation - over-limit users see a countdown timer rather than an error, which kept bounce rate low.",
        },
        {
          title: "WebSocket memory leak on room cleanup",
          detail:
            "After extended testing, noticed memory growing steadily. Inactive debate rooms were never garbage collected because the Socket.io room registry held references to disconnected sockets. Added an explicit cleanup handler on the last disconnect event to call socket.leave(room) and delete the room from the registry if empty.",
        },
      ],
      metrics: [
        { value: "<2s", label: "AI judge latency", detail: "GPT-4 scores each argument - first token appears in ~600ms, full verdict delivered in under 2 seconds for typical argument length." },
        { value: "10+", label: "Concurrent debate rooms", detail: "Tested with 10 simultaneous rooms, 3 users each, all running AI scoring calls in parallel - no degradation in response time or message delivery." },
        { value: "4.5/5", label: "AI scoring quality", detail: "Beta user rating of AI judge verdicts after prompt engineering iterations - up from 3/5 with the initial naive scoring prompt." },
        { value: "50/hr", label: "Rate limit per user", detail: "Sliding window Redis counter prevents runaway AI spend while keeping the experience fluid for normal usage patterns." },
      ],
      architecture:
        "React → Socket.io (room join) → Node.js → MongoDB (debate + arguments)\n\nArgument submitted → Node.js → OpenAI GPT-4 (streaming) → Socket.io (broadcast to room)\n\nRate limiting: Redis sliding window counter per userId\nAuth: JWT access (15min) + rotating refresh token (7 days)",
    } satisfies CaseStudy,
    diagrams: [
      {
        src: "/images/argumint-architecture/01-hld.png",
        title: "High-Level Design",
        caption: "The whole system at a glance - the React SPA, the Express REST API and Socket.IO server, MongoDB/Redis, the peer-to-peer WebRTC audio mesh, and the OpenAI and Razorpay integrations.",
      },
      {
        src: "/images/argumint-architecture/02-debate-lifecycle.png",
        title: "Life of a Debate",
        caption: "End to end: create room, lobby ready-up, optional topic voting, side assignment, the chosen speaking mode, AI judging, optional human judging, and persisted results.",
      },
      {
        src: "/images/argumint-architecture/03-auth-session.png",
        title: "Authentication & Single Session",
        caption: "Login issues a Bearer JWT stored in localStorage; Redis enforces one active session per user and evicts the old socket via session:evicted when you log in elsewhere.",
      },
      {
        src: "/images/argumint-architecture/04-lobby-presence.png",
        title: "Real-Time Lobby - Presence & Host Controls",
        caption: "Room broadcasts keep every client's participant list live; a room:get-state handshake lets a late joiner or reconnecting socket rebuild full lobby state.",
      },
      {
        src: "/images/argumint-architecture/05-alternate-mode.png",
        title: "Alternate Mode - Turn-by-Turn",
        caption: "The server is authoritative over turn order and timers: it emits turn-started with an endsAt timestamp, accepts the submitted argument (or times out), then advances.",
      },
      {
        src: "/images/argumint-architecture/06-buzzer-mode.png",
        title: "Buzzer Mode - Grab-the-Mic",
        caption: "A Redis lock makes 'who holds the mic' race-free; on release or timeout a short re-grab window opens before the floor frees and the mic reopens.",
      },
      {
        src: "/images/argumint-architecture/07-webrtc-audio.png",
        title: "Live Audio - WebRTC Mesh",
        caption: "Socket.IO relays only SDP offers/answers and ICE candidates; the audio media itself flows directly browser-to-browser in a full peer mesh, never through the server.",
      },
      {
        src: "/images/argumint-architecture/08-transcription.png",
        title: "Speech Transcription",
        caption: "The browser Web Speech API is the primary path; when unsupported or failing, recorded audio falls back to server-side OpenAI Whisper, with Whisper minutes costed per debate.",
      },
      {
        src: "/images/argumint-architecture/09-ai-judge.png",
        title: "AI Judge - Scoring Pipeline",
        caption: "GPT-4o-mini scores each speaker on four 0-25 axes; the service re-computes the total as the sum of parts, clamps each axis, picks a winner, and records token usage and USD cost.",
      },
      {
        src: "/images/argumint-architecture/10-credibility.png",
        title: "Judge Credibility - 6 Pillars",
        caption: "Each human judge's session is scored across six pillars (two need history), capped by detected bias severity, then folded into a rolling EMA credibility and written as a JudgeSession.",
      },
      {
        src: "/images/argumint-architecture/11-xp-levelling.png",
        title: "XP & Levelling",
        caption: "Debating earns XP and progresses a 10-tier ladder from Novice to Grand Master via getLevelInfo - a scoring zone entirely separate from judge credibility.",
      },
      {
        src: "/images/argumint-architecture/12-payments.png",
        title: "Pro Subscriptions & Payments",
        caption: "Razorpay drives recurring Pro subscriptions; a HMAC-verified webhook (checked against the raw request body) keeps isPro and subscription status in sync regardless of client behaviour.",
      },
    ],
  },
  {
    id: 4,
    title: "PinMyFlat",
    description:
      "A map-first real estate discovery platform for rentals. Instead of scrolling an endless list, renters see every flat pinned on a map and can rank listings by how far they are from their own home or office. Listings arrive from WhatsApp and OLX as messy free text and an LLM pipeline turns them into structured, searchable data. Ships as a Next.js web app and a React Native Android app with OTP sign-in and WhatsApp alerts.",
    tech: ["Next.js", "Node.js", "PostgreSQL", "PostGIS", "Google Maps", "React Native", "OpenAI"],
    liveUrl: "https://www.pinmyflat.in/",
    githubUrl: "#",
    image: "/images/PinMyFlat.png",
    cardMetrics: [
      { value: "500", label: "organic visitors" },
      { value: "~3k", label: "page views" },
      { value: "20", label: "images per listing" },
    ],
    caseStudy: {
      origin:
        "PinMyFlat started from a familiar frustration: finding a rented flat means scrolling long lists, then opening a map in another tab to work out how far each one actually is from where you need to be every day. I wanted a product where the map is the starting point and distance to your own destinations is the main way to rank.",
      problem:
        "Rental listings are scattered across WhatsApp groups and OLX as unstructured text, with no reliable way to filter by BHK, furnishing or price, and no way to rank them by commute. Renters need a single catalog, structured enough to filter, and ranked by proximity to the places that matter to them.",
      decisions: [
        {
          title: "PostgreSQL + PostGIS for proximity ranking",
          detail:
            "Listings are stored with their coordinates in PostGIS, so filtering and ranking by distance to a user-defined destination happens in the database alongside the usual BHK, furnishing and price filters, rather than in application code.",
        },
        {
          title: "LLM-powered listing ingestion",
          detail:
            "Property descriptions from WhatsApp and OLX are converted by an LLM into structured JSON, automating attribute extraction and catalog creation instead of relying on manual data entry.",
        },
        {
          title: "Web and Android from day one",
          detail:
            "The MVP shipped as both a Next.js web app and a React Native Android app, with map-based location pinning, up to 20 images per listing, OTP authentication and WhatsApp alerts.",
        },
      ],
      challenges: [
        {
          title: "Turning free text into a filterable catalog",
          detail:
            "Listings posted on WhatsApp and OLX follow no format. The ingestion pipeline had to extract consistent attributes (BHK, furnishing, rent, location) from them so every listing could be filtered and pinned on the map.",
        },
        {
          title: "Validating demand before scaling",
          detail:
            "Rather than build ahead of demand, the MVP launched on web and Android to test whether renters wanted a map-first experience - and reached 500 visitors and ~3k page views from organic discovery alone.",
        },
      ],
      metrics: [
        { value: "500", label: "Organic visitors", detail: "From organic discovery alone after launching the MVP on web and Android." },
        { value: "~3k", label: "Page views", detail: "Early product-demand signal with no paid acquisition." },
        { value: "20", label: "Images per listing", detail: "Upload support for up to 20 photos on every listing." },
        { value: "2", label: "Platforms", detail: "Next.js web app and React Native Android app." },
      ],
      architecture:
        "WhatsApp / OLX listings → LLM ingestion → structured JSON → PostgreSQL + PostGIS\n\nNext.js web + React Native Android → Node.js API → PostGIS proximity ranking → Google Maps\n\nAuth: OTP sign-in · Alerts: WhatsApp",
    } satisfies CaseStudy,
  },
];

/* Logos of companies/teams worked with - used by the motion marquee. */
export const companyLogos = [
  { name: "SAP Labs", src: "/images/logos/sap-logo.png" },
  { name: "Nagarro", src: "/images/logos/nagarro-logo.png" },
  { name: "Kendriya Vidyalaya Sangathan (KVS)", src: "/images/logos/kvs-logo.png", scale: 1.28 },
  { name: "Coding Ninjas", src: "/images/logos/coding_ninjas_logo.png" },
  { name: "FoodWagon", src: "/images/logos/Foodwagon-logo.png", scale: 1.24 },
];

export const skills = {
  "Languages": ["TypeScript", "JavaScript", "C++", "Java", "SQL"],
  "Core Concepts": ["Data Structures & Algorithms", "System Design", "OOP", "Concurrency", "Caching", "Distributed Systems", "REST APIs"],
  "Frontend": ["Angular", "React", "Next.js", "React Native", "HTML5 / CSS3", "Tailwind CSS"],
  "Backend": ["Node.js", "Express", "Prisma", "Microservices", "RBAC", "Multi-tenancy", "REST APIs", "Server-Sent Events", "CI/CD", "Docker", "Git"],
  "AI / ML": ["OpenAI APIs", "LLM Integration", "Whisper (ASR)", "HuggingFace Transformers", "RAG", "Vector Embeddings"],
  "Cloud & Databases": ["AWS (S3, Lambda, CloudFront, EC2, Load Balancing, Monitoring)", "SAP BTP", "SAP HANA", "PostgreSQL", "PostGIS", "MongoDB", "Redis"],
  "Integrations": ["Google Maps APIs", "WhatsApp Business API", "OTP Authentication"],
};

export const experiences = [
  {
    id: 6,
    role: "Senior Software Engineer",
    company: "Kendriya Vidyalaya Sangathan (KVS)",
    companyFull:
      "KVS Headquarters (via MLGS Technologies) — reporting to the Assistant Commissioner (IT)",
    companyUrl: "https://kvsangathan.nic.in/",
    period: "Jul 2026 - Present",
    location: "New Delhi, India",
    logo: "/images/logos/kvs-logo.png",
    description:
      "One of ~8 engineers rebuilding Samagam, KVS's education platform for 1,400+ schools, 1.4M+ students and 56K+ staff, as a multi-tenant system of 10 TypeScript microservices (Node.js, Express) behind an API gateway (Next.js 15, Tailwind CSS, PostgreSQL, Prisma). Employed through MLGS Technologies, reporting to the Assistant Commissioner (IT KVS). I own the Helpdesk and PM SHRI services end to end and build platform features across RBAC, delegation and the control plane.",
    tech: ["TypeScript", "Node.js", "Express", "Next.js 15", "PostgreSQL", "Prisma", "Microservices", "RBAC", "Server-Sent Events", "Tailwind CSS"],
    achievements: [
      "Cut authorisation calls per request from 17 to 1 by batching permission checks across the Helpdesk service I own end to end - 39 REST APIs, a permission check on every action, and live ticket updates over Server-Sent Events backed by PostgreSQL LISTEN/NOTIFY, held to a 90% unit-test coverage gate",
      "Own the PM SHRI (PM Schools for Rising India) service - 55 REST APIs porting v1's school-funding workflows (sanctions, expenditure, multi-stage branding approvals) with access scoped by school, converting amounts from lakhs to rupees during the move",
      "Built delegation of duties (stand-ins picked by role rank, automatic hand-over from HR leave records) and section-group administrators on the platform's RBAC, with rules enforced in PostgreSQL (triggers, commit-time checks) and every policy a per-organisation setting, not code",
      "Removed all command-line work from onboarding: the super admin now brings a new organisation or PostgreSQL server online entirely from the console, via live provisioning progress, in-console database server setup, and server and database analytics sampled every 5 minutes",
      "Cut a per-request permission check from 13.2 ms to 0.42 ms (~31× faster) with a targeted index, and reduced each authorisation decision from 3 pooled connections to 1, while shipping schema changes to a shared 90 GB PostgreSQL database with a tested rollback for every migration",
    ],
    metrics: [
      { value: "1.4M+",  label: "Students served",        numeric: 1.4, suffix: "M+", float: true  },
      { value: "17→1",   label: "Auth calls per request", numeric: 1,   suffix: "",   float: false },
      { value: "~31×",   label: "Faster permission check", numeric: 31, suffix: "×",  float: false },
    ],
  },
  {
    id: 2,
    role: "Graduate Research Engineer",
    company: "SAP Labs",
    companyFull: "SAP Labs - iXp Internship (M.Tech MNNIT Allahabad)",
    companyUrl: "https://www.sap.com/index.html",
    period: "Aug 2024 - Jun 2025",
    location: "Bengaluru, India",
    logo: "/images/logos/sap-logo.png",
    description:
      "Developed and enhanced 50+ SAP Business Application Studio (BAS) applications to validate new platform capabilities, developer workflows and backend integrations across SAP Business Technology Platform (BTP) services. Built automation for feature validation and regression coverage, evaluated database artifacts, and worked with SAP HANA Vector Engine capabilities.",
    tech: ["SAP BAS", "SAP BTP", "SAP HANA", "Vector Engine", "SQL", "Test Automation"],
    achievements: [
      "Developed and enhanced 50+ SAP BAS applications to validate new platform capabilities, developer workflows and backend integrations across SAP BTP services",
      "Reduced manual validation effort and sped up BAS release cycles by building 30+ automation scripts for feature validation and regression coverage",
      "Evaluated and improved database artifacts across 100+ functional scenarios with engineering teams, contributing to production readiness",
      "Validated SAP HANA Vector Engine REAL_VECTOR data types and cosine similarity operations through HANA Database Explorer",
      "Accelerated feature stabilisation by resolving 60+ platform and backend issues - reproducing defects, finding root causes and giving teams actionable fixes",
    ],
    metrics: [
      { value: "50+",  label: "BAS apps built",       numeric: 50,  suffix: "+", float: false },
      { value: "30+",  label: "Automation scripts",   numeric: 30,  suffix: "+", float: false },
      { value: "60+",  label: "Issues resolved",      numeric: 60,  suffix: "+", float: false },
    ],
  },
  {
    id: 3,
    role: "Full Stack Developer",
    company: "Nagarro",
    companyFull: "Nagarro",
    companyUrl: "https://www.nagarro.com/en/",
    period: "May 2021 - Sep 2023",
    location: "Remote",
    logo: "/images/logos/nagarro-logo.png",
    description:
      "Full-stack development on an asset-inspection platform managing 170K+ rail assets. Reduced frontend Total Blocking Time by 20% with Angular OnPush change detection and reusable components while sustaining 60 FPS under high data load, cut database response time by 25% through SQL and stored-procedure tuning, and sped up deployments by 15% by standardising CI/CD pipelines.",
    tech: ["Angular", "TypeScript", "Node.js", "SQL", "REST APIs", "CI/CD", "Jasmine"],
    achievements: [
      "Reduced frontend Total Blocking Time by 20% while sustaining 60 FPS under high data load, using Angular OnPush change detection and reusable components",
      "Sped up deployments by 15% by standardising CI/CD pipelines and adding Jasmine unit tests, and wrote the team's reference API documentation",
      "Cut database response time by 25% across frequently used asset-inspection workflows by optimising SQL queries and stored procedures",
      "Designed and delivered 7+ end-to-end inspection screens and integrated REST APIs for a platform managing 170K+ rail assets",
    ],
    metrics: [
      { value: "2.3yr",  label: "Tenure",            numeric: 2.3,  suffix: "yr",  float: true  },
      { value: "170K+",  label: "Assets managed",    numeric: 170,  suffix: "K+",  float: false },
      { value: "20%",    label: "TBT reduction",     numeric: 20,   suffix: "%",   float: false },
    ],
  },
  {
    id: 4,
    role: "Web Development Intern",
    company: "FoodWagon",
    companyFull: "FoodWagon Private Limited · Internship",
    period: "Jun 2020 - Jul 2020",
    location: "Remote",
    logo: "/images/logos/Foodwagon-logo.png",
    // Background watermark uses the lettering-only mark (yellow square keyed out)
    // so the faded logo behind the card doesn't read as a solid square.
    logoMark: "/images/logos/Foodwagon-mark.png",
    description:
      "Developed a full-stack web application for FoodWagon, enhancing user experience and functionality. Utilised HTML, CSS, and JavaScript to create a responsive and visually appealing interface. Delivered the project on time, demonstrating strong time management and organisational skills.",
    tech: ["JavaScript", "HTML5", "CSS3"],
    achievements: [
      "Developed a full-stack food ordering web application from scratch",
      "Built responsive, visually appealing UI using HTML, CSS, and JavaScript",
      "Delivered the complete project on time within the 2-month internship window",
    ],
    metrics: [
      { value: "2mo",  label: "Duration",         numeric: 2,  suffix: "mo", float: false },
      { value: "1",    label: "Full-stack app",   numeric: 1,  suffix: "",   float: false },
    ],
  },
  {
    id: 5,
    role: "Teaching Assistant",
    company: "Coding Ninjas",
    companyFull: "Coding Ninjas India · Internship",
    companyUrl: "https://www.codingninjas.com/",
    period: "Jun 2019 - Sep 2019",
    location: "Remote",
    logo: "/images/logos/coding_ninjas_logo.png",
    description:
      "Assisted students in understanding and solving problems related to Data Structures and Algorithms using C++. Resolved doubts through chat support, discussion forums, and one-on-one interactions, ensuring conceptual clarity and logical thinking. Guided learners through coding exercises and debugged code to help them build strong problem-solving skills. Contributed to maintaining an engaging and supportive learning environment for better course outcomes.",
    tech: ["C++", "Data Structures", "Algorithms", "Competitive Programming", "Computer Science"],
    achievements: [
      "Mentored 200+ students in Data Structures & Algorithms using C++",
      "Resolved doubts via chat support, discussion forums, and 1-on-1 sessions",
      "Debugged student code and guided them through structured problem-solving frameworks",
      "Maintained high student engagement and course completion rates",
    ],
    metrics: [
      { value: "200+",  label: "Students mentored",  numeric: 200,  suffix: "+",  float: false },
      { value: "4mo",   label: "Duration",            numeric: 4,    suffix: "mo", float: false },
      { value: "7+",    label: "Topics covered",      numeric: 7,    suffix: "+",  float: false },
    ],
  },
];

/* Freelance engagements - shown in their own section, separate from
   full-time roles in Work Experience. */
export const freelanceWork = [
  {
    id: 1,
    role: "Full-Stack Developer",
    company: "Freelance",
    companyFull: "Freelance · Full-Stack Developer (Remote)",
    period: "Sept 2025 - Jun 2026",
    location: "Remote",
    logo: "",
    clients: [
      { name: "Chaudhary Dental Care", url: "https://www.chaudharydentalcare.com/", image: "/images/DentalCare.png" },
    ],
    description:
      "Designed, built and deployed ChaudharyDentalCare.com for a dental clinic (Next.js, Supabase PostgreSQL, Vercel), owning the architecture, database schema, deployment and ongoing support. Built passwordless WhatsApp OTP sign-in, a real-time scheduling engine and automated WhatsApp messaging for patients and clinic staff.",
    tech: ["Next.js", "Supabase", "PostgreSQL", "Vercel", "WhatsApp Business API", "JWT", "Zod"],
    achievements: [
      "Designed, built and deployed ChaudharyDentalCare.com - owning the architecture, database schema, deployment and ongoing support",
      "Built passwordless sign-in with rate-limited WhatsApp OTP and JWT role-based access for patients and clinic staff, secured with PostgreSQL Row-Level Security and Zod input validation",
      "Built a real-time scheduling engine that reconciles live bookings against clinic availability",
      "Automated OTP, reminder and cancellation messages through the WhatsApp Business API and Vercel Cron",
    ],
    metrics: [
      { value: "1",     label: "Live clinic platform", numeric: 1, suffix: "",  float: false },
      { value: "OTP",   label: "Passwordless sign-in", numeric: 0, suffix: "",  float: false },
      { value: "RLS",   label: "Row-Level Security",   numeric: 0, suffix: "",  float: false },
    ],
  },
];

export const education = [
  {
    id: 1,
    degree: "M.Tech - Computer Science & Engineering",
    institution: "MNNIT Allahabad",
    institutionFull: "Motilal Nehru National Institute of Technology, Allahabad",
    universityUrl: "https://www.mnnit.ac.in/",
    period: "Aug 2023 - Aug 2025",
    grade: "CPI: 8.75 / 10",
    description:
      "Advanced study in algorithms, distributed systems, machine learning, and cloud computing. Completed the SAP Labs iXp internship as part of the programme.",
    highlights: [
      "SAP Labs iXp Internship (Aug 2024 - Jun 2025)",
      "Research: distributed systems, cloud-native architectures, database internals",
    ],
  },
  {
    id: 2,
    degree: "B.Tech - Computer Science & Engineering",
    institution: "BIET Jhansi",
    institutionFull: "Bundelkhand Institute of Engineering and Technology",
    university: "Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow",
    universityUrl: "https://aktu.ac.in/index.html",
    period: "Aug 2017 - Aug 2021",
    grade: "78.6%",
    description:
      "Core CS fundamentals: Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks, and Software Engineering.",
    highlights: [
      "Graduated with 78.6% aggregate",
      "Built first full-stack projects during coursework",
      "Solved 500+ DSA problems on LeetCode",
    ],
  },
  {
    id: 3,
    degree: "Intermediate (Class 12th)",
    institution: "Dyal Singh Public School",
    institutionFull: "Dyal Singh Public School, Karnal, Haryana",
    period: "2016 - 2017",
    grade: "87.2%",
    description:
      "CBSE board examinations with a focus on Mathematics, Physics, and Computer Science.",
    highlights: [
      "School topper in Computer Science - 96/100 in CBSE board exam",
    ],
  },
  {
    id: 4,
    degree: "High School (Class 10th)",
    institution: "Kendriya Vidyalaya Karnal",
    institutionFull: "Kendriya Vidyalaya Karnal",
    period: "2014 - 2015",
    grade: "CGPA: 9.2 / 10",
    description:
      "CBSE board examinations across core subjects.",
    highlights: [],
  },
];

export const codingPlatforms = [
  {
    id: 1,
    name: "LeetCode",
    handle: "bkumar28899",
    url: "https://leetcode.com/u/bkumar28899/",
    stat: "500+",
    statLabel: "Problems Solved",
    badge: "500+ Solved",
    color: "#FFA116",
    description: "Focus on arrays, dynamic programming, graphs, trees, and system design patterns.",
  },
  {
    id: 2,
    name: "HackerRank",
    handle: "bkumar28899",
    url: "https://www.hackerrank.com/profile/bkumar288991",
    stat: "5★",
    statLabel: "Gold Badge",
    badge: "5★ Gold",
    color: "#2EC866",
    description: "5-star ratings in Problem Solving and SQL. Certified in Problem Solving (Intermediate) and SQL (Advanced).",
  },
  {
    id: 3,
    name: "GitHub",
    handle: "bipinchaudhary28899",
    url: "https://github.com/bipinchaudhary28899",
    stat: "20+",
    statLabel: "Repositories",
    badge: "Open Source",
    color: "#ff6535",
    description: "Full-stack apps, serverless pipelines, AI integrations, and open-source contributions.",
  },
];

export type ContributionType = "feature" | "bug" | "documentation";
export type ContributionStatus = "merged" | "open" | "draft";

export const openSourceContributions = [
  {
    id: 1,
    date: "2025",
    repo: "S3DFX-CYBER/GSoC-Org-Finder",
    repoUrl: "https://github.com/S3DFX-CYBER/GSoC-Org-Finder-",
    prTitle: "feat: replace static milestone HTML with JS-driven rendering engine",
    prUrl: "https://github.com/S3DFX-CYBER/GSoC-Org-Finder-/pull/128",
    prNumber: "#128",
    type: "feature" as ContributionType,
    status: "merged" as ContributionStatus,
    language: "JavaScript",
    langColor: "#F7DF1E",
    description:
      "Replaced hardcoded static milestone HTML with a JS-driven rendering engine - introduced a MILESTONES data layer, date-aware state classification, and live 60s re-render cycle. Merged after multi-round review with edge case handling for invalid dates, UTC normalisation, and DOM guard checks.",
  },
  {
    id: 2,
    date: "2025",
    repo: "Shaurya01836/online-clipboard",
    repoUrl: "https://github.com/Shaurya01836/online-clipboard",
    prTitle: "feat: add animated skeleton loaders for dashboard and community pages",
    prUrl: "https://github.com/Shaurya01836/online-clipboard/pull/11",
    prNumber: "#11",
    type: "feature" as ContributionType,
    status: "merged" as ContributionStatus,
    language: "React",
    langColor: "#61DAFB",
    description:
      "Added animated skeleton loaders for Dashboard and Community pages, replacing plain text loading states with layout-matched shimmer rows and a smooth Framer Motion fade-in on data arrival - improving perceived performance across both desktop and mobile views.",
  },
];

/* Honors & Awards — early-life / extracurricular achievements
   (kept separate from the professional Certifications section). */
export const honors = [
  {
    id: 1,
    title: "Football - Runner-up",
    headline: "Football Runner-up · PACE Sports Fest, BIET Jhansi",
    category: "Sports",
    context: "PACE Sports Fest, BIET Jhansi",
    year: "College",
    icon: "trophy",
    color: "#f59e0b",
    image: "/images/Certificates/Extra_Carricular/PACE_BIET.jpeg",
  },
  {
    id: 2,
    title: "Computer Science Topper - Class 12",
    headline: "Computer Science School Topper · Class 12, CBSE",
    category: "Academics",
    context: "Dyal Singh Public School · CBSE Boards",
    year: "Class XII",
    icon: "award",
    color: "#22c55e",
    image: "/images/Certificates/Extra_Carricular/Dyal_Singh_Class_12.jpeg",
  },
  {
    id: 3,
    title: "National Children's Science Congress - Regional",
    headline: "National Children's Science Congress · Regional Level",
    category: "Science",
    context: "Selected at the Regional level",
    year: "School",
    icon: "atom",
    color: "#3b82f6",
    image: "/images/Certificates/Extra_Carricular/NCSC_Regional.jpeg",
  },
  {
    id: 4,
    title: "National Children's Science Congress - Intra-Regional",
    headline: "National Children's Science Congress · Intra-Regional Level",
    category: "Science",
    context: "Advanced to the Intra-Regional level",
    year: "School",
    icon: "atom",
    color: "#8b5cf6",
    image: "/images/Certificates/Extra_Carricular/NCSC_intra_regional.jpeg",
  },
  {
    id: 5,
    title: "Youth Parliament",
    headline: "Youth Parliament · Regional Level",
    category: "Leadership",
    context: "School-level Youth Parliament",
    year: "School",
    icon: "landmark",
    color: "#ec4899",
    image: "/images/Certificates/Extra_Carricular/youth_parliament.jpeg",
  },
];

export const certifications = [
  {
    id: 1,
    title: "JavaScript Foundations Professional Certificate",
    issuer: "Mozilla",
    date: "Jul 2025",
    credentialId: "",
    credentialUrl: "#",
    color: "#FF6611",
    skills: ["JavaScript", "Web Development"],
    image: "/images/Certificates/JS_Mozilla.png",
  },
  {
    id: 2,
    title: "Back End | Full Stack Web Development in Node.js",
    issuer: "Coding Ninjas",
    date: "Mar 2020",
    credentialId: "CN_Certificate_6e76f28bafc2bae8",
    credentialUrl: "#",
    color: "#F0672A",
    skills: ["Node.js", "Back-End Web Development"],
    image: "/images/Certificates/Backend_Nodejs.png",
  },
  {
    id: 3,
    title: "Front End | Full Stack Web Development",
    issuer: "Coding Ninjas",
    date: "Jan 2020",
    credentialId: "CN_Certificate_b28d2dc8b7913999",
    credentialUrl: "#",
    color: "#F0672A",
    skills: ["Front-End Development"],
    image: "/images/Certificates/Frontend.png",
  },
  {
    id: 4,
    title: "Core Java with AI",
    issuer: "Internshala",
    date: "Feb 2019",
    credentialId: "DDC88A55-9E42-2011-2E6F-8BB60E254C10",
    credentialUrl: "#",
    color: "#0088CC",
    skills: ["Core Java", "Data Structures", "AI"],
    image: "/images/Certificates/Core_Java_with_AI.png",
  },
  {
    id: 5,
    title: "C++ Foundation with Data Structures",
    issuer: "Coding Ninjas",
    date: "Jan 2019",
    credentialId: "CN_Certificate_871670485fd70490",
    credentialUrl: "#",
    color: "#F0672A",
    skills: ["C++", "Data Structures"],
    image: "/images/Certificates/DS_in_C++.png",
  },
  {
    id: 6,
    title: "Java (Basic) Certificate",
    issuer: "HackerRank",
    date: "Sep 11, 2020",
    credentialId: "417e976c4067",
    credentialUrl: "https://www.hackerrank.com/certificates/417e976c4067",
    color: "#00EA64",
    skills: ["Java"],
    image: "/images/Certificates/Java(Basic).png",
  },
  {
    id: 7,
    title: "Java (Intermediate) Certificate",
    issuer: "HackerRank",
    date: "Sep 15, 2020",
    credentialId: "999df518f646",
    credentialUrl: "https://www.hackerrank.com/certificates/999df518f646",
    color: "#00EA64",
    skills: ["Java"],
    image: "/images/Certificates/Java(Intermediate).png",
  },
  {
    id: 8,
    title: "C++ (Basic) Certificate",
    issuer: "HackerRank",
    date: "Sep 15, 2020",
    credentialId: "a0daf08a64c4",
    credentialUrl: "https://www.hackerrank.com/certificates/a0daf08a64c4",
    color: "#00EA64",
    skills: ["C++"],
    image: "/images/Certificates/C++(Basic).png",
  },
  {
    id: 9,
    title: "C Programming",
    issuer: "NIIT",
    date: "",
    credentialId: "",
    credentialUrl: "#",
    color: "#E4002B",
    skills: ["C", "Programming"],
    image: "/images/Certificates/NIIT_C_Programming.jpeg",
  },
];

/* ── Interview Experiences ─────────────────────────────────────────────────── */

export interface InterviewRound {
  label: string;          // e.g. "Round 1 (Onsite)"
  type:  "oa" | "onsite" | "virtual";
  date:  string;
  dsa:   string[];
  behavioral: string[];
  concepts?:  string[];
  notes?:     string;
}

export interface InterviewExperience {
  id:           number;
  company:      string;
  role:         string;
  appliedDate:  string;
  resultDate:   string;
  result:       "selected" | "rejected" | "internal-policy" | "awaiting";
  logoUrl:      string;
  brandColor:   string;
  summary:      string;
  rounds:       InterviewRound[];
  whatWentWell: string[];
  challenges:   string[];
  keyTakeaways: string[];
  personalNote?: string;
}

export const interviewExperiences: InterviewExperience[] = [
  {
    id: 6,
    company: "Zemoso Labs",
    role: "Senior Software Engineer (Node Full Stack)",
    appliedDate: "November 2026",
    resultDate: "December 2026",
    result: "awaiting",
    logoUrl: "https://logo.clearbit.com/zemosolabs.com",
    brandColor: "#0EA5E9",
    summary:
      "Two technical rounds. Round 1 moved from frontend fundamentals (HTML, CSS, responsive layouts, cross-browser debugging) to hands-on React and Node.js coding, then to microservice concepts: API gateways, RabbitMQ delivery guarantees and the circuit breaker pattern. Round 2 covered an async retry helper in JavaScript, a Spotify database design with the SQL vs NoSQL trade-off, and two DSA problems (Valid Parentheses and 3Sum).",
    rounds: [
      {
        label: "Round 1 — Technical (Full Stack)",
        type: "virtual",
        date: "16th December 2026",
        dsa: [],
        behavioral: [],
        concepts: [
          "HTML and CSS fundamentals",
          "Responsive behaviour: how to implement it, and flexbox properties",
          "A page that behaves differently across browsers: how to find the issue with browser DevTools",
          "React: write a custom hook that fetches data from an API",
          "Node.js: write a function that fetches a user and throws an error if the user isn't found",
          "Microservices: what an API gateway is, why it matters, and what happens if it goes down",
          "RabbitMQ: making sure a message is processed by only one consumer, with no retries",
          "A service depending on a slow downstream service: how to keep it from dragging the system down (circuit breaker)",
        ],
        notes:
          "The frontend and coding questions were straightforward. For the slow dependent service, the interviewer nudged me towards the circuit breaker pattern, and we discussed it from there.",
      },
      {
        label: "Round 2 — Technical (JavaScript, DB Design, DSA)",
        type: "virtual",
        date: "19th December 2026",
        dsa: [
          "Valid Parentheses — check whether a string of (), {} and [] is balanced (LeetCode 20)",
          "3Sum — find all unique triplets in an array that sum to zero (LeetCode 15)",
        ],
        behavioral: [],
        concepts: [
          "JavaScript: write an async retry(fn, maxRetries) that resolves on the first success and rejects once the retries run out",
          "Database design: design the schema for Spotify",
          "SQL vs NoSQL: which would you choose for Spotify, and why?",
        ],
        notes:
          "Five questions in all, and I solved all of them. The round mixed practical JavaScript, data modelling and classic DSA, so explaining trade-offs out loud mattered as much as the code.",
      },
    ],
    whatWentWell: [
      "Handled the frontend fundamentals, DevTools debugging and the React and Node.js coding questions comfortably",
      "Solved all five Round 2 questions: the async retry helper, the Spotify schema, the SQL vs NoSQL reasoning, Valid Parentheses and 3Sum",
    ],
    challenges: [
      "Reaching for the circuit breaker pattern on my own for the slow-dependency question; I got there after a hint",
    ],
    keyTakeaways: [
      "A data-fetching hook should handle loading and error states and cancel the request on unmount (AbortController)",
      "In Node.js, throw typed errors (for example a 404 NotFoundError) and handle them in central Express error middleware",
      "An API gateway is a single point of failure: run several stateless instances behind a load balancer with health checks",
      "For at-most-once processing in RabbitMQ, ack on receipt or reject with requeue: false to a dead-letter queue, and add an idempotency key",
      "Circuit breaker: time out slow calls, open after repeated failures and serve a fallback, then go half-open to test recovery (opossum in Node)",
      "Async retry: loop with try/await, rethrow the last error once attempts run out, and mention exponential backoff with jitter as the production version",
      "Spotify schema: users, artists, albums, tracks, playlists, plus join tables for playlist_tracks, album/track artists, follows and likes; a listening-history table for plays",
      "SQL vs NoSQL for Spotify: relational for the core catalogue, users and playlists (consistency and joins); NoSQL or wide-column stores for high-volume play history and recommendations",
      "Valid Parentheses: push opening brackets on a stack and pop on a matching closer; the string is valid only if the stack ends empty (O(n))",
      "3Sum: sort, fix one number, then move two pointers inward and skip duplicates (O(n²))",
    ],
  },
  {
    id: 5,
    company: "DiscvrAI",
    role: "MERN Stack Developer",
    appliedDate: "December 2026",
    resultDate: "December 2026",
    result: "awaiting",
    logoUrl: "https://logo.clearbit.com/discvr.ai",
    brandColor: "#6366F1",
    summary:
      "Two rounds. Round 1 was a 20-minute technical round on practical backend engineering and system design with Node.js and Express, plus one authentication and one React performance question. Round 2 was a 30-minute client interview built on scenario questions: request cancellation in React, idempotent retries for fund transfers, latency debugging, permission changes mid-session, and reviewing AI-written auth code.",
    rounds: [
      {
        label: "Round 1 — Technical (Backend / System Design)",
        type: "virtual",
        date: "4th December 2026",
        dsa: [],
        behavioral: [
          "Tell me about yourself — walk through professional experience and technical background",
        ],
        concepts: [
          "Slow API: how to investigate, find the bottleneck, and optimise performance",
          "Two APIs — one with long-running computation, one CPU-heavy: how to run both without hurting overall application performance",
          "One million records: designing the API and fetching/displaying them on the frontend without loading everything at once",
          "One million products, some sharing common properties and some with different attributes: database/API structure and optimising responses and retrieval",
          "Real-time commenting: backend design, real-time communication, and handling many users commenting at the same time",
          "Long-running file upload processing: should the user wait on a loader, how to move work to the background, and how to report processing status to the frontend",
          "Worker architecture: what happens when a worker fails, how to redistribute its tasks, and what happens if the master fails",
          "Authentication in Express.js: login, credential validation, token generation and management, auth middleware, logout and token invalidation",
          "React page/component re-rendering repeatedly: identifying the cause, debugging, and preventing unnecessary re-renders",
        ],
        notes:
          "On worker failures I described a master–worker setup: the master coordinates tasks, reassigns a failed worker's tasks to another available worker, and if the master itself fails another worker is promoted to take over orchestration.",
      },
      {
        label: "Round 2 — Client Interview (Scenarios & Engineering Judgement)",
        type: "virtual",
        date: "18th December 2026",
        dsa: [],
        behavioral: [
          "How did you reduce 17 API calls to a single API call?",
        ],
        concepts: [
          "React: what happens when a component unmounts while an API request is still in progress?",
          "How would you handle multiple API requests triggered by rapid user input?",
          "Service A calls Service B to start a fund transfer; B processes it but A times out. What happens if A retries?",
          "A Prisma query takes 0.4 ms but the whole operation takes 2 seconds. How would you investigate?",
          "An administrator revokes a permission while another user is actively using the app. What should happen?",
          "What should happen when an administrator changes the school associated with a user?",
          "If an AI agent implements authentication only on the frontend, would you let that code ship?",
        ],
        notes:
          "A 30-minute client round where a DiscvrAI team member introduced me and handed over to the client's interviewer. Every question was a real-world scenario rather than a definition, and several came straight from my own projects, so explaining what I built and why mattered most.",
      },
    ],
    whatWentWell: [
      "Covered worker failure handling with a clear master–worker failover approach",
      "Client round went well: answered the scenario questions on retries, cancellation, permissions and AI-written auth with concrete trade-offs",
    ],
    challenges: [
      "Ten open-ended design questions in 20 minutes — answers needed to be concise and structured",
      "The client round went deep on correctness under failure (timeouts, retries, stale permissions), not just the happy path",
    ],
    keyTakeaways: [
      "Short backend rounds favour practical engineering judgement over framework syntax — think in bottlenecks, queues, and trade-offs",
      "For long-running or CPU-heavy work, offload to background jobs or worker threads and expose status via polling, SSE, or WebSockets",
      "Large datasets call for pagination (cursor-based where possible), indexing, and virtualised lists on the frontend",
      "Know the full Express auth lifecycle end to end — including how tokens are revoked or expired on logout",
      "For React re-render issues, start with the DevTools Profiler, then apply React.memo, useMemo, and useCallback and fix unnecessary state updates",
      "Unmount during a request: abort it with an AbortController in the useEffect cleanup (or let React Query cancel it) so a late response never sets state on an unmounted component",
      "Rapid input: debounce the input, cancel the previous request when a new one starts, and ignore out-of-order responses so only the latest result is shown",
      "Fund-transfer retries: a blind retry can move money twice. Send an idempotency key with the request; Service B stores it with the result and returns the same result for a repeat",
      "0.4 ms query but 2 s overall: trace the whole request (timestamps or APM spans) and look outside the query: connection pool waits, cold starts, N+1 loops of queries, serialisation, network hops and external calls",
      "Many calls into one: an aggregate (backend-for-frontend) endpoint or a batched query that returns everything the screen needs in one response, with server-side joins instead of client-side waterfalls",
      "Revoked permission: always enforce permissions on the server for every request, keep access tokens short-lived, and invalidate the session or push an update so the UI drops the feature at once",
      "Changing a user's school: re-scope their access to the new school's data straight away, invalidate cached sessions and tokens, and keep an audit trail; past records stay tied to the old school",
      "Frontend-only authentication must not ship: anyone can call the API directly, so authentication and authorisation have to be enforced on the backend, and AI-written code gets the same review as any other",
    ],
  },
  {
    id: 1,
    company: "Amazon",
    role: "SDE 1",
    appliedDate: "December 2025",
    resultDate: "March 2026",
    result: "rejected",
    logoUrl: "https://logo.clearbit.com/amazon.com",
    brandColor: "#FF9900",
    summary:
      "A four-round process spanning three months — OA in December, two onsite rounds in January, a GenAI virtual round in March, and a Bar Raiser virtual round — ultimately ending in rejection after reaching the final stage.",
    rounds: [
      {
        label: "Online Assessment",
        type: "oa",
        date: "6th December 2025",
        dsa: [
          "Tree-based problem",
          "Graph problem",
        ],
        behavioral: [
          "Multiple Leadership Principles (LP)-based questions",
        ],
      },
      {
        label: "Round 1 — Onsite",
        type: "onsite",
        date: "23rd January 2026",
        dsa: [
          "Remove K consecutive identical characters from a string",
          "Minimum cost to color N cakes using 3 colors (DP)",
        ],
        behavioral: [
          "Delivered under a tight deadline",
          "Went beyond responsibilities and got recognized",
        ],
      },
      {
        label: "Round 2 — Onsite",
        type: "onsite",
        date: "23rd January 2026",
        dsa: [
          "Merge two sorted linked lists (framed in a real-world scenario)",
          "Minimum length subarray with sum ≥ target",
        ],
        behavioral: [
          "Solving a problem with an out-of-the-box approach",
        ],
      },
      {
        label: "Round 3 — GenAI Round",
        type: "virtual",
        date: "6th March 2026",
        dsa: [
          "Design a system to delete personal information from records (linked list approach)",
          "Split large-scale data into two parts efficiently (optimized single-pass)",
        ],
        behavioral: [
          "Career decisions and recent gap explanation",
        ],
        concepts: [
          "Use cases of GenAI on large datasets",
          "Limitations of GenAI — hallucination, cost, data dependency",
          "Deep dive into one of my projects, architecture, and contributions",
        ],
      },
      {
        label: "Round 4 — Bar Raiser",
        type: "virtual",
        date: "20th March 2026",
        dsa: [],
        behavioral: [
          "Deep behavioral questions with multiple follow-ups",
          "Ownership, decision-making, and clarity of thought",
          "How you think, not just what you know",
        ],
        notes:
          "Heavily LP-focused. The Bar Raiser evaluates cultural fit and long-term potential above everything else.",
      },
    ],
    whatWentWell: [
      "Cleared the OA and both onsite rounds comfortably",
      "Reached the Bar Raiser stage — a strong signal of overall performance",
      "GenAI concepts discussion felt natural given my project background",
    ],
    challenges: [
      "Bar Raiser round is unpredictable — emphasis shifts entirely to depth of thought",
      "Months-long process requires sustained energy and mental stamina",
    ],
    keyTakeaways: [
      "Amazon's LPs aren't just interview prep — internalize them as a decision-making framework",
      "STAR format matters, but the depth of reflection matters more in a Bar Raiser",
      "Reaching the final round without converting is still meaningful progress",
      "Preparation for DSA should stay sharp across the entire multi-month timeline",
    ],
    personalNote:
      "This one hurts more than I expected. After going through all four rounds and reaching the Bar Raiser stage, there was a real sense of hope — that after months of preparation, learning, and a long phase of unemployment, things might finally fall into place. But sometimes, even when you come close, it doesn't convert. This setback hit hard. It shakes your confidence, and for a moment, the motivation dips. That said, I know this journey isn't over. There's still more to learn, improve, and come back stronger. On to the next opportunity.",
  },
  {
    id: 4,
    company: "Amazon",
    role: "Client Interview via Varite INC",
    appliedDate: "April 2026",
    resultDate: "April 2026",
    result: "rejected",
    logoUrl: "https://logo.clearbit.com/amazon.com",
    brandColor: "#FF9900",
    summary:
      "A single client interview round sourced through Varite INC. Covered a recursive tree pruning problem, a distributed smart locker HLD, and two Leadership Principle questions.",
    rounds: [
      {
        label: "Round 1 — Client Interview",
        type: "virtual",
        date: "28th April 2026",
        dsa: [
          "Recursive tree pruning: given a nested parent-child JSON structure, remove nodes with null data and no valid descendants. Parent nodes that become empty after pruning should also be removed. Concepts: Recursion, DFS, Tree Traversal, Object Manipulation.",
        ],
        concepts: [
          "HLD — Distributed Smart Locker System: design a locker network accessible across geographical locations. Discussed system components, locker allocation strategy, availability tracking, scalability, and user access mechanisms.",
        ],
        behavioral: [
          "Two Leadership Principle questions focused on past experiences, decision-making, ownership, and problem-solving approach.",
        ],
        notes: "Started with a brief self-introduction and discussion of previous projects and technical background before moving into the coding and design questions.",
      },
    ],
    whatWentWell: [
      "Recursive DFS approach for tree pruning was clear and well-reasoned",
      "HLD discussion covered core components — allocation, availability, and geo-distribution",
    ],
    challenges: [
      "Combining recursion with in-place object mutation requires careful handling of empty parent cleanup",
    ],
    keyTakeaways: [
      "For tree pruning problems, process children first (post-order DFS) before deciding if a parent should be removed",
      "Distributed locker systems need clear answers on consistency vs availability trade-offs across regions",
      "LP questions via agency rounds are just as rigorous — prepare STAR stories regardless of the interview source",
    ],
  },
  {
    id: 3,
    company: "Amazon",
    role: "SDE 1",
    appliedDate: "May 2026",
    resultDate: "May 2026",
    result: "rejected",
    logoUrl: "https://logo.clearbit.com/amazon.com",
    brandColor: "#FF9900",
    summary:
      "Second attempt at Amazon SDE 1. Cleared a detailed OA covering a medium-hard DP problem and a Node.js debugging challenge, alongside a comprehensive Work Style Assessment. Further rounds pending.",
    rounds: [
      {
        label: "Online Assessment",
        type: "oa",
        date: "29th May 2026",
        dsa: [
          "Q1 (~40 min) — DP: 'Get Minimum Conflicts'. Merge two source-control branches (primary, secondary) preserving relative order while minimising inversions (lower-priority commit before higher-priority). dp[i][j] = min conflicts after consuming i chars from primary, j from secondary. Precompute conflict contributions to reduce O(n³) → O(n²). Difficulty: Medium-Hard.",
          "Q2 (~60 min) — Node.js Debugging: fix bugs in a partially implemented Express project so all 6–8 test cases pass. Bugs: userId read from req.body instead of req.user.id, field name mismatches in DTOs (commentText vs text), incomplete object construction in service calls, wrong argument format from controller to service. No algorithms — pure request-flow tracing.",
        ],
        behavioral: [
          "Work Style Assessment (~60–80 questions): 4 scenario-based sections, 15–20 Likert-scale ratings each. Evaluated against Amazon LPs — Customer Obsession, Ownership, Dive Deep, Bias for Action, Earn Trust, Deliver Results, Learn and Be Curious.",
          "Behavioral Questionnaire (10–15 min): personality consistency checks — 'I enjoy solving difficult problems', 'I prefer working independently', 'I frequently take initiative'. Rated Strongly Agree → Strongly Disagree.",
        ],
        notes: "Sequential OA — Question 1 must be saved and submitted before Question 2 unlocks. No toggling back once submitted. Total duration ~100 minutes.",
      },
    ],
    whatWentWell: [
      "Q2 (Node.js debugging) felt confident — request flow tracing and Express fundamentals were solid",
      "DP state definition for Q1 was approached systematically despite time pressure",
    ],
    challenges: [
      "Q1 required reducing an O(n³) solution to O(n²) — conflict contribution precomputation was the key insight and took time to arrive at",
      "Sequential OA format adds pressure — no going back to revisit Q1 after moving to Q2",
    ],
    keyTakeaways: [
      "For interleaving DP problems, nail the state definition first before thinking about transitions",
      "Express.js debugging is about tracing the request lifecycle — middleware → controller → service → DTO",
      "Amazon's Work Style Assessment is consistent across attempts; study LPs deeply, not just for interviews",
      "Sequential OAs reward planning — solve, verify, then submit each section deliberately",
    ],
  },
  {
    id: 2,
    company: "SAP",
    role: "CAP Developer",
    appliedDate: "July 2025",
    resultDate: "July 2025",
    result: "internal-policy",
    logoUrl: "https://logo.clearbit.com/sap.com",
    brandColor: "#009FE3",
    summary:
      "Two strong technical rounds covering OOP, core and advanced JavaScript, DSA, and SAP ecosystem concepts. Rejected due to an internal policy — I had interviewed with the same team within the previous six months.",
    rounds: [
      {
        label: "Round 1 — OOPs, Core JS & DSA",
        type: "virtual",
        date: "July 2025",
        dsa: [
          "Checking balanced parentheses",
        ],
        behavioral: [
          "Discussion about internship experience at SAP Labs and work done there",
        ],
        concepts: [
          "OOP concepts and fundamentals",
          "Core JavaScript — hoisting, I/O behavior, basics",
        ],
        notes:
          "No deep CAP hands-on experience at the time, but the discussion went well and I was shortlisted for Round 2.",
      },
      {
        label: "Round 2 — Advanced JS, SAP & DSA (Deep Dive)",
        type: "virtual",
        date: "July 2025",
        dsa: [
          "Array-based problem — deep dive into approach, edge cases, and optimization",
        ],
        behavioral: [],
        concepts: [
          "Advanced JavaScript — Event Loop, Closures, I/O questions, fetch API",
          "SAP BTP, HANA, CAP exposure, application architecture at SAP",
        ],
        notes:
          "Two interviewers. One mentioned being impressed with my depth in JavaScript, which was very motivating.",
      },
    ],
    whatWentWell: [
      "JavaScript depth was well-received — one interviewer explicitly called it out",
      "SAP internship background gave context to ecosystem questions",
      "Both rounds felt engaging and technically rewarding",
    ],
    challenges: [
      "Limited hands-on CAP experience at the time of the interview",
      "No official feedback received from HR after the result",
    ],
    keyTakeaways: [
      "Deep JavaScript fundamentals — Event Loop, closures, async — are high-signal in frontend-heavy roles",
      "Prior internship experience is a double-edged sword: it gives context but also creates re-interview policies",
      "Always ask HR upfront about cooldown periods if you've interviewed at the same company before",
    ],
    personalNote:
      "Although the result wasn't in my favor, the experience reaffirmed my strengths in JavaScript, problem-solving, and SAP ecosystem understanding. Grateful for the learning, the conversations, and the growth that comes with every interview.",
  },
];

/* ── Blog Posts ────────────────────────────────────────────────────────────── */

export interface BlogSection {
  heading: string;
  body:    string;
  bullets?: string[];
  quote?:   string;
}

export interface BlogPost {
  id:          number;
  slug:        string;
  title:       string;
  date:        string;
  summary:     string;
  readingTime: string;
  tags:        string[];
  sections:    BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "signed-urls-s3-file-uploads",
    title: "Why I Used Signed URLs for File Uploads in AWS S3",
    date: "2025",
    summary:
      "Building a video streaming platform forced me to rethink how file uploads work. Here's why routing uploads through the backend was a mistake — and how signed URLs changed everything.",
    readingTime: "5 min read",
    tags: ["AWS", "S3", "Node.js", "System Design", "Performance"],
    sections: [
      {
        heading: "The Problem",
        body: "While building StreamSphere — my full-stack video streaming platform — I needed a way for users to upload videos directly to AWS S3. My first instinct was simple: user uploads to backend, backend receives the file, backend pushes it to S3. It sounded clean. It wasn't.",
        bullets: [
          "Videos can be hundreds of megabytes or several gigabytes",
          "Every upload passed through the server twice — once in, once out to S3",
          "This created unnecessary CPU, memory, and bandwidth load on the backend",
        ],
      },
      {
        heading: "Discovering Signed URLs",
        body: "AWS provides something called a Pre-Signed URL. Instead of sending the file through the backend, the backend generates a temporary secure URL and hands it to the frontend. The frontend uploads the file directly to S3 using that URL. The actual file never touches the backend.",
        quote: "User → Backend (get signed URL) → AWS S3 (upload directly). The backend becomes a key dispenser, not a file highway.",
      },
      {
        heading: "Why This Approach Is Better",
        body: "Once I understood signed URLs, the benefits were hard to ignore.",
        bullets: [
          "Reduced server load — the backend only generates a URL, not process gigabytes of video",
          "Faster uploads — files go straight to S3 without a double-hop through the server",
          "Better scalability — 10 users or 10,000, the backend workload stays flat",
          "Improved security — no AWS credentials reach the frontend, and the URL expires in minutes",
        ],
      },
      {
        heading: "How I Implemented It",
        body: "The implementation turned out to be surprisingly straightforward, broken into five clear steps.",
        bullets: [
          "Step 1: User selects a video in the browser",
          "Step 2: Frontend requests a signed URL from the backend, sending file name, type, and upload folder",
          "Step 3: Backend uses the AWS SDK to generate a pre-signed URL with an expiry time, returning the upload URL, file key, and S3 object location",
          "Step 4: Frontend uploads the file directly to S3 using the signed URL — backend is completely bypassed",
          "Step 5: On success, the app saves video title, description, S3 path, and upload date to the database",
        ],
      },
      {
        heading: "Challenges I Faced",
        body: "Like most things in development, it didn't work perfectly on the first attempt. Three issues cost me the most time.",
        bullets: [
          "CORS configuration — the browser blocked upload requests because S3 wasn't set to accept requests from my frontend domain. Updating the bucket's CORS policy fixed it.",
          "Content-Type mismatches — the file type sent during URL generation had to exactly match the type used during upload, or AWS rejected the request.",
          "Expiration time — setting the expiry too short failed large uploads. I had to balance security against usability.",
        ],
      },
      {
        heading: "What I Learned",
        body: "Before building this, I thought of file uploads as a minor feature. After shipping it, I understood it was an architectural decision disguised as a feature request.",
        quote: "Writing code is only part of software engineering. Understanding how data flows through a system — and removing unnecessary bottlenecks — can have a far bigger impact than adding more code.",
      },
      {
        heading: "Final Thoughts",
        body: "If you're building anything that handles image uploads, video uploads, documents, or large files — signed URLs are worth the extra hour it takes to understand them. They improve performance, reduce backend load, tighten security, and make applications easier to scale. For StreamSphere, switching to signed URL uploads transformed file handling from a server-heavy process into a lightweight, scalable solution. Sometimes the best optimization isn't writing faster code — it's removing work that your system didn't need to do in the first place.",
      },
    ],
  },
];

export const navLinks = [
  { label: "About",       href: "#about" },
  { label: "Experience",  href: "#experience" },
  { label: "Projects",    href: "#projects" },
  { label: "Skills",      href: "#skills" },
  { label: "Contact",     href: "#contact" },
];

export const navMoreLinks = [
  { label: "Freelance",     href: "#freelance-work" },
  { label: "Education",     href: "#education" },
  { label: "Contributions", href: "#opensource" },
  { label: "Interviews",    href: "/interviews" },
  { label: "Blog",          href: "/blog" },
  { label: "Hire Me",       href: "/freelance" },
];
