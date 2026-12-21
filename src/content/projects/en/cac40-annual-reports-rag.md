---
title: "Question answering on CAC 40 annual reports"
summary: "A RAG system that answers questions in French about the 2025 annual reports of five CAC 40 companies, cites the page of every answer, refuses when the information is not there, and measures how often it is right."
status: done
order: 3
featured: true
problem: "A Universal Registration Document runs to several hundred pages (492 to 936 in this project), and an analyst often needs a single figure from it. A RAG system first retrieves the right passages, then asks a language model to answer from them only and to cite its sources. Building it is not the hard part: proving that its answers are reliable is. The project covers the 2025 reports of BNP Paribas, AXA, TotalEnergies, LVMH and Safran (3,209 pages) and includes, from the start, an evaluation set of 29 questions, 3 of them traps whose answer is not in the reports."
stack: ["Python", "PyMuPDF", "DuckDB", "BM25", "sentence-transformers", "Cross-encoder", "Claude API", "Pydantic", "Streamlit", "pytest", "GitHub Actions", "Docker"]
architecture:
  - step: "Ingestion"
    tool: "PDF → text page by page (PyMuPDF)"
  - step: "Chunking"
    tool: "14,104 chunks, headers and footers removed"
  - step: "Hybrid search"
    tool: "BM25 + embeddings in DuckDB, RRF fusion"
  - step: "Re-ranking"
    tool: "Local multilingual cross-encoder"
  - step: "Answer"
    tool: "Claude, structured output, cited pages"
  - step: "Evaluation"
    tool: "Correctness, citations, refusals, cost"
results:
  - value: "20 / 23"
    label: "correct answers on the figures, names and dates of the evaluation set (17 before re-ranking), and 3 / 3 on open questions"
  - value: "3 / 3"
    label: "correct refusals on trap questions: the model says the information is missing instead of inventing a figure"
  - value: "$0.02"
    label: "per question with Claude Opus 5.5; every answer is saved, so scores are recomputed without paying again"
links:
  code: "https://github.com/Yoannlcf/cac40-annual-reports-rag"
  demo: "https://cac40-rag-yoann.streamlit.app/"
  doc: "/docs/cac40-rag-documentation.pdf"
cover: "../../../assets/cac40-rag-demo.png"
coverAlt: "The demo (in French): a question about BNP Paribas, the answer saved during the evaluation and the cited pages."
---

### Project status

- **V1 done**: PDF ingestion, chunking, hybrid search, re-ranking, answers with citations, measured evaluation, Streamlit app, 52 tests in CI on every push, Docker image built by the CI.
- **Online demo** with no API key: it shows the answers saved during the evaluation and the scores question by question. Live questions run locally or in Docker.
- **Known limit**: the evaluation searches the report of the company in question, as the app does when you pick a company. Searching all five reports at once works, but I have not measured it yet.

### Technical choices

- **Two searches instead of one.** BM25 finds exact figures ("12 225"), embeddings find reformulations ("Who runs…" for "Chief Executive Officer"). RRF fusion combines them on ranks, without comparing scores of different scales: a right page is in the top 5 for 88% of the questions, against 81% for the best single method.
- **A light, local re-ranker.** A cross-encoder reads the 30 best chunks together with the question. The small MiniLM model does as well as the large BGE on this corpus, and runs 9 times faster.
- **Pages that cannot be invented.** The model returns a structured output (found or not, answer, chunk numbers); the code, not the model, turns those numbers into pages.
- **A demo with no secret.** Without the database, the app switches to demo mode by itself: no API key and no report text is published.

### What I learn

- **Measure what the model actually receives.** Page-level search said 88%, but the model had a right page in its 6 chunks for only 21 questions out of 26. A dedicated metric showed it, and re-ranking raised it to 24.
- **Check the evaluation set itself.** A correct answer was scored wrong because the same figure appears on several pages: expected pages were widened and checked before scoring answers.
- **Read the failures.** The 3 remaining errors all come from retrieval (wrong chunk, different words in the question and the report), not from the model, which invented no figure.
- **A cleaning rule can destroy data.** The first header filter erased table amounts that looked like page numbers: a test now checks it.
