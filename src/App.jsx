import ActiveUsersList from "./ActiveUsers";
import Profile from "./profile";
import UserRole from "./UserRole";
import LogIn from "./login";
import  React, { useState } from "react";
import Dashboard from "./Dashboard";


function App() {
  const userData= {name: 'Joan', age: 22, gender:'female'}
  const [user, setUser] = useState(null)
  const handleLogin = (username) => {
    setUser(username)
  };
  const handleLogout = () => {
    setUser(null)
  }
  return (
        <>
      {user ? (
        <Dashboard username={user} onLogout={handleLogout} />
      ) : (
        <LogIn onLogIn={handleLogin} />
      )}
       <>
       {/* this is a comment */}
          <h1>Hello World</h1>
       <p>Getting Started With React</p>
       <h2>my name is Tahir</h2>
       <Profile user={userData}/>
       <UserRole role= "admin"/>
       <UserRole role= "editor"/>
       <UserRole role= "viewer"/>
       <ActiveUsersList/>
       <LogIn/>
       <Dashboard/>
       </>
   </>
  );
}

export default App