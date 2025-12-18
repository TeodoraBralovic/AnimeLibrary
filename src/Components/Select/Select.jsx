/*import React, { Component } from "react"; // Uvoz React biblioteke i Component klase
import { v4 as uuidv4 } from "uuid"; // Za generisanje jedinstvenih ID-jeva (key u listama)
import styles from "./Select.module.scss"; // Stilovi za Select komponentu

class Select extends Component {
  state = {
    open: false, // Da li je dropdown otvoren
    selected: null, // Trenutno izabrana opcija
  };

  // Otvara ili zatvara dropdown
  dropdownToggle = () => {
    if (this.props.disabled) return;
    this.setState({ open: !this.state.open });
  };

  // Poziva se kada korisnik izabere opciju
  valueChange = (option) => {
    this.setState({ selected: option, open: false }); // Pamti izbor i zatvara dropdown
    if (this.props.onChange) {
      this.props.onChange(option); // Prosleđuje izabranu opciju roditeljskoj komponenti
    }
  };

  // Renderuje sve opcije dropdown liste
  renderOptions = () => (
    <ul className={styles.options}>
      {this.props.options.map((option) => (
        <li key={uuidv4()} onClick={() => this.valueChange(option)}>
          {option.label}
        </li>
      ))}
    </ul>
  );

  // Renderuje labelu iznad select polja, ako postoji
  renderLabel = () => {
    if (!this.props.label) return null;
    return <label className={styles.selectLabel}>{this.props.label}</label>;
  };

  // Renderuje placeholder tekst ako ništa nije izabrano
  renderPlaceholder = () => {
    if (!this.props.placeholder) return null;
    return (
      <span className={styles.selectPlaceholder}>{this.props.placeholder}</span>
    );
  };

  // Glavni render
  render() {
    return (
      <section className={styles.select}>
        {this.renderLabel()}
        <section
          className={`${styles.selectField} ${this.props.customClass} ${
            this.props.disabled ? styles.disabled : ""
          }`}
          onClick={this.dropdownToggle}
        >
          {this.state?.selected?.label}
          {!this.state?.selected && this.renderPlaceholder()}
          {this.state.open && this.renderOptions()}
        </section>
      </section>
    );
  }
}

export { Select };
*/
import React, { Component } from "react";
import { v4 as uuidv4 } from "uuid";
import styles from "./Select.module.scss";

class Select extends Component {
  state = {
    open: false,
    selected: null,
  };

  dropdownToggle = () => {
    if (this.props.disabled) return;
    this.setState({ open: !this.state.open });
  };

  valueChange = (option) => {
    this.setState({ selected: option, open: false });
    if (this.props.onChange) {
      this.props.onChange(option);
    }
  };

  renderOptions = () => (
    <ul className={styles.options}>
      {this.props.options.map((option) => (
        <li key={uuidv4()} onClick={() => this.valueChange(option)}>
          {option.label}
        </li>
      ))}
    </ul>
  );

  renderLabel = () => {
    if (!this.props.label) return null;
    return <label className={styles.selectLabel}>{this.props.label}</label>;
  };

  renderPlaceholder = () => {
    if (!this.props.placeholder) return null;
    return (
      <span className={styles.selectPlaceholder}>{this.props.placeholder}</span>
    );
  };

  render() {
    return (
      <section className={styles.select}>
        {this.renderLabel()}
        <section className={styles.selectField} onClick={this.dropdownToggle}>
          {this.state.selected?.label}
          {!this.state.selected && this.renderPlaceholder()}
          {this.state.open && this.renderOptions()}
        </section>
      </section>
    );
  }
}

export { Select };
