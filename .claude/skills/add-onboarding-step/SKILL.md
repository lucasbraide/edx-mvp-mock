# Skill: Add an Onboarding Step

## When to Use

When adding a new step to the multi-step onboarding flow (`app/onboarding/page.tsx`).

## How the Flow Works

The onboarding is a single page component that renders different "screens" based on `step` from `useOnboardingStore`. Steps are 0-indexed; `nextStep()` and `prevStep()` navigate between them.

```tsx
const { step, nextStep, prevStep, setField } = useOnboardingStore();

// Render based on step
if (step === 0) return <WelcomeStep />;
if (step === 1) return <ParentStep />;
// ...
```

Transitions use `<AnimatePresence>` + `<motion.div>` from Framer Motion.

## Steps

### 1. Add state fields (if needed)

In `store/onboarding.ts`, add new fields to `OnboardingStore`:

```ts
interface OnboardingStore {
  // ... existing fields
  myNewField: string;
}

// In create():
myNewField: "",
```

### 2. Create the step component

In `app/onboarding/page.tsx`, define the component:

```tsx
function MyNewStep() {
  const { myNewField, setField, nextStep, prevStep } = useOnboardingStore();

  return (
    <motion.div
      key="my-new-step"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      {/* step content */}
      <button onClick={nextStep}>Continuar</button>
      <button onClick={prevStep}>Voltar</button>
    </motion.div>
  );
}
```

### 3. Register the step

Add a new `if (step === N)` branch in the main `OnboardingPage` component, wrapped in `<AnimatePresence>`.

### 4. Update step count

If you have a progress indicator, update the total step count.

## Design Patterns in This Flow

- Cards use `background: "var(--cream)"`, `border: "1px solid var(--border)"`
- Active/selected states use `background: "var(--accent)"` with white text
- Back buttons are subtle; Continue buttons are full-width with `--accent` background
- All labels and copy in pt-BR
