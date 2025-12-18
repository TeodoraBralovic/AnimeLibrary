import { useState } from "react";
import styles from "./Filter.module.scss";

const Filter = ({ onSortChange, className }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const handleSort = (type) => {
    setSelected(type);
    onSortChange(type);
    setIsOpen(false);
  };

  return (
    <div className={`${styles.filterWrapper} ${className || ""}`}>
      <button className={styles.filterBtn} onClick={() => setIsOpen(!isOpen)}>
        <i className="fas fa-filter"></i>
        <span>Sort</span>
      </button>

      {isOpen && (
        <div className={styles.dropdown}>
          <button
            onClick={() => handleSort("title")}
            className={selected === "title" ? styles.active : ""}
          >
            Sort by Title
          </button>
          <button
            onClick={() => handleSort("year")}
            className={selected === "year" ? styles.active : ""}
          >
            Sort by Year
          </button>
        </div>
      )}
    </div>
  );
};

export default Filter;
