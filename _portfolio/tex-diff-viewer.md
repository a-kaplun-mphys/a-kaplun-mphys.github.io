---
title: "TeX Diff Viewer"
excerpt: "A desktop app that compares two versions of a LaTeX document side by side, highlighting changed lines and words and showing which section each change is in. Useful when revising papers, theses and reports.<br/>[Download the latest release](https://github.com/a-kaplun-mphys/Latex-difference-viewer/releases/latest) · [Source on GitHub](https://github.com/a-kaplun-mphys/Latex-difference-viewer)"
collection: portfolio
header:
  teaser: tex-diff-viewer.png
date: 2026-12-17
---

**TeX Diff Viewer** compares two versions of a LaTeX document side by side. It shows the changed lines, the exact words that changed within them, and the section each change belongs to. It is aimed at researchers revising papers, theses and reports.

[<i class="fas fa-download"></i> Latest release](https://github.com/a-kaplun-mphys/Latex-difference-viewer/releases/latest){: .btn .btn--primary}
[<i class="fab fa-github"></i> Source code on GitHub](https://github.com/a-kaplun-mphys/Latex-difference-viewer){: .btn .btn--inverse}

[![TeX Diff Viewer comparing two versions of a LaTeX file: list of changes on the left, old and new text side by side with changed words highlighted, and the selected change shown below](/images/tex-diff-viewer.png)](/images/tex-diff-viewer.png)

Features
------
* Side-by-side view with line numbers and synchronized scrolling
* Highlighting of added, deleted and modified lines, plus word-level changes inside modified lines; LaTeX-aware, so commands such as `\section` are treated as single units
* A list of all changes with line numbers and the enclosing section titles; jump between them with F7 / Shift+F7
* A detail pane with the old and new text of the selected change
* Options to ignore whitespace, ignore `%` comments, or show only the changes with some context
* Export of the comparison to a standalone HTML report
* Optional PDF output through latexdiff (deleted text in red, new text in blue)

Getting it
------
* **Windows:** download the single-file executable from the [latest release](https://github.com/a-kaplun-mphys/Latex-difference-viewer/releases/latest). You can also drag two `.tex` files onto it.
* **With pip** (any platform): `pip install git+https://github.com/a-kaplun-mphys/Latex-difference-viewer.git`, then run `tex-diff-viewer old.tex new.tex`.
* **From source:** clone the repository and run `python main.py`. Example documents are in `examples/`.

It is written in Python with a Tkinter interface and uses only the standard library, so it runs on Windows, macOS and Linux (Python 3.10 or newer). The latexdiff PDF feature additionally needs latexdiff and pdflatex.

Released under the MIT License.
