import UserCard from "./components/UserCard";
import "./App.css";
import styles from "./App2.module.css";

const DB_URL = import.meta.env.VITE_DB_URL;

export default function App() {
  console.log("DB_URL::", DB_URL);
  return (
    <div className={styles.title}>
      <h1>수정됐다!!!!</h1>
      <UserCard
        name={"홍길동"}
        job={"개발자"}
        imgSrc={"/user1.jpg"}
        altText={"사용자1"}
      />
      <UserCard
        name={"김철수"}
        job={"디자이너"}
        imgSrc={"/user2.jpg"}
        altText={"사용자2"}
      />
      <UserCard
        name={"이영희"}
        job={"기획자"}
        imgSrc={"/user3.jpg"}
        altText={"사용자3"}
      />
    </div>
  );
}
