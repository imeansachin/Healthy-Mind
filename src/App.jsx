import { Route,Routes} from "react-router-dom"
import Layout from './Layout'
import Login from './Component/Login'
import AiChatbot from './Component/AiChatbot'
import BookAppoint from "./Component/BookAppoint"
import Diet from "./Component/Diet"
import MindFulness from "./Component/MindFulness"
import Workout from "./Component/Workout"
import Profile from "./Component/Profile"
import Journal from "./Component/Journal"
import BreathingGuide from "./Component/BreathingGuide"

import Yoga from "./Component/Yoga "
import BodyStretch from "./Component/BodyStretch"
import Cardio from "./Component/Cardio"
import Meditation from "./Component/Meditation"
import Community from "./Component/Community"

import Emergency from "./Component/Emergency"

import DoctorBooking from "./Component/DoctorBooking"
import { useState,useEffect } from "react";
import { Navigate } from "react-router-dom"

function App() {

const [isAuth, setIsAuth] = useState(localStorage.getItem("isAuth")==="true");

 // ✅ Keep user logged in after refresh
  useEffect(() => {
    const storedAuth = localStorage.getItem("isAuth");
    if (storedAuth === "true") {
      setIsAuth(true);
    }
  }, []);
  return (
    <>

    
     
     <Routes>
      {/* Show Login if not authenticated */}
            {!isAuth ? (
        <>
          <Route path="/login" element={<Login setIsAuth={setIsAuth} />} />
          {/* Redirect any other route to Login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </>
      ) : (
   <>
        
      

          <Route element={<Layout></Layout>}>
          
             <Route path="/AiChatbot" element={<AiChatbot></AiChatbot>}></Route>
             <Route path="/BookAppoint" element={<BookAppoint/>}></Route>
             <Route path="/Diet" element={<Diet></Diet>}></Route>
             <Route path="/" element={<Profile setIsAuth={setIsAuth} ></Profile>}></Route>
             <Route path="/MindFulness" element={<MindFulness></MindFulness>}></Route>
              <Route path="/Journal" element={<Journal />} />
             <Route path="/Workout" element={<Workout/>}></Route>
             <Route path="/BreathingGuide" element={<BreathingGuide/>}> </Route>
             <Route path="/Yoga" element={<Yoga />} />
             <Route path="/BodyStretch" element={<BodyStretch />} />
             <Route path="/Cardio" element={<Cardio />} />
             <Route path="/Meditation" element={<Meditation></Meditation>}></Route>
             <Route path="/Emergency" element={<Emergency></Emergency>}></Route>
             <Route path="/DoctorBooking" element={<DoctorBooking/>}></Route>
             <Route path="/Community" element={<Community/>}></Route>
             
            
          </Route>
           {/* Redirect any invalid route to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </>
           )}

     </Routes>
    
    
    </>
  )
}

export default App
