export default function UserCard({ imgSrc, altText, name, job }) {
  return (
    <div className="user-card">
      <img src={imgSrc} alt={altText} />
      <h3>{name}</h3>
      <p style={{ fontSize: "25px" }}>{job}</p>
    </div>
  );
}
