import ProfileHero from '../../components/Profile/ProfileHero'
import OwnedListings from '../../components/Profile/OwnedListings'
import Messages from '../../components/Profile/Messages'

function Profile() {
  return (
    <div>

      <ProfileHero name="My username" bio="some description for some one looking at profile" avatarUrl={"https://avatar.iran.liara.run/public/37"} />
      <Messages />
      <OwnedListings />

    </div>
  )
}

export default Profile
