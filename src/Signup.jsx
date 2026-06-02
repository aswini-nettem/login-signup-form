import React, {useState} from 'react';

const Signup = () => {
    const[name, setName] = useState("");
    const[email, setEmail] = useState("");
    const[pwd, setPwd] = useState("");
    const[confirmPwd, setConfirmPwd] = useState("");
    const[nameErrMsg, setNameErrMsg] = useState("");
    const[emailErrMsg, setEmailErrMsg] = useState("");
    const[pwdErrMsg, setPwdErrMsg] = useState("");
    const[confirmPwdErrMsg, setConfirmPwdErrMsg] = useState("");
    const[success, setSuccess] = useState(false);

    const handleChange=(e) => {
        const{name, value} = e.target;

        if(name==="name") setName(value);
        if(name==="email") setEmail(value);
        if(name==="password") setPwd(value);
        if(name==="confirmPassword") setConfirmPwd(value);
    }

    const handleSignupSubmit = (e) => {
        e.preventDefault();
        setNameErrMsg("");
        setEmailErrMsg("");
        setPwdErrMsg("");
        setConfirmPwdErrMsg("");
        let isValid = true;

        if(name === "") {
            setNameErrMsg("Enter name");
            isValid = false;
        }

        if(email === "" || !email.includes("@")){
            setEmailErrMsg("enter email");
            isValid = false;
        }

        if(pwd === "" || pwd.length < 6){
            setPwdErrMsg("enter password");
            isValid = false;
        }

        if(confirmPwd === "" || confirmPwd !== pwd){
            setConfirmPwdErrMsg('enter correct password');
            isValid = false;
        }

        if(isValid){
            setSuccess(true);
            setName("");
            setEmail("");
            setPwd("");
            setConfirmPwd("");
        }
    }
    
    return(
        <div>
            <div>
                <form onSubmit={handleSignupSubmit}>
                    <div className="field">
                        <label>Name</label>
                        <input type="text"
                               name="name" 
                               value={name}
                               placeholder="Enter name"
                               onChange={handleChange}
                        />
                        <p className="err-msg">{nameErrMsg}</p>
                    </div>
                    <div className="field">
                        <label>Email</label>
                        <input type="text"
                               name="email" 
                               value={email}
                               placeholder="Enter email"
                               onChange={handleChange}
                        />
                        <p className="err-msg">{emailErrMsg}</p>
                    </div>
                    <div className="field">
                        <label>Password</label>
                        <input type="password"
                               name="password" 
                               value={pwd}
                               placeholder="Enter password"
                               onChange={handleChange}
                        />
                        <p className="err-msg">{pwdErrMsg}</p>
                    </div>
                    <div className="field">
                        <label>Confirm Password</label>
                        <input type="password"
                               name="confirmPassword" 
                               value={confirmPwd}
                               placeholder="Confirm password"
                               onChange={handleChange}
                        />
                        <p className="err-msg">{confirmPwdErrMsg}</p>
                    </div>
                    <button className="submit-btn">SignUp</button>
                    {success && <p className="success-msg">User signed successfully</p>}
                </form>
            </div>
        </div>
    )
}

export default Signup;
