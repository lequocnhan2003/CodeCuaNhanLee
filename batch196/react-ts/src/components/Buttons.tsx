// COmponent voiws arrrows function
import styles from "./Button.module.css";
const Button = (props: any) => {
  console.log(props);
  let className = ""; //mac dinh mau vang
  if (props.tyle == "vang") {
    className = `${styles.button}`;
  } else if (props.tyle == "den") {
    className = `${styles.button} ${styles.button_den}`;
  }
  return (
    <button className={className}>
      {props.icon}
      {props.name}
    </button>
  );
};
export default Button;
