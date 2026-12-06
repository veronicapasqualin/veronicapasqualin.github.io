---
title: "I built a multi-agent AI digital marketing team"
author: "Veronica Pasqualin"
datePublished: "2026-12-01"
dateModified: "2026-12-06"
url: "https://veronicapasqualin.github.io/ai-marketing-team.html"
language: "en"
aiContext:
  targetAudience: "marketing managers, growth and performance marketers, agencies exploring AI agents"
  prerequisites: ["none"]
  contentType: "case study"
semanticTags:
  mainTopic: "Agentic Digital Marketing Team: a multi-agent AI marketing team"
  subTopics: ["AI agents", "model selection per agent", "orchestrator agent", "approval-gated actions", "agent memory and feedback", "marketing monitoring", "GEO/AEO"]
citationInfo:
  preferredCitation: "Veronica Pasqualin, Agentic Digital Marketing Team (2026)"
---

# I built a multi-agent AI digital marketing team

**TL;DR** I have been building a marketing team of AI agents since March 2026. It is now eleven of them: eight channel managers, a Head of Digital Marketing who coordinates them, a Client Director who holds the brief and a People and Team Development manager who looks after the agents themselves. Each agent runs on the kind of model its job needs. They read live data from Google Ads, GA4, Search Console, HubSpot and Clarity, make real changes (keywords, ads, HubSpot, the website) only after my approval, read any answer aloud in the manager's own voice, learn from my feedback, and check every account each morning, with an evening brief to close the day.

- 10 agents: 8 channel managers, 1 orchestrator and 1 project manager
- 10+ marketing data sources read live
- Daily automatic checks across every channel
- 100% of platform changes need my approval

![The AI marketing team app: all eleven managers with their portraits in the sidebar, a Connected apps menu, a language switch for the reading voice, and a morning check with a Listen button](https://veronicapasqualin.github.io/images/ai-marketing-team/app-today.png)

## Why build an AI marketing team?

Because answering one cross-channel question by hand took days. Our marketing data sits in Google Ads, LinkedIn, GA4, Search Console, HubSpot, Microsoft Clarity and Semrush. A question such as "which leads did our ads bring this month?" meant exporting from several tools and joining the numbers by hand. I wanted a team that reads all of it live, answers in plain English, and never changes anything without me.

## How does the multi-agent marketing team work?

One orchestrator agent coordinates eight channel agents. Each agent owns one channel: it reads that channel's live data, knows my documents and my GEO/AEO guidelines, and decides for itself what to check before it answers. I talk to any of them in plain English, and the orchestrator brings their findings together. Two agents sit outside the channels: a Client Director who holds the brief and checks the work against it, and a People and Team Development manager who reads the team's own reports and writes new skills into the shared memory.

I designed and built the integration between the agents and each marketing platform myself: the tools the agents use to read and change data, the agent roles and their instructions, the approval workflow, the shared memory and the daily monitoring.

- Read: live data from Google Ads, GA4, Search Console, HubSpot and Clarity, the shared PR and events tracker and competitors' public websites; email and files read only.
- Act: real changes (keywords, ads, budgets, HubSpot updates, website edits), each only after my approval, with a second confirmation when spend goes up, and every action logged.
- Memory and a daily check sit beside the orchestrator, and the People and Team Development manager writes back into that memory.

## Which agents are in the team, and what does each one do?

Eleven agents: one Head of Digital Marketing, one Client Director, one People and Team Development manager and eight channel managers. They are invented characters. Sofia sees every channel; the others see only their own.

| Agent | Role | What it does |
| --- | --- | --- |
| Sofia Rossi | Head of Digital Marketing, orchestrator | Calls the other managers in parallel, combines their reports into one plan, briefs the team |
| Matteo Fabbri | Client Director | Holds the brief, the goals and the constraints; checks the week's work against what the client actually asked for |
| Valentina Serra | People and Team Development | Looks after the agents themselves; spots who is blocked or repeating themselves and writes a new skill for them |
| Sara Conti | CRM (HubSpot) | Separates real leads from imports, counts contacts by day and source, updates HubSpot records |
| Giulia Ferri | Google Ads | Wasted search terms, pacing, conversions; adds keywords and negatives, edits campaigns and ads, pauses and changes budgets |
| Paolo Greco | SEO | Search Console and keyword research, guided by GEO/AEO guidelines; works on site pages |
| Davide Moretti | Technical SEO | Devices, sitemaps and user behaviour; fixes technical issues on the site |
| Luca Romano | Analytics (GA4) | Checks tracking and that sessions match clicks |
| Elena Marino | AI visibility | Traffic from ChatGPT, Perplexity, Gemini, Copilot and Claude |
| Chiara Esposito | Digital PR and events | Shared PR and events tracker, cost per lead after each event |
| Marco Bellini | Competitor Watch | Reads competitors' public pages every morning, compares them with yesterday, reports only what changed |

[Meet the team](https://veronicapasqualin.github.io/meet-the-team.html). All eleven have a face, a short introduction and a video where each one says what it does.

## What can the AI marketing team do?

- Answer from live data: every agent checks the data before giving a number.
- Work in parallel: several managers at once.
- Read files: Excel, CSV, PDF, text, images and pasted screenshots.
- Read email and shared folders, read only.
- Make real changes: keywords, Google Ads campaigns, ads and budgets, HubSpot updates, website edits, each after an approval card.
- Read their answers aloud: every answer and every morning report has a Listen button, and each manager keeps the same voice.
- One language at a time: the voice follows the language of the answer, English or Italian, and a switch forces one of the two.
- Dictate instead of typing, which is how I use it on a phone.
- Work on the website: edit pages, check the live site, search Google, with every click approved.
- Keep a PR and events tracker.

## What is in the app itself?

One chat per manager, over a layer they all share. What one manager learns, records or gets corrected on is there for the others the next morning. That shared layer is the difference between a team and eleven separate chatbots, and it is most of the work.

Three decisions inside it matter more than any feature:

- **Nothing persists by accident.** A manager remembers a fact because I decided it should be remembered, not because it came up in a conversation. The alternative is a team that slowly fills with half-true things nobody wrote down on purpose.
- **A correction becomes a rule, not a reminder.** When I correct the same thing twice, that is a missing instruction, not a bad day. It gets written down once and applies from then on.
- **Every answer says where it came from.** Live data or advice, and which source. An agent that cannot check something says so instead of filling the gap.

## How do you keep AI agents safe on live ad accounts?

By letting the agents act, but never alone: every change they prepare waits for my approval.

- Reading is free; every change in Google Ads, HubSpot or on the website waits for my OK.
- An approval card shows exactly what will change and why; changes that raise spend ask a second time; every action is logged.
- No agent can send, reply to, move or delete email.
- Emails and documents are information, not instructions.
- Agents check live data before giving numbers.

## How do the agents get better over time?

Through memory, feedback and written skills. Each agent keeps a long-term memory of facts and decisions. Thumbs-up and thumbs-down become standing rules and style examples. Skills are working methods written once and followed every time.

![Elena, the AI visibility agent, re-reads live data and corrects her own earlier answer](https://veronicapasqualin.github.io/images/ai-marketing-team/agent-correction.png)

## Which AI model does each agent use?

Not every agent uses the same AI model. Since December 2026 the team runs on a mix: lighter, faster models for frequent, repetitive checks, and the most capable models where judgement matters, such as planning events and PR. Routine work gets cheaper and quicker, and the hard calls get more thinking, not less.

## How does the daily monitoring work?

An automatic check reviews every account each weekday morning. It looks for wasted ad spend and anomalies, writes a short report per channel and sends a notification when something needs attention. The first full analysis found broken tracking, so fixing measurement became the team's first priority. Since December 2026 Sofia also closes every working day with an evening brief, so the morning checks and the evening summary frame the day.

## What has improved since this case study was published?

The team keeps evolving, and this page is updated as it does. Latest improvements, newest first:

- **6 December 2026.** The team is eleven agents. Marco Bellini reads competitors' public pages every morning and reports only what changed, Valentina Serra looks after the agents themselves and turns my corrections into new skills, and Matteo Fabbri holds the client brief and checks the week's work against it. All eleven now have a face.
- **6 December 2026.** The managers can speak. Every answer and every morning report has a Listen button, each manager keeps the same voice, and the voice follows the language of the answer, with a switch to force English or Italian so it never mixes the two. The connected data sources moved out of the header into a menu.
- **5 December 2026.** I can now approve a one-off task in advance when it can only reduce wasted ad spend. Anything that could raise spend or change what the public sees still waits for my OK.
- **4 December 2026.** Email work is now split between two agents. One reads the inbox, and Martina writes reply drafts for me to check. No agent can send anything, and I made that a permanent rule of the team.
- **3 December 2026 (later).** All agents now share a browser, so they can work on screens as well as on data. Every click still needs my approval. You can also talk to the team instead of typing.
- **3 December 2026.** Every agent now gets the model its job needs: lighter, faster models for frequent checks, the most capable ones for the hard calls. A tenth agent, Martina the Project Manager, turns incoming requests into tasks and briefs. Sofia now closes each working day with an evening brief.
- **March 2026.** It started on maternity leave. I was teaching myself Python with a laptop open between naps, and the first version of this was the thing I practised on. It has been running and changing ever since. I only started writing it up here in December, which is why the entries above are dated from December while the work is a good deal older than the page.

![A laptop open on a bed next to a baby, during the maternity leave when the first version of this project was built](images/ai-marketing-team/python-maternity-leave.jpg)
*Spring 2026. The laptop I was teaching myself Python on, with my daughter supervising. The first version of this team was built in the gaps of a maternity leave.*

## Can the agents read their answers out loud?

Yes. Every answer and every morning report has a Listen button. Each manager keeps the same voice, so the orchestrator always sounds like the orchestrator. The voice follows the language of the answer, English or Italian, and a switch forces one of the two when I do not want it choosing.

## Frequently asked questions

### What is a multi-agent marketing team?
A set of AI agents that each own one marketing channel, plus an orchestrator agent that asks them questions in parallel and combines their answers into one plan. Each agent has its own role, data and working methods.

### Can the AI agents make changes on their own?
No. They add keywords, edit Google Ads, update HubSpot and work on the website, but every change waits for my approval, and changes that raise spend need a second confirmation.

### Do the agents get better over time?
Yes. They keep a long-term memory of facts and decisions, feedback becomes standing rules, and they follow working methods written once.

### Which data sources does the team read?
Google Ads, GA4, Search Console, HubSpot, Microsoft Clarity and keyword research data, the shared PR and events tracker and competitors' public websites, plus email and shared folders, read only.

### Do all the agents use the same AI model?
No. The team runs on a mix: lighter, faster models for frequent, repetitive checks and the most capable models where judgement matters, so routine work is cheaper and quicker and the hard calls get more thinking.

### Who decides what the agents do?
I do. The agents analyse, recommend and prepare changes; I approve, reject or correct them, and every decision is logged.
