import { Routes, Route, NavLink } from 'react-router-dom'
import About from './pages/About'
import AboutDetail from './pages/AboutDetail'
import Company from './pages/Company'
import CompanyDetail from './pages/CompanyDetail'
import Contact from './pages/Contact'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

function App() {
  return (
    <div className="app">
      <h1>라우터 실습</h1>
      <nav className='nav'>
        <NavLink to = "/">홈</NavLink>
        <NavLink to = "/about">소개</NavLink>
        <NavLink to = "/company">회사</NavLink>
        <NavLink to = "/contact">연락처</NavLink>
      </nav>
      <Routes>
        <Route path = '/' element={<Home />}/>
        <Route path ='/about' element = {<About />}/>
        <Route path ='/about/:id' element = {<AboutDetail />}/>
        <Route path ='/company' element = {<Company />}/>
        <Route path ='/company/:id' element = {<CompanyDetail />}/>
        <Route path ='/contact' element = {<Contact />}/>
        <Route path ='*' element = {<NotFound />}/>
      </Routes>
    </div>
  )
}

export default App
