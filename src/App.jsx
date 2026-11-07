import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Landing from './pages/landing'
import Main from './pages/main'
import Land from './pages/land'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="world/:world_id/" element={<Main />} />
            <Route path="world/:world_id/land/:land_id" element={<Land />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
