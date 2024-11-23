import SignUp from '../pages/signUp/SignUpScreen'
import Login from '../pages/login/LoginPage'
import { HtmlHTMLAttributes, useState } from 'react'
import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";
import Home from '../pages/home/Home';
import SearchPage from '../pages/SearchPage/SearchPage';
import Base from '../components/pageBase/Base'
import MakeAListing from '../pages/createListing/MakeAListing';
import Listing from '../pages/listing/Listing';
import Profile from '../pages/profile/Profile';
import EditListing from '../components/Profile/EditListing';


function App() {
  const [isSignUp, setSignUp] = useState(false);
  const [isMakeAListing, setMakeAListing] = useState(false);

  const openMakeAListing = () => setMakeAListing(true);
  const closeMakeAListing = () => setMakeAListing(false);

  const openSignUp = () => setSignUp(true);
  const closeSignUp = () => setSignUp(false);
  const [loggedIn, setLoggedIn] = useState<boolean>(false);

  return (
    <>
      <BrowserRouter>
        <Routes>

          <Route path="/" element={<Base loggedIn={loggedIn} openSignUp={openSignUp} />}>
            <Route index element={<Home />} />
            <Route path='/search' element={<SearchPage />} />
            <Route path='item/:id' element={<Listing />} />
            <Route path="/make-listing" element={<MakeAListing />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/profile/item/:id' element={<EditListing />} />
          </Route>

          <Route path="/login" element={<Login setLoggedIn={setLoggedIn} />} />
          <Route path="/sign-up" element={<SignUp />} />
        </Routes>

      </BrowserRouter>
    </>
  )
}

export default App
