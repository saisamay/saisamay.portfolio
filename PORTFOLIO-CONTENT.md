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
