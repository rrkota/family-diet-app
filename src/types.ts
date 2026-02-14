export interface Member {
  id: string
  name: string
  age: number
  currentWeightKg: number
  goalWeightKg: number
  targetWeeks: number
  createdAt: string
}

export interface DietSlot {
  id: string
  time: string // "7:00 AM"
  label: string // "Wake up - Warm water"
  calories?: number
  notes?: string
}

export interface Group {
  id: string
  name: string
  memberIds: string[]
  dietPlan: DietSlot[]
  dailyCalorieTarget: number
  createdAt: string
}

export type FollowStatus = 'followed' | 'not-followed' | 'skipped'

export interface DayLog {
  date: string // YYYY-MM-DD
  memberId: string
  slotStatus: Record<string, FollowStatus> // slotId -> status
  calorieBurn: number
  waterGlasses?: number
  notes?: string
}

export interface WeightEntry {
  date: string
  memberId: string
  weightKg: number
  note?: string
}
