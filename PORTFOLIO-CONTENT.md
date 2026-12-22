# Portfolio content handoff

Keep the existing Home and layout theme. Samay will supply the design for About, Projects and Publications. Current sections and cards are content scaffolding.

In src/PortfolioProjects.jsx, add a verified link to the project’s actions as [label, URL]. Use Watch demo for a recording, Try it live for an end-user website, Download Android app for a tested public release, and View source for developer material. Never label a backend or a private beta as a playable demo. To show a video inline, configure demoVideo with a public MP4 URL, poster, and WebVTT captions. Direct links can coexist with embedded videos and downloads. The K.I.R.O. download here is the existing offline preview, not the connected release.

Only add photography that Samay is authorized to publish. Retain the credit or license required for team work, photographs, project images, and third-party assets. The footer is a notice for original content, not a registration claim.

Each category and project has its own address. The Projects entry redirects to Embedded by default; no collapsed or empty category index is shown. Each section has a plain heading, its own cards, and direct section-switching links below the cards. Videos load only in their project pages. Old /projects#... links still work for the animated homepage.
