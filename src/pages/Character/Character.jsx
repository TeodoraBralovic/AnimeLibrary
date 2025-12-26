import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getData } from "../../services";
import { Header } from "../../Components";
import styles from "./Character.module.scss";

import ActorList from "../../Components/ActorList/ActorList";

const Character = () => {
  const { characterId } = useParams();
  const navigate = useNavigate();

  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const actorsPerPage = 5;

  // FETCH CHARACTER
  useEffect(() => {
    if (!characterId) return;

    const fetchCharacter = async () => {
      try {
        setLoading(true);

        // Fetch osnovnih podataka o karakteru
        const charData = await getData(
          `https://api.jikan.moe/v4/characters/${characterId}`
        );

        // Fetch glasovnih glumaca
        const voiceData = await getData(
          `https://api.jikan.moe/v4/characters/${characterId}/voices`
        );

        setCharacter({
          ...charData?.data,
          voice_actors: voiceData?.data || [],
        });
      } catch (err) {
        console.error("Failed to fetch character or voices:", err);
        setCharacter(null);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacter();
  }, [characterId]);

  // RESET PAGINACIJE KAD STIGNE CHARACTER
  useEffect(() => {
    if (
      Array.isArray(character?.voice_actors) &&
      character.voice_actors.length > 0
    ) {
      setPage(1);
    }
  }, [character]);

  if (loading)
    return <p className={styles.loading}>Loading character details...</p>;
  if (!character) return <p className={styles.error}>Character not found.</p>;

  // 🔹 VOICE ACTORS + PAGINATION
  const voiceActors = Array.isArray(character.voice_actors)
    ? character.voice_actors
    : [];

  const startIndex = (page - 1) * actorsPerPage;
  const pageActors = voiceActors.slice(startIndex, startIndex + actorsPerPage);

  return (
    <section className={styles.characterPage}>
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
            className={`col-md-3 ${styles.characterImage} d-flex justify-content-center`}
          >
            {character.images?.jpg?.image_url && (
              <img
                src={character.images.jpg.image_url}
                alt={character.name}
                className={styles.characterImageGlow}
              />
            )}
          </div>

          <div className={`col-md-9 ${styles.characterInfo} text-center`}>
            <h1>{character.name}</h1>
            <p className={styles.about}>
              {character.about || "No description available."}
            </p>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-12">
            <h2 className="text-center mb-3">Voice Actors</h2>

            <div
              className={`${styles.characterList} d-flex flex-wrap justify-content-center`}
            >
              <ActorList actors={pageActors} />
            </div>
            {voiceActors.length > 0 && ( //paginacija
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
                  disabled={page * actorsPerPage >= voiceActors.length}
                  onClick={() => setPage(page + 1)}
                >
                  Next 5 →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export { Character };
