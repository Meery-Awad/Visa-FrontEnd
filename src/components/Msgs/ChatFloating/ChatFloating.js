import { useNavigate } from 'react-router-dom';
import './ChatFloating.scss';

const ChatFloating = () => {
  const navigate = useNavigate();

  return (
    <div
      className="chat-floating"
      onClick={() => navigate('/messages')}
      title="Messages"
    >
      <i className="fa-solid fa-comments"></i>
     
    </div>
  );
};

export default ChatFloating;
