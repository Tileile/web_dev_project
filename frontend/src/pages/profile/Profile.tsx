import ProfileHero from '../../components/Profile/ProfileHero'
import OwnedListings from '../../components/Profile/OwnedListings'


function Profile() {
  return (
    <div>

      <ProfileHero name="My username" bio="some description for some one looking at profile" avatarUrl={"https://avatar.iran.liara.run/public/37"} />
      <OwnedListings />

    </div>
  )
}

export default Profile
