import { Link } from "react-router-dom";
import styles from "./AnimePreview.module.scss";

const AnimePreview = ({ anime }) => {
  return (
    <Link to={`/anime/${anime.mal_id}`} className={styles.cardLink}>
      <div className={styles.card}>
        <img src={anime.images.jpg.image_url} alt={anime.title} />
        <div className={styles.textWrapper}>
          <h3>{anime.title}</h3>
          <p>{anime.year || "Unknown year"}</p>

          <button className={styles.detailsBtn}>
            <span className={styles.tooltipText}>Detalji</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              width="24px"
            >
              <path d="m440-200 137-240H80v-80h497L440-760l440 280-440 280Z" />
            </svg>
          </button>
        </div>
      </div>
    </Link>
  );
};

export default AnimePreview;
