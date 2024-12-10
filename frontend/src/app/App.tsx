import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";
import { Navigate } from 'react-router-dom';
import { useAuthContext } from '../hooks/useAuthContext';

import Login from '../pages/login/LoginPage'
import SignUp from '../pages/signUp/SignUpScreen'
import Home from '../pages/home/Home';
import SearchPage from '../pages/SearchPage/SearchPage';
import Base from '../components/pageBase/Base'
import MakeAListing from '../pages/createListing/MakeAListing';
import Listing from '../pages/listing/Listing';
import Profile from '../pages/profile/Profile';
import Messages from '../components/Profile/Messages';
import EditListing from '../components/Profile/EditListing';

function App() {
  const { data } = useAuthContext()

  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Base />}>
          <Route index element={<Home />} />
          <Route path='/search' element={<SearchPage />} />
          <Route path='item/:id' element={<Listing />} />
          <Route path='/' element={data.user ? <Outlet /> : <Navigate to="/login" />}>
            <Route path="/make-listing" element={<MakeAListing />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/profile/messages' element={<Messages />} />
            <Route path='/profile/item/:id' element={<EditListing />} />
          </Route>
        </Route>

        <Route path="/" element={data.user ? <Navigate to="/" /> : <Outlet />}>
          <Route path="/login" element={<Login />} />
          <Route path="/sign-up" element={<SignUp />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
