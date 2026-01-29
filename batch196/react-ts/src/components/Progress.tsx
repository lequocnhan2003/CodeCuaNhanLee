import styles from "./Progress.module.css";
type PropsProgress = {
  percent: string;
  label: string;
  bg_label: string;
  bg_percent: string;
};
const ProgressItem = ({
  percent,
  label,
  bg_label,
  bg_percent,
}: PropsProgress) => {
  return (
    <div className={`${styles.pro_Item} ${styles.pg_red}`}>
      <div style={{ backgroundColor: bg_label }} className={styles.pro_label}>
        {label}
      </div>
      <div className={styles.pg_bar}>
        <div
          style={{ width: percent, backgroundColor: bg_percent }}
          className={styles.pg_percent}
        >
          {percent}
        </div>
      </div>
    </div>
  );
};

const Progress = () => {
  return (
    <div>
      <ProgressItem
        bg_label="#e54d4c"
        bg_percent=" #f16c6c"
        label="bandwidth"
        percent={`${20}%`}
      />
      <ProgressItem
        bg_label="green"
        bg_percent="lightgreen"
        label="users"
        percent={`${50}%`}
      />
      <ProgressItem
        bg_label="blue"
        bg_percent="lightblue"
        label="jobs"
        percent={`${75}%`}
      />
    </div>
  );
};

export default Progress;
