import React, { useState } from 'react';
import './LoginPopup.css';
import { assets } from '../../assets/assets';

const LoginPopup = ({ setShowLogin }) => {
    const [currState, setCurrState] = useState('Login');

    return (
        <div className='login-popup-overlay'>
            <div className="login-popup-container">
                <form className="login-popup-form">
                    <div className="login-popup-title">
                        <h2>{currState}</h2>
                        <img
                            onClick={() => setShowLogin(false)}
                            src={assets.cross_icon}
                            alt="Close"
                        />
                    </div>

                    <div className="login-popup-inputs">
                        {currState === "sign up" && (
                            <input type="text" placeholder="Your Name" required />
                        )}
                        <input type="email" placeholder="Your Email" required />
                        <input type="password" placeholder="Password" required />
                    </div>

                    <button type="submit">
                        {currState === "sign up" ? "Create Account" : "Login"}
                    </button>

                    <div className="login-popup-condition">
                        <input type="checkbox" required />
                        <p>By continuing, I agree to the terms of use & privacy policy</p>
                    </div>

                    {currState === "Login" ? (
                        <p>
                            Create a new account?{' '}
                            <span onClick={() => setCurrState("sign up")}>
                                Click here
                            </span>
                        </p>
                    ) : (
                        <p>
                            Already have an account?{' '}
                            <span onClick={() => setCurrState("Login")}>
                                Login here
                            </span>
                        </p>
                    )}
                </form>
            </div>
        </div>
    );
};

export default LoginPopup;