import { Navbar, Nav, NavItem } from "reactstrap";
import logo from "../Images/logo-t.png";
import { logout } from "../Features/UserSlice";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";



const Header = () => {
   const dispatch = useDispatch();
 const navigate =useNavigate();
  async function handlelogout (){
    dispatch(logout())
    await new Promise((resolve) => setTimeout(resolve, 100)); 
    navigate("/login");
}
  return (
    <>
      <Navbar className="header">
        <Nav>
          <NavItem>
            <Link>
              <img src={logo} className="logo" alt=""/>
            </Link>
          </NavItem>
          <NavItem>
            <Link to="/">Home</Link>
          </NavItem>
          <NavItem>
            <Link to="/profile">Profile</Link>
          </NavItem>
          <NavItem>
            <Link to="/register">Register</Link>
          </NavItem>
          <NavItem>
            <Link to="/login">Login</Link>
          </NavItem>
          <NavItem>
            <Link onClick={handlelogout}>Logout</Link>
          </NavItem>
        </Nav>
      </Navbar>
    </>
  );
};

export default Header;
