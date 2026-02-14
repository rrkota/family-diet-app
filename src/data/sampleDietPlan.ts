import type { DietSlot } from '../types'

export const defaultSouthIndianDietPlan: DietSlot[] = [
  { id: 's1', time: '6:30 AM', label: 'Wake up - Warm water with lemon', calories: 5, notes: 'Hydration' },
  { id: 's2', time: '7:30 AM', label: '2 Idli with sambar + coconut chutney', calories: 180, notes: 'Breakfast' },
  { id: 's3', time: '9:00 AM', label: 'Black coffee or green tea (no sugar)', calories: 2, notes: 'Mid-morning' },
  { id: 's4', time: '10:30 AM', label: '1 small fruit (apple / banana / papaya)', calories: 60, notes: 'Snack' },
  { id: 's5', time: '12:30 PM', label: '1 cup rice, sambar, vegetable curry, curd, salad', calories: 450, notes: 'Lunch' },
  { id: 's6', time: '4:00 PM', label: 'Buttermilk or green tea, 2-3 almonds', calories: 50, notes: 'Evening' },
  { id: 's7', time: '7:00 PM', label: '2 small dosa or 2 roti with vegetable curry', calories: 350, notes: 'Dinner' },
  { id: 's8', time: '8:30 PM', label: 'Turmeric milk (optional) or warm water', calories: 40, notes: 'Before bed' },
  { id: 's9', time: '9:30 PM', label: 'Sleep time (7-8 hours)', calories: 0, notes: 'Rest' },
]

export const defaultDailyCalorieTarget = 1500
