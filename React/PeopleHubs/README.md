## 🎨 PeopleHubs – Complete Color System

PeopleHubs uses a modern Dark Navy + Black + Lime Green color palette to create a professional admin dashboard experience.

### 1. Brand Colors

| Color Name | HEX Code | Tailwind Class | Usage |
|---|---|---|---|
| Brand | `#111827` | `bg-brand` | Brand elements |
| Accent Lime | `#d9f24a` | `bg-accent` | Primary buttons, active menu, highlights |

### 2. Background Colors

| Color Name | HEX Code | Tailwind Class | Usage |
|---|---|---|---|
| Main Background | `#0b1120` | `bg-background` | Main application background |
| Sidebar Background | `#080e1a` | `bg-sidebar` | Sidebar background |
| Surface | `#111827` | `bg-surface` | Cards, panels and containers |
| Elevated Surface | `#172033` | `bg-elevated` | Inner cards, dropdowns and modals |
| Hover Surface | `#202c42` | `bg-hover` | Hover backgrounds |

### 3. Text Colors

| Color Name | HEX Code | Tailwind Class | Usage |
|---|---|---|---|
| Primary Text | `#f8fafc` | `text-foreground` | Headings and important text |
| Muted Text | `#94a3b8` | `text-muted` | Secondary descriptions |
| Soft Text | `#cbd5e1` | `text-soft` | Navigation and normal content |

### 4. Border Colors

| Color Name | HEX Code | Tailwind Class | Usage |
|---|---|---|---|
| Default Border | `#263449` | `border-border` | Cards, inputs, dividers |

### 5. Sidebar Colors

| Color Name | HEX Code | Tailwind Class | Usage |
|---|---|---|---|
| Sidebar | `#080e1a` | `bg-sidebar` | Sidebar main background |
| Sidebar Hover | `#1c293b` | `bg-sidebar-hover` | Navigation hover |
| Active Menu | `#d9f24a` | `bg-accent` | Selected navigation item |

### 6. Status Colors

| Color Name | HEX Code | Tailwind Class | Usage |
|---|---|---|---|
| Success Green | `#22c55e` | `text-success` | Success messages and online status |
| Danger Red | `#ef4444` | `text-danger` | Errors and delete actions |
| Warning Orange | `#f59e0b` | `text-warning` | Warnings and pending status |
| Info Blue | `#3b82f6` | `text-info` | Information and notifications |

### 7. Chart Colors

| Color Name | HEX Code | Tailwind Class | Usage |
|---|---|---|---|
| Chart Lime | `#d9f24a` | `bg-chart-1` | Primary chart data |
| Chart Indigo | `#818cf8` | `bg-chart-2` | Secondary chart data |
| Chart Sky Blue | `#38bdf8` | `bg-chart-3` | Additional data |
| Chart Pink | `#f472b6` | `bg-chart-4` | Gender and comparison data |
| Chart Purple | `#a78bfa` | `bg-chart-5` | Additional statistics |

### 8. Layout & Design Tokens

| Token | Value | Usage |
|---|---|---|
| Sidebar Width | `260px` | Sidebar width |
| Header Height | `76px` | Header height |
| Content Max Width | `1600px` | Maximum content width |
| Page Padding | `32px` | Page spacing |
| Card Padding | `24px` | Card internal spacing |
| Card Radius | `14px` | Card corners |
| Button Radius | `9px` | Button corners |
| Input Radius | `9px` | Input corners |
| Transition | `0.25s ease` | Smooth UI transitions |
| Card Shadow | `0 4px 20px rgba(0,0,0,0.25)` | Card elevation |

### 9. Where to Use Colors

| Component | Background | Text |
|---|---|---|
| Main App | `bg-background` | `text-foreground` |
| Sidebar | `bg-sidebar` | `text-soft` |
| Header | `bg-surface` | `text-foreground` |
| Dashboard Cards | `bg-surface` | `text-foreground` |
| Inner Cards | `bg-elevated` | `text-soft` |
| Active Navigation | `bg-accent` | `text-background` |
| Normal Navigation | Transparent | `text-soft` |
| Navigation Hover | `bg-sidebar-hover` | `text-foreground` |
| Primary Button | `bg-accent` | `text-background` |
| Input Fields | `bg-elevated` | `text-foreground` |
| Table | `bg-surface` | `text-foreground` |
| Modal | `bg-elevated` | `text-foreground` |

### 10. Example Usage in React

```jsx
<div className="min-h-screen bg-background text-foreground">

  <aside className="bg-sidebar border-r border-border">
    <a className="bg-accent text-background rounded-button">
      Dashboard
    </a>
  </aside>

  <div className="bg-surface rounded-card border border-border p-6">
    <h2 className="text-foreground text-xl font-bold">
      Total Users
    </h2>

    <p className="text-accent text-3xl font-bold">
      5,000
    </p>

    <p className="text-muted">
      Total registered users
    </p>

    <button className="bg-accent text-background rounded-button">
      View Users
    </button>
  </div>

</div>
```

### 11. Design Rules

- Use `bg-background` for the main application background.
- Use `bg-surface` for cards and main containers.
- Use `bg-elevated` for nested components.
- Use `bg-accent` only for important actions and active states.
- Use `text-foreground` for headings.
- Use `text-muted` for secondary descriptions.
- Use `border-border` for subtle separation.
- Keep the dark theme consistent across all pages.

---

**PeopleHubs Color Identity:** Dark Navy + Black + Lime Green.

**Design Style:** Modern, Minimal, Professional and Dashboard Focused.