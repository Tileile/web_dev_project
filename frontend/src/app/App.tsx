import FeaturedItem from '../components/FeaturedItem'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SignUp from '../components/SignUpScreen'
import Login from '../components/login/LoginPage'
import { HtmlHTMLAttributes, useState } from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import SearchBar from '../components/searchBar/SearchBar'
import SearchPage from '../components/search/SearchPage'


function App() {
  const [isSignUp, setSignUp] = useState(false);

  const openSignUp = () => setSignUp(true);
  const closeSignUp = () => setSignUp(false);
  const [loggedIn, setLoggedIn] = useState<boolean>(false);


  return (
    <>
      <BrowserRouter>
        <Header loggedIn={loggedIn} />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <SearchBar />
                <div className='flex flex-wrap container mx-auto justify-center'>
                  {[...Array(10)].map((_, i) =>
                    <FeaturedItem title={"Example Item " + (i + 1)} img={"https://picsum.photos/300?random=" + i} href='' price="100€" desc="Lorem ipsum dolor sit amet consectetur adipisicing elit. At accusantium quam dolores quasi praesentium ipsum a quia debitis doloremque unde nihil aliquam et voluptatum, quidem eveniet porro temporibus nobis odit!" />
                  )}
                </div>
              </>
            }
          />
          {!loggedIn && (
            <Route
              path="/login"
              element={<Login setLoggedIn={setLoggedIn} />}
            />
          )}
          <Route path='/search' element={<SearchPage />} />
        </Routes>


        <Footer openSignUp={openSignUp} />

        <SignUp isOpen={isSignUp} onClose={closeSignUp} />
      </BrowserRouter>
    </>
  )
}

export default App
