# Report generators

Build the Word report and the slide deck that are published in `docs/downloads/`.

```bash
npm install docx pptxgenjs
node build_docx.js ../../docs/downloads/AI_FDE_Report.docx
APPLY_THEME=/path/to/apply_theme.js node build_pptx.js ../../docs/downloads/AI_FDE_Deck.pptx
soffice --headless --convert-to pdf --outdir ../../docs/downloads ../../docs/downloads/AI_FDE_Report.docx
```

The content is hand-curated from the site. Update both when the site changes.
