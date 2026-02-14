import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function CreateGroup() {
  const navigate = useNavigate()
  const { members, createGroup } = useApp()
  const [groupName, setGroupName] = useState('')
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set(members.map((m) => m.id)))

  const toggle = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!groupName.trim() || selectedIds.size === 0) return
    createGroup(groupName.trim(), Array.from(selectedIds))
    navigate('/group')
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-sage-800">Create your group</h1>
        <p className="text-sage-600 mt-1">
          Everyone in the group will follow the same South Indian diet plan.
        </p>
      </div>

      <form onSubmit={handleCreate} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-sage-700 mb-2">Group name</label>
          <input
            type="text"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            placeholder="e.g. Kota family"
            className="w-full px-4 py-2.5 rounded-xl border border-sage-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-sage-700 mb-2">Who is in this group?</label>
          <div className="space-y-2">
            {members.map((m) => (
              <label
                key={m.id}
                className="flex items-center gap-3 p-3 rounded-xl border border-sage-200 hover:bg-sage-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedIds.has(m.id)}
                  onChange={() => toggle(m.id)}
                  className="rounded border-sage-300 text-brand-600 focus:ring-brand-500"
                />
                <span className="font-medium text-sage-800">{m.name}</span>
                <span className="text-sm text-sage-600">
                  {m.currentWeightKg} → {m.goalWeightKg} kg
                </span>
              </label>
            ))}
          </div>
        </div>

        <p className="text-sm text-sage-600">
          We'll use a default South Indian weight-loss menu (idli, dosa, sambar, etc.) suitable for the US. You can customize it later or use the prompt in <code className="bg-sage-100 px-1 rounded">PROMPT-DIET-GENERATION.md</code> to generate a custom plan with AI.
        </p>

        <button
          type="submit"
          disabled={!groupName.trim() || selectedIds.size === 0}
          className="w-full py-3 rounded-xl font-semibold text-white bg-brand-600 hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
        >
          Create group & start diet
        </button>
      </form>
    </div>
  )
}
