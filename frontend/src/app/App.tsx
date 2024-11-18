import SignUp from '../components/SignUpScreen'
import Login from '../components/login/LoginPage'
import { HtmlHTMLAttributes, useState } from 'react'
import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";
import Home from '../components/Home/Home'
import Footer from '../components/Footer';
import Header from '../components/Header';
import SearchPage from '../components/search/SearchPage';
import MakeAListing from '../components/MakeAListing';

function Base({ loggedIn, openSignUp }: any) {
  return (
    <>
      <Header loggedIn={loggedIn} />
      <Outlet />
      <Footer openSignUp={openSignUp} />
    </>
  );
}

function App() {
  const [isSignUp, setSignUp] = useState(false);
  const [isMakeAListing, setMakeAListing] = useState(false);

  const openMakeAListing = () => setMakeAListing(true);
  const closeMakeAListing = () => setMakeAListing(false);

  const openSignUp = () => setSignUp(true);
  const closeSignUp = () => setSignUp(false);
  const [loggedIn, setLoggedIn] = useState<boolean>(true);

  return (
    <>
      <BrowserRouter>
        <Routes>

          <Route path="/" element={<Base loggedIn={loggedIn} openSignUp={openSignUp} />}>
            <Route index element={<Home />} />
            <Route path='/search' element={<SearchPage />} />
          </Route>

          <Route path="/login" element={<Login setLoggedIn={setLoggedIn} />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/make-listing" element={<MakeAListing />} />
        </Routes>
       
      </BrowserRouter>
    </>
  )
}

export default App
