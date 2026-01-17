# Design System - Ontology Module

## Color System

### Semantic Colors (ALWAYS USE)

```css
/* Base */
--background, --foreground
--card, --card-foreground
--muted, --muted-foreground

/* Interactive */
--primary, --primary-foreground
--secondary, --secondary-foreground
--accent, --accent-foreground

/* Status */
--destructive (errors)
--success, --success-foreground (success states)
--warning, --warning-foreground (warnings)
--info, --info-foreground (informational)

/* Border & Input */
--border, --input, --ring
```

### Usage in Tailwind

```tsx
// ✅ Correct
<div className="bg-success text-success-foreground">Success</div>
<div className="bg-warning text-warning-foreground">Warning</div>
<div className="hover:bg-muted">Hover effect</div>

// ❌ Wrong - NEVER use these
<div className="bg-emerald-600">...</div>
<div className="bg-blue-50">...</div>
<div className="hover:bg-slate-50">...</div>
```

## Typography Scale

### Font Sizes

```css
text-2xs     /* 0.6875rem (11px) - Use for minimal labels */
text-xs      /* 0.625rem (10px) - Use for badges, timestamps */
text-sm      /* 0.875rem - Body small */
text-base    /* 1rem - Body default */
text-lg      /* 1.125rem - Subheadings */
text-xl      /* 1.25rem - Section titles */
text-2xl     /* 1.5rem - Page titles */
```

### Usage

```tsx
// ✅ Correct
<h1 className="text-2xl font-semibold">Page Title</h1>
<p className="text-xs">Badge text</p>

// ❌ Wrong - NEVER use arbitrary values
<span className="text-[10px]">...</span>
<span className="text-[11px]">...</span>
```

## Spacing System

### Standard Spacing

```css
gap-2        /* Default gap between elements */
gap-4        /* Larger gap for sections */
gap-6        /* Major section spacing */

p-4          /* Card content padding */
px-6 py-4    /* Page container padding */
pb-3         /* Card header bottom padding */
```

### Card Layout Standard

```tsx
// ✅ Correct Card Structure
<Card>
  <CardHeader className='border-b pb-3'>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent className='p-4'>Content</CardContent>
</Card>
```

## Icon Sizes

### Size Classes

```tsx
// Use w-{size} h-{size} with standard values
h-3 w-3      // Extra small (for inline badges)
h-4 w-4      // Small (default for most icons)
h-5 w-5      // Medium (for section headers)
h-6 w-6      // Large (for page headers)

// ❌ Wrong
<Icon className="h-[14px] w-[14px]" />
```

## Component Height Standards

### Fixed Heights (Use sparingly)

```tsx
// For tables/lists with scrolling
<div className="h-96">      /* 24rem (384px) - Small tables */
<div className="h-[32rem]"> /* 512px - Medium tables */

// ❌ Avoid arbitrary values
<div className="h-[600px]">   /* Use h-96 or h-[32rem] instead */
<div className="h-[800px]">   /* Use min-h-screen or flex-1 */
```

## Width Standards

### Container Widths

```tsx
// ✅ Use standard Tailwind widths
w-full       /* Full width */
w-1/3        /* One third */
w-80         /* 20rem (320px) */
w-96         /* 24rem (384px) */
max-w-xs     /* Max 20rem */
max-w-sm     /* Max 24rem */
max-w-md     /* Max 28rem */

// ❌ Avoid arbitrary widths
w-[480px]
w-[400px]
max-w-[200px]
```

## Grid Systems

### Standard Grid Patterns

```tsx
// ✅ Correct
<div className="grid grid-cols-3 gap-4">

// ❌ Wrong - Avoid arbitrary grid definitions
<div className="grid grid-cols-[1fr,300px]">
<div className="grid grid-cols-[120px_auto_1fr]">
```

## Border Radius

### Standard Values

```css
rounded-sm   /* Small radius (badges) */
rounded-md   /* Default radius (buttons, inputs) */
rounded-lg   /* Large radius (cards) */
rounded-full /* Circular (avatars, dots) */
```

## Empty States

### Standard Empty State

```tsx
<div className='flex flex-col items-center justify-center p-8 text-center'>
  <Icon className='text-muted-foreground mb-4 h-12 w-12' />
  <p className='text-muted-foreground text-sm'>No items found</p>
</div>
```

## Hover States

### Standard Hover Effects

```tsx
// ✅ Correct
hover: bg - muted;
hover: text - foreground;
hover: bg - accent;

// ❌ Wrong
hover: bg - slate - 50;
hover: bg - blue - 600;
```

## FORBIDDEN Patterns

### ❌ NEVER Use:

1. Hex colors: `#10b981`, `#3b82f6`
2. Palette classes: `bg-blue-*`, `text-emerald-*`, `border-slate-*`
3. Arbitrary values: `w-[480px]`, `h-[600px]`, `text-[10px]`
4. Direct color names: `bg-blue-600`, `text-gray-500`

### ✅ ALWAYS Use:

1. CSS variables: `bg-success`, `text-muted-foreground`
2. Standard spacing: `gap-2`, `p-4`, `px-6`
3. Standard sizes: `text-xs`, `h-96`, `w-full`
4. Semantic colors: `bg-primary`, `text-destructive`
