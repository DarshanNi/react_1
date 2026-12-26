import robotIamge from '../assets/robot.png'
import userImage from '../assets/user.png'

 function ChatMessage({ message, sender }) {
            return (
                <div className={
                    sender === 'user' ?
                        'chat-message-user'
                        : 'chat-message-robot'}
                >
                    {sender === "robot" && (
                        <img src={robotIamge} className="profile" />
                    )}

                    <div className="chat-message-text">
                    {message}
                    </div>
                    {sender === "user" && (
                        <img src={userImage} className="profile" />
                    )}
                </div>
            );
        }
    
export default ChatMessage