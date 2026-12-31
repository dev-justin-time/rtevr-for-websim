# rtrvr.ai + Websim — Demo Prompts

Build prompts for the 27 demos on `demo.html` in catalog order (01-27).

Each demo has two prompts:
- **rtrvr.ai prompt:** the task that collects data or acts in the browser.
- **Websim prompt:** the page to build from that data.

Paste the rtrvr.ai prompt in rtrvr.ai. Paste the Websim prompt in Websim. If the page needs live data, connect the rtrvr.ai JSON output to the Websim page.

Shared rules for all prompts:
- Use plain English. Keep sentences short.
- Do not invent data. Use only what the page shows.
- Keep the rtrvr.ai output as a JSON list with clear field names.
- Use the brand tokens: canvas `#F7F4EC`, paper `#FFFDF7`, ink `#171717`, muted `#686868`, accents sky `#8FD3F4`, lime `#D6F05A`, mint `#8FE0B5`, yellow `#FFD84D`, coral `#FF806B`, pink `#F3A6C7`. Font: Inter, mono for labels. Heading leading 0.96, tracking -0.055em. Body leading 1.55.


---

## General demos (1-20)

## 01. Competitor price tracker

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

## 02. Job board digest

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

## 03. Landing page A/B copy lab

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

## 04. Real estate shortlist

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

## 05. Lead list to outreach page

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

## 06. Docs Q&A helper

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

## 07. Review monitor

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

## 08. Event and ticket roundup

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

## 09. Personal expense page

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
Build a group task board. Show columns: To do, In progress, Done. Show one card per task with task name, owner, and due date. Add a progress bar at the top. Add a "Move" button on each card to change its status. Read data from the rtrvr.ai JSON list. Use the project brand tokens.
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

## Student-focused demos (21-27)

## 21. Syllabus to Revision Plan

**rtrvr.ai prompt**
```
Open this course syllabus: [URL]. Read the final exam date and the list of topics with their weight percentages. Return a JSON array. Each item has: topic, weight, and suggested study hours. Do not guess. If a weight is missing, use null.
```

**Websim prompt**
```
Build a revision plan page. Show the exam date and a countdown in days at the top. Show one card per topic with the topic name, weight percentage, and a progress checkbox. Sort by weight, highest first. Use a mint accent for completed items. Read data from the rtrvr.ai JSON list. Font: Inter, mono for labels. Heading leading 0.96, tracking -0.055em. Body leading 1.55. Use the project brand tokens.
```

## 22. Internship Application Kanban

**rtrvr.ai prompt**
```
Open these university career pages: [URL 1], [URL 2]. Find open internships for [FIELD] graduating in [YEAR]. For each role, read: title, company, location, deadline, and apply link. Return a JSON array sorted by deadline, soonest first.
```

**Websim prompt**
```
Build an application tracker board. Show columns: To Apply, Applied, Interviewing, Offer, Rejected. Show one card per role with title, company, and a deadline badge. Add a "Move" button on each card to change its column. Save the state locally in the browser. Read data from the rtrvr.ai JSON list. Font: Inter, mono for labels. Heading leading 0.96, tracking -0.055em. Body leading 1.55. Use the project brand tokens.
```

## 23. Academic Research Quote Extractor

**rtrvr.ai prompt**
```
Open these academic sources: [URL 1], [URL 2], [URL 3]. Find up to 3 short quotes that support this thesis: [THESIS]. For each quote, read the author, year, and page number if available. Return a JSON array with: quote, author, year, page, source_url.
```

**Websim prompt**
```
Build a research brief page. Show one card per quote with the text in a blockquote style, and a metadata row with author, year, and page. Add a "Copy APA Citation" button on each card. Show a total word count of all extracted quotes at the top. Read data from the rtrvr.ai JSON list. Font: Inter, mono for labels. Heading leading 0.96, tracking -0.055em. Body leading 1.55. Use the project brand tokens.
```

## 24. Textbook Price Arbitrage

**rtrvr.ai prompt**
```
Open these book retailers: [URL 1], [URL 2], [URL 3]. Look up these ISBNs: [ISBN 1], [ISBN 2]. For each book, read the title, lowest new price, lowest used price, and lowest rental price. Return a JSON array with: title, isbn, newPrice, usedPrice, rentalPrice.
```

**Websim prompt**
```
Build a textbook price compare page. Show one row per book. Display the title and ISBN. Show three price columns: new, used, rental. Highlight the absolute lowest price in lime. Show a total estimated cost row at the bottom. Read data from the rtrvr.ai JSON list. Font: Inter, mono for labels. Heading leading 0.96, tracking -0.055em. Body leading 1.55. Use the project brand tokens.
```

## 25. Scholarship Deadline Countdown

**rtrvr.ai prompt**
```
Open these scholarship databases: [URL 1], [URL 2]. Find awards open to [YEAR LEVEL] students in [MAJOR]. For each award, read: name, amount, deadline, and requirements summary. Return a JSON array sorted by deadline, soonest first.
```

**Websim prompt**
```
Build a scholarship deadline page. Show one card per award with the name, amount in a sky badge, and a "days left" countdown. Add a "Mark as Applied" button that moves the card to a bottom "Completed" section. Add a filter for amounts over $1000. Read data from the rtrvr.ai JSON list. Font: Inter, mono for labels. Heading leading 0.96, tracking -0.055em. Body leading 1.55. Use the project brand tokens.
```

## 26. Group Project Task Allocator

**rtrvr.ai prompt**
```
Open this shared project brief or syllabus: [URL]. Extract every deliverable, the suggested owner name, and the due date. Return a JSON array with: task, owner, dueDate, status (set all to "To Do").
```

**Websim prompt**
```
Build a group task board. Show a team progress bar at the top. Show three columns: To Do, In Progress, Done. Show one card per task with the task name, owner initials in a pink circle, and due date. Add a "Move" button to change columns. Read data from the rtrvr.ai JSON list. Font: Inter, mono for labels. Heading leading 0.96, tracking -0.055em. Body leading 1.55. Use the project brand tokens.
```

## 27. Campus Event Digest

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

## How to run the demos

1. Replace every bracketed input with real URLs and criteria.
2. Run the matching rtrvr.ai prompt and keep its JSON output.
3. Paste the JSON into Websim, or connect it as the page data source.
4. Run the matching Websim prompt.

Official references: [rtrvr.ai Docs](https://rtrvr.ai/docs), [Quick start](https://rtrvr.ai/docs/quick-start), [API](https://rtrvr.ai/docs/api), [MCP](https://rtrvr.ai/docs/mcp), [rtrvr.js](https://rtrvr.ai/docs/rtrvr-js).
