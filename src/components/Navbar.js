import { NavLink } from 'react-router-dom';

function Navbar({ cantidad }) {
  return (
    <header className="barra">
      <span className="marca">
        clever<span className="marca-fit">fit</span>
      </span>
      <nav>
        <NavLink to="/" end>Entrenamientos</NavLink>
        <NavLink to="/mi-plan">Mi plan ({cantidad})</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
