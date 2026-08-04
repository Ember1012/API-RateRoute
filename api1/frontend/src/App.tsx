import { BrowserRouter as Router, Navigate, Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Login } from './pages/Login'
import { Dashboard } from './pages/Dashboard'
import { Providers } from './pages/Providers'
import { ProviderDetail } from './pages/ProviderDetail'
import { Groups } from './pages/Groups'
import { Models } from './pages/Models'
import { ApiKeys } from './pages/ApiKeys'
import { Requests } from './pages/Requests'
import { Settings } from './pages/Settings'
import './styles.css'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/admin/login" replace />} />
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/*" element={<Layout />} >
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="providers" element={<Providers />} />
          <Route path="providers/:id" element={<ProviderDetail />} />
          <Route path="groups" element={<Groups />} />
          <Route path="models" element={<Models />} />
          <Route path="api-keys" element={<ApiKeys />} />
          <Route path="requests" element={<Requests />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App