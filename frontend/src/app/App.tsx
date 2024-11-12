import FeaturedItem from '../components/FeaturedItem'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SignUp from '../components/SignUpScreen'
import { HtmlHTMLAttributes, useState } from 'react'


function App() {
  const [isSignUp, setSignUp] = useState(false);

  const showSignUpForm = () => setSignUp(true);
  const hideSignUpForm = () => setSignUp(false);


  return (
    <>
      <Navbar />

      <div className='flex flex-wrap container mx-auto justify-center'>
        {[...Array(10)].map((_, i) =>
          <FeaturedItem title={"Example Item " + (i + 1)} img={"https://picsum.photos/300?random=" + i} href='' price="100€" desc="Lorem ipsum dolor sit amet consectetur adipisicing elit. At accusantium quam dolores quasi praesentium ipsum a quia debitis doloremque unde nihil aliquam et voluptatum, quidem eveniet porro temporibus nobis odit!" />
        )}
      </div>

      <Footer onSignUpClick={showSignUpForm} />
      {isSignUp && (
        <div className="modal">
          <SignUp />
          <button onClick={hideSignUpForm}>Close</button>
        </div>
      )}
    </>
  )
}

export default App
