# Portfolio content handoff

Keep the existing Home and layout theme. Samay will supply the design for About, Projects and Publications. Current sections and cards are content scaffolding.

In src/PortfolioProjects.jsx, add a verified link to the project’s actions as [label, URL]. Use Watch demo for a recording, Try it live for an end-user website, Download Android app for a tested public release, and View source for developer material. Never label a backend or a private beta as a playable demo. To show a video inline, configure demoVideo with a public MP4 URL, poster, and WebVTT captions. Direct links can coexist with embedded videos and downloads. The K.I.R.O. download here is the existing offline preview, not the connected release.

Only add project media that Samay is authorized to publish. Retain the credit or license required for team work, photographs, project images, and third-party assets. The footer is a notice for original content, not a registration claim.

Projects is one flat scroll-snap feed, with one complete card per scroll. Old category paths jump to the first related project; detail paths and legacy homepage links remain valid. Experience and Publications remain independent portfolio pages. The Photography page and the intermediate Projects overview are removed. The feed uses a project hash to preserve the active project in browser history. Video previews use posters and do not autoplay. The approved About page is locked; do not change its presentation without a new request.


## Project showcase media

Projects opens directly into the larger showcase. Each project snaps into place on scroll. The media gallery has native dialog expansion, previous/next controls and keyboard dismissal; the video elements use posters and do not autoplay. Media files are optimized WebP captures, not invented gameplay or stock photos:
- Arduino: frames from the supplied hardware demo; the original same-site MP4 remains.
- K.I.R.O. and its design: frames from the public repository's browser walkthrough (not the public connected APK).
- JODY: public regression screenshots of the landing and dashboard; signed-in screens use fictional test data.
- Beyond Words: screenshot of the actual public frontend rendered locally with its original styling, without invoking a voice session or claiming live backend availability.

Experience and Publications remain independent. The approved About source and styles are unchanged.


## Publications showcase
Publications uses the same responsive showcase as Projects, with full source link and verified co-author credit. HELPR DOI 10.1109/ICMCSI67283.2026.11412521, ICMCSI 2026, pp. 672–677. Preview shows the author-supplied image of Figures 2–3 (input traffic scene and annotated detection results); the full paper remains linked via DOI. Bibliographic references: https://scixplorer.org/abs/2026icmc.conf..672M/abstract and https://eurekamag.com/research/105/334/105334845.php . No individual experimental contribution is claimed.

## Experience timeline
The Experience page is a two-part timeline: selectable role milestones and one scroll-snap role card at a time. Samay identified Vervilo / Woofback as his current SEO sales role (December 2026–present) and FlyRank AI as an AI internship (June–August 2026). Exact days and individual achievements are intentionally omitted. No proof or certificate sections are displayed; old experience detail URLs redirect to the timeline.

## Homepage role navigation
The original typewriter, scrolling, drag-and-drop and waving character remain. Clicking or dropping a role opens a short preview using actual project media; each preview points to the existing project or publication rather than creating duplicates. Engineer opens Arduino; Developer covers K.I.R.O., JODY and Beyond Words; Designer shows K.I.R.O.'s implemented UI and the portfolio itself (Figma source links can be added once authorized and verified); Researcher opens HELPR. The design preview for this portfolio is an actual rendered homepage capture, with its own entry in the flat project feed.


## Selected projects (December 23)
In the requested order: Campus Companion, Req2TestAI, Hiver Chatbot, Coy Discover, Arduino Smart Home, K.I.R.O., JODY, Beyond Words, Razorpay Buildathon — AI Revenue Recovery. Existing design showcases follow the nine projects; HELPR remains in Publications. No layout or style changes. New galleries await Samay's own images/videos; empty states are intentional. Campus, Coy, Hiver and Razorpay descriptions are grounded in the repositories; the Hiver emotion/voice feature is Samay's stated project concept, separate from the verified offline pipeline. The Razorpay project is a Buildathon participation project, not employment or an official Razorpay product. Req2TestAI source link is withheld pending verification that the tracked environment file is safe to publicize. Beyond Words includes its public speech-emotion classifier source. Existing verified media/links remain unchanged.


## Req2TestAI product film
Public site requested by Samay: https://req2-test-ai.vercel.app/ . Confirmed the upload interface, feature list, and source-defined results report. The original 54-second SaaS concept film has ElevenLabs narration, synthesized music, and clearly marked illustrative UI/sample data. It is linked and embedded rather than linking the repository. This does not independently establish live PDF processing performance.


## Campus Companion media
Samay supplied actual app screenshots. The revised 27.5-second product film uses animated phone mockups, kinetic type, alternating ivory and dark-violet gradients inspired by Samay's reference, a short ElevenLabs narration, and an original 120 BPM score. The gallery uses the supplied classroom, timetable, faculty, events and login captures; personal identifiers and system status bars were removed. The video illustrates the app workflow, not a new live-connected acceptance test. Frontend source link only; backend credentials are under remediation.


## Hiver and Coy (images only)
Hiver: three actual locally rendered screenshots using fictional support queries, offline demo fallback with external LLM access disabled. Delivery-delay intent, three evidence-playbook metadata records and DEEP_ANALYSIS routing were observed; an explicit request for a human triggered HUMAN_ESCALATION. No production CRM integration, commercial benchmark or verified voice integration claimed. Coy: four actual production-build browser captures from a fresh isolated SQLite database seeded with fictional profiles. Six repository tests passed, and local browser actions confirmed pass, non-mutual like, mutual match and persistence after reload. No new videos requested for either project.


## Public portfolio deployments — Hiver and Coy
Hiver: https://hiver-portfolio-demo.onrender.com — free Render public-offline demo, trained intent classifier and original trust/safety routing, synthetic retrieval examples, deterministic guidance, no external LLM or real account actions. Public /health returned 200. Coy: https://coy-discover-samay.onrender.com — free Render web service on the isolated portfolio/public-demo branch, per-visitor cookie and SQLite session partitioning. Public HTTPS smoke test verified reciprocal match, reload persistence, and a second visitor's independent feed and matches. Free services may take time to wake and local SQLite state resets on host spin-down/restart. No paid compute or automatic keep-awake polling.


## Beyond Words and Razorpay project media
Beyond Words: the revised 30-second voice-first launch film uses a fully original animated spectral voice core, illustrative voice-signal pipeline, three ElevenLabs voices and a 152 BPM electronic score. No website or app UI footage appears in the film; all example dialogue is scripted. The public Vercel domain `https://beyond-words-kappa.vercel.app/` returned HTTP 200 and the correct Beyondwords title; a connected voice session was not reverified, so the live link describes the frontend. Retain links to the full source and emotion recognition module. Razorpay: four genuine local demo dashboard captures from the public repository `scratch/` depict synthetic payment records, case diagnosis, audit evidence and governance controls. The description notes Buildathon participation and implementation stack, not employment, awards or actual recovery results. No confirmed publicly hosted Razorpay demo; source link only.

- K.I.R.O. preview updated to Samay’s supplied 44-second concept product film, optimized for web playback. The previous walkthrough is no longer linked in the portfolio; existing actual interface screenshots and source/Android preview links are unchanged.
