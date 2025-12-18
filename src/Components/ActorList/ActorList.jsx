import styles from "./ActorList.module.scss";
import ActorProfile from "../ActorProfile/ActorProfile";

const ActorList = ({ actors }) => {
  console.log("Actors received:", actors);
  if (!actors || actors.length === 0) {
    return <p>No voice actors available.</p>;
  }

  return (
    <ul className={styles.actorList}>
      {actors.map((actor) => (
        <ActorProfile key={actor.person.mal_id} actor={actor} />
      ))}
    </ul>
  );
};

export default ActorList;
