import FeaturedItem from '../components/FeaturedItem'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SignUp from '../components/SignUpScreen'
import MakeAListing from '../components/MakeAListing'
import { HtmlHTMLAttributes, useState } from 'react'


function App() {
  const [isSignUp, setSignUp] = useState(false);
  const [isMakeAListing, setMakeAListing] = useState(false);

  const openMakeAListing = () => setMakeAListing(true);
  const closeMakeAListing = () => setMakeAListing(false);

  const openSignUp = () => setSignUp(true);
  const closeSignUp = () => setSignUp(false);


  return (
    <>
      <Navbar openMakeAListing={openMakeAListing}/>

      <MakeAListing isOpen={isMakeAListing} onClose={closeMakeAListing} />

      <div className='flex flex-wrap container mx-auto justify-center'>
        {[...Array(10)].map((_, i) =>
          <FeaturedItem title={"Example Item " + (i + 1)} img={"https://picsum.photos/300?random=" + i} href='' price="100€" desc="Lorem ipsum dolor sit amet consectetur adipisicing elit. At accusantium quam dolores quasi praesentium ipsum a quia debitis doloremque unde nihil aliquam et voluptatum, quidem eveniet porro temporibus nobis odit!" />
        )}
      </div>

      <Footer openSignUp={openSignUp} />
      
      <SignUp isOpen={isSignUp} onClose={closeSignUp} />
    </>
  )
}

export default App
