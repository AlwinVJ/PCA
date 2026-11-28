## Project rules

- Course outline (modules, topics, projects) lives only in src/lib/curriculum.ts; sidebar, module pages and prev/next all derive from it so new content needs no nav edits.
- Lessons render through src/components/site/LessonTemplate.tsx at /learn/$module/$topic; projects at /projects/$slug. Keep one template so pages stay consistent.
- Equations use KaTeX (server-rendered via renderToString) inside `.math-wrap`, which wraps instead of scrolling; code uses prism-react-renderer with whitespace-pre-wrap — no horizontal scroll anywhere.
- Palette is exposed as tokens (deep, primary, highlight, interactive, pale) in src/styles.css; components use only these.
