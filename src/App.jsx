import { Container } from 'react-bootstrap'
import { Routes, Route } from 'react-router'
import AppNavbar from './components/AppNavbar'
import FrontPage from './pages/FrontPage'
import LatestNews from './pages/LatestNews'

// The shell every page shares: the navbar on top, then the routed page below.
// There is no catch-all route, so unknown paths (like /subscribe and /login)
// simply show the navbar over an empty page.
function App() {
  return (
    <>
      <AppNavbar />
      <Container className='mt-4'>
        <Routes>
          <Route path='/' element={<FrontPage />} />
          <Route path='/latest-news' element={<LatestNews />} />
        </Routes>
      </Container>
    </>
  )
}

export default App
