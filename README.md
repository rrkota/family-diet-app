# Family Diet — Weight Loss Together

A **South Indian style** weight-loss app for you and your family. Create a group, follow one diet plan, log daily meals (followed or not), calorie burn, water, and weekly weight. See your journey on a dashboard.

---

## Features

- **Register family members** — Name, age, current weight, goal weight, target weeks
- **Create a group** — One diet plan for the whole group (South Indian, US-friendly)
- **Today’s menu** — Full-day time-based schedule (e.g. 6:30 AM warm water, 7:30 AM idli + sambar, 9 AM black coffee, 12:30 PM lunch, 7 PM dinner, 9:30 PM sleep)
- **Followed / Not followed / Skip** — Mark each slot so you know if you’re sticking to the plan
- **Calorie burn** — Log exercise (manual entry)
- **Water** — Log glasses per day
- **Weekly weight** — Log weight; view **weight journey** with a chart and goal line
- **On track** — Simple “on track” vs “adjust” based on calories in, burn, and target
- **Beautiful UI** — Clean, mobile-friendly layout (Outfit font, Tailwind, green/sage theme)

Data is stored in **localStorage** (no backend). Perfect for personal/family use on one device.

---

## Tech stack

- **React 18** + **TypeScript**
- **Vite** — Build and dev server
- **React Router** — Navigation
- **Tailwind CSS** — Styling
- **Recharts** — Weight journey chart

---

## How to run

1. Install [Node.js](https://nodejs.org/) (LTS) if you don’t have it.
2. In a terminal:
   ```bash
   cd path/to/family-diet-app
   npm install
   npm run dev
   ```
3. Open the URL shown (e.g. `http://localhost:5173`) in your browser.

**Build for production:**
```bash
npm run build
npm run preview
```

---

## Diet plan and AI prompt

- The app ships with a **default South Indian full-day plan** (idli, dosa, sambar, rice, curd, etc.) with approximate calories.
- To generate a **custom plan** (e.g. for a specific calorie target or more variety), use the prompt in **`PROMPT-DIET-GENERATION.md`**: copy it into ChatGPT/Claude, fill in age/weight/goal/weeks, then copy the generated schedule into your app (or add it as a custom plan in code).

---

## Insights from top diet apps

See **`DIET-APP-INSIGHTS.md`** for a short list of features from apps like MyFitnessPal, Noom, Lose It!, WW, Lifesum, Healthifyme, etc., and how they map to this app.

---

## Project structure

```
family-diet-app/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── DIET-APP-INSIGHTS.md    # Feature ideas from famous apps
├── PROMPT-DIET-GENERATION.md   # AI prompt for South Indian diet
├── README.md
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── types.ts
    ├── context/
    │   └── AppContext.tsx   # State + localStorage
    ├── data/
    │   └── sampleDietPlan.ts  # Default South Indian menu
    ├── components/
    │   └── Layout.tsx
    └── pages/
        ├── Welcome.tsx        # Register members
        ├── CreateGroup.tsx    # Create group, pick members
        ├── GroupDashboard.tsx # Today menu, status, burn, weight log
        └── WeightJourney.tsx  # Weight chart per member
```

Enjoy your weight loss journey together.
