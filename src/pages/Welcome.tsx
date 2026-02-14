import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Welcome() {
  const { members, addMember, groups } = useApp()
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [currentWeight, setCurrentWeight] = useState('')
  const [goalWeight, setGoalWeight] = useState('')
  const [targetWeeks, setTargetWeeks] = useState('12')

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    const ageNum = parseInt(age, 10)
    const cw = parseFloat(currentWeight)
    const gw = parseFloat(goalWeight)
    const weeks = parseInt(targetWeeks, 10)
    if (!name.trim() || isNaN(ageNum) || isNaN(cw) || isNaN(gw) || isNaN(weeks)) return
    addMember({
      name: name.trim(),
      age: ageNum,
      currentWeightKg: cw,
      goalWeightKg: gw,
      targetWeeks: weeks,
    })
    setName('')
    setAge('')
    setCurrentWeight('')
    setGoalWeight('')
    setTargetWeeks('12')
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-sage-800">
          Weight loss, together
        </h1>
        <p className="text-sage-600 mt-1">
          Register family members and create a group to follow one South Indian diet plan.
        </p>
      </div>

      <section className="bg-white rounded-2xl shadow-sm border border-sage-200 p-6">
        <h2 className="text-lg font-semibold text-sage-800 mb-4">
          Add a family member
        </h2>
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-sage-700 mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ravi"
              className="w-full px-4 py-2.5 rounded-xl border border-sage-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-sage-700 mb-1">Age</label>
              <input
                type="number"
                min="1"
                max="120"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-sage-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-sage-700 mb-1">Target weeks</label>
              <input
                type="number"
                min="1"
                value={targetWeeks}
                onChange={(e) => setTargetWeeks(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-sage-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-sage-700 mb-1">Current weight (kg)</label>
              <input
                type="number"
                step="0.1"
                min="20"
                value={currentWeight}
                onChange={(e) => setCurrentWeight(e.target.value)}
                placeholder="e.g. 82"
                className="w-full px-4 py-2.5 rounded-xl border border-sage-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-sage-700 mb-1">Goal weight (kg)</label>
              <input
                type="number"
                step="0.1"
                min="20"
                value={goalWeight}
                onChange={(e) => setGoalWeight(e.target.value)}
                placeholder="e.g. 72"
                className="w-full px-4 py-2.5 rounded-xl border border-sage-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl font-semibold text-white bg-brand-600 hover:bg-brand-700 focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
          >
            Add member
          </button>
        </form>
      </section>

      {members.length > 0 && (
        <section className="bg-white rounded-2xl shadow-sm border border-sage-200 p-6">
          <h2 className="text-lg font-semibold text-sage-800 mb-3">Family members</h2>
          <ul className="space-y-2">
            {members.map((m) => (
              <li
                key={m.id}
                className="flex justify-between items-center py-2 border-b border-sage-100 last:border-0"
              >
                <span className="font-medium text-sage-800">{m.name}</span>
                <span className="text-sm text-sage-600">
                  {m.currentWeightKg} → {m.goalWeightKg} kg in {m.targetWeeks} weeks
                </span>
              </li>
            ))}
          </ul>
          <Link
            to="/create-group"
            className="mt-4 block w-full py-3 rounded-xl font-semibold text-center text-white bg-brand-600 hover:bg-brand-700 focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
          >
            Create group & set diet plan
          </Link>
        </section>
      )}

      {groups.length > 0 && (
        <div className="text-center">
          <Link
            to="/group"
            className="inline-block py-2.5 px-5 rounded-xl font-medium text-brand-600 bg-brand-50 hover:bg-brand-100"
          >
            Open my group →
          </Link>
        </div>
      )}
    </div>
  )
}
