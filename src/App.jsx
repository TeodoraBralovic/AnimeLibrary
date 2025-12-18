import styles from "./App.module.scss";
import { Search, Anime, Character } from "./pages";
import { Route, Routes } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
function App() {
  const renderPages = () => (
    <Routes>
      <Route path="/" element={<Search />} />
      <Route path="/anime/:animeId" element={<Anime />} />
      <Route path="/character/:characterId" element={<Character />} />
    </Routes>
  );
  return <section className={styles.app}>{renderPages()}</section>;
}

export default App;
