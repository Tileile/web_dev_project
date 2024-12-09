import ProfileHero from '../../components/Profile/ProfileHero'
import OwnedListings from '../../components/Profile/OwnedListings'
import Messages from '../../components/Profile/Messages'

function Profile() {
  return (
    <div className="container md:mx-auto mx-0">
      <div className="bg-hint-of-green dark:bg-light-green rounded-lg p-6">
        <ProfileHero />
      </div>
      <div className="mt-6 w-full">
        <Messages />
      </div>
      <div className="mt-6">
        <OwnedListings />
      </div>
    </div>
  )
}

export default Profile
