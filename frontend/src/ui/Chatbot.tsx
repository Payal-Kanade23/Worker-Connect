import React from 'react';
import robot from "../assets/robot-head-with-speech-bubble-blue-circle-white-background-chat-bot-logo-design-concept_418020-500.avif"
import { Link } from 'react-router-dom';
function Chatbot() {
  return (
   <div className="fixed bottom-4 right-4 h-15 w-15 rounded-full overflow-hidden">
  
  <Link to="/chat">
  <img
    src={robot}
    alt="Chatbot"
    className="block h-full w-full object-cover"
  />
  </Link>
</div>
  );
}

export default Chatbot;
