import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Toast from './components/Toast'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Insights from './pages/Insights'

export default function App() {
  return (
    <div className="mesh-bg min-h-screen transition-colors duration-500">
      <Navbar />
      <Toast />
      <main className="pt-24 pb-8 max-w-7xl mx-auto min-h-[calc(100vh-64px)]">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/insights" element={<Insights />} />
        </Routes>
      </main>
    </div>
  )
}
