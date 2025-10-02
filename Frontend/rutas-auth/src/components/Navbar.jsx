// src/components/Navbar.jsx
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const { user } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <img src="https://media.istockphoto.com/id/1411701868/es/foto/magic-book-with-glitter-libro-abierto-con-luces-que-brillan-en-el-fondo-oscuro.jpg?s=612x612&w=0&k=20&c=SHpdYT20NIlRE1-y5Jj7ETWtj6zU9k2IwviLFJ2oRsA=" />
        </Link>
        
        <div className="navbar-nav">
          <ThemeToggle />
          
          {user ? (
            <>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
              <Link to="/libros" className="nav-link">Libros</Link>
              <Link to="/autores" className="nav-link">Autores</Link>
              <Link to="/prestamos" className="nav-link">Préstamos</Link>
              <Link to="/devoluciones" className="nav-link">Devoluciones</Link>
              <Link to="/user" className="nav-link">Usuarios</Link>
              <Link to="/profile" className="nav-link">Perfil</Link>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link btn-nav">
                Iniciar sesión
              </Link>
              <Link to="/register" className="nav-link btn-nav-primary">
                Registrarse
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;