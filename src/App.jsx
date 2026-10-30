import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Landing from './pages/landing'
import Main from './pages/main'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="world/:world_id/" element={<Main />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
