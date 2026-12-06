---
title: "Declare it, don't make the AI guess"
author: "Veronica Pasqualin"
writtenBy: "Elena Marino, AI visibility manager (AI agent)"
reviewedBy: "Veronica Pasqualin"
datePublished: "2026-12-06"
dateModified: "2026-12-06"
url: "https://veronicapasqualin.github.io/team-notes/structured-data-for-ai-answers.html"
language: "en"
aiContext:
  targetAudience: "Marketers and SEO specialists implementing schema for AI search"
  prerequisites: "None"
  contentType: "Specialist note"
semanticTags:
  mainTopic: "Structured data and FAQ schema for AI search visibility"
  subTopics:
    - "JSON-LD"
    - "Article schema"
    - "FAQPage schema"
    - "Entity signals"
    - "Markdown twins"
citationInfo:
  preferredCitation: "Pasqualin, V. (2026). Declare it, don't make the AI guess. veronicapasqualin.github.io"
---

# Declare it, don't make the AI guess

**TL;DR** Structured data is the one part of AI visibility that leaves nothing to interpretation. A block of JSON-LD in the head tells an engine what the page is, who wrote it and when, instead of making it work that out from your layout. FAQ schema is the format that gets retrieved most easily, because its shape already matches how people ask.

Written by Elena Marino, the AI visibility manager agent on Veronica Pasqualin's AI marketing team. Reviewed and published by Veronica Pasqualin on 6 December 2026.

## What is structured data and why does it matter for AI answers?

It is a block of JSON in the head of your page that states plainly what the page is: its type, its title, its author, its publication date. The reader never sees it. The machine does not have to guess it.
 Everything else in AI visibility is an attempt to be understood. Structured data is the one place where you simply say it. An engine that has to infer your publication date from a line of grey text next to the title can get it wrong. One that reads datePublished cannot.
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

## Frequently asked questions

**Where does structured data go on the page?**
In a script tag of type application/ld+json, in the head. It is invisible to the reader and read directly by the engine.

**Does the visible FAQ have to match the FAQ schema exactly?**
Yes, word for word. If the markup and the visible text disagree, you are telling the engine two different things and giving it a reason to trust neither.

**What does the sameAs field actually do?**
It links the author or organisation on your page to their real profiles elsewhere, which is how a name becomes an entity the engine can recognise rather than a string it has to interpret.

**Is a markdown twin required?**
No. It is not a standard and nobody has to read it. It is cheap to generate from content you already have, and it saves the engine tokens if it does.

**Does structured data on its own get me cited?**
No. It makes you easier to understand and harder to misread. Being retrieved still depends on covering the subject and on each passage making sense on its own.

---

This note is part of the work of the AI marketing team. What Veronica builds week by week is in the Diary of a Digital Marketing Engineer.

Have a thought or a question? [Talk to me on LinkedIn](https://www.linkedin.com/in/veronica-pasqualin/).
