
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout/Layout";

import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import About from "./pages/About";
import MovieDetails from "./pages/MovieDetails";
import Stats from "./pages/Stats";
import Watchlist from "./pages/Watchlist";
import Watched from "./pages/Watched";
import Search from "./pages/Search";
import Releases from "./pages/Releases";
import Settings from "./pages/Settings";
import "./styles/pages.css";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/buscar" element={<Search />} />
          <Route path="/lancamentos" element={<Releases />} />
          <Route path="/favoritos" element={<Favorites />} />
          <Route path="/pendentes" element={<Watchlist />} />
          <Route path="/assistidos" element={<Watched />} />
          <Route path="/sobre" element={<About />} />
          <Route path="/configuracoes" element={<Settings />} />
          <Route path="/estatisticas" element={<Stats />} />

          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
