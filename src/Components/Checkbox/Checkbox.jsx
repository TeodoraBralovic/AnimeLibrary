import React, { Component } from "react";
import styles from "./Checkbox.module.scss";

class Checkbox extends Component {
  state = {
    checked: false,
  };

  onCheckboxChange = () => {
    this.setState({ checked: !this.state.checked }, () => {
      // Kada se state ažurira, obaveštavamo parent komponentu
      this.props.onChange(this.state.checked);
    });
  };

  render() {
    return (
      <section className={styles.checkbox} onClick={this.onCheckboxChange}>
        <span
          className={`${styles.checkboxField} ${
            this.state.checked ? styles.active : ""
          }`}
        >
          {this.state.checked && <span className={styles.checkMark}></span>}
        </span>
        <label className={styles.checkboxLabel}>{this.props.label}</label>
      </section>
    );
  }
}

export { Checkbox };
