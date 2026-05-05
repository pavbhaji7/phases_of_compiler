# Design System: Compiler Explorer
**Project ID:** local-compiler-ui

## 1. Visual Theme & Atmosphere
Clean, Minimalist, Light, and Academic. The interface avoids any playful or distracting elements, focusing entirely on a direct mapping of the backend's compilation pipeline. It feels snappy and strictly professional. No pinkish or purple colors.

## 2. Color Palette & Roles
* **Base Background:** #FFFFFF (Pure White) - Main application background.
* **Surface Background:** #F8FAFC (Slate 50) - Output panels and code editor backgrounds.
* **Borders & Dividers:** #E2E8F0 (Slate 200) - For clear separation of panes.
* **Primary Text:** #0F172A (Slate 900) - Standard readability.
* **Secondary Text:** #64748B (Slate 500) - Subtitles and meta information.
* **Primary Action:** #0284C7 (Sky 600) - Used strictly for the 'Compile' button.
* **Error State:** #DC2626 (Red 600) - Syntax/Semantic errors.
* **Success/Language Label:** #059669 (Emerald 600) - Positive status indicators.

## 3. Typography Rules
* **UI Text:** 'Inter', system-ui, sans-serif. Standard weight (400) for body, semi-bold (600) for headings.
* **Code Text:** 'JetBrains Mono', 'Fira Code', monospace. Crucial for token, AST, and TAC alignment.

## 4. Component Stylings
* **Buttons:** Sharp corners (rounded-sm or 2px), solid fill for primary action, flat hover states without heavy shadows.
* **Containers:** Minimal padding, sharp or slightly rounded corners (4px max), a very subtle 1px border. No heavy drop shadows.
* **Tabs/Nav:** Simple underline styling to indicate active pipeline stages, text changes from Slate 500 to Slate 900.

## 5. Layout Principles
* **Structure:** A responsive two-column grid. Code Input on the left, compilation results on the right.
* **Mapping:** Elements must map 1:1 to backend output: Language, Tokens, AST, Errors/Warnings, TAC, Optimized TAC, Assembly.
* **Whitespace:** Compact but breathable. Use 16px (1rem) spacing for logical separation.
