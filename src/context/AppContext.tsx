import React, { createContext, useContext, useCallback, useMemo, useState, useEffect } from 'react'
import type { Member, Group, DayLog, WeightEntry, FollowStatus, DietSlot } from '../types'
import { defaultSouthIndianDietPlan, defaultDailyCalorieTarget } from '../data/sampleDietPlan'

const STORAGE_KEY = 'family-diet-app-v1'

interface AppState {
  members: Member[]
  groups: Group[]
  dayLogs: DayLog[]
  weightEntries: WeightEntry[]
  currentGroupId: string | null
  currentMemberId: string | null
}

const defaultState: AppState = {
  members: [],
  groups: [],
  dayLogs: [],
  weightEntries: [],
  currentGroupId: null,
  currentMemberId: null,
}

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as AppState
      return { ...defaultState, ...parsed }
    }
  } catch (_) {}
  return defaultState
}

function saveState(s: AppState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s))
  } catch (_) {}
}

type AppContextValue = AppState & {
  addMember: (m: Omit<Member, 'id' | 'createdAt'>) => void
  updateMember: (id: string, updates: Partial<Member>) => void
  createGroup: (name: string, memberIds: string[], dietPlan?: DietSlot[], dailyCalorieTarget?: number) => void
  setCurrentGroup: (id: string | null) => void
  setCurrentMember: (id: string | null) => void
  getTodayLog: (memberId: string) => DayLog
  setSlotStatus: (memberId: string, slotId: string, status: FollowStatus) => void
  setCalorieBurn: (memberId: string, burn: number) => void
  setWaterGlasses: (memberId: string, glasses: number) => void
  addWeightEntry: (memberId: string, weightKg: number, note?: string) => void
  getMemberWeights: (memberId: string) => WeightEntry[]
  getCurrentGroup: () => Group | null
  getMember: (id: string) => Member | undefined
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(loadState)

  useEffect(() => {
    saveState(state)
  }, [state])

  const today = useMemo(() => new Date().toISOString().slice(0, 10), [])

  const addMember = useCallback((m: Omit<Member, 'id' | 'createdAt'>) => {
    const member: Member = {
      ...m,
      id: 'm-' + Date.now(),
      createdAt: new Date().toISOString(),
    }
    setState((s) => ({ ...s, members: [...s.members, member] }))
  }, [])

  const updateMember = useCallback((id: string, updates: Partial<Member>) => {
    setState((s) => ({
      ...s,
      members: s.members.map((m) => (m.id === id ? { ...m, ...updates } : m)),
    }))
  }, [])

  const createGroup = useCallback(
    (
      name: string,
      memberIds: string[],
      dietPlan = defaultSouthIndianDietPlan,
      dailyCalorieTarget = defaultDailyCalorieTarget
    ) => {
      const group: Group = {
        id: 'g-' + Date.now(),
        name,
        memberIds,
        dietPlan: dietPlan.map((s) => ({ ...s })),
        dailyCalorieTarget,
        createdAt: new Date().toISOString(),
      }
      setState((s) => ({
        ...s,
        groups: [...s.groups, group],
        currentGroupId: group.id,
      }))
    },
    []
  )

  const setCurrentGroup = useCallback((id: string | null) => {
    setState((s) => ({ ...s, currentGroupId: id }))
  }, [])

  const setCurrentMember = useCallback((id: string | null) => {
    setState((s) => ({ ...s, currentMemberId: id }))
  }, [])

  const getTodayLog = useCallback(
    (memberId: string): DayLog => {
      const existing = state.dayLogs.find(
        (l) => l.date === today && l.memberId === memberId
      )
      if (existing) return existing
      return {
        date: today,
        memberId,
        slotStatus: {},
        calorieBurn: 0,
        waterGlasses: 0,
      }
    },
    [state.dayLogs, today]
  )

  const setSlotStatus = useCallback(
    (memberId: string, slotId: string, status: FollowStatus) => {
      setState((s) => {
        const existing = s.dayLogs.find(
          (l) => l.date === today && l.memberId === memberId
        )
        const slotStatus = existing
          ? { ...existing.slotStatus, [slotId]: status }
          : { [slotId]: status }
        const newLog: DayLog = {
          date: today,
          memberId,
          slotStatus,
          calorieBurn: existing?.calorieBurn ?? 0,
          waterGlasses: existing?.waterGlasses,
        }
        const others = s.dayLogs.filter(
          (l) => !(l.date === today && l.memberId === memberId)
        )
        return { ...s, dayLogs: [...others, newLog] }
      })
    },
    [today]
  )

  const setCalorieBurn = useCallback((memberId: string, burn: number) => {
    setState((s) => {
      const existing = s.dayLogs.find(
        (l) => l.date === today && l.memberId === memberId
      )
      const newLog: DayLog = {
        date: today,
        memberId,
        slotStatus: existing?.slotStatus ?? {},
        calorieBurn: burn,
        waterGlasses: existing?.waterGlasses,
      }
      const others = s.dayLogs.filter(
        (l) => !(l.date === today && l.memberId === memberId)
      )
      return { ...s, dayLogs: [...others, newLog] }
    })
  }, [today])

  const setWaterGlasses = useCallback((memberId: string, glasses: number) => {
    setState((s) => {
      const existing = s.dayLogs.find(
        (l) => l.date === today && l.memberId === memberId
      )
      const newLog: DayLog = {
        date: today,
        memberId,
        slotStatus: existing?.slotStatus ?? {},
        calorieBurn: existing?.calorieBurn ?? 0,
        waterGlasses: glasses,
      }
      const others = s.dayLogs.filter(
        (l) => !(l.date === today && l.memberId === memberId)
      )
      return { ...s, dayLogs: [...others, newLog] }
    })
  }, [today])

  const addWeightEntry = useCallback(
    (memberId: string, weightKg: number, note?: string) => {
      const entry: WeightEntry = {
        date: today,
        memberId,
        weightKg,
        note,
      }
      setState((s) => {
        const filtered = s.weightEntries.filter(
          (e) => !(e.date === today && e.memberId === memberId)
        )
        return { ...s, weightEntries: [...filtered, entry] }
      })
    },
    [today]
  )

  const getMemberWeights = useCallback(
    (memberId: string) => {
      return state.weightEntries
        .filter((e) => e.memberId === memberId)
        .sort((a, b) => a.date.localeCompare(b.date))
    },
    [state.weightEntries]
  )

  const getCurrentGroup = useCallback(() => {
    if (!state.currentGroupId) return null
    return state.groups.find((g) => g.id === state.currentGroupId) ?? null
  }, [state.currentGroupId, state.groups])

  const getMember = useCallback(
    (id: string) => state.members.find((m) => m.id === id),
    [state.members]
  )

  const value = useMemo<AppContextValue>(
    () => ({
      ...state,
      addMember,
      updateMember,
      createGroup,
      setCurrentGroup,
      setCurrentMember,
      getTodayLog,
      setSlotStatus,
      setCalorieBurn,
      setWaterGlasses,
      addWeightEntry,
      getMemberWeights,
      getCurrentGroup,
      getMember,
    }),
    [
      state,
      addMember,
      updateMember,
      createGroup,
      setCurrentGroup,
      setCurrentMember,
      getTodayLog,
      setSlotStatus,
      setCalorieBurn,
      setWaterGlasses,
      addWeightEntry,
      getMemberWeights,
      getCurrentGroup,
      getMember,
    ]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
