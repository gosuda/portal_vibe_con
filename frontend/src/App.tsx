import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import { Landing, Register, Participants, Schedule, Prizes, Faq, PortalGuide } from './pages'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} />
          <Route path="register" element={<Register />} />
          <Route path="participants" element={<Participants />} />
          <Route path="schedule" element={<Schedule />} />
          <Route path="prizes" element={<Prizes />} />
          <Route path="faq" element={<Faq />} />
          <Route path="guide" element={<PortalGuide />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
