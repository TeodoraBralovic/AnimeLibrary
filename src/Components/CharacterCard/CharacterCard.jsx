import { Link } from "react-router-dom";
import styles from "./CharacterCard.module.scss";

const CharacterCard = ({ character }) => {
  return (
    <Link to={`/character/${character.mal_id}`} className={styles.card}>
      <img src={character.images.jpg.image_url} alt={character.name} />

      <div className={styles.info}>
        <p className={styles.name}>{character.name}</p>
      </div>
    </Link>
  );
};

export default CharacterCard;
