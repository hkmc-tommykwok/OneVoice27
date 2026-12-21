import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import BookPage from './pages/BookPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/allthingsnewbook" element={<BookPage />} />
    </Routes>
  )
}
