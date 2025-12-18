import styles from "./ActorProfile.module.scss";

const ActorProfile = ({ actor }) => {
  const person = actor?.person;

  if (!person) return null;

  return (
    <li className={styles.actor}>
      {person.images?.jpg?.image_url && (
        <img
          src={person.images.jpg.image_url}
          alt={person.name}
          className={styles.actorImage}
        />
      )}

      <p>
        {person.name} <span>({actor.language})</span>
      </p>
    </li>
  );
};

export default ActorProfile;
