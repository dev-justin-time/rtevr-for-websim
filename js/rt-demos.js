/* Shared demo prompts. Source of truth: demo.html. Order follows link setup: 1-20 general, 21-27 student. */
window.RT_DEMOS = [
  {
    "id": 1,
    "category": "general",
    "title": "Competitor price tracker",
    "rtrvr": "Open these product pages: [URL 1], [URL 2], [URL 3], [URL 4].\nFor each page, read: product name, price, currency, billing period, and stock status.\nReturn a JSON array. Each item has: name, price, currency, period, stock.\nDo not guess. If a field is missing, use null.",
    "websim": "Build a price board page for 4 products. Show one card per product with name, price, and a stock badge. Add a \"Refresh\" button. Read data from the rtrvr.ai JSON list. Use a 2-column grid on desktop and 1 column on mobile. Use the project brand tokens."
  },
  {
    "id": 2,
    "category": "general",
    "title": "Job board digest",
    "rtrvr": "Open these job boards: [URL 1], [URL 2], [URL 3].\nFind roles that match: [ROLE], [LOCATION], posted in the last 7 days.\nFor each role, read: title, company, location, posted date, apply link.\nRemove duplicates by title and company.\nReturn a JSON array sorted by posted date, newest first.",
    "websim": "Build a job list page. Show one row per role: title, company, location, posted date, and an \"Apply\" link. Add a text filter for role name. Add a count of open roles at the top. Read data from the rtrvr.ai JSON list. Use the project brand tokens."
  },
  {
    "id": 3,
    "category": "general",
    "title": "Landing page A/B copy lab",
    "rtrvr": "Open these competitor landing pages: [URL 1], [URL 2], [URL 3].\nRead the main headline and the subheadline on each page.\nGroup them by the promise they make (speed, trust, price, ease).\nReturn a JSON array of 3 angles. Each item has: angle, example headline, and why it works.",
    "websim": "Build an A/B test page with two versions: Version A (speed angle) and Version B (trust angle). Each version has a headline, a subheadline, one image block, and a signup button. Add a \"Vote A\" and a \"Vote B\" button with a live vote bar. Use the rtrvr.ai angles as the copy. Use the project brand tokens."
  },
  {
    "id": 4,
    "category": "general",
    "title": "Real estate shortlist",
    "rtrvr": "Open these listing sites: [URL 1], [URL 2].\nFilter for homes with: price under [MAX PRICE], at least [BEDS] beds, in [AREA].\nFor each match, read: title, price, beds, baths, size, and listing link.\nReturn a JSON array sorted by price, low to high. Keep at most 12 items.",
    "websim": "Build a shortlist page for home listings. Show one card per home with a photo block, title, price, beds, baths, and size. Add a \"Save\" button on each card that toggles saved state. Add a saved count at the top. Read data from the rtrvr.ai JSON list. Use the project brand tokens."
  },
  {
    "id": 5,
    "category": "general",
    "title": "Lead list to outreach page",
    "rtrvr": "Open this public business directory: [URL].\nFind small businesses in [CATEGORY] in [CITY].\nFor each business, read: name, website, public email, and phone if shown.\nReturn a JSON array with: name, website, email, phone.\nDo not open private data. Use only public page text.",
    "websim": "Build a lead tracker page. Show one row per lead with name, website, email, and a status select (New, Contacted, Replied, Closed). Add a notes field per row and a \"Copy email\" button. Add a filter by status. Read data from the rtrvr.ai JSON list. Use the project brand tokens."
  },
  {
    "id": 6,
    "category": "general",
    "title": "Docs Q&A helper",
    "rtrvr": "Open these docs pages: [URL 1], [URL 2], [URL 3].\nCollect the 12 most common questions a new user asks.\nFor each question, write a 1 or 2 sentence answer and the source URL.\nReturn a JSON array with: question, answer, source.",
    "websim": "Build a Q&A helper page. Show a search box at the top. Show one card per question with the answer and a \"Read source\" link. Filter cards as the user types. Show a \"No match\" message when nothing matches. Read data from the rtrvr.ai JSON list. Use the project brand tokens."
  },
  {
    "id": 7,
    "category": "general",
    "title": "Review monitor",
    "rtrvr": "Open these review pages: [URL 1], [URL 2].\nRead each review: stars, text, and date.\nReturn a JSON object with: count, average stars, top 5 words, and a list of reviews (stars, text, date).\nUse only reviews from the last 30 days.",
    "websim": "Build a review score page. Show a big average score, the review count, and a score bar. Show a \"Top words\" block and a list of recent reviews with stars and text. Add a week filter (7 days, 30 days, all). Read data from the rtrvr.ai JSON object. Use the project brand tokens."
  },
  {
    "id": 8,
    "category": "general",
    "title": "Event and ticket roundup",
    "rtrvr": "Open these event sites: [URL 1], [URL 2], [URL 3].\nFind events in [CITY] this month.\nFor each event, read: name, date, time, place, price, and ticket link.\nReturn a JSON array sorted by date, soonest first.",
    "websim": "Build an events schedule page. Group events by date. Show one card per event with name, time, place, price badge, and a \"Tickets\" link. Add a free or paid filter. Read data from the rtrvr.ai JSON list. Use the project brand tokens."
  },
  {
    "id": 9,
    "category": "general",
    "title": "Personal expense page",
    "rtrvr": "Open these plan pages: [URL 1], [URL 2], [URL 3].\nFor each plan, read: plan name, monthly price, yearly price, and the main limits.\nReturn a JSON array with: name, monthly, yearly, limits.",
    "websim": "Build a plan compare page. Show one card per plan with price and limits. Add a monthly/yearly toggle. Mark the best value plan with a \"Best value\" badge. Add a total cost row for 12 months. Read data from the rtrvr.ai JSON list. Use the project brand tokens."
  },
  {
    "id": 10,
    "category": "general",
    "title": "Content calendar from research",
    "rtrvr": "Open these trend pages: [URL 1], [URL 2].\nFind 5 topics that are growing now in [NICHE].\nFor each topic, write one post idea and one format (post, short video, demo, email).\nReturn a JSON array with: topic, idea, format.",
    "websim": "Build a one week content calendar. Show 5 day cards (Mon to Fri). Each card has the topic, the idea, and a format badge. Add a \"Copy idea\" button on each card. Read data from the rtrvr.ai JSON list. Use the project brand tokens."
  },
  {
    "id": 11,
    "category": "general",
    "title": "Study notes to flashcards",
    "rtrvr": "Open these notes: [URL 1], [URL 2].\nFind the key terms and facts.\nWrite one question and one short answer per term.\nReturn a JSON array with: question, answer.\nKeep answers under 25 words.",
    "websim": "Build a flashcard page. Show one card at a time with the question. Add a \"Flip\" button to show the answer, and \"Next\" and \"Back\" buttons. Show \"Card X of Y\". Shuffle the cards on load. Read data from the rtrvr.ai JSON list. Use the project brand tokens."
  },
  {
    "id": 12,
    "category": "general",
    "title": "Scholarship deadline tracker",
    "rtrvr": "Open these scholarship sites: [URL 1], [URL 2], [URL 3].\nFind awards that are open now for [YEAR LEVEL] students.\nFor each award, read: name, amount, due date, and apply link.\nReturn a JSON array sorted by due date, soonest first.",
    "websim": "Build a scholarship deadline page. Show one card per award with name, amount, due date, and a \"days left\" count. Sort by due date. Add a \"Mark done\" button that moves the card to a \"Done\" list. Read data from the rtrvr.ai JSON list. Use the project brand tokens."
  },
  {
    "id": 13,
    "category": "general",
    "title": "Essay research brief",
    "rtrvr": "Open these sources: [URL 1] to [URL 5].\nFor each source, pull up to 3 short quotes that fit the essay question: [QUESTION].\nFor each quote, note the source title and URL.\nReturn a JSON array with: quote, source, url.",
    "websim": "Build a research brief page for one essay. Group quotes by theme. Show one card per quote with the text and a \"Source\" link. Add a \"Copy citation\" button on each card. Add a word count of all quotes at the top. Read data from the rtrvr.ai JSON list. Use the project brand tokens."
  },
  {
    "id": 14,
    "category": "general",
    "title": "Internship application tracker",
    "rtrvr": "Open these career pages: [URL 1], [URL 2], [URL 3].\nFind open internships for [FIELD] in [YEAR].\nFor each role, read: title, company, location, due date, and apply link.\nReturn a JSON array sorted by due date.",
    "websim": "Build an application tracker board. Show columns: Draft, Applied, Interview, Offer, Closed. Show one card per role with title, company, and due date. Add a \"Move\" button on each card to change its column. Save the state in the browser. Read data from the rtrvr.ai JSON list. Use the project brand tokens."
  },
  {
    "id": 15,
    "category": "general",
    "title": "Textbook price compare",
    "rtrvr": "Open these book shops: [URL 1], [URL 2], [URL 3], [URL 4].\nLook up these books: [TITLE 1], [TITLE 2], [TITLE 3].\nFor each book, read the lowest new price and the lowest used price, and the shop name.\nReturn a JSON array with: book, newPrice, usedPrice, shop.",
    "websim": "Build a book price compare page. Show one card per book with the best used price, the best new price, and the shop name. Highlight the lowest price in lime. Show a total cost row and the savings against the highest price. Read data from the rtrvr.ai JSON list. Use the project brand tokens."
  },
  {
    "id": 16,
    "category": "general",
    "title": "Course reading summary page",
    "rtrvr": "Open these readings: [URL 1], [URL 2], [URL 3].\nFor each reading, write: the main idea in one sentence, 3 key points, and one quiz question.\nReturn a JSON array with: title, mainIdea, points, quizQuestion.",
    "websim": "Build a reading summary page with one tab per reading. Each tab shows the main idea, 3 key points, and a quiz question with a \"Show answer\" button. Add a \"Mark as read\" checkbox per tab. Read data from the rtrvr.ai JSON list. Use the project brand tokens."
  },
  {
    "id": 17,
    "category": "general",
    "title": "Campus club events page",
    "rtrvr": "Open these club pages: [URL 1] to [URL 6].\nFind events in the next 7 days.\nFor each event, read: club name, event name, date, time, room, and link.\nReturn a JSON array sorted by date and time.",
    "websim": "Build a campus events page. Group events by day. Show one card per event with club name, event name, time, room, and a \"Details\" link. Add a search box by club name. Add a \"Share\" button that copies the page link. Read data from the rtrvr.ai JSON list. Use the project brand tokens."
  },
  {
    "id": 18,
    "category": "general",
    "title": "Exam revision plan",
    "rtrvr": "Open this course outline: [URL].\nRead the topic list and the exam date.\nReturn a JSON array of topics with: topic, weight, and difficulty (easy, medium, hard).",
    "websim": "Build a revision plan page. Show the exam date and a countdown in days. Split the topics over the days left, with more time for hard topics. Show one card per day with the topic and a time box. Add a checkbox per day to mark it done. Read data from the rtrvr.ai JSON list. Use the project brand tokens."
  },
  {
    "id": 19,
    "category": "general",
    "title": "Group project task board",
    "rtrvr": "Open this shared project doc: [URL].\nPull every task, the owner name, and the due date.\nReturn a JSON array with: task, owner, due, status (to do, in progress, done).",
    "websim": "Build a group task board. Show columns: To do, In progress, Done. Show one card per task with task name, owner, and due date. Add a progress bar at the top. Add a \"Move\" button on each card to change its status. Read data from the rtrvr.ai JSON list. Use the project brand tokens."
  },
  {
    "id": 20,
    "category": "general",
    "title": "Portfolio page from your work",
    "rtrvr": "Open this public project folder or profile: [URL].\nFor each project, read: title, short description, skills used, and link.\nReturn a JSON array with: title, description, skills, link.",
    "websim": "Build a student portfolio page. Show a short intro block, then one card per project with title, description, skill tags, and a \"View\" link. Add a contact button that copies the email address. Add a print button. Read data from the rtrvr.ai JSON list. Use the project brand tokens."
  },
  {
    "id": 21,
    "category": "student",
    "title": "Syllabus to Revision Plan",
    "rtrvr": "Open this course syllabus: [URL]. Read the final exam date and the list of topics with their weight percentages. Return a JSON array. Each item has: topic, weight, and suggested study hours. Do not guess. If a weight is missing, use null.",
    "websim": "Build a revision plan page. Show the exam date and a countdown in days at the top. Show one card per topic with the topic name, weight percentage, and a progress checkbox. Sort by weight, highest first. Use a mint accent for completed items. Read data from the rtrvr.ai JSON list. Font: Inter, mono for labels. Heading leading 0.96, tracking -0.055em. Body leading 1.55. Use the project brand tokens."
  },
  {
    "id": 22,
    "category": "student",
    "title": "Internship Application Kanban",
    "rtrvr": "Open these university career pages: [URL 1], [URL 2]. Find open internships for [FIELD] graduating in [YEAR]. For each role, read: title, company, location, deadline, and apply link. Return a JSON array sorted by deadline, soonest first.",
    "websim": "Build an application tracker board. Show columns: To Apply, Applied, Interviewing, Offer, Rejected. Show one card per role with title, company, and a deadline badge. Add a \"Move\" button on each card to change its column. Save the state locally in the browser. Read data from the rtrvr.ai JSON list. Font: Inter, mono for labels. Heading leading 0.96, tracking -0.055em. Body leading 1.55. Use the project brand tokens."
  },
  {
    "id": 23,
    "category": "student",
    "title": "Academic Research Quote Extractor",
    "rtrvr": "Open these academic sources: [URL 1], [URL 2], [URL 3]. Find up to 3 short quotes that support this thesis: [THESIS]. For each quote, read the author, year, and page number if available. Return a JSON array with: quote, author, year, page, source_url.",
    "websim": "Build a research brief page. Show one card per quote with the text in a blockquote style, and a metadata row with author, year, and page. Add a \"Copy APA Citation\" button on each card. Show a total word count of all extracted quotes at the top. Read data from the rtrvr.ai JSON list. Font: Inter, mono for labels. Heading leading 0.96, tracking -0.055em. Body leading 1.55. Use the project brand tokens."
  },
  {
    "id": 24,
    "category": "student",
    "title": "Textbook Price Arbitrage",
    "rtrvr": "Open these book retailers: [URL 1], [URL 2], [URL 3]. Look up these ISBNs: [ISBN 1], [ISBN 2]. For each book, read the title, lowest new price, lowest used price, and lowest rental price. Return a JSON array with: title, isbn, newPrice, usedPrice, rentalPrice.",
    "websim": "Build a textbook price compare page. Show one row per book. Display the title and ISBN. Show three price columns: new, used, rental. Highlight the absolute lowest price in lime. Show a total estimated cost row at the bottom. Read data from the rtrvr.ai JSON list. Font: Inter, mono for labels. Heading leading 0.96, tracking -0.055em. Body leading 1.55. Use the project brand tokens."
  },
  {
    "id": 25,
    "category": "student",
    "title": "Scholarship Deadline Countdown",
    "rtrvr": "Open these scholarship databases: [URL 1], [URL 2]. Find awards open to [YEAR LEVEL] students in [MAJOR]. For each award, read: name, amount, deadline, and requirements summary. Return a JSON array sorted by deadline, soonest first.",
    "websim": "Build a scholarship deadline page. Show one card per award with the name, amount in a sky badge, and a \"days left\" countdown. Add a \"Mark as Applied\" button that moves the card to a bottom \"Completed\" section. Add a filter for amounts over $1000. Read data from the rtrvr.ai JSON list. Font: Inter, mono for labels. Heading leading 0.96, tracking -0.055em. Body leading 1.55. Use the project brand tokens."
  },
  {
    "id": 26,
    "category": "student",
    "title": "Group Project Task Allocator",
    "rtrvr": "Open this shared project brief or syllabus: [URL]. Extract every deliverable, the suggested owner name, and the due date. Return a JSON array with: task, owner, dueDate, status (set all to \"To Do\").",
    "websim": "Build a group task board. Show a team progress bar at the top. Show three columns: To Do, In Progress, Done. Show one card per task with the task name, owner initials in a pink circle, and due date. Add a \"Move\" button to change columns. Read data from the rtrvr.ai JSON list. Font: Inter, mono for labels. Heading leading 0.96, tracking -0.055em. Body leading 1.55. Use the project brand tokens."
  },
  {
    "id": 27,
    "category": "student",
    "title": "Campus Event Digest",
    "rtrvr": "Open the university events calendar: [URL].\nFind all free events happening in the next 7 days.\nFor each event, read: title, club name, date, time, location, and registration link.\nReturn a JSON array sorted by date and time.",
    "websim": "Build a campus events digest page. Group events by day (e.g., \"Today\", \"Tomorrow\"). Show one card per event with a coral \"Free\" badge, title, club name, time, and location. Add a \"Copy Link\" button to share with friends. Read data from the rtrvr.ai JSON list. Font: Inter, mono for labels. Heading leading 0.96, tracking -0.055em. Body leading 1.55. Use the project brand tokens."
  }
];
