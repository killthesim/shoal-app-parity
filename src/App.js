import { Routes, Route, Link, useLocation, useParams, useNavigate } from "react-router-dom";
import React, { useState, useEffect, useRef } from "react";
import { useVhFix } from './hooks/VhFix';
import axios from 'axios'

import { useStackApp } from "@stackframe/react";


//Pages
import Header from "./components/Header";
import Profile from "./components/Profile";

import Events from "./components/Events";


//404
import NotFound from "./components/NotFound";
import Login from "./components/Login";






function App() {

  //safari vh fix
  useVhFix();

  //url vars
  const navigate = useNavigate();
  const location = useLocation();

  const [leftSectionOpened, setLeftSectionOpened] = useState(true)
  const [profileMenuOpened, setProfileMenuOpened] = useState(false)
  const [profileTabSelected, setProfileTabSelected] = useState(1)

  useEffect(() => {
    if (leftSectionOpened === false) {
      setProfileMenuOpened(false)
    }
  }, [leftSectionOpened])

  //stay signed in
  const [staySignedIn, setStaySignedIn] = useState(true)
  const [signTabSelected, setSignTabSelected] = useState('Signin')




  // hook from Stack
  const [user, setUser] = useState(null); // local state





  const [searchQuery, setSearchQuery] = useState('')


  const stackApp = useStackApp();
  const userS = stackApp.useUser();

  useEffect(() => {
    if(userS){
      console.log(userS)
    setUser(userS)
    }else{
      navigate('/login')
    }
  }, [userS])


  














  useEffect(() => {

    window.scrollTo({ top: 0, behavior: 'smooth' });

  }, [location.pathname])




















  return (
    <div className="App">

      {
        user ?
           <React.Fragment>
             <Header profileTabSelected={profileTabSelected} setProfileTabSelected={setProfileTabSelected} profileMenuOpened={profileMenuOpened} setProfileMenuOpened={setProfileMenuOpened} searchQuery={searchQuery} setSearchQuery={setSearchQuery} tabSelected={signTabSelected} setTabSelected={setSignTabSelected} user={user} setUser={setUser} leftSectionOpened={leftSectionOpened} setLeftSectionOpened={setLeftSectionOpened} />
          <div className={leftSectionOpened ? 'mainContentSection mainContentSectionSmall' : 'mainContentSection'}>

        <Routes>

          <Route path="/account" element={<Profile profileTabSelected={profileTabSelected} user={user} setUser={setUser} staySignedIn={staySignedIn} />} />

          <Route path="/" element={<Events searchQuery={searchQuery} setSearchQuery={setSearchQuery} />} />

          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />

         
        </Routes>


        </div>
          </React.Fragment>
        :
       <Login user={user} setUser={setUser} staySignedIn={staySignedIn} />
      }

   


     
    </div>
  );
}

export default App;
