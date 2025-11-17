import React, { useState } from "react";
import {useNavigate} from 'react-router-dom'
import { useStackApp } from "@stackframe/react";

export default function Login() {

  const navigate = useNavigate();

  const stackApp = useStackApp();
  const [email, setEmail] = useState("");

  const handleGoogleLogin = () => {
    stackApp.signInWithOAuth("google");
  };



  const [otpNonce, setOtpNonce] = useState()
  const [otpCode, setOtpCode] = useState()
  const [error, setError] = useState()
  const [msg, setMsg] = useState()

  const [isOtpLoading, setIsOtpLoading] = useState(false)
 

  const [loginTab, setLoginTab] = useState(1)


  const handleMagicLink = async () => {
    if (isValidEmail(email)) {
      setIsOtpLoading(true)
      setError()
      try {
        const result = await stackApp.sendMagicLinkEmail(email)
        if ((result)?.status === 'error') {
          throw new Error((result)?.error?.message || 'Failed to send code')
        }
        setOtpNonce((result)?.data?.nonce || null)
        setMsg(`Code has been sent to: ${email}`)
         setIsOtpLoading(false)
      } catch (err) {
        setError(err?.message || "Magic code sign-in failed")
         setIsOtpLoading(false)
        return
      }
    } else {
      setError('Please enter a valid Email!')
    }

  };


  const checkOtp = async () => {
    if (otpCode?.length == 6) {
     
     setIsOtpLoading(true)
    try {
      setMsg()
      const result = await stackApp.signInWithMagicLink((otpCode || "").toUpperCase() + otpNonce)
      if ((result)?.status === 'error') {
        throw new Error((result)?.error?.message || 'Invalid code')
      }
       navigate("/events");
    } catch (err) {
      setMsg()
      setError('Invalid code, please try again')
      setOtpCode("")
    } finally {
 setIsOtpLoading(false)
    }
   }else{
    alert('lol')
   }
  }

  const checkOtpAuto = async (otpCode) => {
    if (otpCode?.length == 6) {
     
     setIsOtpLoading(true)
    try {
      setMsg()
      const result = await stackApp.signInWithMagicLink((otpCode || "").toUpperCase() + otpNonce)
      if ((result)?.status === 'error') {
        throw new Error((result)?.error?.message || 'Invalid code')
      }
      navigate("/events");
    } catch (err) {
      setMsg()
      setError('Invalid code, please try again')
      setOtpCode("")
    } finally {
 setIsOtpLoading(false)
    }
   }else{
    alert('lol')
   }
  }


  const isValidEmail = (email) => {
    // Regular expression for basic email validation
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // Test the email string against the regular expression
    return emailPattern.test(email);
  }


  return (
    <React.Fragment>

      <div className="loginPage">
        <div className="loginForm">
          <div className="loginFormLogo">
            <svg viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20.9589 9.72417C21.9149 10.6801 22.4524 11.9762 22.4524 13.3277V17.7972C22.4524 20.3686 20.3673 22.4524 17.7967 22.4524H12.3649C11.6292 22.4524 10.9234 22.1595 10.4033 21.6394L7.0208 18.2573C6.72673 17.9633 6.56181 17.5655 6.56181 17.1491V15.1554C6.56181 14.7402 6.72673 14.3413 7.0208 14.0473L10.5336 10.5348H7.89381C7.47865 10.5348 7.07962 10.6997 6.78554 10.9938L4.91729 12.8618H4.91613L3.73061 11.6741C3.43768 11.3801 3.27276 10.9822 3.27276 10.5671V8.57451C3.27276 8.15939 3.43768 7.7604 3.73175 7.46636L5.60002 5.5983H4.02699C3.7998 5.5983 3.58183 5.68824 3.42154 5.84967L2.30981 6.96244H2.30865L1.73549 6.38819C1.48524 6.13796 1.34569 5.79894 1.34569 5.44493V3.82364C1.34569 3.46963 1.48639 3.13061 1.73664 2.88038L2.30865 2.30843H1.70666C1.58096 2.30843 1.46102 2.35802 1.37222 2.4468L0.946672 2.87231L0.686038 2.61171C0.597239 2.52291 0.547649 2.40299 0.547649 2.2773V1.01924C0.544189 0.758629 0.756386 0.547607 1.01702 0.547607H2.27636C2.40206 0.547607 2.52201 0.597192 2.6108 0.685982L2.87144 0.946588L3.27046 1.34557H5.44317C5.79722 1.34557 6.13743 1.48625 6.38768 1.73763L6.95969 2.31074L7.92495 3.2736H10.5659C10.9822 3.2736 11.3801 3.43849 11.6741 3.73253L12.8597 4.9191L14.5053 6.56347H14.5065V13.3589C14.5065 14.0956 14.7994 14.8014 15.3207 15.3226L15.6713 15.672L18.4806 18.481C19.0872 19.0875 20.1252 18.6585 20.1252 17.8007V13.3311C20.1252 12.5955 19.8322 11.8897 19.3121 11.3697L16.1534 8.21127L14.5076 6.56577H17.1498C17.565 6.56577 17.9639 6.73066 18.258 7.02471L20.1263 8.89278L20.9601 9.72649L20.9589 9.72417Z" fill="white" />
            </svg>
          </div>

          {
            !otpNonce ?
              <div className="loginTabs">
                <div onClick={() => setLoginTab(1)} className={loginTab === 1 ? "loginTabItem loginTabItemSelected" : "loginTabItem"}>
                  Log In
                </div>
                <div onClick={() => setLoginTab(2)} className={loginTab === 2 ? "loginTabItem loginTabItemSelected" : "loginTabItem"}>
                  Sign Up
                </div>
              </div>
              :
              null
          }


          {otpNonce ?
            <React.Fragment>
              <div className="loginHint">
                Code
              </div>
              <input key={'otp'} className="loginField" value={otpCode} onChange={(e) => {
    const value = e.target.value;
    setOtpCode(value);

    if (value.length === 6) {
      checkOtpAuto(value); // pass the correct string immediately
    }
  }} placeholder="Enter your 6-character code" />
            </React.Fragment> :
            <React.Fragment>
              <div className="loginHint">
                Email
              </div>
              <input key={'email'} className="loginField" value={email} onChange={(e) => { setEmail(e.target.value) }} placeholder="name@example.com" />
            </React.Fragment>}





          {
            error ? <div className="loginError">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#dc2625" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-x-icon lucide-circle-x"><circle cx="12" cy="12" r="10" /><path d="m15 9-6 6" /><path d="m9 9 6 6" /></svg>{error}
            </div> : null

          }

          {
            msg ? <div className="loginMsg">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#09d037" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check-icon lucide-circle-check"><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></svg>{msg}
            </div> : null

          }

          {
            !otpNonce ? 
            <div onClick={() => handleMagicLink()} className={isOtpLoading ? 'loginMagicButton loginMagicButtonOut' : 'loginMagicButton'}> {isOtpLoading ? <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-loader-icon lucide-loader"><path d="M12 2v4"/><path d="m16.2 7.8 2.9-2.9"/><path d="M18 12h4"/><path d="m16.2 16.2 2.9 2.9"/><path d="M12 18v4"/><path d="m4.9 19.1 2.9-2.9"/><path d="M2 12h4"/><path d="m4.9 4.9 2.9 2.9"/></svg> : 'Email me a code' } </div>
            :
             <div onClick={() => checkOtp()} className="loginMagicButton">{isOtpLoading ? <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-loader-icon lucide-loader"><path d="M12 2v4"/><path d="m16.2 7.8 2.9-2.9"/><path d="M18 12h4"/><path d="m16.2 16.2 2.9 2.9"/><path d="M12 18v4"/><path d="m4.9 19.1 2.9-2.9"/><path d="M2 12h4"/><path d="m4.9 4.9 2.9 2.9"/></svg> : 'Confirm' }</div>
          }

         
         {
          !otpNonce && !isOtpLoading ? 
           <div onClick={() => handleGoogleLogin()} className="loginGoogleButton"><svg fill="#fff" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M564 325.8C564 467.3 467.1 568 324 568C186.8 568 76 457.2 76 320C76 182.8 186.8 72 324 72C390.8 72 447 96.5 490.3 136.9L422.8 201.8C334.5 116.6 170.3 180.6 170.3 320C170.3 406.5 239.4 476.6 324 476.6C422.2 476.6 459 406.2 464.8 369.7L324 369.7L324 284.4L560.1 284.4C562.4 297.1 564 309.3 564 325.8z" /></svg>Continue with Google</div>

           :
           null
         }

         
          {
            loginTab === 1 ? <div className="loginTerms">By signing in, you agree to our <a target="_blank" href="#">Terms of Service</a> and <a target="_blank" href="#">Privacy Policy</a></div>
              :
              null
          }

          {
            loginTab === 2 ? <div className="loginTerms">By signing up, you agree to our <a target="_blank" href="#">Terms of Service</a> and <a target="_blank" href="#">Privacy Policy</a></div>
              :
              null
          }

        </div>
      </div>

    </React.Fragment>

  );
}