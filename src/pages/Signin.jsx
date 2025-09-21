import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import app from '../firebase';
import { useState } from "react";

const auth = getAuth(app);
const SigninPage = () =>{
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const createUser = () => {
        signInWithEmailAndPassword(auth, email, password)
        .then(value => console.log("Sign in Success"))
        .catch(err => console.log(err));
    };

    return(
        <>
        <div className="signinPage">
            <h1>Signin User</h1>
            <label htmlFor="email">Email:</label>
            <input onChange={(e) => setEmail(e.target.value)} value={email} type="text" required placeholder="Enter your Email" />
            <label htmlFor="password">Password:</label>
            <input onChange={(e) => setPassword(e.target.value)} value={password} type="password" required placeholder="Enter your Passoword"/>
            <button onClick={createUser}>Sign in</button>
        </div>
        </>
    )
}

export default SigninPage
