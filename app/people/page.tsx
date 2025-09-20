import CharactersList from "@/components/charactersList/CharactersList";
import styles from "./page.module.css";

export default function Characters() {
  return (
    <div>
      <h1 className={styles.title}>Star Wars Characters</h1>
      <CharactersList />
    </div>
  );
}
