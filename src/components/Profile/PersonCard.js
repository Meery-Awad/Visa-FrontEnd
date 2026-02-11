import "./PersonCard.scss";

const PersonCard = ({ person }) => {
  return (
    <div className="person-card">
      <div className="avatar">{person.name[0]}</div>
      <h4>{person.name}</h4>
      <p>{person.relation}</p>
    </div>
  );
};

export default PersonCard;
