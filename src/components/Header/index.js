import React, { Fragment, useState, useEffect, useRef } from 'react'
import { NavLink, useNavigate, useLocation } from "react-router-dom";

import Loader from '../Loader';
import { useStackApp } from "@stackframe/react";

export default function Header({ profileTabSelected, setProfileTabSelected, profileMenuOpened, setProfileMenuOpened, searchQuery, setSearchQuery, setTabSelected, user, setUser, leftSectionOpened, setLeftSectionOpened }) {

  const stackApp = useStackApp();
  const navigate = useNavigate();
  const location = useLocation();

  const divRef = useRef(null);

  // Click outside handler
  useEffect(() => {
    function handleClickOutside(event) {
      if (divRef.current && !divRef.current.contains(event.target)) {
        setProfileMenuOpened(false);
      }
    }

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);


  return (
    <React.Fragment>
      <div className='header'>
        <div className='headerWrapper'>


          <a href='#' className='headerLogo'>
            <svg width="25" height="25" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20.9589 9.72417C21.9149 10.6801 22.4524 11.9762 22.4524 13.3277V17.7972C22.4524 20.3686 20.3673 22.4524 17.7967 22.4524H12.3649C11.6292 22.4524 10.9234 22.1595 10.4033 21.6394L7.0208 18.2573C6.72673 17.9633 6.56181 17.5655 6.56181 17.1491V15.1554C6.56181 14.7402 6.72673 14.3413 7.0208 14.0473L10.5336 10.5348H7.89381C7.47865 10.5348 7.07962 10.6997 6.78554 10.9938L4.91729 12.8618H4.91613L3.73061 11.6741C3.43768 11.3801 3.27276 10.9822 3.27276 10.5671V8.57451C3.27276 8.15939 3.43768 7.7604 3.73175 7.46636L5.60002 5.5983H4.02699C3.7998 5.5983 3.58183 5.68824 3.42154 5.84967L2.30981 6.96244H2.30865L1.73549 6.38819C1.48524 6.13796 1.34569 5.79894 1.34569 5.44493V3.82364C1.34569 3.46963 1.48639 3.13061 1.73664 2.88038L2.30865 2.30843H1.70666C1.58096 2.30843 1.46102 2.35802 1.37222 2.4468L0.946672 2.87231L0.686038 2.61171C0.597239 2.52291 0.547649 2.40299 0.547649 2.2773V1.01924C0.544189 0.758629 0.756386 0.547607 1.01702 0.547607H2.27636C2.40206 0.547607 2.52201 0.597192 2.6108 0.685982L2.87144 0.946588L3.27046 1.34557H5.44317C5.79722 1.34557 6.13743 1.48625 6.38768 1.73763L6.95969 2.31074L7.92495 3.2736H10.5659C10.9822 3.2736 11.3801 3.43849 11.6741 3.73253L12.8597 4.9191L14.5053 6.56347H14.5065V13.3589C14.5065 14.0956 14.7994 14.8014 15.3207 15.3226L15.6713 15.672L18.4806 18.481C19.0872 19.0875 20.1252 18.6585 20.1252 17.8007V13.3311C20.1252 12.5955 19.8322 11.8897 19.3121 11.3697L16.1534 8.21127L14.5076 6.56577H17.1498C17.565 6.56577 17.9639 6.73066 18.258 7.02471L20.1263 8.89278L20.9601 9.72649L20.9589 9.72417Z" fill="white" />
            </svg>
          </a>

          <div className='headerBeta'>BETA</div>


{
   location.pathname !== '/account' && location.pathname !== '/login' ?
      <div onClick={() => { }} className='headerSearch'>

            <div className='headerSearchIcon'>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11.8466 11.8583L15.75 15.75M13.5 7.875C13.5 10.9816 10.9816 13.5 7.875 13.5C4.76839 13.5 2.25 10.9816 2.25 7.875C2.25 4.76839 4.76839 2.25 7.875 2.25C10.9816 2.25 13.5 4.76839 13.5 7.875Z" stroke="#9e9e9e" strokeOpacity="0.8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            <input value={searchQuery} onChange={(e) => setSearchQuery(e.currentTarget.value)} className='headerSearchField headerSearchFieldDemo' type='text' placeholder='Search protocols, events, sources...' />
            {/* 
            <div className='headerSearchShortcut'>
              ⌘K
            </div> */}

          </div>
          :
          null
}

       







        </div>
      </div>

      <div className={leftSectionOpened ? 'leftSection' : 'leftSection leftSectionSmall'}>


        {
          location.pathname === '/account' ?

             <div className='leftSectionTop'>
              <div onClick={() => setLeftSectionOpened(prev => !prev)} className='leftSectionCollapse'>
                <div className={leftSectionOpened ? 'leftSectionCollapseTitle' : 'leftSectionCollapseTitle leftSectionCollapseTitleHidden'}>
                  Account
                </div>
                <div className='leftSectionCollapseIcon'>

                  {
                    leftSectionOpened ?
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-menu-icon lucide-menu"><path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" /></svg>
                      :
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-menu-icon lucide-menu"><path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" /></svg>

                  }






                </div>

                <div className='leftSectionItemTooltip'>
                  <div className='leftSectionItemTooltipArrow'></div>
                  Expand
                </div>
              </div>

              <div className='leftSectionCollapseLine'></div>




              <div onClick={() => setProfileTabSelected(1)} className={profileTabSelected === 1 ? 'leftSectionItem leftSectionItemSelected' : 'leftSectionItem'}>
                <div className='leftSectionItemIcon'>

                 <svg xmlns="http://www.w3.org/2000/svg" width="18" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-icon lucide-user"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>

                </div>
                <div className='leftSectionItemText'>
                  Profile
                </div>
                <div className='leftSectionItemTooltip'>
                  <div className='leftSectionItemTooltipArrow'></div>
                  Profile
                </div>
              </div>




              <div onClick={() => setProfileTabSelected(2)} className={profileTabSelected === 2 ? 'leftSectionItem leftSectionItemSelected' : 'leftSectionItem'}>
                <div className='leftSectionItemIcon'>

                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-credit-card-icon lucide-credit-card"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
                </div>
                <div className='leftSectionItemText'>
                  Billing
                </div>
                <div className='leftSectionItemTooltip'>
                  <div className='leftSectionItemTooltipArrow'></div>
                  Billing
                </div>
              </div>

                 <div onClick={() => setProfileTabSelected(3)} className={profileTabSelected === 3 ? 'leftSectionItem leftSectionItemSelected' : 'leftSectionItem'}>
                <div className='leftSectionItemIcon'>

                
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-monitor-smartphone-icon lucide-monitor-smartphone"><path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8"/><path d="M10 19v-3.96 3.15"/><path d="M7 19h5"/><rect width="6" height="10" x="16" y="12" rx="2"/></svg>
                
                    </div>
                <div className='leftSectionItemText'>
                  Sessions
                </div>
                <div className='leftSectionItemTooltip'>
                  <div className='leftSectionItemTooltipArrow'></div>
                  Sessions
                </div>
              </div>


                 <div onClick={() => setProfileTabSelected(4)} className={profileTabSelected === 4 ? 'leftSectionItem leftSectionItemSelected' : 'leftSectionItem'}>
                <div className='leftSectionItemIcon'>

                

<svg xmlns="http://www.w3.org/2000/svg" width="18" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-triangle-alert-icon lucide-triangle-alert"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>


                    </div>
                <div className='leftSectionItemText'>
                  Danger Zone
                </div>
                <div className='leftSectionItemTooltip'>
                  <div className='leftSectionItemTooltipArrow'></div>
                     Danger Zone
                </div>
              </div>




            







            </div>

            :

            <div className='leftSectionTop'>
              <div onClick={() => setLeftSectionOpened(prev => !prev)} className='leftSectionCollapse'>
                <div className={leftSectionOpened ? 'leftSectionCollapseTitle' : 'leftSectionCollapseTitle leftSectionCollapseTitleHidden'}>
                  Navigation
                </div>
                <div className='leftSectionCollapseIcon'>

                  {
                    leftSectionOpened ?
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-menu-icon lucide-menu"><path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" /></svg>
                      :
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-menu-icon lucide-menu"><path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" /></svg>

                  }






                </div>

                <div className='leftSectionItemTooltip'>
                  <div className='leftSectionItemTooltipArrow'></div>
                  Expand
                </div>
              </div>

              <div className='leftSectionCollapseLine'></div>




              <NavLink to={'/discovery'} className={({ isActive }) => isActive ? 'leftSectionItem leftSectionItemSelected' : 'leftSectionItem'}>
                <div className='leftSectionItemIcon'>

                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height='20' viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-compass-icon lucide-compass"><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" /><circle cx="12" cy="12" r="10" /></svg>

                </div>
                <div className='leftSectionItemText'>
                  Discovery
                </div>
                <div className='leftSectionItemTooltip'>
                  <div className='leftSectionItemTooltipArrow'></div>
                  Discovery
                </div>
              </NavLink>




              <NavLink to={'/'} className={({ isActive }) => isActive ? 'leftSectionItem leftSectionItemSelected' : 'leftSectionItem'}>
                <div className='leftSectionItemIcon'>

                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="20" viewBox="0 0 24 22" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar-icon lucide-calendar"><path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /></svg>


                </div>
                <div className='leftSectionItemText'>
                  Radar
                </div>
                <div className='leftSectionItemTooltip'>
                  <div className='leftSectionItemTooltipArrow'></div>
                  Radar
                </div>
              </NavLink>







            </div>
        }





        <div className='leftSectionBottom'>



          <div ref={divRef}
            onClick={() => {
              if (!leftSectionOpened) {
                setLeftSectionOpened(true)
                setProfileMenuOpened(true)
              } else {
                setProfileMenuOpened(prev => !prev)
              }
            }}
            className="leftSectionProfile"
          >

            <div className={profileMenuOpened ? 'leftSectionProfileMenu' : 'leftSectionProfileMenu leftSectionProfileMenuHidden'}>
              <NavLink to={'/account'} className='leftSectionProfileMenuItem leftSectionProfileMenuItemA'>
                <div className='leftSectionProfileMenuItemIcon'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-icon lucide-user"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                </div>
                <div className='leftSectionProfileMenuItemText'>
                  Account Settings
                </div>
              </NavLink>
              <div onClick={async () => {
                await stackApp.signOut();
                setUser()
                navigate("/events");
              }} className='leftSectionProfileMenuItem'>


                <div className='leftSectionProfileMenuItemIcon'>

                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#dc2625" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-log-out-icon lucide-log-out"><path d="m16 17 5-5-5-5" /><path d="M21 12H9" /><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /></svg>

                </div>
                <div className='leftSectionProfileMenuItemText leftSectionProfileMenuItemTextB'>
                  Sign out
                </div>
              </div>
            </div>

            <div className='leftSectionProfilePicture'>
              {
                user ? user.displayName ? user.displayName[0] : user.primaryEmail[0] : 'P'
              }
            </div>
            <div className='leftSectionProfileName'>
              {user ? user.displayName ? user.displayName : user.primaryEmail : 'Profile'}
            </div>
          </div>



        </div>





      </div>






    </React.Fragment>
  )
}
