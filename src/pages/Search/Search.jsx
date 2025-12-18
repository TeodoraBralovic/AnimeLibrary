import { useState, useEffect } from "react";
import { Header } from "../../Components";
import { getData } from "../../services/request";
import styles from "./Search.module.scss";
import Filter from "../../Components/Filter/Filter";
import AnimePreview from "../../Components/AnimePreview/AnimePreview";

const Search = () => {
  const [animeList, setAnimeList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sortOrder, setSortOrder] = useState("asc"); // "asc" ili "desc"

  // Učitavanje prvih 20 anime serija
  useEffect(() => {
    const fetchTop = async () => {
      setLoading(true);
      const data = await getData("https://api.jikan.moe/v4/top/anime?limit=20");
      setAnimeList(data?.data || []);
      setLoading(false);
    };
    fetchTop();
  }, []);

  // Pretraga preko Header-a
  const onAnimeGet = async (value) => {
    setLoading(true);
    const data = await getData(
      `https://api.jikan.moe/v4/anime?q=${value}&limit=20`
    );
    setAnimeList(data?.data || []);
    setLoading(false);
  };

  //  Sortiranje preko Filter-a
  const handleSortChange = (type, order = "asc") => {
    setSortOrder(order);
    const copy = [...animeList];

    copy.sort((a, b) => {
      let compare = 0;
      if (type === "title") {
        compare = (a.title || "").localeCompare(b.title || "");
      } else if (type === "year") {
        compare = (a.year || 0) - (b.year || 0);
      }
      return order === "asc" ? compare : -compare;
    });

    setAnimeList(copy);
  };

  return (
    <section className={styles.searchPage}>
      <Header getAnimes={onAnimeGet} search placeholder=" Search anime..." />

      <Filter
        className={styles.shiftFilter}
        onSortChange={handleSortChange}
        sortOrder={sortOrder}
      />

      <div className={`container mt-5 ${styles.animeContainer}`}>
        <h2 className={styles.animeListTitle}>List of Anime Series</h2>

        {loading && <p>Loading anime...</p>}
        {!loading && animeList.length === 0 && <p>No anime found.</p>}

        <div className="row g-3">
          {!loading &&
            animeList.map((anime, index) => (
              <div
                key={anime.mal_id}
                className="col-12 col-lg-3"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={styles.flipCard}>
                  <div className={styles.floatWrap}>
                    <AnimePreview anime={anime} />
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export { Search };
