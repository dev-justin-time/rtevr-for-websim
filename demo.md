# rtrvr.ai + Websim — Demo Prompts

Build prompts for the 27 demos on `demo.html` (student demos first).

Each demo has two prompts:
- **rtrvr.ai prompt:** the task that collects data or acts in the browser.
- **Websim prompt:** the page to build from that data.

Paste the rtrvr.ai prompt in rtrvr.ai. Paste the Websim prompt in Websim. If the page needs live data, connect the rtrvr.ai JSON output to the Websim page.

Shared rules for all prompts:
- Use plain English. Keep sentences short.
- Do not invent data. Use only what the page shows.
- Keep the rtrvr.ai output as a JSON list with clear field names.
- Use the brand tokens: canvas `#F7F4EC`, paper `#FFFDF7`, ink `#171717`, muted `#686868`, accents sky `#8FD3F4`, lime `#D6F05A`, mint `#8FE0B5`, yellow `#FFD84D`, coral `#FF806B`, pink `#F3A6C7`. Font: Inter, mono for labels. Heading leading `0.96`, tracking `-0.055em`. Body leading `1.55`.

---

## 1. Competitor price tracker

**rtrvr.ai prompt**
```
Open these product pages: [URL 1], [URL 2], [URL 3], [URL 4].
For each page, read: product name, price, currency, billing period, and stock status.
Return a JSON array. Each item has: name, price, currency, period, stock.
Do not guess. If a field is missing, use null.
```

**Websim prompt**
```
Build a price board page for 4 products. Show one card per product with name, price, and a stock badge. Add a "Refresh" button. Read data from the rtrvr.ai JSON list. Use a 2-column grid on desktop and 1 column on mobile. Use the project brand tokens.
```

## 2. Job board digest

**rtrvr.ai prompt**
```
Open these job boards: [URL 1], [URL 2], [URL 3].
Find roles that match: [ROLE], [LOCATION], posted in the last 7 days.
For each role, read: title, company, location, posted date, apply link.
Remove duplicates by title and company.
Return a JSON array sorted by posted date, newest first.
```

**Websim prompt**
```
Build a job list page. Show one row per role: title, company, location, posted date, and an "Apply" link. Add a text filter for role name. Add a count of open roles at the top. Read data from the rtrvr.ai JSON list. Use the project brand tokens.
```

## 3. Landing page A/B copy lab

**rtrvr.ai prompt**
```
Open these competitor landing pages: [URL 1], [URL 2], [URL 3].
Read the main headline and the subheadline on each page.
Group them by the promise they make (speed, trust, price, ease).
Return a JSON array of 3 angles. Each item has: angle, example headline, and why it works.
```

**Websim prompt**
```
Build an A/B test page with two versions: Version A (speed angle) and Version B (trust angle). Each version has a headline, a subheadline, one image block, and a signup button. Add a "Vote A" and a "Vote B" button with a live vote bar. Use the rtrvr.ai angles as the copy. Use the project brand tokens.
```

## 4. Real estate shortlist

**rtrvr.ai prompt**
```
Open these listing sites: [URL 1], [URL 2].
Filter for homes with: price under [MAX PRICE], at least [BEDS] beds, in [AREA].
For each match, read: title, price, beds, baths, size, and listing link.
Return a JSON array sorted by price, low to high. Keep at most 12 items.
```

**Websim prompt**
```
Build a shortlist page for home listings. Show one card per home with a photo block, title, price, beds, baths, and size. Add a "Save" button on each card that toggles saved state. Add a saved count at the top. Read data from the rtrvr.ai JSON list. Use the project brand tokens.
```

## 5. Lead list to outreach page

**rtrvr.ai prompt**
```
Open this public business directory: [URL].
Find small businesses in [CATEGORY] in [CITY].
For each business, read: name, website, public email, and phone if shown.
Return a JSON array with: name, website, email, phone.
Do not open private data. Use only public page text.
```

**Websim prompt**
```
Build a lead tracker page. Show one row per lead with name, website, email, and a status select (New, Contacted, Replied, Closed). Add a notes field per row and a "Copy email" button. Add a filter by status. Read data from the rtrvr.ai JSON list. Use the project brand tokens.
```

## 6. Docs Q&A helper

**rtrvr.ai prompt**
```
Open these docs pages: [URL 1], [URL 2], [URL 3].
Collect the 12 most common questions a new user asks.
For each question, write a 1 or 2 sentence answer and the source URL.
Return a JSON array with: question, answer, source.
```

**Websim prompt**
```
Build a Q&A helper page. Show a search box at the top. Show one card per question with the answer and a "Read source" link. Filter cards as the user types. Show a "No match" message when nothing matches. Read data from the rtrvr.ai JSON list. Use the project brand tokens.
```

## 7. Review monitor

**rtrvr.ai prompt**
```
Open these review pages: [URL 1], [URL 2].
Read each review: stars, text, and date.
Return a JSON object with: count, average stars, top 5 words, and a list of reviews (stars, text, date).
Use only reviews from the last 30 days.
```

**Websim prompt**
```
Build a review score page. Show a big average score, the review count, and a score bar. Show a "Top words" block and a list of recent reviews with stars and text. Add a week filter (7 days, 30 days, all). Read data from the rtrvr.ai JSON object. Use the project brand tokens.
```

## 8. Event and ticket roundup

**rtrvr.ai prompt**
```
Open these event sites: [URL 1], [URL 2], [URL 3].
Find events in [CITY] this month.
For each event, read: name, date, time, place, price, and ticket link.
Return a JSON array sorted by date, soonest first.
```

**Websim prompt**
```
Build an events schedule page. Group events by date. Show one card per event with name, time, place, price badge, and a "Tickets" link. Add a free or paid filter. Read data from the rtrvr.ai JSON list. Use the project brand tokens.
```

## 9. Personal expense page

**rtrvr.ai prompt**
```
Open these plan pages: [URL 1], [URL 2], [URL 3].
For each plan, read: plan name, monthly price, yearly price, and the main limits.
Return a JSON array with: name, monthly, yearly, limits.
```

**Websim prompt**
```
Build a plan compare page. Show one card per plan with price and limits. Add a monthly/yearly toggle. Mark the best value plan with a "Best value" badge. Add a total cost row for 12 months. Read data from the rtrvr.ai JSON list. Use the project brand tokens.
```

## 10. Content calendar from research

**rtrvr.ai prompt**
```
Open these trend pages: [URL 1], [URL 2].
Find 5 topics that are growing now in [NICHE].
For each topic, write one post idea and one format (post, short video, demo, email).
Return a JSON array with: topic, idea, format.
```

**Websim prompt**
```
Build a one week content calendar. Show 5 day cards (Mon to Fri). Each card has the topic, the idea, and a format badge. Add a "Copy idea" button on each card. Read data from the rtrvr.ai JSON list. Use the project brand tokens.
```

---

## 11. Study notes to flashcards

**rtrvr.ai prompt**
```
Open these notes: [URL 1], [URL 2].
Find the key terms and facts.
Write one question and one short answer per term.
Return a JSON array with: question, answer.
Keep answers under 25 words.
```

**Websim prompt**
```
Build a flashcard page. Show one card at a time with the question. Add a "Flip" button to show the answer, and "Next" and "Back" buttons. Show "Card X of Y". Shuffle the cards on load. Read data from the rtrvr.ai JSON list. Use the project brand tokens.
```

## 12. Scholarship deadline tracker

**rtrvr.ai prompt**
```
Open these scholarship sites: [URL 1], [URL 2], [URL 3].
Find awards that are open now for [YEAR LEVEL] students.
For each award, read: name, amount, due date, and apply link.
Return a JSON array sorted by due date, soonest first.
```

**Websim prompt**
```
Build a scholarship deadline page. Show one card per award with name, amount, due date, and a "days left" count. Sort by due date. Add a "Mark done" button that moves the card to a "Done" list. Read data from the rtrvr.ai JSON list. Use the project brand tokens.
```

## 13. Essay research brief

**rtrvr.ai prompt**
```
Open these sources: [URL 1] to [URL 5].
For each source, pull up to 3 short quotes that fit the essay question: [QUESTION].
For each quote, note the source title and URL.
Return a JSON array with: quote, source, url.
```

**Websim prompt**
```
Build a research brief page for one essay. Group quotes by theme. Show one card per quote with the text and a "Source" link. Add a "Copy citation" button on each card. Add a word count of all quotes at the top. Read data from the rtrvr.ai JSON list. Use the project brand tokens.
```

## 14. Internship application tracker

**rtrvr.ai prompt**
```
Open these career pages: [URL 1], [URL 2], [URL 3].
Find open internships for [FIELD] in [YEAR].
For each role, read: title, company, location, due date, and apply link.
Return a JSON array sorted by due date.
```

**Websim prompt**
```
Build an application tracker board. Show columns: Draft, Applied, Interview, Offer, Closed. Show one card per role with title, company, and due date. Add a "Move" button on each card to change its column. Save the state in the browser. Read data from the rtrvr.ai JSON list. Use the project brand tokens.
```

## 15. Textbook price compare

**rtrvr.ai prompt**
```
Open these book shops: [URL 1], [URL 2], [URL 3], [URL 4].
Look up these books: [TITLE 1], [TITLE 2], [TITLE 3].
For each book, read the lowest new price and the lowest used price, and the shop name.
Return a JSON array with: book, newPrice, usedPrice, shop.
```

**Websim prompt**
```
Build a book price compare page. Show one card per book with the best used price, the best new price, and the shop name. Highlight the lowest price in lime. Show a total cost row and the savings against the highest price. Read data from the rtrvr.ai JSON list. Use the project brand tokens.
```

## 16. Course reading summary page

**rtrvr.ai prompt**
```
Open these readings: [URL 1], [URL 2], [URL 3].
For each reading, write: the main idea in one sentence, 3 key points, and one quiz question.
Return a JSON array with: title, mainIdea, points, quizQuestion.
```

**Websim prompt**
```
Build a reading summary page with one tab per reading. Each tab shows the main idea, 3 key points, and a quiz question with a "Show answer" button. Add a "Mark as read" checkbox per tab. Read data from the rtrvr.ai JSON list. Use the project brand tokens.
```

## 17. Campus club events page

**rtrvr.ai prompt**
```
Open these club pages: [URL 1] to [URL 6].
Find events in the next 7 days.
For each event, read: club name, event name, date, time, room, and link.
Return a JSON array sorted by date and time.
```

**Websim prompt**
```
Build a campus events page. Group events by day. Show one card per event with club name, event name, time, room, and a "Details" link. Add a search box by club name. Add a "Share" button that copies the page link. Read data from the rtrvr.ai JSON list. Use the project brand tokens.
```

## 18. Exam revision plan

**rtrvr.ai prompt**
```
Open this course outline: [URL].
Read the topic list and the exam date.
Return a JSON array of topics with: topic, weight, and difficulty (easy, medium, hard).
```

**Websim prompt**
```
Build a revision plan page. Show the exam date and a countdown in days. Split the topics over the days left, with more time for hard topics. Show one card per day with the topic and a time box. Add a checkbox per day to mark it done. Read data from the rtrvr.ai JSON list. Use the project brand tokens.
```

## 19. Group project task board

**rtrvr.ai prompt**
```
Open this shared project doc: [URL].
Pull every task, the owner name, and the due date.
Return a JSON array with: task, owner, due, status (to do, in progress, done).
```

**Websim prompt**
```
Build a group task board. Show columns: To do, In progress, Done. Show one card per task with task name, owner, and due date. Add a progress bar at the top. Add a "Move" button on each card to change its column. Read data from the rtrvr.ai JSON list. Use the project brand tokens.
```

## 20. Portfolio page from your work

**rtrvr.ai prompt**
```
Open this public project folder or profile: [URL].
For each project, read: title, short description, skills used, and link.
Return a JSON array with: title, description, skills, link.
```

**Websim prompt**
```
Build a student portfolio page. Show a short intro block, then one card per project with title, description, skill tags, and a "View" link. Add a contact button that copies the email address. Add a print button. Read data from the rtrvr.ai JSON list. Use the project brand tokens.
```

---

## Student-focused demos (21-27)

These prompts come from the old demo catalog (`d.html`). They use the same flow as the demos above.

### 21. Syllabus to Revision Plan

**rtrvr.ai prompt**
```
Open this course syllabus: [URL]. Read the final exam date and the list of topics with their weight percentages. Return a JSON array. Each item has: topic, weight, and suggested study hours. Do not guess. If a weight is missing, use null.
```

**Websim prompt**
```
Build a revision plan page. Show the exam date and a countdown in days at the top. Show one card per topic with the topic name, weight percentage, and a progress checkbox. Sort by weight, highest first. Use a mint accent for completed items. Read data from the rtrvr.ai JSON list. Font: Inter, mono for labels. Heading leading 0.96, tracking -0.055em. Body leading 1.55. Use the project brand tokens.
```

### 22. Internship Application Kanban

**rtrvr.ai prompt**
```
Open these university career pages: [URL 1], [URL 2]. Find open internships for [FIELD] graduating in [YEAR]. For each role, read: title, company, location, deadline, and apply link. Return a JSON array sorted by deadline, soonest first.
```

**Websim prompt**
```
Build an application tracker board. Show columns: To Apply, Applied, Interviewing, Offer, Rejected. Show one card per role with title, company, and a deadline badge. Add a "Move" button on each card to change its column. Save the state locally in the browser. Read data from the rtrvr.ai JSON list. Font: Inter, mono for labels. Heading leading 0.96, tracking -0.055em. Body leading 1.55. Use the project brand tokens.
```

### 23. Academic Research Quote Extractor

**rtrvr.ai prompt**
```
Open these academic sources: [URL 1], [URL 2], [URL 3]. Find up to 3 short quotes that support this thesis: [THESIS]. For each quote, read the author, year, and page number if available. Return a JSON array with: quote, author, year, page, source_url.
```

**Websim prompt**
```
Build a research brief page. Show one card per quote with the text in a blockquote style, and a metadata row with author, year, and page. Add a "Copy APA Citation" button on each card. Show a total word count of all extracted quotes at the top. Read data from the rtrvr.ai JSON list. Font: Inter, mono for labels. Heading leading 0.96, tracking -0.055em. Body leading 1.55. Use the project brand tokens.
```

### 24. Textbook Price Arbitrage

**rtrvr.ai prompt**
```
Open these book retailers: [URL 1], [URL 2], [URL 3]. Look up these ISBNs: [ISBN 1], [ISBN 2]. For each book, read the title, lowest new price, lowest used price, and lowest rental price. Return a JSON array with: title, isbn, newPrice, usedPrice, rentalPrice.
```

**Websim prompt**
```
Build a textbook price compare page. Show one row per book. Display the title and ISBN. Show three price columns: new, used, rental. Highlight the absolute lowest price in lime. Show a total estimated cost row at the bottom. Read data from the rtrvr.ai JSON list. Font: Inter, mono for labels. Heading leading 0.96, tracking -0.055em. Body leading 1.55. Use the project brand tokens.
```

### 25. Scholarship Deadline Countdown

**rtrvr.ai prompt**
```
Open these scholarship databases: [URL 1], [URL 2]. Find awards open to [YEAR LEVEL] students in [MAJOR]. For each award, read: name, amount, deadline, and requirements summary. Return a JSON array sorted by deadline, soonest first.
```

**Websim prompt**
```
Build a scholarship deadline page. Show one card per award with the name, amount in a sky badge, and a "days left" countdown. Add a "Mark as Applied" button that moves the card to a bottom "Completed" section. Add a filter for amounts over $1000. Read data from the rtrvr.ai JSON list. Font: Inter, mono for labels. Heading leading 0.96, tracking -0.055em. Body leading 1.55. Use the project brand tokens.
```

### 26. Group Project Task Allocator

**rtrvr.ai prompt**
```
Open this shared project brief or syllabus: [URL]. Extract every deliverable, the suggested owner name, and the due date. Return a JSON array with: task, owner, dueDate, status (set all to "To Do").
```

**Websim prompt**
```
Build a group task board. Show a team progress bar at the top. Show three columns: To Do, In Progress, Done. Show one card per task with the task name, owner initials in a pink circle, and due date. Add a "Move" button to change columns. Read data from the rtrvr.ai JSON list. Font: Inter, mono for labels. Heading leading 0.96, tracking -0.055em. Body leading 1.55. Use the project brand tokens.
```

### 27. Campus Event Digest

**rtrvr.ai prompt**
```
Open the university events calendar: [URL].
Find all free events happening in the next 7 days.
For each event, read: title, club name, date, time, location, and registration link.
Return a JSON array sorted by date and time.
```

**Websim prompt**
```
Build a campus events digest page. Group events by day (e.g., "Today", "Tomorrow"). Show one card per event with a coral "Free" badge, title, club name, time, and location. Add a "Copy Link" button to share with friends. Read data from the rtrvr.ai JSON list. Font: Inter, mono for labels. Heading leading 0.96, tracking -0.055em. Body leading 1.55. Use the project brand tokens.
```


---

## Notes
- Replace all `[URL]`, `[CITY]`, `[ROLE]`, and other bracketed text with real values before you run a prompt.
- The rtrvr.ai prompts return JSON so the Websim page can read it. If you do not connect them, paste the JSON into the Websim prompt as sample data.
- These prompts are for demos. Check the terms of any site before you collect data from it.
💭 **Reasoning:** **Clarifying the demo selection**

I’m interpreting the request as asking me to choose three high-value demos from a provided list, then design logic that combines retrieval and web-based simulation to produce useful outputs. The available context seems to include documentation and example use cases, such as comparing plans, creating an API agent, or generating prospect lists.

I’m not fully certain which list the user means, though. I’m checking whether the screenshot or surrounding documentation contains the intended options; otherwise, I’ll need the user to provide the list before selecting the strongest three demos.

**Selecting high-value demos**

I’m treating the available documentation as the source list and choosing three use cases based on practical business value: finding qualified local leads, converting website data into structured spreadsheets, and analyzing competitor reviews. The goal is to define logic that uses retrieval to gather and organize information, then has WebSim turn the workflow into a usable interactive prototype.

Because the exact list isn’t fully visible here, I’m making a best-effort selection rather than waiting for clarification. I’ll frame the result as a WebSim-ready product brief with clear inputs, processing steps, and outputs.

**Planning the prototype**

I’m shaping a high-value website-to-spreadsheet demo that can run in WebSim. First, I need to verify how WebSim works and whether creating an app requires signing in.

The prototype could be an “RTRVR AI Demo Hub” with three demonstrations, using WebSim to generate the interface and simulated data. Actual RTRVR integration may require an API endpoint and credentials, so I’ll distinguish the working interface from any placeholder logic. I’m also checking the most practical way to make the result runnable there without inventing unsupported capabilities.

**Researching integration options**

I’m checking the official API documentation before building anything, because the prototype needs to use RTRVR accurately rather than relying on assumptions. I’ll follow the documented links, identify the relevant operations, and then use that understanding to write a strong WebSim creation prompt.

The requirements are broad enough for me to choose three high-value demonstrations without asking for clarification. I’m planning to make the app comprehensive while clearly separating real API behavior from simulated or placeholder features if credentials or account access are required.

**Reviewing documentation access**

I’m planning to open the API documentation from the currently visible page, using the available structured links and checking that the page reference remains valid before navigating. I need the actual API details to form the integration correctly.

After reviewing the documentation, I’m intending to use the web app itself to create the project rather than relying only on general background information. I’m treating this as an intermediate step, since the task isn’t complete until the project is actually generated.

**Writing concise code**

I’m focusing on producing a single script and keeping the prose inside template literals. The response needs to contain code only, without additional explanation or surrounding text.

### Clarifying the demo selection · 80.6s

💡 **Plan Script:**
```javascript
const apiLink = pageTrees[sourceTabId]?.links?.find(link => link.id === 2249);
if (!apiLink?.url) {
  return { status: 'incomplete', reason: `The API documentation link is not available in the current page observation.` };
}
await rtrvr.pageAction({
  tool: 'goto_url',
  args: { url: apiLink.url },
  tabId: sourceTabId
});
return { summary: `Opened the official rtrvr API documentation: ${apiLink.url}` };
```

**Execution trace (2 steps):**
- ✓ 🧠 `Planner` generated plan
- ✓ 🧠 `Planner` reviewed result

**Result:**
# rtrvr.ai + Websim: 20 demo prompt pairs

These prompts use the 20 demo concepts supplied in your message. My three recommended demos to build first are **Job board digest (#2)**, **Lead list to outreach page (#5)**, and **Docs Q&A helper (#6)**: they pair useful, source-backed research with clear interactive pages.

## Shared rules

Prepend the applicable shared rule to each prompt.

**Shared rtrvr.ai rule:** Use plain English and short sentences. Use only what the source pages show. Do not guess or invent. Use null for missing values. Keep source URLs with the data. Return only a valid JSON array with the field names requested. Do not wrap it in prose or Markdown.

**Shared Websim rule:** Build a responsive, accessible page from the connected rtrvr.ai JSON array. Do not invent records or fill missing values with guesses. Show a clear empty state when there is no data. Use these design tokens: canvas #F7F4EC, paper #FFFDF7, ink #171717, muted #686868, sky #8FD3F4, lime #D6F05A, mint #8FE0B5, yellow #FFD84D, coral #FF806B, pink #F3A6C7. Use Inter or a system sans-serif, with monospace for small labels. Headings use 0.96 line height and -0.055em letter spacing. Body text uses 1.55 line height. Make controls keyboard accessible and show visible focus. Keep data actions honest: a Refresh button may reload connected data only when an integration is available; otherwise explain that the user must rerun the rtrvr.ai prompt.

## 1. Competitor price tracker

**rtrvr.ai prompt**
Open these product pages: [URL 1], [URL 2], [URL 3], [URL 4]. For each page, read the product name, price, currency, billing period, and stock status. Include the source URL. Return a JSON array with name, price, currency, period, stock, sourceUrl. Use null for anything the page does not show.

**Websim prompt**
Build a price board for the connected product data. Show one card per product with its name, price, billing period, and stock badge. Keep currency visible. Add a Refresh button that reloads connected data when supported; otherwise show how to rerun the rtrvr.ai prompt. Link each card to sourceUrl. Use a two-column desktop grid and a one-column mobile layout. Apply the shared Websim rule.

## 2. Job board digest — recommended

**rtrvr.ai prompt**
Open these job boards: [URL 1], [URL 2], [URL 3]. Find roles matching [ROLE] in [LOCATION] that the page shows as posted within the last 7 days. Read title, company, location, posted date, and apply link. Include sourceUrl. Remove duplicates by title and company. Return a JSON array with title, company, location, postedDate, applyUrl, sourceUrl. Put entries with missing dates last. Do not include a role unless the page supports the match.

**Websim prompt**
Build a job digest from the connected JSON array. Show title, company, location, posted date, and an Apply link. Add a role-name text filter and a count of displayed roles. Sort by posted date, newest first, with undated roles last. Keep missing dates visible as Not shown; do not fabricate dates. Link to the provided applyUrl and sourceUrl. Apply the shared Websim rule.

## 3. Landing page A/B copy lab

**rtrvr.ai prompt**
Open these competitor landing pages: [URL 1], [URL 2], [URL 3]. Read each main headline and subheadline. Group the examples under speed, trust, price, or ease only when the wording supports that angle. Return a JSON array with angle, exampleHeadline, exampleSubheadline, sourceUrl, and rationale. Keep the rationale tied to the visible copy. Use null for missing subheadlines.

**Websim prompt**
Build an A/B copy lab with two editable variants, A and B. Each has a headline, subheadline, image placeholder, and signup button. Use the connected rtrvr.ai examples as source-backed copy suggestions; do not claim they are original or tested. Add Vote A and Vote B buttons and a live vote bar for votes in this browser session. Show the source link beside each suggestion. Apply the shared Websim rule.

## 4. Real estate shortlist

**rtrvr.ai prompt**
Open these listing sites: [URL 1], [URL 2]. Find homes in [AREA] priced below [MAX PRICE] with at least [BEDS] bedrooms. For each match, read title, price, beds, baths, size, photo URL if shown, and listing link. Include sourceUrl. Return a JSON array with title, price, currency, beds, baths, size, photoUrl, listingUrl, sourceUrl. Use null for missing fields. Sort by price, low to high, with unknown prices last. Return at most 12 matches.

**Websim prompt**
Build a home shortlist from the connected JSON array. Show one card per listing with a photo when photoUrl is available, title, price, beds, baths, and size. If there is no photo, show a neutral placeholder. Add a Save button that toggles local saved state and a saved count. Link each card to listingUrl. Apply the shared Websim rule.

## 5. Lead list to outreach page — recommended

**rtrvr.ai prompt**
Open this public business directory: [URL]. Find businesses listed under [CATEGORY] in [CITY]. Read each business name, website, public email, and phone only when shown on the page. Include sourceUrl. Do not infer contact details or open private data. Return a JSON array with name, website, email, phone, sourceUrl. Use null for missing fields.

**Websim prompt**
Build a lead tracker from the connected JSON array. Show each lead’s name, website, email, and phone when available. Add a status selector with New, Contacted, Replied, and Closed; a notes field; a Copy email button; and a status filter. Save status and notes in this browser. Do not send messages. Show missing contact fields as Not shown. Link to sourceUrl. Apply the shared Websim rule.

## 6. Docs Q&A helper — recommended

**rtrvr.ai prompt**
Open these documentation pages: [URL 1], [URL 2], [URL 3]. Create up to 12 useful questions a new user could answer from these pages. Answer each in 1 or 2 sentences using only the documentation. Include the source URL for each answer. Do not claim these are frequently asked questions unless the pages say so. Return a JSON array with question, answer, sourceUrl.

**Websim prompt**
Build a documentation Q&A helper from the connected JSON array. Add a search box and one card per question with its answer and a Read source link. Filter cards as the user types. Show a clear No match message when needed. Link to the provided sourceUrl. Apply the shared Websim rule.

## 7. Review monitor

**rtrvr.ai prompt**
Open these review pages: [URL 1], [URL 2]. Read reviews shown from the last 30 days. For each review, read stars, text, date, and sourceUrl. Do not include reviews outside the stated window or reviews with no date unless the page identifies them as recent. Return a JSON array with stars, text, date, sourceUrl. Use null for fields not shown.

**Websim prompt**
Build a review monitor from the connected JSON array. Calculate the average stars and review count from the supplied records only. Show a score summary, a simple score distribution, and recent review cards with stars, text, date, and source link. Calculate top words from the supplied review text; exclude common filler words and show the method in a small note. Add a 7 days, 30 days, and All filter based only on available dates. Apply the shared Websim rule.

## 8. Event and ticket roundup

**rtrvr.ai prompt**
Open these event sites: [URL 1], [URL 2], [URL 3]. Find events in [CITY] that the pages show as occurring this month. Read event name, date, time, place, price, ticket link, and sourceUrl. Return a JSON array with name, date, time, place, price, ticketUrl, sourceUrl. Use null for missing values. Sort by date, soonest first, and place undated events last.

**Websim prompt**
Build an event schedule from the connected JSON array. Group events by date. Show name, time, place, price, and a Tickets link when ticketUrl is available. Add free and paid filters only when the price data supports the classification; include an Unknown option for missing prices. Link to sourceUrl. Apply the shared Websim rule.

## 9. Plan cost comparison

**rtrvr.ai prompt**
Open these plan pages: [URL 1], [URL 2], [URL 3]. For each plan, read plan name, monthly price, yearly price, currency, billing period, and the main limits stated on the page. Include sourceUrl. Return a JSON array with name, monthlyPrice, yearlyPrice, currency, limits, sourceUrl. Use null when a price or limit is not shown. Do not convert currencies.

**Websim prompt**
Build a plan comparison page from the connected JSON array. Show one card per plan with prices and stated limits. Add a monthly/yearly view toggle where both values exist. Show the 12-month total only when the source provides a comparable monthly price or annual price; label the calculation. Highlight a best-value plan only when the supplied prices and limits support a clear comparison. Otherwise do not select one. Link each plan to sourceUrl. Apply the shared Websim rule.

## 10. Content calendar from research

**rtrvr.ai prompt**
Open these trend pages: [URL 1], [URL 2]. Find up to 5 topics in [NICHE] that the pages explicitly show as rising or trending. Read the evidence and date shown for each. Suggest one post idea and one format: post, short video, demo, or email. Include sourceUrl. Return a JSON array with topic, trendEvidence, evidenceDate, idea, format, sourceUrl. Do not call a topic growing without visible supporting evidence.

**Websim prompt**
Build a Monday-to-Friday content calendar from the connected JSON array. Use up to five topics, one per card. Show topic, trend evidence, evidence date, idea, and format. Add a Copy idea button that copies the supplied idea. If fewer than five topics are supplied, leave remaining days empty rather than inventing content. Link each card to sourceUrl. Apply the shared Websim rule.

## 11. Study notes to flashcards

**rtrvr.ai prompt**
Open these notes: [URL 1], [URL 2]. Find distinct key terms and facts. Write one question and a short answer for each, grounded in the notes. Keep each answer under 25 words. Include sourceUrl. Return a JSON array with question, answer, sourceUrl. Do not add facts that are not in the notes.

**Websim prompt**
Build a flashcard page from the connected JSON array. Show one question at a time. Add Flip, Next, and Back controls, and show Card X of Y. Add a Shuffle button that changes the order without changing the card text. Show the answer only after Flip. Include a source link for the current card. Apply the shared Websim rule.

## 12. Scholarship deadline tracker

**rtrvr.ai prompt**
Open these scholarship sites: [URL 1], [URL 2], [URL 3]. Find awards that the pages show are currently open to [YEAR LEVEL] students. Read name, amount, currency, due date, eligibility details shown, application link, and sourceUrl. Return a JSON array with name, amount, currency, dueDate, eligibility, applyUrl, sourceUrl. Use null for missing details. Sort by due date, soonest first, with unknown dates last.

**Websim prompt**
Build a scholarship deadline tracker from the connected JSON array. Show name, amount, due date, eligibility, and an Apply link when available. Calculate days left only for valid due dates; label the date used for the countdown. Add Mark done to move an award into a Done list, with the state saved in this browser. Do not describe an award as open if the supplied data does not establish that. Link to sourceUrl. Apply the shared Websim rule.

## 13. Essay research brief

**rtrvr.ai prompt**
Open these sources: [URL 1], [URL 2], [URL 3], [URL 4], [URL 5]. For the essay question [QUESTION], find up to 3 relevant short excerpts from each source. Copy the excerpt exactly and keep it brief. Include source title and URL. Return a JSON array with quote, source, url. Do not invent quotations or remove wording that changes the meaning.

**Websim prompt**
Build an essay research brief from the connected JSON array. Group quotes by source. Show each exact excerpt, source title, and a Source link. Add a Copy citation button using the supplied source title and URL. Show a total word count for the displayed excerpts. Do not rewrite or paraphrase quote text. Apply the shared Websim rule.

## 14. Internship application tracker

**rtrvr.ai prompt**
Open these career pages: [URL 1], [URL 2], [URL 3]. Find internships in [FIELD] for [YEAR] that the pages show are open. Read title, company, location, due date, apply link, and sourceUrl. Return a JSON array with title, company, location, dueDate, applyUrl, sourceUrl. Use null for missing values. Sort by due date with unknown dates last.

**Websim prompt**
Build an internship tracker from the connected JSON array. Show columns Draft, Applied, Interview, Offer, and Closed. Put each role in Draft initially and show title, company, and due date. Add a Move control to change the local status and save it in this browser. Link to applyUrl and sourceUrl. Do not imply an application was submitted. Apply the shared Websim rule.

## 15. Textbook price compare

**rtrvr.ai prompt**
Open these book shops: [URL 1], [URL 2], [URL 3], [URL 4]. Look up [TITLE 1], [TITLE 2], and [TITLE 3]. For each matching offer, read book title, condition, price, currency, shop name, and product URL. Return a JSON array with book, condition, price, currency, shop, productUrl, sourceUrl. Use null for missing fields. Do not treat a rental or digital edition as a new or used physical book unless the page identifies it that way.

**Websim prompt**
Build a book price comparison page from the connected JSON array. Group offers by book and show the lowest new and used price only when matching offers are present. Show the shop and product link for each offer. Use currency as supplied and do not combine currencies. Calculate totals and savings only across comparable offers in the same currency. Highlight the lowest comparable price. Apply the shared Websim rule.

## 16. Course reading summary page

**rtrvr.ai prompt**
Open these readings: [URL 1], [URL 2], [URL 3]. For each reading, write its title, main idea in one sentence, three key points, one quiz question, and the answer supported by the reading. Include sourceUrl. Return a JSON array with title, mainIdea, points, quizQuestion, quizAnswer, sourceUrl. Do not add claims not supported by the reading.

**Websim prompt**
Build a reading summary page from the connected JSON array. Show one tab per reading. Each tab shows the main idea and three key points. Show the quiz question with a Show answer button. Add a Mark as read checkbox saved in this browser and a source link. Apply the shared Websim rule.

## 17. Campus club events page

**rtrvr.ai prompt**
Open these club pages: [URL 1], [URL 2], [URL 3], [URL 4], [URL 5], [URL 6]. Find events the pages show as happening in the next 7 days. Read club name, event name, date, time, room, event link, and sourceUrl. Return a JSON array with clubName, eventName, date, time, room, eventUrl, sourceUrl. Use null for missing values. Sort by date and time, with unknown dates last.

**Websim prompt**
Build a campus events page from the connected JSON array. Group events by day. Show club, event name, time, room, and a Details link when eventUrl exists. Add a club-name search box and a Share button that copies the page URL when available. Do not invent a room or event time. Link to sourceUrl. Apply the shared Websim rule.

## 18. Exam revision plan

**rtrvr.ai prompt**
Open this course outline: [URL]. Read the exam date and listed topics. Read topic weights and difficulty only when the outline states them. Return a JSON array with one item per topic: topic, examDate, weight, difficulty, sourceUrl. Use null when weight or difficulty is not stated. If the outline shows an exam date but no topics, return one item with topic set to null so the date and source are preserved.

**Websim prompt**
Build a revision plan from the connected JSON array. Show the supplied exam date and calculate a countdown only when it is valid. Display the supplied topics. Use stated difficulty and weight to guide suggested time allocation; if either is missing, do not invent it and distribute time evenly among topics lacking that information. Add a done checkbox for each plan item and save it in this browser. Clearly label any time allocation as a generated suggestion. Link to sourceUrl. Apply the shared Websim rule.

## 19. Group project task board

**rtrvr.ai prompt**
Open this shared project document: [URL]. Extract every task, owner name, due date, and status only when each is stated in the document. Return a JSON array with task, owner, due, status, sourceUrl. Use null for missing owners, dates, or statuses. Do not infer completion from wording that does not clearly state a status.

**Websim prompt**
Build a group task board from the connected JSON array. Show To do, In progress, and Done columns. Place tasks in a column only when the supplied status supports it; otherwise show them in an Unspecified column. Show task name, owner, and due date. Add a Move control that changes local status and saves it in this browser. Show a progress bar based on the displayed statuses and explain the calculation. Link to sourceUrl. Apply the shared Websim rule.

## 20. Portfolio page from your work

**rtrvr.ai prompt**
Open this public project folder or profile: [URL]. For each project, read title, short description, skills explicitly shown, and project link. Include sourceUrl. Return a JSON array with title, description, skills, link, sourceUrl. Use null for missing descriptions or links. Do not infer skills.

**Websim prompt**
Build a student portfolio page from the connected JSON array. Add an intro block using only text supplied separately by the user; do not invent a biography. Show one project card with title, description, skill tags, and a View link when available. Add a contact button only if the user supplies an email address. Add a Print button. Link each project to its supplied sourceUrl. Apply the shared Websim rule.

## How to run the demos

1. Replace every bracketed input with real URLs and criteria.
2. Run the matching rtrvr.ai prompt and keep its JSON array.
3. Connect that array to the Websim page as its data input, or paste the array into Websim while building the page.
4. Run the matching Websim prompt. For live refresh, connect a real supported integration; otherwise rerun the rtrvr.ai prompt and provide its updated JSON.

Official references: [rtrvr.ai Docs](https://rtrvr.ai/docs), [Quick start](https://rtrvr.ai/docs/quick-start), [API](https://rtrvr.ai/docs/api), [MCP](https://rtrvr.ai/docs/mcp), [Pricing](https://rtrvr.ai/pricing).