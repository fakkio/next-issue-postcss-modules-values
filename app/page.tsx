import styles from "./page.module.css";
import redStyles from "./redBg.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={redStyles.redBg} />
      <div className={styles.greenify}>
        <div className={redStyles.redBg} />
      </div>
    </div>
  );
}
