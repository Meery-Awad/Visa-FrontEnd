import "./EventCard.scss";

const EventCard = ({ event }) => {
  return (
    <div className="event-card">
      <h4>{event.title}</h4>
      <p>Guests: {event.guests}</p>
    </div>
  );
};

export default EventCard;
