# One setting, one component

This is a standalone teaching example. Both fixtures are written examples. No client code or recorded model results are included.

[Brief](brief.txt) · [Component contract](rules.txt) · [Stylesheet and tokens](kit.css) · [Broken example](drift.html) · [Reference](reference.html)

The label owns the row. The input owns the state and keyboard behavior. The shared stylesheet owns the color, focus ring and spacing. The broken version draws its own control and hardcodes a color.

Run these from this directory with Node.js. The first exits with three failures. The second passes all three checks.

```sh
node check.mjs drift.html
node check.mjs reference.html
```

For a comparison, give Claude Code and Cursor separate clean folders containing only kit.css, rules.txt and brief.txt. Start a new conversation with each. Ask each to read the rules and complete the brief. Save the unchanged outputs as claude.html and cursor.html. Run the checker on each file. Record the model, tool version, date, first output, failures, retries and any manual edits separately. Review the markup before previewing it locally with kit.css. Confirm that Tab focuses the switch, Space toggles it and clicking the text toggles it too.

The checker tests this exact markup convention. It is not a general accessibility audit or HTML sanitizer.
