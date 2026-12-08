import { Link } from "react-router-dom";

function Nav() {
  return (
    <nav>
      <h2>CineTrack</h2>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/favoritos">Favoritos</Link></li>
        <li><Link to="/sobre">Sobre</Link></li>
        <li><Link to="/estatisticas">Estatísticas</Link></li>
      </ul>
    </nav>
  );
}

export default Nav;