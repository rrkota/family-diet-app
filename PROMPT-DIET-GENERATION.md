# Prompt: Generate South Indian Weight-Loss Diet (US-Friendly)

Use this prompt with ChatGPT, Claude, or any AI to generate a **full-day South Indian style diet plan** for healthy weight loss that can be followed in the US (ingredients available in US grocery stores).

---

## Copy-paste prompt

```
You are an expert dietitian specializing in South Indian cuisine and weight loss.

Create a **one-day (24-hour) South Indian style diet plan** for healthy weight loss that can be followed in the United States. All ingredients must be easily available in US grocery stores (e.g. Walmart, Indian stores, Whole Foods).

**User context:**
- Current weight: [ENTER WEIGHT] kg
- Goal weight: [ENTER GOAL] kg
- Age: [ENTER AGE] years
- Target: lose weight in a healthy way over [ENTER WEEKS] weeks
- Preference: South Indian vegetarian meals; no beef/pork; minimal processed food.

**Requirements:**
1. Output a **time-based schedule** from wake-up to sleep, in 24-hour format (e.g. 7:00 AM, 12:30 PM, 9:00 PM).
2. Each slot must include:
   - Time
   - What to have (e.g. "2 idli with sambar", "1 small cup filter coffee", "warm water with lemon")
   - Approximate calories for that slot (optional but helpful)
3. Include:
   - Wake-up: warm water / lemon water / jeera water
   - Breakfast: South Indian (idli, dosa, upma, pongal, etc.) with chutney/sambar
   - Mid-morning: fruit or nuts or black coffee/tea
   - Lunch: rice or roti with sambar/rasam/curry, curd, vegetable
   - Evening: light snack (e.g. sundal, fruit, tea)
   - Dinner: lighter than lunch (e.g. dosa, roti + curry, soup)
   - Before bed: milk or turmeric milk or warm water if desired
   - Sleep time
4. Total daily calories should be appropriate for weight loss (e.g. 1200–1800 kcal depending on the user context above). Mention total estimated calories at the end.
5. Keep portions practical (e.g. "2 idli", "1 medium dosa", "1 cup rice").
6. Suggest US-friendly substitutes if needed (e.g. "store-bought idli/dosa batter" or "frozen idli").

Output in a **structured format** so it can be used in an app, for example:

TIME | ITEM | CALORIES (approx) | NOTES
7:00 AM | Warm water with lemon | 5 | Wake-up
8:00 AM | 2 idli with sambar, coconut chutney | 180 | Breakfast
...
9:00 PM | Sleep time | - | 7–8 hours

Then add 2–3 short tips for sticking to this plan in the US (meal prep, where to buy ingredients, etc.).
```

---

## How to use in your app

1. Replace the placeholders `[ENTER WEIGHT]`, `[ENTER GOAL]`, `[ENTER AGE]`, `[ENTER WEEKS]` with the family member’s or group’s data.
2. Run the prompt in ChatGPT/Claude and copy the table.
3. Either:
   - **Manual**: Type the schedule into your app’s “Edit daily plan” screen, or  
   - **Future**: Use an API (e.g. OpenAI) to call the model and parse the table into your app’s JSON format.

Your app can store one plan per group (or per person) and show it as “Today’s menu” with Followed / Not followed and calorie burn for “on track” and weight journey.
