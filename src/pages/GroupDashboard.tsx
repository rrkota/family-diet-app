import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import type { FollowStatus } from '../types'

const statusLabels: Record<FollowStatus, string> = {
  followed: 'Done',
  'not-followed': 'Missed',
  skipped: 'Skip',
}

export default function GroupDashboard() {
  const {
    getCurrentGroup,
    getMember,
    getTodayLog,
    setSlotStatus,
    setCalorieBurn,
    setWaterGlasses,
    addWeightEntry,
    currentMemberId,
    setCurrentMember,
  } = useApp()

  const group = getCurrentGroup()
  const [calorieBurnInput, setCalorieBurnInput] = useState('')
  const [waterInput, setWaterInput] = useState('')
  const [weightInput, setWeightInput] = useState('')

  if (!group) {
    return (
      <div className="text-center py-12 text-sage-600">
        <p>No group yet. Add members and create a group from the home page.</p>
      </div>
    )
  }

  const members = group.memberIds.map((id) => getMember(id)).filter(Boolean) as NonNullable<ReturnType<typeof getMember>>[]
  const activeMemberId = currentMemberId && group.memberIds.includes(currentMemberId) ? currentMemberId : group.memberIds[0]
  const activeMember = getMember(activeMemberId!)
  const todayLog = activeMember ? getTodayLog(activeMemberId!) : null

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })

  const totalPlanCalories = group.dietPlan.reduce((s, slot) => s + (slot.calories ?? 0), 0)
  const consumedFromSlots = todayLog
    ? group.dietPlan.reduce((s, slot) => {
        const st = todayLog.slotStatus[slot.id]
        return st === 'followed' ? s + (slot.calories ?? 0) : s
      }, 0)
    : 0
  const burn = todayLog?.calorieBurn ?? 0
  const netCal = consumedFromSlots - burn
  const target = group.dailyCalorieTarget
  const onTrack = netCal <= target + 100 && netCal >= target - 200

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-sage-800">{group.name}</h1>
        <p className="text-sage-600 text-sm mt-0.5">{today}</p>
      </div>

      {members.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {members.map((m) => (
            <button
              key={m.id}
              onClick={() => setCurrentMember(m.id)}
              className={`shrink-0 px-4 py-2 rounded-xl font-medium text-sm ${
                m.id === activeMemberId
                  ? 'bg-brand-600 text-white'
                  : 'bg-sage-100 text-sage-700 hover:bg-sage-200'
              }`}
            >
              {m.name}
            </button>
          ))}
        </div>
      )}

      {/* On track card */}
      <div
        className={`rounded-2xl border-2 p-4 ${
          onTrack ? 'bg-brand-50 border-brand-200' : 'bg-amber-50 border-amber-200'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-semibold text-sage-800">
            {onTrack ? "You're on track today" : 'Adjust to stay on track'}
          </span>
          <span className="text-sm text-sage-600">
            {consumedFromSlots} in / {burn} burn → net {netCal} (target ~{target})
          </span>
        </div>
      </div>

      {/* Today's menu */}
      <section className="bg-white rounded-2xl shadow-sm border border-sage-200 overflow-hidden">
        <h2 className="px-4 py-3 font-semibold text-sage-800 border-b border-sage-100">
          Today's menu — South Indian plan
        </h2>
        <ul className="divide-y divide-sage-100">
          {group.dietPlan.map((slot) => {
            const status = todayLog?.slotStatus[slot.id]
            return (
              <li key={slot.id} className="px-4 py-3 flex flex-wrap items-center gap-3">
                <span className="font-mono text-sm font-medium text-sage-600 w-20 shrink-0">
                  {slot.time}
                </span>
                <span className="flex-1 min-w-0 text-sage-800">{slot.label}</span>
                {slot.calories != null && slot.calories > 0 && (
                  <span className="text-xs text-sage-500">{slot.calories} kcal</span>
                )}
                <div className="flex gap-1 shrink-0">
                  {(['followed', 'not-followed', 'skipped'] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => activeMember && setSlotStatus(activeMember.id, slot.id, s)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                        status === s
                          ? s === 'followed'
                            ? 'bg-brand-600 text-white'
                            : s === 'not-followed'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-sage-200 text-sage-700'
                          : 'bg-sage-100 text-sage-600 hover:bg-sage-200'
                      }`}
                    >
                      {statusLabels[s]}
                    </button>
                  ))}
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      {/* Calorie burn & water */}
      <section className="bg-white rounded-2xl shadow-sm border border-sage-200 p-4 space-y-4">
        <h2 className="font-semibold text-sage-800">Log for today</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-sage-700 mb-1">Calorie burn (e.g. exercise)</label>
            <div className="flex gap-2">
              <input
                type="number"
                min="0"
                value={calorieBurnInput}
                onChange={(e) => setCalorieBurnInput(e.target.value)}
                onBlur={() => {
                  const v = parseInt(calorieBurnInput, 10)
                  if (activeMember && !isNaN(v) && v >= 0) setCalorieBurn(activeMember.id, v)
                }}
                placeholder="0"
                className="w-full px-3 py-2 rounded-xl border border-sage-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  const v = parseInt(calorieBurnInput, 10)
                  if (activeMember && !isNaN(v) && v >= 0) {
                    setCalorieBurn(activeMember.id, v)
                    setCalorieBurnInput('')
                  }
                }}
                className="shrink-0 px-3 py-2 rounded-xl font-medium text-white bg-brand-600 hover:bg-brand-700"
              >
                Save
              </button>
            </div>
            {todayLog != null && todayLog.calorieBurn > 0 && (
              <p className="text-sm text-sage-600 mt-1">Logged: {todayLog.calorieBurn} kcal burn</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-sage-700 mb-1">Water (glasses)</label>
            <div className="flex gap-2">
              <input
                type="number"
                min="0"
                max="20"
                value={waterInput}
                onChange={(e) => setWaterInput(e.target.value)}
                onBlur={() => {
                  const v = parseInt(waterInput, 10)
                  if (activeMember && !isNaN(v) && v >= 0) setWaterGlasses(activeMember.id, v)
                }}
                placeholder="0"
                className="w-full px-3 py-2 rounded-xl border border-sage-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  const v = parseInt(waterInput, 10)
                  if (activeMember && !isNaN(v) && v >= 0) {
                    setWaterGlasses(activeMember.id, v)
                    setWaterInput('')
                  }
                }}
                className="shrink-0 px-3 py-2 rounded-xl font-medium text-white bg-brand-600 hover:bg-brand-700"
              >
                Save
              </button>
            </div>
            {todayLog != null && todayLog.waterGlasses != null && todayLog.waterGlasses > 0 && (
              <p className="text-sm text-sage-600 mt-1">Logged: {todayLog.waterGlasses} glasses</p>
            )}
          </div>
        </div>
      </section>

      {/* Weekly weight */}
      <section className="bg-white rounded-2xl shadow-sm border border-sage-200 p-4">
        <h2 className="font-semibold text-sage-800 mb-3">Weekly weight (optional today)</h2>
        <div className="flex gap-2">
          <input
            type="number"
            step="0.1"
            min="20"
            value={weightInput}
            onChange={(e) => setWeightInput(e.target.value)}
            placeholder="Weight in kg"
            className="flex-1 px-3 py-2 rounded-xl border border-sage-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
          />
          <button
            type="button"
            onClick={() => {
              const v = parseFloat(weightInput)
              if (activeMember && !isNaN(v) && v > 0) {
                addWeightEntry(activeMember.id, v)
                setWeightInput('')
              }
            }}
            className="px-4 py-2 rounded-xl font-medium text-white bg-brand-600 hover:bg-brand-700"
          >
            Log
          </button>
        </div>
        <p className="text-sm text-sage-600 mt-2">
          View your full weight journey on the <Link to="/journey" className="text-brand-600 font-medium underline">Journey</Link> page.
        </p>
      </section>
    </div>
  )
}
