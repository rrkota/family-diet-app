import { useMemo } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts'
import { useApp } from '../context/AppContext'

export default function WeightJourney() {
  const { getCurrentGroup, getMember, getMemberWeights } = useApp()
  const group = getCurrentGroup()

  const chartDataByMember = useMemo(() => {
    if (!group) return []
    return group.memberIds.map((memberId) => {
      const member = getMember(memberId)
      const entries = getMemberWeights(memberId)
      const data = entries.map((e) => ({
        date: e.date,
        displayDate: new Date(e.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: '2-digit' }),
        weight: e.weightKg,
        goal: member?.goalWeightKg,
      }))
      return { memberId, member, data }
    }).filter((x): x is typeof x & { member: NonNullable<typeof x.member> } => x.member != null)
  }, [group, getMember, getMemberWeights])

  if (!group) {
    return (
      <div className="text-center py-12 text-sage-600">
        <p>No group yet. Create a group to see weight journey.</p>
      </div>
    )
  }

  const members = group.memberIds.map((id) => getMember(id)).filter(Boolean) as NonNullable<ReturnType<typeof getMember>>[]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-sage-800">Weight journey</h1>
        <p className="text-sage-600 mt-1">
          Track progress toward your goal weight. Log weight weekly (or daily) on the Today page.
        </p>
      </div>

      {chartDataByMember.map(({ memberId, member, data }) => {
        if (data.length === 0) {
          return (
            <section key={memberId} className="bg-white rounded-2xl shadow-sm border border-sage-200 p-6">
              <h2 className="font-semibold text-sage-800 mb-2">{member.name}</h2>
              <p className="text-sage-600 text-sm">No weight entries yet. Log weight on the Today page.</p>
            </section>
          )
        }

        return (
          <section
            key={memberId}
            className="bg-white rounded-2xl shadow-sm border border-sage-200 p-6"
          >
            <h2 className="font-semibold text-sage-800 mb-1">{member.name}</h2>
            <p className="text-sm text-sage-600 mb-4">
              Goal: {member.goalWeightKg} kg · Start: {member.currentWeightKg} kg
            </p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis
                    dataKey="displayDate"
                    tick={{ fontSize: 12 }}
                    stroke="#6b7280"
                  />
                  <YAxis
                    domain={['dataMin - 2', 'dataMax + 2']}
                    tick={{ fontSize: 12 }}
                    stroke="#6b7280"
                  />
                  <Tooltip
                    labelFormatter={(_, payload) => payload?.[0]?.payload?.displayDate}
                    formatter={(value: number) => [`${value} kg`, 'Weight']}
                  />
                  {member.goalWeightKg != null && (
                    <ReferenceLine
                      y={member.goalWeightKg}
                      stroke="#22c55e"
                      strokeDasharray="4 4"
                      label={{ value: 'Goal', position: 'right', fill: '#22c55e' }}
                    />
                  )}
                  <Line
                    type="monotone"
                    dataKey="weight"
                    stroke="#16a34a"
                    strokeWidth={2}
                    dot={{ fill: '#16a34a', r: 4 }}
                    name="Weight"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>
        )
      })}

      {members.length === 0 && (
        <p className="text-sage-600 text-center py-8">No members in this group.</p>
      )}
    </div>
  )
}
