import SignUp from '../pages/signUp/SignUpScreen'
import Login from '../pages/login/LoginPage'
import { HtmlHTMLAttributes, useState, useEffect, createContext, useReducer } from 'react'
import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";
import Home from '../pages/home/Home';
import SearchPage from '../pages/SearchPage/SearchPage';
import Base from '../components/pageBase/Base'
import MakeAListing from '../pages/createListing/MakeAListing';
import Listing from '../pages/listing/Listing';
import Profile from '../pages/profile/Profile';
import EditListing from '../components/Profile/EditListing';
import { User, ApiError } from '../types';

type UserContextType = {
  loggedIn: boolean;
  user: User | null;
  refresh: () => void;
}

export const UserContext: React.Context<UserContextType> = createContext<UserContextType>({ loggedIn: false, user: null, refresh: () => { } });
export const RefreshUserContext = createContext<() => void>(() => { });

function App() {
  const [isSignUp, setSignUp] = useState(false);
  const [isMakeAListing, setMakeAListing] = useState(false);

  const openMakeAListing = () => setMakeAListing(true);
  const closeMakeAListing = () => setMakeAListing(false);

  const openSignUp = () => setSignUp(true);
  const closeSignUp = () => setSignUp(false);

  const [upd, updateUser] = useReducer((x: number) => x + 1, 0);
  const [user, setUser] = useState<UserContextType>({ loggedIn: false, user: null, refresh: updateUser });

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/user/whoami");
        const data: User | ApiError = await res.json();

        if (res.status === 200 && (data as User)) {
          setUser({
            loggedIn: true,
            user: data as User,
            refresh: user.refresh
          })
        } else {
          setUser({
            loggedIn: false,
            user: null,
            refresh: user.refresh
          })
        }
      } catch (error: any) {
        console.error(error, error.stack);
      }
    })();
  }, [upd])

  return (
    <UserContext.Provider value={user}>
      <BrowserRouter>
        <Routes>

          <Route path="/" element={<Base openSignUp={openSignUp} />}>
            <Route index element={<Home />} />
            <Route path='/search' element={<SearchPage />} />
            <Route path='item/:id' element={<Listing />} />
            <Route path="/make-listing" element={<MakeAListing />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/profile/item/:id' element={<EditListing />} />
          </Route>

          <Route path="/login" element={<Login />} />
          <Route path="/sign-up" element={<SignUp />} />
        </Routes>

      </BrowserRouter>
    </UserContext.Provider>
  )
}

export default App
