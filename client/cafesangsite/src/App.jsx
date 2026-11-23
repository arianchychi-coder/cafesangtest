import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home'
import Aboutus from './pages/Products/Products'
import NotFound from './pages/Notfind/Notfind'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path='/products' element={<Aboutus/>}/>

       {/* تمام آدرس‌های تعریف‌نشده */}
      <Route path='*' element={<NotFound/>}/>
    </Routes>
  )
}

export default App