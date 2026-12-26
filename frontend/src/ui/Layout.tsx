// src/layouts/AppLayout.tsx
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import { useAuth } from "../context/authContext";
import Chatbot from "./Chatbot";
import Chat from "./Chat";
function AppLayout() {
  // replace with your logged-in user state/context
   const {user} = useAuth();


   return (
    <div >
      <Navbar user={user}/>

      <main >
        <Outlet />
        <div className="fixed bottom-6 right-6 z-50">
          <Chat/>
          </div>

      </main>
    </div>
  );
}

export default AppLayout;