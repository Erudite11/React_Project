import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import NotFound from './pages/NotFound'
import AppLayout from './app/AppLayout'
import Dashboard from './app/Dashboard'
import Clients from './app/Clients'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/app" element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="clients" element={<Clients />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
