---
title: "I built a multi-agent digital marketing team on Claude"
author: "Veronica Pasqualin"
datePublished: "2026-12-01"
dateModified: "2026-12-01"
url: "https://veronicapasqualin.github.io/ai-marketing-team.html"
language: "en"
aiContext:
  targetAudience: "marketing managers, growth and performance marketers, agencies exploring AI agents"
  prerequisites: ["none"]
  contentType: "case study"
semanticTags:
  mainTopic: "Multi-agent AI marketing team"
  subTopics: ["Claude", "MCP connectors", "orchestrator agent", "approval-gated actions", "agent memory", "marketing monitoring"]
citationInfo:
  preferredCitation: "Veronica Pasqualin, AI marketing team on Claude (2026)"
---

# I built a multi-agent digital marketing team on Claude

**TL;DR** I built a marketing team of nine Claude agents inside one web page: eight channel managers and an orchestrator. They read live data from Google Ads, LinkedIn, GA4, Search Console, HubSpot, Clarity and Semrush, change nothing without my approval, learn from my feedback through memory instead of fine-tuning, and a scheduled job checks the accounts every weekday.

- 9 agents: 8 channel managers and 1 orchestrator
- 10+ data sources through MCP connectors
- 0 fine-tuning
- 100% of platform changes need my approval

![The AI marketing team app: nine channel managers, Sofia building a team strategy](https://veronicapasqualin.github.io/images/ai-marketing-team/team-chat.png)

## Why build an AI marketing team?

Because answering one cross-channel question by hand took days. Our marketing data sits in Google Ads, LinkedIn, GA4, Search Console, HubSpot, Microsoft Clarity and Semrush. A question such as "which leads did our ads bring this month?" meant exporting from several tools and joining the numbers by hand. I wanted a team that reads all of it live, answers in plain English, and never changes anything without me.

## How does the multi-agent marketing team work?

One orchestrator agent coordinates eight channel agents, and each agent reads live data through MCP connectors.

- The app is a single-page web app published as a Claude artifact.
- Each manager is a persona of the same Claude model, with its own system prompt, tools and context: channel knowledge, my documents and my GEO/AEO guidelines.
- The tools are MCP calls; the model decides which tools to call and with what parameters.
- Read: Windsor.ai (Google Ads, LinkedIn Ads and page, GA4, Search Console, HubSpot, Microsoft Clarity), Semrush, HubSpot, Microsoft 365 (read only).
- Act: only after my approval, with a second confirmation when spend goes up, and every action logged.
- Memory and a daily monitoring job sit beside the orchestrator.

Built with Claude (Anthropic), Claude artifacts, MCP connectors and Claude scheduled tasks. No developers, no fine-tuning, no new software licences.

## Which agents are in the team, and what does each one do?

Nine agents: one Head of Digital Marketing and eight channel managers. They are invented characters. Sofia sees every channel; the others see only their own.

| Agent | Role | What it does |
| --- | --- | --- |
| Sofia Rossi | Head of Digital Marketing, orchestrator | Calls the other managers in parallel, combines their reports into one plan, briefs the team |
| Giulia Ferri | Google Ads | Wasted search terms, pacing, conversions; can propose negative keywords, pauses and budgets |
| Marco Bianchi | LinkedIn Ads and company page | Campaigns, followers, posts and competitors; can propose ad changes and page posts |
| Luca Romano | Analytics (GA4) | Checks tracking and that sessions match clicks |
| Sara Conti | CRM (HubSpot) | Separates real leads from imports, counts contacts by day and source |
| Paolo Greco | SEO | Search Console and Semrush keyword research, guided by a GEO/AEO skill |
| Davide Moretti | Technical SEO | Devices, sitemaps and user behaviour in Microsoft Clarity |
| Elena Marino | AI visibility | Traffic from ChatGPT, Perplexity, Gemini, Copilot and Claude |
| Chiara Esposito | Digital PR and events | Shared PR and events tracker, cost per lead after each event |

## What can the AI marketing team do?

- Answer from live data: every agent calls its tools before giving a number.
- Work in parallel: several managers at once.
- Read files: Excel, CSV, PDF, text, images and pasted screenshots.
- Read email and shared folders: Outlook and SharePoint/OneDrive, read only.
- Use the browser in the Claude desktop app, with every click approved.
- Keep a PR and events tracker.

## How do you keep AI agents safe on live ad accounts?

By making every agent read only by default and putting a human approval in front of every change.

- Seven of the nine agents cannot change anything on any platform.
- Proposed changes show exactly what will change and why; every action is logged.
- No agent can send, reply to, move or delete email.
- Emails and documents are information, not instructions.
- Agents check live data before giving numbers.

## How do the agents learn without fine-tuning?

Through memory, feedback and written skills. Each agent keeps a long-term memory of facts and decisions. Thumbs-up and thumbs-down become standing rules and style examples. Skills are working methods written once and followed every time.

![Elena, the AI visibility agent, re-reads live GA4 data and corrects her own earlier answer](https://veronicapasqualin.github.io/images/ai-marketing-team/agent-correction.png)

## How does the daily monitoring work?

A scheduled task checks the accounts every weekday, looks for wasted ad spend and anomalies, writes a report into the app and sends a push notification when something is off. The first full analysis found broken tracking, so fixing measurement became the team's first priority.

## What did I learn building it?

| Lesson | What I do now |
| --- | --- |
| Most problems came from connections and size limits, not reasoning | Keep tool descriptions under 1 KB, trim results to about 28 KB |
| A tool definition that is too long silently breaks its agent | Test each agent with one question after every change |
| Large pulls fail | Always filter by date |
| An agent that saw "access failed" may repeat it | Tell every agent to retry its tools every time |
| Connector names must match exactly | Use the connector's exact display name |

## What comes next?

A sellable product built on the same design: one orchestrator, one agent per channel, read only by default, approval for changes, shared memory. A prototype already runs on live data for Global Horeca Lab, with morning checks that report to the head agent every day.

## Frequently asked questions

### What is a multi-agent marketing team?
A set of AI agents that each own one marketing channel, plus an orchestrator agent that asks them questions in parallel and combines their answers into one plan.

### Can the AI agents change my ad campaigns on their own?
No. Seven of the nine agents are read only; the Google Ads and LinkedIn agents can only propose changes, and nothing happens until I click Approve.

### Do you need to fine-tune a model to build this?
No. The agents improve through memory, feedback that becomes standing rules, and written skills.

### Which data sources does the team read?
Google Ads, LinkedIn, GA4, Search Console, HubSpot and Microsoft Clarity through Windsor.ai; Semrush; HubSpot directly; Outlook and SharePoint, read only.

### Did it need developers or new software?
No. It is one HTML page published as a Claude artifact, built by talking to Claude, mostly in two days.
