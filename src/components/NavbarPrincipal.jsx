import { Link } from 'react-router-dom';

const NavbarPrincipal = () => {
  return (
    <ul className="nav justify-content-end bg-light p-3 shadow-sm">
      <li className="nav-item">
        <Link className="navbar-brand" to="/">MiApp</Link>      
      </li>

      <li className="nav-item">
        <Link className="nav-link" to="/login">Login</Link>
      </li>
      
      <li className="nav-item">
        <Link className="nav-link" to="/register">Registro</Link>
      </li>
    </ul>
  );
};

export default NavbarPrincipal;
