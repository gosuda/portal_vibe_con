import { Ssgoi, type SsgoiConfig } from '@ssgoi/react'
import { scroll, slide } from '@ssgoi/react/view-transitions'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { Admin, Faq, Landing, Participants, PortalGuide, Prizes, Register, Schedule } from './pages'

const ssgoiConfig: SsgoiConfig = {
  transitions: [
    { from: '/', to: '/register', transition: scroll({ direction: 'up' }), symmetric: true },
    { from: '*', to: '/guide', transition: scroll({ direction: 'up' }), symmetric: true },
  ],
  defaultTransition: slide({ direction: 'left' }),
}

function App() {
  return (
    <Ssgoi config={ssgoiConfig}>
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
            <Route path="admin" element={<Admin />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Ssgoi>
  )
}

export default App
