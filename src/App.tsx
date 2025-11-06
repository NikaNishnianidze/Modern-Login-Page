import { useState } from "react";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";

function App() {
  const [signUpActive, setSignUpActive] = useState<boolean>(false);
  return (
    <div className="flex flex-col items-center justify-center min-h-[100vh]">
      {signUpActive ? (
        <SignUp setSignUpActive={setSignUpActive} />
      ) : (
        <SignIn setSignUpActive={setSignUpActive} />
      )}
    </div>
  );
}

export default App;
