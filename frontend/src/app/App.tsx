import SignUp from '../components/SignUpScreen'
import Login from '../components/login/LoginPage'
import { HtmlHTMLAttributes, useState } from 'react'
import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";
import Home from '../components/home/Home'
import SearchPage from '../components/search/SearchPage';
import Base from '../components/pageBase/Base'
import MakeAListing from '../components/listing/MakeAListing';
import Listing from '../components/listing/Listing';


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
            <Route path='item/:id' element={<Listing />} />
            <Route path="/make-listing" element={<MakeAListing />} />
          </Route>

          <Route path="/login" element={<Login setLoggedIn={setLoggedIn} />} />
          <Route path="/sign-up" element={<SignUp />} />
        </Routes>

      </BrowserRouter>
    </>
  )
}

export default App
