import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Landing from './pages/landing'
import Main from './pages/main'
import Land from './pages/land'
import Country from './pages/country'
import Town from './pages/town'
import Statistics from './pages/stats'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="world/:world_id/" element={<Main />} />
            <Route path="world/:world_id/land/:land_id" element={<Land />} />
            <Route path="world/:world_id/land/:land_id/country/:country_id" element={<Country />} />
            <Route path="world/:world_id/land/:land_id/country/:country_id/town/:town_id" element={<Town />} />
            <Route path="world/:world_id/stats" element={<Statistics />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
