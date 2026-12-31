# rtrvr.ai Project

## Current state
Date: 2026-12-30.

- `rt.html` is the one HTML file in the root. It has 4 pages: Try It, Remix Quest, Video Plan, Sign up.
- All CSS is in `rtrvr.css` (tokens + page styles merged).
- All JS is in `js/`: `tailwind-config.js`, `rt-data.js`, `rt-try.js`, `rt-router.js`, `rt-signup.js`, `rt-quick.js`, `rt-plan.js`, `rt-promo.js`.
- The promo splash uses the remote Wasabi MP4 first. If that fails, it uses local `promo.mp4`.
- The merged brand PDF is `rtrvr-ai-brand-guide.pdf` (4 pages).
- Old HTML/CSS/JS files are in `backup-2026-12-30/`.

## Pages (rt.html)
- **Try It** (`#try`): hero, builder, demo, pitch, brand, official links, resources.
- **Remix Quest** (`#quick`): case study and starter kit.
- **Video Plan** (`#plan`): video prompt, YouTube copy, use cases, promotion, review/CTA.
- **Sign up** (`#signup`): promo code `JUSTINTIME`, link to `https://rtrvr.ai/?ref=JUSTINTIME`.

## Promo video
- Element: `#promo-splash` with `<video id="promo-video">`.
- Remote source: Wasabi signed MP4 URL (set in `rt.html`).
- Fallback: local `promo.mp4` (set in `data-fallback`).
- Close: Skip button, Esc key, video `ended`, or video `error` after fallback fails.
- The remote link expires (signed URL). After expiry, the player uses `promo.mp4`.

## Files
- **Root:** `rt.html`, `demo.html`, `demo.md`, `rtrvr.css`, `readme.md`, `rtrvr-ai-brand-guide.pdf`, `backup-2026-12-30/`
- **Demo page:** `demo.html` is a prompt catalog (27 demos). It has search, category filter, and copy buttons. Demos are listed in catalog order 01-27 (General 1-20, Student-focused 21-27).
- **JS:** `js/tailwind-config.js`, `js/rt-data.js`, `js/rt-try.js`, `js/rt-router.js`, `js/rt-signup.js`, `js/rt-quick.js`, `js/rt-plan.js`, `js/rt-promo.js`
- **Backup:** `backup-2026-12-30/` (old root HTML, old signup assets, pre-split `rt.html`, old CSS)

## Checks (done)
- `node --check` passed for all 9 JS files.
- Headless Chrome `--dump-dom` rendered `#try`, `#quick`, `#plan`, and `#signup`.

## Checks (not done)
- No real browser click test (tabs, mobile menu, copy buttons, demo run, logo upload, color pickers, ZIP download, plan search/filter).
- No real promo video playback test.
- No visible layout review.

## Resources

Official rtrvr.ai links and project links, ordered by value (most useful first).

### Official rtrvr.ai links

| # | Link | Label |
| --- | --- | --- |
| 1 | [https://rtrvr.ai/?ref=JUSTINTIME](https://rtrvr.ai/?ref=JUSTINTIME) | Sign up (promo code JUSTINTIME) |
| 2 | [https://rtrvr.ai/docs](https://rtrvr.ai/docs) | Documentation home |
| 3 | [https://rtrvr.ai/docs/quick-start](https://rtrvr.ai/docs/quick-start) | Quick start |
| 4 | [https://chromewebstore.google.com/detail/retriever-ai-web-agent/jldogdgepmcedfdhgnmclgemehfhpomg](https://chromewebstore.google.com/detail/retriever-ai-web-agent/jldogdgepmcedfdhgnmclgemehfhpomg) | Chrome extension |
| 5 | [https://rtrvr.ai/pricing](https://rtrvr.ai/pricing) | Pricing |
| 6 | [https://rtrvr.ai/pricing#free-mode](https://rtrvr.ai/pricing#free-mode) | Compare plans / Free Mode |
| 7 | [https://rtrvr.ai/docs/api](https://rtrvr.ai/docs/api) | API documentation |
| 8 | [https://rtrvr.ai/docs/mcp](https://rtrvr.ai/docs/mcp) | MCP documentation |
| 9 | [https://rtrvr.ai/skill.zip](https://rtrvr.ai/skill.zip) | Download skill .zip |
| 10 | [https://rtrvr.ai/llms-full.txt](https://rtrvr.ai/llms-full.txt) | llms-full.txt |
| 11 | [https://rtrvr.ai/privacy](https://rtrvr.ai/privacy) | Privacy notice |
| 12 | [https://rtrvr.ai/terms#free-mode](https://rtrvr.ai/terms#free-mode) | Free Mode terms |
| 13 | [https://rtrvr.ai/blog/rtrvr-ai-privacy-security-how-we-handle-your-data](https://rtrvr.ai/blog/rtrvr-ai-privacy-security-how-we-handle-your-data) | Security overview |

### Project links

| # | Link | Label |
| --- | --- | --- |
| 1 | [https://s3.us-west-1.wasabisys.com/gen-bp/1798674168467415063_136b5fe1-9fa7-4714-bee3-cb7441ad50cd.mp4](https://s3.us-west-1.wasabisys.com/gen-bp/1798674168467415063_136b5fe1-9fa7-4714-bee3-cb7441ad50cd.mp4) | Promo video (remote; falls back to local promo.mp4) |
| 2 | [https://websim.com/@ou812/rtrvr-ai-preview](https://websim.com/@ou812/rtrvr-ai-preview) | Websim prototype |
| 3 | [https://www.youtube.com/watch?v=gJe0GgJd5ak](https://www.youtube.com/watch?v=gJe0GgJd5ak) | Promo video on YouTube |
| 4 | [https://chat.qwen.ai/s/deploy/t_0332bcce-15ed-4f2d-aebe-a607933cc0de](https://chat.qwen.ai/s/deploy/t_0332bcce-15ed-4f2d-aebe-a607933cc0de) | Qwen deploy chat |

## Brand and design notes

## Visual design

- **Overall style:** Editorial, high-contrast documentation page with a warm off-white canvas, oversized dark headlines, thin black outlines, and bright, offset color blocks. The page feels intentionally structured and slightly playful rather than like a conventional software dashboard.
- **Dominant colors:** Warm cream/off-white for the main page; near-black for text, outlines, and the footer. Visible accents include sky blue, lime, mint green, yellow, coral, and pink. Cards and illustrations use these as large flat fills or offset shadows. Exact color values are uncertain from the screenshot.
- **Backgrounds:** Most content sits directly on the cream page background. The hero is a large light-blue panel with a lime-green text block. Cards are mostly white or cream with colored illustration areas and colored shadows. A full-width near-black footer contrasts with the light page.
- **Typography:** Sans-serif throughout. Headlines use a very heavy, compact-looking face, often with tight line spacing; body copy is smaller, regular-weight, and gray or near-black. Small section labels and interface details are frequently uppercase. Code and some decorative labels use a monospaced face. Exact font families and sizes are uncertain.
- **Layout:** A dense top navigation bar sits above a second documentation bar with menu, breadcrumb, and search. The content below is a long, vertically scrolling page with broad margins, large bordered feature panels, and a mix of two-column sections and full-width cards. The footer uses a multi-column link grid, followed by narrow bands of partner logos and discovery links.
- **Spacing and alignment:** Sections have generous vertical separation, while cards use consistent internal padding. Content is aligned to a broad central column with small, even gaps between adjacent cards. The page uses a clear hierarchy: small eyebrow label, large heading, supporting copy, then cards or an illustration.
- **Borders and shadows:** Most panels, cards, buttons, and illustration windows have thin dark outlines, typically square or only slightly rounded corners. Many cards have a hard-edged colored offset shadow, shifted slightly down and right. The search field and cookie dialog are more rounded than most other elements.
- **Visible interface details:** Buttons are generally rectangular, outlined, and high contrast; primary actions use a dark fill or bright yellow fill. The search field is pale blue with a dark outline. The cookie notice is a light panel with a border, close icon, and three outlined buttons. Small status tags and copy controls appear inside content panels.

These observations describe what is visible in the screenshot; exact color values, font names, and underlying spacing tokens cannot be determined reliably from the image alone.

## Official links (from page scan)

| Url | Label |
| --- | --- |
| [https://rtrvr.ai/docs](https://rtrvr.ai/docs) | Docs |
| [https://chromewebstore.google.com/detail/retr...](https://chromewebstore.google.com/detail/retriever-ai-web-agent/jldogdgepmcedfdhgnmclgemehfhpomg) | Add to Chrome |
| [https://rtrvr.ai/pricing#free-mode](https://rtrvr.ai/pricing#free-mode) | Compare plans → |
| [https://rtrvr.ai/terms#free-mode](https://rtrvr.ai/terms#free-mode) | Free Mode terms |
| [https://rtrvr.ai/privacy](https://rtrvr.ai/privacy) | Privacy notice |
| [https://chromewebstore.google.com/detail/retr...](https://chromewebstore.google.com/detail/retriever-ai-web-agent/jldogdgepmcedfdhgnmclgemehfhpomg) | 01 Compare the plans Return a table with source links. table ready signed-in page Start in Chrome. Work in the browser where you are already signed in. Ask for a table, a filled form, or a completed update. Install the extension |
| [https://rtrvr.ai/docs/api](https://rtrvr.ai/docs/api) | 02 { "input": "rank these leads", "urls": ["…"] } 200 · result.json Give your product a browser. Call the agent from your app, CLI, SDK, or MCP client. Send the job and starting URLs. Get structured output back. See APIs and MCP |
| [https://rtrvr.ai/skill.zip](https://rtrvr.ai/skill.zip) | Download skill .zip |
| [https://rtrvr.ai/llms-full.txt](https://rtrvr.ai/llms-full.txt) | Or point any agent at llms-full.txt |
| [https://rtrvr.ai/docs/quick-start](https://rtrvr.ai/docs/quick-start) | Next Quick start |
| [https://rtrvr.ai/docs](https://rtrvr.ai/docs) | Docs |
| [https://rtrvr.ai/pricing](https://rtrvr.ai/pricing) | Pricing |
| [https://rtrvr.ai/blog/rtrvr-ai-privacy-securi...](https://rtrvr.ai/blog/rtrvr-ai-privacy-security-how-we-handle-your-data) | Security |
| [https://rtrvr.ai/privacy](https://rtrvr.ai/privacy) | Privacy |
| [https://rtrvr.ai/docs/api](https://rtrvr.ai/docs/api) | API |
| [https://rtrvr.ai/docs/mcp](https://rtrvr.ai/docs/mcp) | MCP |

## rtrvr.ai Docs-inspired design system

This is a practical interpretation of the documentation page’s visible style—not an official rtrvr.ai brand-token specification. The screenshot supports the color relationships and visual rules below, but not exact color values, font names, or spacing measurements.

### Color palette

| Token | Suggested value | Use |
|---|---|---|
| Warm canvas | `#F7F4EC` | Main page background |
| Ink | `#171717` | Headlines, body text, borders, dark surfaces |
| Paper | `#FFFDF7` | Cards and inset panels |
| Sky blue | `#8FD3F4` | Hero panels, search surfaces, feature areas |
| Lime | `#D6F05A` | Highlight blocks, key accents |
| Mint | `#8FE0B5` | Secondary illustrations and accents |
| Yellow | `#FFD84D` | Primary-action accents and callouts |
| Coral | `#FF806B` | Alerts and warm emphasis |
| Pink | `#F3A6C7` | Decorative or tertiary highlights |
| Muted text | `#686868` | Supporting copy and secondary labels |

Use ink on the light colors for readable contrast. Treat the accent colors as distinct fills rather than gradients. For primary actions, prefer ink fill with light text or a yellow fill with ink text; retain a clear dark outline.

### Layout rules

- Use a warm, light canvas and a broad centered content column.
- Keep navigation compact and clearly separated from the main content; documentation may have its own breadcrumb/search row.
- Structure sections as eyebrow label → prominent heading → brief supporting copy → cards, examples, or illustration.
- Use generous space between sections and consistent internal card padding; keep gaps between related cards smaller.
- Favor full-width feature panels and two-column card groups. Use a dark, multi-column footer to create a strong visual close.
- Cards and panels should be mostly square-cornered, with a thin ink outline and occasional hard-edged accent shadow offset down and right.
- Keep rounded treatments for controls that benefit from them, such as search fields or notices, rather than rounding every card.
- Make code examples visually distinct with a monospaced face and a restrained inset surface.

### Typesetting rules

- Use a bold, compact sans-serif for large headings, with tight line spacing and a strong size contrast against body copy.
- Set body copy in a readable regular-weight sans-serif, with comfortable line height and restrained line length.
- Use small uppercase eyebrow labels for section context and status; keep them secondary to the heading.
- Use monospaced type for code, commands, and technical tokens.
- Maintain a clear hierarchy: one dominant page heading, section headings, then concise supporting text. Avoid using accent color alone to communicate meaning.

### Suggested CSS tokens

```css
:root {
  --color-canvas: #F7F4EC;
  --color-paper: #FFFDF7;
  --color-ink: #171717;
  --color-muted: #686868;
  --color-sky: #8FD3F4;
  --color-lime: #D6F05A;
  --color-mint: #8FE0B5;
  --color-yellow: #FFD84D;
  --color-coral: #FF806B;
  --color-pink: #F3A6C7;

  --font-sans: Inter, ui-sans-serif, system-ui, -apple-system,
    BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

  --border-strong: 1px solid var(--color-ink);
  --shadow-offset: 5px 5px 0 var(--color-lime);
  --content-width: 72rem;
  --section-space: clamp(4rem, 8vw, 7rem);
  --card-padding: clamp(1.25rem, 3vw, 2rem);
}
```

The palette hex values and CSS tokens are suggested starting points based on the screenshot’s visible cream, dark, blue, lime, mint, yellow, coral, and pink color relationships; they are not sampled official values.

### Official links

- [Documentation home](https://rtrvr.ai/docs)
- [Quick start](https://rtrvr.ai/docs/quick-start)
- [Chrome Web Store extension](https://chromewebstore.google.com/detail/retriever-ai-web-agent/jldogdgepmcedfdhgnmclgemehfhpomg)
- [Pricing and Free Mode](https://rtrvr.ai/pricing#free-mode)
- [Free Mode terms](https://rtrvr.ai/terms#free-mode)
- [Privacy notice](https://rtrvr.ai/privacy)
- [API documentation](https://rtrvr.ai/docs/api)
- [MCP documentation](https://rtrvr.ai/docs/mcp)
- [Security overview](https://rtrvr.ai/blog/rtrvr-ai-privacy-security-how-we-handle-your-data)

## Promo video prompt and copy

Create a polished promotional video for rtrvr.ai, an AI browser agent. Feature a confident, approachable female AI agent guiding a busy professional through a realistic browser workflow. Show her researching across web pages, moving between browser tabs, gathering useful information, and organizing the findings into a clear, shareable result. Use a visual before-and-after: a cluttered, repetitive task becomes an organized workflow the person can review. Keep the tone capable, human, and reassuring, with warm natural lighting, elegant modern visuals, subtle interface accents, and smooth cinematic transitions. End with a clean rtrvr.ai brand moment and the line: “Let your browser do the busywork.” Avoid fabricated product claims, unreadable interface text, unsupported integrations, and extra logos.







In this video:
Explore how an AI browser agent can work across web pages and browser tabs
See how research findings can be organized for easier review
Get ideas for applying browser automation to research, sales, marketing, and operations
Explore rtrvr.ai: rtrvr.ai/
Review outputs before relying on them, especially for important decisions or actions. Results depend on the websites and information available.
#AIBrowserAgent #BrowserAutomation #AIProductivity
Tags:
rtrvr.ai, rtrvr, AI browser agent, browser automation, AI agent, web research automation, browser productivity, research assistant, workflow automation, automate browser tasks, web data collection, spreadsheet automation, sales research, lead research, competitive research, market research, vendor comparison, content research, SEO research, operations automation, repetitive task automation, AI productivity tools, browser assistant, business workflow automation

## Shorts hooks (from agent run)

### Creating concise hooks · 10.2s

💡 **Plan Script:**
```javascript
return rtrvr.done({
  summary: `Three YouTube Shorts hooks for the rtrvr.ai promo concept:`,
  hooks: [
    {
      hook: `Still drowning in browser tabs? Let an AI agent handle the busywork.`,
      visual: `Flash a chaotic spread of tabs, then cut to a clean, organized research result.`,
      onScreenText: `Too many tabs?`
    },
    {
      hook: `What if your browser could research, organize, and bring back the useful parts?`,
      visual: `Show the agent moving through web pages and turning scattered findings into a clear summary.`,
      onScreenText: `Research → organized`
    },
    {
      hook: `Watch a repetitive browser task turn into a workflow you can review.`,
      visual: `Start with a cluttered task, show the AI agent navigating and gathering information, then reveal the finished result.`,
      onScreenText: `Let your browser do the busywork`
    }
  ]
}, {
  status: `complete`,
  next: {
    prompts: [
      `Turn these three hooks into 15-second rtrvr.ai YouTube Shorts scripts.`,
      `Write captions and thumbnail text for these three rtrvr.ai Shorts hooks.`
    ]
  }
});
```

**Execution trace (1 steps):**
- ✓ 🧠 `Planner` generated plan

### Completing the task · 9.4s

💭 **Reasoning:** I’m treating this as a continuation of an already completed request involving three hooks. The previous work appears to have succeeded, so I’m checking the existing completion state rather than repeating the task or introducing new material. The next step is simply to provide the expected completion signal in the required minimal form. I’m keeping the response bare and exact because the surrounding instructions indicate that no additional explanation is needed here.

💡 **Plan Script:**
```javascript
return rtrvr.done(vars.lastDone.result, vars.lastDone.completion);
```

**Execution trace (1 steps):**
- ✓ 🧠 `Planner` continued plan (step 2)

**Artifacts:**
**Hooks:** 3

| Hook | OnScreenText | Visual |
| --- | --- | --- |
| Still drowning in browser tabs? Let an AI agent handle the busywork. | Too many tabs? | Flash a chaotic spread of tabs, then cut to a clean, organized research result. |
| What if your browser could research, organize, and bring back the useful parts? | Research → organized | Show the agent moving through web pages and turning scattered findings into a clear summary. |
| Watch a repetitive browser task turn into a workflow you can review. | Let your browser do the busywork | Start with a cluttered task, show the AI agent navigating and gathering information, then reveal the finished result. |

**Result:**
Three YouTube Shorts hooks for the rtrvr.ai promo concept:









💭 **Reasoning:** **Reviewing prototype improvements**

I’m reviewing the visible prototype and focusing on specific, actionable refinements. The flow is already strong: hero section, brand upload, simulated demo, generated output, pitch, and visual guidance.

I’d clarify that the demo is simulated, keep the “try before buying” experience credible, and avoid implying live integrations if none exist. I’d move one primary action above the fold, add example tasks, make uploading optional, and explain privacy and data retention. The generated output should include useful actions, measurable comparisons without unsupported claims, and a clear path to the real product.

**Prioritizing prototype improvements**

I’m organizing the review around strengths, prioritized recommendations, and an implementation sequence. The strongest changes are to clarify the current demo’s scope, improve the main CTA path, and make the first interaction more concrete.

A clearer flow could be: choose a task, optionally upload brand material, preview the simulated result, then continue to the actual product or signup. I’ll preserve the prototype’s transparency by avoiding claims of live execution unless supported. I’ll also distinguish educational preview content from real integrations and include practical next steps.

## Prototype review notes (from agent run)

### Reviewing prototype improvements · 22.0s

💡 **Plan Script:**
```javascript
return rtrvr.done({
  summary: `The prototype has a clear, honest foundation: it labels the research demo as simulated, explains that sample sources are fictional, and lets visitors preview branding without connecting an account. The biggest opportunity is to make the try-before-you-buy journey feel more personal and give visitors a clear next step.`,
  prototype: `https://websim.com/@ou812/rtrvr-ai-preview`,
  strengths: [
    `The hero quickly explains the preview and reassures visitors that no account connection is needed.`,
    `The simulated workflow, fictional-source notices, and illustrative-brand-kit disclosure help set expectations.`,
    `The page connects a demo to a pitch exercise, giving visitors a way to relate the concept to their own work.`
  ],
  improvements: [
    {
      priority: 1,
      area: `Make the first try personal`,
      suggestion: `Let visitors choose a task they actually do—such as comparing vendors, researching a topic, or organizing web findings—before starting the demo. Then tailor the simulated task and example output to that choice.`,
      why: `The current demo uses a fixed fictional coffee-research example, which demonstrates the idea but may not connect with every visitor.`
    },
    {
      priority: 2,
      area: `Clarify the path from preview to real product`,
      suggestion: `Add a clear end-of-demo next step explaining how to try the real rtrvr.ai product, with a link or action only if an appropriate real destination is available. Keep the prototype’s no-integration disclosure visible so visitors do not mistake the simulation for live automation.`,
      why: `The page currently explains what is not connected, but the visitor may still wonder what to do after the preview.`
    },
    {
      priority: 3,
      area: `Show a before-and-after`,
      suggestion: `Add a compact comparison: “manual task” steps versus the organized result the demo illustrates. Use a concrete example and avoid time-saved or accuracy claims unless they are verified.`,
      why: `This makes the benefit easier to grasp without relying on broad promotional language.`
    },
    {
      priority: 4,
      area: `Make media-pack upload value clearer`,
      suggestion: `Explain what each supported file changes in the preview, show accepted formats and file limits, and offer a “skip upload and use sample branding” option. Keep the local-only handling notice near the upload control.`,
      why: `The current page says files stay in the browser session; visitors would also benefit from knowing what the upload enables and how to proceed without files.`
    },
    {
      priority: 5,
      area: `Guide the visitor through the demo`,
      suggestion: `Use a short numbered progress indicator—choose a task, optionally add brand materials, run the sample, review the result—and provide a way to restart or change the task.`,
      why: `The page has several sections and controls; a visible sequence can make the experience easier to complete.`
    },
    {
      priority: 6,
      area: `Make results more useful to inspect`,
      suggestion: `For the simulated result, show a consistent source, finding, and confidence/verification label, and let visitors copy or download the brief. Label all example data as fictional wherever it appears.`,
      why: `This demonstrates what an organized deliverable could look like while preserving the page’s transparent distinction between simulation and real research.`
    },
    {
      priority: 7,
      area: `Improve the pitch exercise`,
      suggestion: `Turn the three prompts into a fillable one-sentence pitch with a copy button, then show an example explicitly marked as a sample.`,
      why: `The current exercise prompts reflection; a completed takeaway gives visitors something practical to leave with.`
    },
    {
      priority: 8,
      area: `Polish accessibility and mobile usability`,
      suggestion: `Check keyboard focus and labels for the upload, color controls, and demo actions; ensure status updates are announced; and test the long page and result cards on narrow screens.`,
      why: `The page has interactive controls and a multi-section layout that should remain understandable without a mouse and on mobile.`
    }
  ],
  recommendedOrder: `Start with a task picker and personalized demo, then add the real-product next step, then refine upload guidance and the pitch exercise. Keep the existing simulation and fictional-content disclosures prominent throughout.`,
  next: {
    prompts: [
      `Update the Websim prototype with a task picker and a personalized simulated demo.`,
      `Add a clear, honest next step from the demo to trying the real rtrvr.ai product.`,
      `Improve the media-pack upload guidance and make the pitch exercise copyable.`
    ]
  }
}, { status: `complete` });
```

**Execution trace (1 steps):**
- ✓ 🧠 `Planner` generated plan

### Reviewing completion status · 10.9s

💭 **Reasoning:** I’m checking the existing completion state rather than starting the task again. The requested review has already been completed, and the saved result indicates that the work is done. I’m preserving that completion status and using the existing final result, including any previously recorded follow-up information. Since there’s no new request to act on, I’m returning the established completion result directly instead of adding more content or changing the outcome.

💡 **Plan Script:**
```javascript
return rtrvr.done(vars.lastDone.result, vars.lastDone.completion);
```

**Execution trace (1 steps):**
- ✓ 🧠 `Planner` continued plan (step 2)

**Artifacts:**
- **Prototype:** [https://websim.com/@ou812/rtrvr-ai-preview](https://websim.com/@ou812/rtrvr-ai-preview)
- **RecommendedOrder:** Start with a task picker and personalized demo, then add the real-product next step, then refine upload guidance and the pitch exercise. Keep the existing simulation and fictional-content disclosures prominent throughout.
```json
{
  "strengths": [
    "The hero quickly explains the preview and reassures visitors that no account connection is needed.",
    "The simulated workflow, fictional-source notices, and illustrative-brand-kit disclosure help set expectations.",
    "The page connects a demo to a pitch exercise, giving visitors a way to relate the concept to their own work."
  ]
}
```
**Improvements:** 8

| Area | Priority | Suggestion | Why |
| --- | --- | --- | --- |
| Make the first try personal | 1 | Let visitors choose a task they actually do—such as comparing vendors, researching a topic, or organizing web findings—before starting the demo. Then tailor the simulated task and example output to that choice. | The current demo uses a fixed fictional coffee-research example, which demonstrates the idea but may not connect with every visitor. |
| Clarify the path from preview to real product | 2 | Add a clear end-of-demo next step explaining how to try the real rtrvr.ai product, with a link or action only if an appropriate real destination is available. Keep the prototype’s no-integration disclosure visible so visitors do not mistake the simulation for live automation. | The page currently explains what is not connected, but the visitor may still wonder what to do after the preview. |
| Show a before-and-after | 3 | Add a compact comparison: “manual task” steps versus the organized result the demo illustrates. Use a concrete example and avoid time-saved or accuracy claims unless they are verified. | This makes the benefit easier to grasp without relying on broad promotional language. |
| Make media-pack upload value clearer | 4 | Explain what each supported file changes in the preview, show accepted formats and file limits, and offer a “skip upload and use sample branding” option. Keep the local-only handling notice near the upload control. | The current page says files stay in the browser session; visitors would also benefit from knowing what the upload enables and how to proceed without files. |
| Guide the visitor through the demo | 5 | Use a short numbered progress indicator—choose a task, optionally add brand materials, run the sample, review the result—and provide a way to restart or change the task. | The page has several sections and controls; a visible sequence can make the experience easier to complete. |
| Make results more useful to inspect | 6 | For the simulated result, show a consistent source, finding, and confidence/verification label, and let visitors copy or download the brief. Label all example data as fictional wherever it appears. | This demonstrates what an organized deliverable could look like while preserving the page’s transparent distinction between simulation and real research. |
| Improve the pitch exercise | 7 | Turn the three prompts into a fillable one-sentence pitch with a copy button, then show an example explicitly marked as a sample. | The current exercise prompts reflection; a completed takeaway gives visitors something practical to leave with. |
| Polish accessibility and mobile usability | 8 | Check keyboard focus and labels for the upload, color controls, and demo actions; ensure status updates are announced; and test the long page and result cards on narrow screens. | The page has interactive controls and a multi-section layout that should remain understandable without a mouse and on mobile. |
```json
{
  "next": {
    "prompts": [
      "Update the Websim prototype with a task picker and a personalized simulated demo.",
      "Add a clear, honest next step from the demo to trying the real rtrvr.ai product.",
      "Improve the media-pack upload guidance and make the pitch exercise copyable."
    ]
  }
}
```

## Extra links

https://chat.qwen.ai/s/deploy/t_0332bcce-15ed-4f2d-aebe-a607933cc0de

https://www.youtube.com/watch?v=gJe0GgJd5ak
