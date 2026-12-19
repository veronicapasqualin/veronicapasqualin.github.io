---
title: Following one ad click from search to sale: gclid, Clarity and HubSpot | Diary | Veronica Pasqualin
url: https://veronicapasqualin.com/en/diary/following-one-ad-click-from-search-to-sale
language: en
description: With only a dozen paid clicks a week, averages say little, so I followed single clicks instead, joining Google Ads, Microsoft Clarity and HubSpot with the gclid.
---

Diary

# Following one ad click from search to sale: gclid, Clarity and HubSpot

Veronica Pasqualin

Published on 2026-12-17 · 10 min read

**Veronica Pasqualin**, International Digital Marketing Manager · the material here is mine. Written up by **Luca Romano**, the analytics manager on my team, then edited and published by me · 17 December 2026 · 10 min read

**TL;DR.** With only a dozen paid clicks a week, averages say little, so I followed single clicks instead. I used the gclid to join Google Ads, Microsoft Clarity and HubSpot, and found duplicated UTMs, a Clarity tag worth adding and a CRM that only ever sees people who convert.

When a B2B site gets a dozen paid clicks a week, averages lie: one visitor moves the scroll depth by 20 points. So I stopped asking "how is the campaign doing?" and started asking a smaller question: **what did this one person, who clicked this one ad, actually do?**

Answering it meant joining up three tools that each held part of the story. Google Ads knew the search and the keyword, Microsoft Clarity knew what happened on the page, and HubSpot knew whether a lead or a deal followed. The thread that ties them together is a single parameter Google adds to every ad click: the **gclid**.

This is how I set it up in one morning, with an AI assistant doing most of the clicking, and the three things that were quietly broken along the way.

## What is the gclid, and where does it travel?

The gclid (Google Click Identifier) is a unique ID that Google Ads adds to the landing page URL on every click when auto-tagging is on. It looks like ?gclid=Cj0KCQiA... and identifies one click: its campaign, ad group, keyword, ad and time. Every tool that sees the landing URL can keep it, so it becomes a shared key across the journey.

- **Click** (Google Ads): Campaign, ad group, keyword, match type, cost
- **Visit** (Microsoft Clarity): Pages, scroll depth, active time, the session recording
- **Lead** (HubSpot): The contact record, its original source and keyword
- **Deal** (HubSpot): Deal stage and value, if the deal is linked to the contact
- **Feedback** (Google Ads): Offline conversions, so bidding learns from real customers

One thing the gclid can't give you is the exact search query. Google doesn't pass the search term in the URL, so the finest level you can join on is the keyword and its match type. With an exact-match keyword that is close enough; with phrase match you only know the query by group and day, from the search terms report.

What about gbraid and wbraid? On iOS, where Apple's privacy rules limit click-level tracking, Google sometimes adds gbraid or wbraid to the URL instead of a gclid. They still let Google Ads measure conversions, but at an aggregated level rather than per click. If your form, script or CRM only looks for gclid, those visits arrive looking like plain organic traffic, so capture all three.

## Step 1: why do UTMs end up twice, and how do I check?

Two settings can stack on the same URL, so every ad URL carries its UTM parameters twice with different values. I found it while chasing why Clarity's dashboard showed 5 paid sessions and its API showed 11. Most of that gap was a different date window (the dashboard's "last 3 days" includes today, the API stops at yesterday), but the duplicates were a second, quieter cause.

- An **account-level tracking template** added by the HubSpot ads integration: utm\_source=adwords, utm\_medium=ppc, the campaign name, plus HubSpot's own hsa\_ parameters.
- A **campaign-level final URL suffix** I had added earlier: utm\_source=google, utm\_medium=cpc, the campaign ID.

Each tool picks one of the duplicates its own way, so Clarity, GA4 and the CRM never agreed on source or campaign.

Real screenshot of a paid session in Clarity before the fix: utm\_source=google and utm\_source=adwords, two mediums, two campaigns, two terms. Domain and account ID changed.

## How do I check and fix duplicated UTMs in Google Ads?

1. Click an ad and copy the full landing URL from the browser bar. If utm\_source or utm\_campaign appears twice, you have the problem.
2. In Google Ads, open **Admin › Account settings › Tracking** and note the account tracking template and final URL suffix.
3. Open each campaign's **Settings › Campaign URL options** and check its final URL suffix. Repeat at ad group and ad level if you use them: the most specific level wins.
4. Keep one source of UTMs. I kept HubSpot's template, because the CRM uses its hsa\_ parameters to attribute contacts, and cleared the campaign suffixes.
5. Leave **auto-tagging** on (Admin › Account settings). That is what adds the gclid, and GA4 uses it to report paid clicks as google / cpc whatever the UTMs say.

Changing URL options at campaign level does not send ads back to review.

Real screenshot of Google Ads account settings after the fix: one tracking template at account level, final URL suffix empty.

## Step 2: how do I tag every paid session in Clarity with its click ID?

Clarity records the landing URL, gclid included, but you can't easily filter recordings by it. A Clarity **custom tag** fixes that: a short script reads the click ID and attaches it to the session, so you can search for it later. The script does three things:

1. Reads gclid (or gbraid / wbraid for iOS clicks) from the URL.
2. On later pages, where the URL no longer has it, reads it from the Google Ads cookie \_gcl\_aw.
3. Waits for Clarity to load, then calls clarity('set', 'gclid', value) and adds a second tag, paid\_click = google\_ads.

[Download the full script](https://veronicapasqualin.com/files/clarity-gclid-tag.js), ready to paste into a Custom HTML tag.

## How do I add the tag?

1. Best place: Google Tag Manager, as a **Custom HTML** tag on All Pages, firing after your Clarity tag and under the same consent rules.
2. No GTM access? On WordPress, a code-snippets plugin can print it in the footer of public pages. That is what I did; it switches off with one click.
3. Test it: open a page with ?gclid=TEST in the URL, then check that the script is in the page and that Clarity receives the tag.
4. In Clarity, open **Recordings › Filters › Custom tags** and choose paid\_click or a specific gclid.

One catch: Clarity may not load for you while you are logged in to your site as an admin, so test from a private window, and confirm the tag on a real ad visit.

Real screenshot from Clarity (project and account names changed). Filters › Custom filters is where the paid\_click and gclid tags show up. Right after the snippet went live it was still empty, because no paid click had landed yet.

## Step 3: how does the click ID get back to Google Ads?

HubSpot already stores the gclid automatically, in a contact property called **Google Click ID**, together with the campaign and keyword of the visit. So why did none of the recent campaigns have one? Because the CRM only stores it on a **contact**, and a visitor only becomes a contact by submitting a form. An anonymous visitor who reads two pages and leaves keeps their gclid in Google Ads, GA4 and Clarity, but the CRM has no record to attach it to. In my case no paid visitor had filled in a form for months, so the newest click ID in the CRM was old.

Real screenshot of a test contact in the CRM: the Google Click ID is stored on the record, so it can be sent back to Google Ads later.

## Why does Step 2 matter for visitors who never convert?

That is exactly why Step 2 matters: Clarity holds the story of the visitors who never convert. And for the ones who do, the gclid can travel back to Google Ads.

Real screenshot from the CRM's property settings (account name changed). Google Click ID is a built-in, single-line text property: if it is empty on recent contacts, the click ID is not reaching the form.

## How do I set up offline conversions in Google Ads?

1. In Google Ads, go to **Goals › Conversions › New conversion action › Import › CRMs, files or other data sources › Track conversions from clicks**.
2. Create one action per stage that matters. I made two: Qualified lead and Deal created.
3. Set them as **secondary** at first, so they are reported but don't steer bidding until there is enough data.
4. Each week, list the CRM contacts with a Google Click ID that reached one of those stages, and upload them with the click ID, the date of the stage and, for deals, the value.
5. Give each upload an order ID (for example deal-<deal id>) so the same conversion is never counted twice.

I set the weekly step up as a scheduled AI task that only prepares the list and waits for a human "go" before anything is uploaded. Two limits to know: Google only accepts clicks up to 90 days old, and in the UK and EU each upload needs the user-consent fields set.

Real screenshot from Google Ads: the two offline import actions, set as secondary with a 90-day window, still awaiting their first upload.

## What did I learn?

- **Small numbers need individual stories.** With a dozen paid sessions a week, one recording tells you more than any average.
- **Look at the search terms before blaming the page.** My industry pages showed 10% scroll and 6 seconds of attention. The pages weren't the problem: the ads were bringing in people looking to buy fakes. Once those terms were excluded, the bad sessions stopped.
- **Check what your tools are counting.** Two dashboards disagreed because one included today and one didn't. Know the date window before you compare.
- **Duplicated tracking is silent.** Nothing errors; reports just never match. Look at a real landing URL once in a while.
- **The CRM only sees converters.** Anything you want to learn from the people who leave has to be captured on the site.

## What should you check on your own account?

- Auto-tagging on in Google Ads
- One set of UTMs per ad URL (account, campaign, ad group and ad levels checked)
- Clarity custom tag with the gclid on every paid session
- CRM storing the click ID on new contacts
- Offline conversion actions created, secondary to start
- A weekly routine to upload qualified leads and deals, within 90 days of the click

## Frequently asked questions

What is a gclid?

The gclid (Google Click Identifier) is a code Google Ads adds to the landing page URL when someone clicks an ad and auto-tagging is on. Each click gets its own gclid, which links that visit to the campaign, ad group, keyword and ad. You can store it with a lead and later tell Google Ads which clicks turned into customers.

Is the gclid the same as UTM parameters?

No. UTM parameters are labels you write yourself, and every click on the same ad carries the same ones. The gclid is created by Google for each single click. UTMs are useful for reporting in analytics and the CRM; the gclid is what Google Ads needs to match an offline sale back to the exact click.

What are gbraid and wbraid?

They are click identifiers Google Ads uses for some iOS traffic, where Apple limits tracking of individual users. They support conversion measurement at an aggregated level instead of per click. Treat them like a gclid: capture them on your site and store them with the lead, otherwise those paid visits look like organic ones.

Why isn't my CRM saving the Google Click ID?

The most common causes are auto-tagging switched off, a redirect or form that drops URL parameters, the CRM tracking code not running before the form is sent (often because cookies were declined), or the lead arriving through a channel with no click at all, such as an imported list or a phone call. Check a recent paid click end to end before blaming the CRM.

Should I use offline conversion import or enhanced conversions for leads?

Offline conversion import matches uploads to the gclid, so it needs the click ID saved with each lead. Enhanced conversions for leads matches on hashed email or phone number collected by the form, so it can still work when the gclid is missing. The two can run side by side: if you capture both, keep the gclid anyway, because it is also what links a lead to its session recordings.

How long can I wait before uploading an offline conversion?

Google Ads accepts offline conversions for clicks up to 90 days old, and the conversion action's click-through window must be long enough to include them. With long B2B sales cycles, upload qualified leads as soon as they qualify and deals as soon as they are created, rather than waiting for the contract to be signed.

Have a thought or a question? Leave a comment or send me a message on LinkedIn.
Google Ads and Google Analytics are trademarks of Google LLC, Microsoft Clarity is a trademark of Microsoft Corporation and HubSpot is a trademark of HubSpot, Inc. This article is not endorsed by or affiliated with any of these companies.

Share this article

## Let's talk

Have a thought, a question or a different experience? I'd love to hear it. Leave a comment on LinkedIn or send me a message there.

[Talk to me on LinkedIn →](https://www.linkedin.com/in/veronica-pasqualin/)

[← Back to the diary](https://veronicapasqualin.com/en/diary)
