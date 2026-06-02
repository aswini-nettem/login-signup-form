import React,{useState} from 'react';
import Signup from './Signup';
import './App.css';

const App = () => {
    const[view, setView] = useState("login");
    const[name, setName] = useState("");
    const[email, setEmail] = useState("");
    const[pwd, setPwd] = useState("");
    const[emailErrMsg, setEmailErrMsg] = useState("");
    const[pwdErrMsg, setPwdErrMsg] = useState("");
    const[success, setSuccess] = useState(false)

    const handleLogin = () => {
        setView("login");
    }

    const handleSignup = () => {
        setView("signUp");
    }

    const handleLoginSubmit = (e) => {
        e.preventDefault();
        setEmailErrMsg("");
        setPwdErrMsg("");
        setSuccess(false)
        let isValid = true;
        if(email === "" || !email.includes("@")){
           setEmailErrMsg("email is invalid");
            isValid = false;
        }

        if(pwd === "" || pwd.length < 6){
            setPwdErrMsg("password is invalid")
            isValid = false;
        }

        if(isValid){
            setSuccess("true")
            setEmail("");
            setPwd("");
        }
    }
    
    return(
        <div className="container">
            <div className='card'>
                <h3>Form Submission</h3>
                <div className="tabs">
                    <button className={`tab-btn ${view === "login" ? "active" : ""}`} onClick={handleLogin}>Login</button>
                    <button className={`tab-btn ${view === "signUp" ? "active" : ""}`} onClick={handleSignup}>Sign up</button>
                </div>
                <div>
                    {
                        view === "login" ? (
                            <div>
                                <form onSubmit={handleLoginSubmit}>
                                    <div className="field">
                                        <label>Email</label>
                                        <input type="text"
                                               name="email" 
                                               placeholder="Enter email"
                                               value={email}
                                               onChange={(e) => setEmail(e.target.value)}
                                        />
                                        <p className="err-msg">{emailErrMsg}</p>
                                    </div>
                                    <div className="field">
                                        <label>Password</label>
                                        <input type="password"
                                               name="password" 
                                               placeholder="Enter password"
                                               value={pwd}
                                               onChange={(e)=>setPwd(e.target.value)}
                                        />
                                        <p className="err-msg">{pwdErrMsg}</p>
                                    </div>
                                    <button className="submit-btn">Login</button>
                                    {success && <p className="success-msg">Login successful!</p>}
                                </form>
                            </div>
                        ) : (
                            <div>
                                <Signup/>
                            </div>
                        )
                    }
                </div>
            </div>
        </div>
    )
}

export default App;
