import React, { Component } from "react";
import styles from "./Input.module.scss";

class Input extends Component {
  state = {
    value: "", // mora imati početnu vrednost
  };

  onInputChange = (e) => {
    this.setState({
      value: e.target.value,
    });
    this.props.onChange(e.target.value, e.key);
  };

  renderLabel = () => {
    if (!this.props.label) return null;
    return <label className={styles.inputLabel}>{this.props.label}</label>;
  };

  render() {
    return (
      <section
        className={`${styles.input} ${this.props.small ? styles.small : ""}`}
      >
        {this.renderLabel()}
        <input
          className={`${styles.inputField} ${this.props.customClass}`}
          placeholder={this.props.placeholder}
          defaultValue={this.state.value}
          type={this.props.type}
          onKeyUp={this.onInputChange}
        />
      </section>
    );
  }
}

export { Input };
