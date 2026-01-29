import React from "react";
import style from "./ButtonPlay.module.css";
// const { label } = props;
// Dinh nghia kieu cho props
type ButtonProps = {
  label: string;
  bgColor: string;
};

const ButtonPlay = ({ label, bgColor }: ButtonProps) => {
  let className = "";
  if (bgColor == "green") {
    className = style.button;
  } else if (bgColor == "blue") {
    className = style.button_blue;
  } else {
    className = style.button_red;
  }
  return <button className={`${style.button} ${className}`}>{label}</button>;
};

export default ButtonPlay;
