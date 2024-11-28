import SignUp from '../pages/signUp/SignUpScreen'
import Login from '../pages/login/LoginPage'
import { useState } from 'react'
import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";
import Home from '../pages/home/Home';
import SearchPage from '../pages/SearchPage/SearchPage';
import Base from '../components/pageBase/Base'
import MakeAListing from '../pages/createListing/MakeAListing';
import Listing from '../pages/listing/Listing';
import Profile from '../pages/profile/Profile';
import Chat from '../pages/messages/messages';
import EditListing from '../components/Profile/EditListing';
import { Navigate } from 'react-router-dom';
import { useAuthContext } from '../hooks/useAuthContext';

function App() {
  const [_isSignUp, setSignUp] = useState(false);
  const openSignUp = () => setSignUp(true);
  const { data } = useAuthContext()



  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Base openSignUp={openSignUp} />}>
          <Route index element={<Home />} />
          <Route path='/search' element={<SearchPage />} />
          <Route path='item/:id' element={<Listing />} />

          <Route path='/' element={data.user ? <Outlet /> : <Navigate to="/login" />}>
            <Route path="/make-listing" element={<MakeAListing />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/messages' element={<Chat />} />
            <Route path='/profile/item/:id' element={<EditListing />} />
          </Route>

        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/sign-up" element={<SignUp />} />
      </Routes>

    </BrowserRouter>
  )
}

export default App
