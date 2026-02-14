import { Routes, Route, Navigate } from 'react-router-dom'
import { useApp } from './context/AppContext'
import Layout from './components/Layout'
import Welcome from './pages/Welcome'
import CreateGroup from './pages/CreateGroup'
import GroupDashboard from './pages/GroupDashboard'
import WeightJourney from './pages/WeightJourney'

function App() {
  const { groups, currentGroupId } = useApp()

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/create-group" element={<CreateGroup />} />
        <Route path="/group" element={<GroupDashboard />} />
        <Route path="/journey" element={<WeightJourney />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}

export default App
