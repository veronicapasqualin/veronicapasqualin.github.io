---
title: "How to get cited in AI answers"
author: "Veronica Pasqualin"
writtenUpBy: "Elena Marino, AI visibility manager (an AI agent on the team)"
sourceOfMaterial: "Veronica Pasqualin's own work on international search"
datePublished: "2026-12-06"
dateModified: "2026-12-23"
url: "https://veronicapasqualin.github.io/blog/how-to-get-cited-in-ai-answers.html"
language: "en"
aiContext:
  targetAudience: "Marketers and SEO specialists working on AI search visibility"
  prerequisites: "None"
  contentType: "Specialist note"
semanticTags:
  mainTopic: "How retrieval works in AI search, and what to declare rather than leave to inference"
  subTopics:
    - "Query processing"
    - "Retrieval"
    - "Chunking"
    - "Context injection"
    - "Structured data"
    - "FAQ schema"
    - "Markdown twins"
    - "AEO vs GEO vs SEO"
citationInfo:
  preferredCitation: "Pasqualin, V. (2026). How to get cited in AI answers. veronicapasqualin.github.io"
---

# How to get cited in AI answers

**TL;DR** When someone asks an AI assistant a question, the system does not go looking for their words. It rewrites the question into a search query, retrieves a handful of passages, and only those reach the model. So two things decide whether you get cited: whether your passages get retrieved, and how much the engine has to guess about what your page is.


The material here is mine. Written up by Elena Marino, the AI visibility agent on my team, then edited and published by me on 6 December 2026.

## What happens between a question and an AI answer?

Five things, in order. The question is turned into a search query, the engine retrieves passages that match it, those passages are cut into chunks, the chunks are added to the model's context, and the model writes an answer citing the ones it used.
 Most advice about AI visibility skips straight to the last step and talks about being cited. The decision is made earlier, at retrieval and at context injection. If your page is not retrieved, nothing else about it matters.
 This also explains why a page can rank well on Google and never appear in an AI answer. They are different selections, made for different reasons, out of different pools.

## Why doesn't the AI search for what the user typed?

Because a question is not a good search query. Before searching, the system rewrites it into something closer to how documents are actually written. The sentence the person typed and the query the engine runs are usually not the same.
 Someone types “what shoes do I need to start running”. What gets searched is closer to “running shoes for beginners buying guide”. The conversational wrapping is dropped, the intent is kept, and the vocabulary shifts towards the words a document on that subject would use.
 This is the part most people never account for. You cannot optimise for the user's phrasing, because the system does not use it. You can only cover the subject well enough that whatever query the engine builds still lands on you.
 It is also the clearest argument against writing for one exact keyword. The keyword you chose and the query the engine generates are two different strings, and you do not control the second one.

## What does the model actually read from my page?

Not your page. A few passages from it. The engine retrieves the chunks closest in meaning to the query, and only those are passed to the model as context. The rest of your page is not in the room.
 Every model has a limit on how much text it can hold at once, and that budget is shared between the question, the instructions and every source it retrieved. Your page is competing for space with everyone else's.
 Which means a long, well-researched page that buries its answer in the twelfth paragraph can lose to a shorter one that answers in the first forty words. Not because it is worse, but because the good part was never retrieved.

## What does this change about how I write?

Three things. Cover the subject rather than one phrase, make each section able to stand alone, and put the answer before the explanation.
 Covering the subject matters because the query is generated, not chosen by you. A page that treats a topic and its neighbouring questions has more chances of matching whatever string the engine builds.
 Self-contained sections matter because a chunk gets retrieved on its own. A paragraph that opens with “as mentioned above” is useless once it is separated from what was above it. Each section has to make sense to someone who arrives there and has read nothing else.
 Answer first matters because of the space problem. A direct answer of forty to sixty words, right under a heading written as a question, is a block an engine can lift and quote as it stands. Everything after it is for the human who wants the detail.

## What can you state outright instead of leaving it to be inferred?

What the page is, who wrote it and when. A block of JSON-LD in the head says it plainly. The reader never sees it and the machine does not have to guess it.
 Everything above is an attempt to be understood. Structured data is the one place where you simply say it. An engine that has to infer your publication date from a line of grey text next to the title can get it wrong. One that reads datePublished cannot.
 This matters more for generated answers than it did for blue links, because an engine deciding whether to quote you is weighing how confident it is about what you are and who stands behind it.

## Which schema types actually matter?

Four, for most pages. Article for the content, Person or Organization with sameAs for who wrote it, FAQPage for the questions, and BreadcrumbList for where the page sits.
 Article carries the basics: headline, description, datePublished, dateModified, author, publisher, inLanguage. Keep dateModified honest, because a date that never changes on a page that never changes is a signal in itself.
 Person or Organization is the one most sites skip, and it is the one that builds an entity. The sameAs field, pointing at your real profiles, is what connects a name on a page to something an engine already knows about. Reuse the same @id across every page so they all resolve to one entity rather than to a different author each time.
 BreadcrumbList does a quiet job: it tells the engine where this page belongs in a structure, which helps it judge whether the page is a passing mention of a topic or part of a body of work on it.

## Why is FAQ schema the one that gets retrieved most easily?

Because its shape already matches what the engine is looking for. A FAQPage is a list of questions with self-contained answers, which is exactly the unit a retrieval system wants: a short block that makes sense on its own and answers something a person actually asked.
 Everywhere else on the page, the engine has to decide where a useful passage starts and ends. In an FAQ you have already decided for it, and you have labelled each answer with the question it belongs to.
 Two rules make the difference between a FAQ that works and one that is just markup. The questions have to be ones people genuinely ask, in their words rather than in keyword form. And the visible FAQ on the page has to match the schema word for word: if they differ, you are telling the engine two different things and giving it a reason to trust neither.

## What is a markdown twin and is it worth adding?

It is a clean markdown copy of the page, served at the same URL with a .md extension and linked from the head. It gives an AI crawler the content without the navigation, the banners and the markup it would otherwise have to strip out.
 The argument for it is token economy. The same content expressed as markdown costs a fraction of what it costs as nested HTML, and an engine working inside a context limit gets more of your meaning for the same budget.
 It is not a standard and nobody is required to read it. It is cheap to produce from content you already have, and it costs you nothing if it is ignored. Use the file-extension pattern, which is the simplest of the ways to do it and works on a static site.

## What do these files look like on a real site?

Three small files do most of the work: the markdown twin, the llms.txt at the site root, and the JSON-LD in the page head. Real excerpts from this site are shown as images on the HTML page.

- **Markdown twin:** starts with frontmatter (title, author, dates, url, language, aiContext, semanticTags, citationInfo), then the content.
- **llms.txt:** the site name, a short description, then one plain line per page with a link to its markdown version.
- **JSON-LD:** FAQPage markup whose questions and answers match the visible FAQ word for word.

None of them is visible to a reader, and none takes long to produce once the content exists.

## Frequently asked questions

**Does the AI search for the exact words I type?**
No. The question is rewritten into a search query first, so the sentence you typed and the string the engine searches for are usually different.

**Why does my page rank on Google but never appear in AI answers?**
They are two separate selections. Ranking puts you in a list of links; being cited means your passage was retrieved and then chosen as a source for a generated answer.

**Does the model read my whole page?**
No. It receives a few passages that matched the query. Every model has a context limit, and your page is sharing that space with every other source retrieved.

**How long should an answer under a heading be?**
Around forty to sixty words, self-contained, before any explanation. That is a block an engine can lift and quote without editing it.

**Does the visible FAQ have to match the FAQ schema exactly?**
Yes, word for word. If the markup and the visible text disagree, you are telling the engine two different things and giving it a reason to trust neither.

**Does structured data on its own get me cited?**
No. It makes you easier to understand and harder to misread. Being retrieved still depends on covering the subject and on each passage making sense on its own.

**What is the difference between SEO, GEO and AEO?**
SEO is about ranking pages in a list of links. AEO is about having your passage chosen as the direct answer to a question. GEO is about being used and cited inside generated answers, such as AI Overviews. All three rest on the same base: clear content, structured data and pages a crawler can read.

**Should I still do classic SEO?**
Yes. Crawlability, sitemaps and authority still decide whether you are in the pool at all. This work is added to that, not instead of it.

---

This article is part of the work of the AI marketing team. What Veronica builds week by week is in the Diary of a Digital Marketing Engineer.

Have a thought or a question? [Talk to me on LinkedIn](https://www.linkedin.com/in/veronica-pasqualin/).
