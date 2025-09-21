import { getAuth, createUserWithEmailAndPassword,GoogleAuthProvider ,signInWithPopup } from "firebase/auth";
import app from '../firebase';
import { useState } from "react";

const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const SignupPage = () =>{
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const createUser = () => {
        createUserWithEmailAndPassword(auth, email, password).then(value => alert("Success"))
    };
    const createUserwithGoogle = () => {
        signInWithPopup(auth, provider)
    }

    return(
        <>
        <div className="signupPage">
            <h1>Signup User</h1>
            <label htmlFor="email">Email:</label>
            <input onChange={(e) => setEmail(e.target.value)} value={email} type="text" required placeholder="Enter your Email" />
            <label htmlFor="password">Password:</label>
            <input onChange={(e) => setPassword(e.target.value)} value={password} type="password" required placeholder="Enter your Passoword"/>
            <button onClick={createUser}>Sign Up</button>
            <br />
            <button onClick={createUserwithGoogle}>Sign in with Google</button>
        </div>
        </>
    )
}

export default SignupPage
