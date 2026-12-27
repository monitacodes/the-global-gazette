import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import { FaRegNewspaper } from 'react-icons/fa6'
import { IoMdPersonAdd } from 'react-icons/io'
import { CiLogin } from 'react-icons/ci'
import { NavLink } from 'react-router'

// The paper's rule bar: brand on the left, sections and account links after.
// Subscribe and Login point at routes that are not built yet, on purpose —
// they show an empty page, just like the app this one is patterned on.
function AppNavbar() {
  return (
    <Navbar collapseOnSelect expand='lg' className='gazette-navbar'>
      <Container>
        <Navbar.Brand as={NavLink} to='/' className='blackletter'>
          <img
            alt='The Global Gazette logo'
            src={import.meta.env.BASE_URL + 'logo.svg'}
            width='30'
            height='30'
            className='d-inline-block align-top'
          />{' '}
          The Global Gazette
        </Navbar.Brand>
        <Navbar.Toggle aria-controls='responsive-navbar-nav' />
        <Navbar.Collapse id='responsive-navbar-nav'>
          <Nav className='me-auto'>
            <Nav.Link as={NavLink} to='/latest-news'>
              <FaRegNewspaper /> Latest News
            </Nav.Link>
          </Nav>
          <Nav>
            <Nav.Link as={NavLink} to='/subscribe'>
              <IoMdPersonAdd /> Subscribe
            </Nav.Link>
            <Nav.Link as={NavLink} to='/login'>
              <CiLogin /> Login
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default AppNavbar
