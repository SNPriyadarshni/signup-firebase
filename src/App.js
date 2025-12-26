import React, { useState } from "react";
import SignIn from "./SignIn";
import SignUp from "./SignUp";

function App() {
  const [isLogin, setIsLogin] = useState(true);

  return isLogin ? (
    <SignIn switchAuth={() => setIsLogin(false)} />
  ) : (
    <SignUp switchAuth={() => setIsLogin(true)} />
  );
}

export default App;
