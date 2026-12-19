---
title: GEO, AEO and llms.txt: how I made my website ready for agentic search | Diary | Veronica Pasqualin
url: https://veronicapasqualin.com/en/diary/geo-aeo-llms-txt-agentic-search
language: en
description: How I got my website ready for AI search and agents: text readable without JavaScript, robots.txt, llms.txt, Markdown versions, schema markup, WebMCP and an MCP server. From 79 to 86 out of 100 in an agent readiness test.
---

Diary

# GEO, AEO and llms.txt: how I made my website ready for agentic search

Veronica Pasqualin

Published on 2026-12-19 · 8 min read

**Veronica Pasqualin**, International Digital Marketing Manager · the material here is mine. Written up by **Elena Marino**, the AI visibility manager on my team, then edited and published by me · 19 December 2026 · 9 min read

TL;DR

AI search optimisation means getting read, cited and used by AI assistants, not just ranking on Google. On my site I made the text readable without JavaScript, chose which AI crawlers to allow, and added llms.txt, a Markdown version of every page, WebMCP actions and a read-only MCP server. In Hostinger's agent readiness test the site went from 79 to 86 out of 100.

## What is agentic search and how will AI agents use my website?

Agentic search is search where an AI agent does more than show links: it reads pages, compares them and sometimes acts for you, opening sites, following links, filling in forms. For a website the audience changes: besides people, it has to serve a machine that reads, queries and uses it.

Classic search returns a list of results and leaves the work to the person searching. An assistant like ChatGPT or Perplexity rewrites the question, retrieves passages, reads them and answers with citations. An agent goes one step further and completes a task. Each of these steps can fail if the site is not readable by a machine.

To see where I stood I used Hostinger's agent readiness scanner. It runs 26 checks across seven areas: crawl permission, findability, readability, structured data, commercial legibility, agent-native content and agent interaction.

## What is generative engine optimisation and how is it different from SEO and AEO?

SEO works to rank a page in search engine results. GEO, generative engine optimisation, works to get your content retrieved and cited in AI-generated answers. AEO, answer engine optimisation, is close to a synonym: it aims to give the direct answer that an assistant picks up.

In practice the three add up rather than replace each other. A page Google cannot read is unlikely to be cited by an AI assistant. What GEO adds is attention to how models retrieve text: in chunks, question by question, favouring answers that are clear and verifiable.

Agentic search is the next step: being read and cited is not enough, the site also has to be usable.

## Why does my website's text need to be readable without JavaScript?

Because many AI crawlers read the HTML as it comes from the server and do not run JavaScript. If your text, services and contact details only appear after a script loads them, those crawlers see an empty page. It is the first thing to check, before any file made for AI.

My site was built with an AI site builder. Handy to get started, but every change had to go through it. I moved it to a static copy in a GitHub repository: every page already holds all its text in the HTML, and every push goes live on the hosting by itself within seconds.

I was not starting from zero. Hostinger's test already gave 79 out of 100: robots.txt, sitemap, titles, meta descriptions, canonicals, structured data and llms.txt were in place. The real work was in the last three areas.

## Should I block or allow GPTBot and other AI crawlers?

It depends on what you want to allow. GPTBot collects data to train OpenAI's models, while ChatGPT's search answers use OAI-SearchBot and ChatGPT-User. So you can block training and still be citable. That is the choice I made, and I declared it explicitly.

In my robots.txt the crawlers that search and cite, such as OAI-SearchBot, Claude-SearchBot and PerplexityBot, are allowed. The ones that collect training data, such as GPTBot, ClaudeBot and Google-Extended, are blocked. Google-Extended does not decide whether you appear in AI Overviews, which depend on the regular Googlebot.

Each group of rules also declares a Content-Signal: search=yes, ai-input=yes, ai-train=no. In other words: you can find me and cite me, you cannot train on me. The sitemap is declared in the same file.

## What is llms.txt and do I need one?

It is a Markdown file at the root of a site that introduces the site to language models: who you are, what you do and which pages matter, with a one-line description each. It is worth having, with the right expectations: the major engines have not confirmed they use it, while several agents and tools already read it.

So I treat it as a low cost with a possible return, not a guarantee. My llms.txt introduces my profile, lists the diary, guides and case studies in Italian and English, and now also points to the Markdown versions and the MCP server.

Next to it sits llms-full.txt: all 68 pages of the site in one file, for an agent that wants to read everything at once.

## Why does every page also have a Markdown version?

Because for a model, Markdown costs far less than HTML and carries no noise. A web page brings menus, scripts, styles and buttons with it. The Markdown version keeps only headings, paragraphs, lists and links, which is what an agent needs to read to answer.

Every page has a .md twin: add .md to the address and you get it. If an agent asks for a page with the header Accept: text/markdown, the server answers in Markdown at the same address, while people keep seeing the normal page. Every response also carries a Link header pointing to llms.txt and llms-full.txt.

The Markdown versions are rebuilt by a script every time I update the site, so they never fall behind.

## Does schema markup help with AI search?

Yes, because it removes ambiguity. Schema.org structured data states explicitly who you are, what you offer and which questions the page answers, so a model does not have to guess from the text. For AI search, Person or Organization with official profiles, Article and FAQPage matter most.

My home page declares six types: WebSite, Organization, ProfilePage, Person, FAQPage and ItemList, with links to LinkedIn and GitHub. Articles carry Article, FAQPage and BreadcrumbList. The visible FAQs and the ones in the structured data match word for word.

## What is WebMCP and does my website need it?

WebMCP is a new standard that lets a page declare actions an agent in the browser can call directly, instead of clicking. An MCP server does the same at an address that assistants such as Claude or ChatGPT connect to. Both are at an early stage: worth trying, not required.

For an online shop the actions would be "search products" or "add to basket". For a personal site I chose three read-only actions: search the diary and the guides, read a page as Markdown and get contact details. They write nothing and send nothing.

The MCP server is a small PHP file on my hosting, reachable at veronicapasqualin.com/mcp with no sign-in, and a server card announces it to agents. I published the card only once the server was actually answering: announcing a server that does not exist would be a false claim.

## How do you measure whether the work paid off?

With a scanner that checks the live site, before and after each change. My score went from 79 to 82 with the Markdown versions and the Link header, then to 86 out of 100 with the MCP server. The useful difference is not the grade, though: it is what an agent can now actually do.

One point was not picked up. The WebMCP actions register correctly in a browser that supports them, but the scanner reports that it cannot render the home page. It reported that before this work too, so the limit seems to be the tool's.

Two things are still missing, and one is a choice. Separate about, contact and privacy pages are worth four points and are coming. Phone number and address in the structured data are worth two points, but for a consultant working on her own there is no reason to publish them.

## How do I make my website visible in ChatGPT and AI search: where do I start?

With the basics, in this order: text readable without JavaScript, a robots.txt with the right choices on AI crawlers, a sitemap, pages written as questions and answers with structured data. Then llms.txt and Markdown versions. WebMCP and MCP only make sense when the site offers real actions for an agent to take.

The order matters because each layer depends on the one below. An MCP server is no use if agents cannot read the pages, and an llms.txt is no use if it points to pages a crawler cannot make sense of. Forms and buttons count too: clear labels and no pop-ups blocking the contact form help people and agents alike.

## Frequently asked questions

What is the difference between GEO and AEO?

Very little in practice. GEO, generative engine optimisation, focuses on being retrieved and cited in AI-generated answers. AEO, answer engine optimisation, focuses on giving the direct answer an assistant picks up. Both build on solid SEO.

How do I rank in Google AI Overviews and AI Mode?

Google says the same SEO best practices apply: indexable pages, useful and original content, readable text, structured data that matches what is on the page. There is no special file to get in. Google-Extended does not affect whether you appear in AI Overviews.

Does blocking GPTBot keep me out of ChatGPT answers?

No. GPTBot collects data for training. Answers with search use OAI-SearchBot and ChatGPT-User, which can be allowed separately. The same goes for Anthropic, with ClaudeBot on one side and Claude-SearchBot and Claude-User on the other.

Do Markdown versions create duplicate content for Google?

Not if they are handled well. People and search engines always get the HTML page with its canonical. The Markdown only reaches whoever asks for it, through the .md extension or the Accept: text/markdown header.

Does a site that sells nothing need an MCP server?

It is not essential. It makes sense when the site has content an agent can search or useful actions to take. For a portfolio, a search tool and a reading tool are enough. If there is no real server, do not publish a server card.

Share this article

## Let's talk

Have a thought, a question or a different experience? I'd love to hear it. Leave a comment on LinkedIn or send me a message there.

[Talk to me on LinkedIn →](https://www.linkedin.com/in/veronica-pasqualin/)

[← Back to the diary](https://veronicapasqualin.com/en/diary)
