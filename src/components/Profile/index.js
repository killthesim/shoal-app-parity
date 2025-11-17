import React, { use, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'




export default function Profile({ profileTabSelected, user, setUser }) {

  const navigate = useNavigate()


  return (
    <React.Fragment>
      <div className='profilePage'>

        <div className='profilePageTitle'>

          Account Settings

          <div onClick={() => navigate('/')} className='profilePageTitleExit'>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x-icon lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>Exit
          </div>

        </div>

        {
          profileTabSelected === 1 ?

            <React.Fragment>

              <div className='profilePageSubTitle'>
                <div className='profilePageSubTitleIcon'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-icon lucide-user"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                </div>
                <div className='profilePageSubTitleText'>
                  <div className='profilePageSubTitleTextLineA'>
                    Profile
                  </div>
                  <div className='profilePageSubTitleTextLineB'>
                    Manage your public profile information
                  </div>
                </div>
              </div>

              <div className='profilePageProfileSection'>
                <div className='profilePageProfileSectionTop'>
                  <div className='profilePageProfileSectionTopImage'>
 {
                user ? user.displayName ? user.displayName[0] : user.primaryEmail[0] : 'P'
              }
                  </div>
                  <div className='profilePageProfileSectionTopInfo'>
                    <div className='profilePageProfileSectionTopInfoTitle'>
                      Profile Photo
                    </div>

                    <div className='profilePageProfileSectionTopInfoSubTitle'>
                      Update your avatar image
                    </div>

                    <div className='profilePageProfileSectionTopInfoButtons'>
                      <div className='profilePageProfileSectionTopInfoButton'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-upload-icon lucide-upload"><path d="M12 3v12" /><path d="m17 8-5-5-5 5" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /></svg>Upload Photo
                      </div>

                      <div className='profilePageProfileSectionTopInfoButtonB'>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash-icon lucide-trash"><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M3 6h18" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>Remove
                      </div>
                    </div>
                  </div>
                </div>

                <div className='profilePageProfileSectionBody'>
                <div className='profilePageProfileSectionBodyHalf profilePageProfileSectionBodyHalfA'>
                    <div className='profilePageProfileSectionBodyHint'>
                    Display Name
                  </div>
                  <input className='profilePageProfileSectionBodyField' placeholder='Your name' />
                </div>
                 <div className='profilePageProfileSectionBodyHalf'>
                    <div className='profilePageProfileSectionBodyHint'>
                   Email Address
                  </div>
                  <div className='profilePageProfileSectionBodyField'> {user ? user?.primaryEmail : 'Email' }<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-badge-check-icon lucide-badge-check"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/></svg></div>
                </div>

                 <div className='profilePageProfileSectionBodyFull'>
                     <div className='profilePageProfileSectionBodyHint'>
                    Bio
                  </div>

                   <textarea className='profilePageProfileSectionBodyTextField' placeholder='Tell us about yourself...' />
                 
                 </div>

                 <div className='profilePageProfileSectionButton'>
                  Save Changes
                 </div>
                </div>
              </div>


            </React.Fragment>


            :

            null

        }


        {
          profileTabSelected === 2 ?
          <React.Fragment>
             <div className='profilePageSubTitle'>
                <div className='profilePageSubTitleIcon'>
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3af0a1ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-credit-card-icon lucide-credit-card"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
                </div>
                <div className='profilePageSubTitleText'>
                  <div className='profilePageSubTitleTextLineA'>
                    Billing
                  </div>
                  <div className='profilePageSubTitleTextLineB'>
                    Manage your subscription
                  </div>
                </div>
              </div>

               <div className='profilePageProfileSection'>
                <div className='billingPlanItem'>
                  <div className='billingPlanItemLeft'>
                      <div className='billingPlanItemLeftTitle'>
                        Current Plan
                      </div>
                       <div className='billingPlanItemLeftPlan'>
                      Free Trial
                      </div>
                  </div>

                    <div className='billingPlanItemRight'>
                          <div className='billingPlanItemRightButton'>
                              Upgrade
                          </div>
                    </div>
                </div>
               </div>
          </React.Fragment>
          :
          null
        }


          {
          profileTabSelected === 3 ?
          <React.Fragment>
             <div className='profilePageSubTitle'>
                <div className='profilePageSubTitleIcon'>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#b496ffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-monitor-smartphone-icon lucide-monitor-smartphone"><path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8"/><path d="M10 19v-3.96 3.15"/><path d="M7 19h5"/><rect width="6" height="10" x="16" y="12" rx="2"/></svg>
                </div>
                <div className='profilePageSubTitleText'>
                  <div className='profilePageSubTitleTextLineA'>
                    Sessions
                  </div>
                  <div className='profilePageSubTitleTextLineB'>
                    Manage your active login sessions
                  </div>
                </div>
              </div>

               <div className='profilePageProfileSection'>
                <div className='billingPlanItem'>
                  <div className='billingPlanItemLeft'>
                      <div className='billingPlanItemLeftTitle'>
                       Current Session
                      </div>
                       <div className='billingPlanItemLeftPlan billingPlanItemLeftPlanMedium'>
                      macOS · Chrome · San Francisco, CA
                      </div>
                       <div className='billingPlanItemLeftPlan billingPlanItemLeftPlanMedium billingPlanItemLeftPlanMediumBottom'>
                      {user ?   ((t => {
                        const diff = Math.floor((Date.now() - new Date(t).getTime()) / 60000);
                        return diff < 60
                          ? `${diff} minute${diff !== 1 ? 's' : ''} ago`
                          : diff < 1440
                            ? `${Math.floor(diff / 60)} hour${Math.floor(diff / 60) !== 1 ? 's' : ''} ago`
                            : new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                      })(user?.signedUpAt)) : 'Active'}
                      </div>
                  </div>

                    <div className='billingPlanItemRight'>
                          <div className='billingPlanItemRightButton billingPlanItemRightButtonNoTouch'>
                              Active
                          </div>
                    </div>
                </div>
               </div>
          </React.Fragment>
          :
          null
        }


          {
          profileTabSelected === 4 ?
          <React.Fragment>
             <div className='profilePageSubTitle'>
                <div className='profilePageSubTitleIcon'>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#dc2625" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-triangle-alert-icon lucide-triangle-alert"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
                </div>
                <div className='profilePageSubTitleText'>
                  <div className='profilePageSubTitleTextLineA profilePageSubTitleTextLineAred'>
                   Danger Zone
                  </div>
                  <div className='profilePageSubTitleTextLineB'>
                   Irreversible and destructive actions
                  </div>
                </div>
              </div>

              <div className='deletePlanItem'>
                  <div className='billingPlanItemLeft billingPlanItemLeftDel'>
          
                       <div className='billingPlanItemLeftDelete'>
                      Delete Account
                      </div>
                       <div className='billingPlanItemLeftPlan billingPlanItemLeftPlanMedium billingPlanItemLeftPlanMediumBottom billingPlanItemLeftPlanMediumBottomDelete'>
Permanently delete your account and all associated data. This action cannot be undone.
                       </div>
                  </div>

                    <div onClick={() => {user.delete(); setUser()}} className='billingPlanItemRight billingPlanItemRightDelete'>
                          <div className='billingPlanItemRightButton billingPlanItemRightButtonRed'>
                              Delete Account
                          </div>
                    </div>
                </div>
          </React.Fragment>
          :
          null
        }





      </div>
    </React.Fragment>
  )
}
