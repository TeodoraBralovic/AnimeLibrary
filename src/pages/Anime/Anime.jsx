import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getData } from "../../services";
import styles from "./Anime.module.scss";

import { Header } from "../../Components"; // ⚡ Header import
import CharacterCard from "../../Components/CharacterCard/CharacterCard";

const Anime = () => {
  const { animeId } = useParams();
  const navigate = useNavigate();

  const [anime, setAnime] = useState(null);
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const charactersPerPage = 5;

  useEffect(() => {
    const fetchAnime = async () => {
      setLoading(true);

      const animeData = await getData(
        `https://api.jikan.moe/v4/anime/${animeId}`
      );
      setAnime(animeData?.data || null);

      const charactersData = await getData(
        `https://api.jikan.moe/v4/anime/${animeId}/characters`
      );
      setCharacters(charactersData?.data || []);

      setLoading(false);
    };

    fetchAnime();
  }, [animeId]);

  if (loading) return <p>Loading...</p>;
  if (!anime) return <p>Anime not found.</p>;

  const startIndex = (page - 1) * charactersPerPage;
  const pageCharacters = characters.slice(
    startIndex,
    startIndex + charactersPerPage
  );

  return (
    <section className={`${styles.animePage}`}>
      <Header search={false} />
      <div className={styles.wrapper}>
        <div className="mb-3 text-end">
          <button
            className={`btn ${styles.backBtn} me-2`}
            onClick={() => navigate(-1)}
          >
            ← Back
          </button>
        </div>

        <div className="row g-4 align-items-center mb-4">
          <div
            className={`col-md-3 ${styles.imageWrapper} d-flex justify-content-center`}
          >
            <img
              src={anime.images.jpg.large_image_url}
              alt={anime.title}
              className={`img-fluid ${styles.animeImageGlow}`}
            />
          </div>

          <div className={`col-md-9 ${styles.animeDescription} text-center`}>
            <h1>{anime.title}</h1>
            <p>{anime.synopsis || "No synopsis available."}</p>
            <p className={styles.animeYear}>
              Year: {anime.year || "*"} - End:{" "}
              {anime.end_date?.split("-") || "Ongoing"}
            </p>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-12">
            <h2 className={`${styles.charactersTitle} text-center mb-3`}>
              Characters
            </h2>

            <div
              className={`${styles.characterList} d-flex flex-wrap justify-content-center`}
            >
              {pageCharacters.map((c) => (
                <div key={c.character.mal_id} className="p-2">
                  <CharacterCard character={c.character} />
                </div>
              ))}
            </div>

            <div className="d-flex justify-content-center mt-4">
              <button
                className="btn paginationBtn mx-2"
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
              >
                ← Prev 5
              </button>
              <button
                className="btn paginationBtn mx-2"
                disabled={page * 5 >= characters.length}
                onClick={() => setPage(page + 1)}
              >
                Next 5 →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { Anime };
