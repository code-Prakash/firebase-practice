import { useEffect ,useState} from "react";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import app from './firebase';
import SignupPage from './pages/Signup'
import SigninPage from './pages/Signin'
import './App.css'

const auth = getAuth(app);

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if(user){
        setUser(user);
        console.log("Hello",user);
      }else{
        setUser(null);
        console.log("You are logged out");
      }
    });
  }, []);
  if(user === null){
    return (
    <>
    <SignupPage />
    <SigninPage />
    </>
  )
  }

  return (
    <>
    <h1>Hello {user.email}</h1>
    <button onClick={() => signOut(auth)}>Logout</button>
    </>
  )
}

export default App
