import React, { Component } from "react";
import styles from "./Button.module.scss";

class Button extends Component {
  render() {
    const classes = `
      ${this.props.success ? styles.success : ""}
      ${this.props.warning ? styles.warning : ""}
      ${this.props.danger ? styles.danger : ""}
      ${this.props.small ? styles.small : ""}
    `.trim();

    return (
      <button
        className={`${styles.button} ${classes}`}
        disabled={this.props.disabled}
        onClick={this.props.onClick}
      >
        {this.props.title}
      </button>
    );
  }
}

export { Button };
