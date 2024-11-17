import SignUp from '../components/SignUpScreen'
import Login from '../components/login/LoginPage'
import { HtmlHTMLAttributes, useState } from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from '../components/Home/Home'
import Footer from '../components/Footer';
import Header from '../components/Header';

function App() {
  const [isSignUp, setSignUp] = useState(false);

  const openSignUp = () => setSignUp(true);
  const closeSignUp = () => setSignUp(false);
  const [loggedIn, setLoggedIn] = useState<boolean>(false);

  return (
    <>
      <BrowserRouter>
        <Routes>

          <Route path="/">
            <Header loggedIn={loggedIn} />
            <Route index element={<Home />} />
            <Route path='/search' element={null} />
            <Footer openSignUp={openSignUp} />
          </Route>
          <Route path="/login" element={<Login setLoggedIn={setLoggedIn} />} />
        </Routes>
        <SignUp isOpen={isSignUp} onClose={closeSignUp} />
      </BrowserRouter>
    </>
  )
}

export default App
