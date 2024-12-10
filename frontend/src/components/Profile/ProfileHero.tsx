import user_img from '../../assets/user-image-black.svg';

function ProfileHero() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return (
        <div className="flex md:flex-row flex-col mx-auto p-6 bg-slate-200 dark:bg-slate-400 mb-16 md:mb-40 md:pb-8 w-3/4 rounded-b-lg" aria-label="Profile Hero">
            <div className="flex-col mx-auto md:mx-0" aria-label="User Info">
                <img
                    src={user_img}
                    alt={`${user.username}'s avatar`}
                    className="w-24 h-24 rounded-full mb-4"
                    aria-label="User Avatar"
                />
                <h1 className="text-xl font-bold" aria-label="Username">{user.username}</h1>
            </div>
            <p className="text-gray-600 dark:text-gray-200 text-center md:ml-[2rem]" aria-label="User Description">{}</p>
        </div>
    );
}

export default ProfileHero;