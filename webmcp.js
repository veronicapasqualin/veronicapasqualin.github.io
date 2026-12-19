/* WebMCP tools for veronicapasqualin.com
 * Lets AI agents in the browser search the site, read a page as Markdown
 * and get contact details. Read only: nothing is sent anywhere.
 * Spec: https://webmachinelearning.github.io/webmcp/
 */
(function () {
  "use strict";
  var mc = navigator.modelContext;
  if (!mc || (typeof mc.registerTool !== "function" && typeof mc.provideContext !== "function")) return;

  var indexPromise = null;
  function loadIndex() {
    if (!indexPromise) {
      indexPromise = fetch("/search-index.json").then(function (r) {
        if (!r.ok) throw new Error("Search index not available");
        return r.json();
      });
    }
    return indexPromise;
  }

  function text(t) {
    return { content: [{ type: "text", text: t }] };
  }

  function words(s) {
    return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .split(/[^a-z0-9]+/).filter(function (w) { return w.length > 1; });
  }

  function search(index, query, language, limit) {
    var q = words(query);
    if (!q.length) return [];
    var results = [];
    index.forEach(function (p) {
      if (language && p.language && p.language.indexOf(language) !== 0) return;
      var title = words(p.title).join(" ");
      var desc = words(p.description).join(" ");
      var body = words(p.text).join(" ");
      var score = 0;
      q.forEach(function (w) {
        if (title.indexOf(w) !== -1) score += 5;
        if (desc.indexOf(w) !== -1) score += 3;
        var n = body.split(w).length - 1;
        score += Math.min(n, 10);
      });
      if (score > 0) results.push({ score: score, page: p });
    });
    results.sort(function (a, b) { return b.score - a.score; });
    return results.slice(0, limit);
  }

  var tools = [
    {
      name: "search_site",
      description: "Search Veronica Pasqualin's website (diary articles, GEO and PPC engineering guides, case studies, profile) and return the best matching pages with their URL and summary. Content is in Italian (it) and English (en).",
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string", description: "What to look for, e.g. 'Google Ads audit' or 'chunking'" },
          language: { type: "string", enum: ["it", "en"], description: "Optional: only pages in this language" },
          limit: { type: "integer", minimum: 1, maximum: 10, description: "Maximum results (default 5)" }
        },
        required: ["query"]
      },
      annotations: { readOnlyHint: true },
      execute: function (args) {
        args = args || {};
        return loadIndex().then(function (index) {
          var hits = search(index, args.query, args.language, Math.min(args.limit || 5, 10));
          if (!hits.length) return text("No pages found for: " + args.query);
          return text(hits.map(function (h, i) {
            var p = h.page;
            return (i + 1) + ". " + p.title + "\n   " + p.url +
              "\n   Markdown: https://veronicapasqualin.com" + p.markdown +
              (p.description ? "\n   " + p.description : "");
          }).join("\n\n"));
        });
      }
    },
    {
      name: "get_page_markdown",
      description: "Read a page of veronicapasqualin.com as clean Markdown. Pass its path, e.g. '/diario', '/en/diary/google-ads-audit-ai-agents' or '/' for the home page. Defaults to the current page.",
      inputSchema: {
        type: "object",
        properties: {
          path: { type: "string", description: "Path of the page on veronicapasqualin.com" }
        }
      },
      annotations: { readOnlyHint: true },
      execute: function (args) {
        var path = ((args && args.path) || location.pathname).replace(/^https?:\/\/[^/]+/, "").split(/[?#]/)[0];
        if (path.length > 1) path = path.replace(/\/+$/, "");
        var md = path === "/" || path === "" ? "/index.md" : path + ".md";
        return fetch(md).then(function (r) {
          if (!r.ok) return text("No page found at " + path + ". Use search_site to find the right path.");
          return r.text().then(text);
        });
      }
    },
    {
      name: "get_contact_info",
      description: "Get Veronica Pasqualin's contact details and profiles: email, LinkedIn, GitHub and the link to book a call. Returns information only, it does not send anything.",
      inputSchema: { type: "object", properties: {} },
      annotations: { readOnlyHint: true },
      execute: function () {
        return Promise.resolve(text([
          "Veronica Pasqualin, International Performance Digital Marketing Manager (SEO, PPC, GEO, Agentic AI).",
          "Email: pasqualin.veronica@gmail.com",
          "LinkedIn: https://www.linkedin.com/in/veronica-pasqualin/",
          "GitHub: https://github.com/veronicapasqualin",
          "Book a call: https://calendly.com/pasqualin-veronica/let-s-connect",
          "Website: https://veronicapasqualin.com/ (English: https://veronicapasqualin.com/en)"
        ].join("\n")));
      }
    }
  ];

  try {
    if (typeof mc.registerTool === "function") {
      tools.forEach(function (t) { mc.registerTool(t); });
    } else {
      mc.provideContext({ tools: tools });
    }
  } catch (e) {
    if (window.console) console.warn("WebMCP registration failed", e);
  }
})();
