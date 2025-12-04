import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import LoginPage from './pages/LoginPage'
import HomePage from './pages/HomePage'
import ShopPage from './pages/ShopPage'
import ItemPage from './pages/ItemPage'
import './App.css'

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/item/:id" element={<ItemPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/" element={<Navigate to="/shop" />} />
      </Routes>
    </Router>
  )
}

export default App
