import { useNavigate } from 'react-router-dom';
import './CalendarIcon.scss';

const CalendarIcon = () => {
  const navigate = useNavigate();

  return (
    <div
      className="calenderIcon"
      onClick={() => navigate('/calendar')}
      title="Calendar"
    >
     <i className="fa-solid fa-calendar-days"></i>
    </div>
  );
};

export default CalendarIcon;
