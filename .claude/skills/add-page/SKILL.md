# Skill: Add a New Page

## When to Use

When adding a new route/page to the app (e.g., `/profile`, `/lesson/:id`, `/settings`).

## Steps

### 1. Create the page file

```
app/<route-name>/page.tsx
```

Start with `"use client"` if the page has interactivity (hooks, event handlers, animations).

```tsx
"use client";

export default function PageName() {
  return (
    <main>
      {/* content */}
    </main>
  );
}
```

### 2. Use design tokens

All colors come from CSS custom properties defined in `globals.css`:

```tsx
// ✅ Correct
<div style={{ color: "var(--ink)", background: "var(--paper)" }}>

// ❌ Avoid arbitrary values
<div className="text-[#0E0E0E] bg-[#F5F1EB]">
```

Available tokens: `--paper`, `--ink`, `--accent`, `--accent-light`, `--cream`, `--muted`, `--border`

### 3. Use fonts

```tsx
// Serif/display (Playfair Display)
<h1 style={{ fontFamily: "var(--font-serif)" }}>Título</h1>

// Sans (DM Sans — default body font)
<p>Texto normal</p>
```

### 4. Navigate between pages

```tsx
import { useRouter } from "next/navigation";

const router = useRouter();
router.push("/dashboard");
```

Or use `redirect()` from `"next/navigation"` in Server Components.

### 5. Read Zustand store (if needed)

```tsx
import { useOnboardingStore } from "@/store/onboarding";

const { studentName, step } = useOnboardingStore();
```

### 6. All text in pt-BR

User-facing strings must be in Portuguese (Brazil).

## Example

See `app/dashboard/page.tsx` for a full client page with Topbar, animated sections, and mock data.
