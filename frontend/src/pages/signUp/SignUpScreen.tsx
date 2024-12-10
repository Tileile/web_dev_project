import { useNavigate } from "react-router-dom";
import useSignup from "../../hooks/useSignup";

export default function SignUp() {
    const navigate = useNavigate();
    const {
        state,
        locations,
        isPasswordFocused,
        setPasswordFocused,
        handleSubmit,
        handleInputChange
    } = useSignup();

    const handleClose = () => {
        navigate('/');
    };

    return (
        <div className="fixed bg-accent-bg md:bg-white inset-0 flex items-center justify-center overflow-y-auto">


            <div className="bg-accent-bg rounded-md md:shadow-lg p-6 w-full max-w-md max-h-lg">
                <h2 className="text-2xl font-bold mb-2 text-center">
                    {state.isSubmitted ? "Thank you for signing up!" : "Sign up"}
                </h2>
                <h3 className="text-lg font-bold mb-2 text-center">
                    Please fill in all fields
                </h3>
                <form onSubmit={handleSubmit} className="flex flex-col space-y-2">
                    <div className="flex flex-col md:flex-wrap md:flex-row p-1 justify-between">
                        <label htmlFor="name" className="text-lg">Full Name:</label>
                        <input type="text"
                            placeholder=" Name"
                            value={state.name}
                            onChange={(e) => handleInputChange('name', e.target.value,)}
                            id="name"
                            className="rounded-md  pl-1"
                        />
                    </div>

                    <div className="flex flex-col md:flex-wrap md:flex-row p-1 justify-between">
                        <label htmlFor="username" className="text-lg">Username:</label>
                        <input type="text"
                            placeholder="Username"
                            value={state.username}
                            onChange={(e) => handleInputChange('username', e.target.value)}
                            id="username"
                            className="rounded-md pl-1"
                        />
                    </div>

                    <div className="flex flex-col md:flex-wrap md:flex-row p-1 justify-between relative">
                        <label htmlFor="password" className="text-lg">Password: </label>
                        <input type="password"
                            placeholder=" Password"
                            value={state.password}
                            onChange={(e) => handleInputChange('password', e.target.value,)}
                            id="password"
                            onFocus={() => setPasswordFocused(true)}
                            onBlur={() => setPasswordFocused(false)}
                            className={`rounded-md px-1 border border-3 ${state.passWordValid ? "border-green-500" : "border-red-500"} focus:outline-none focus:ring-0`}
                        />
                        <div
                            className={`absolute top-8 mt-1 w-full bg-gray-50 border border-gray-300 rounded-md shadow-lg p-3 text-sm text-gray-700 transition-all duration-300 ease-in-out transform ${isPasswordFocused ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}>
                            Password must contain at least 8 characters, one letter and one number
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row p-1 justify-between">
                        <label htmlFor="passwordAgain" className="text-lg">Repeat password: </label>
                        <input type="password"
                            placeholder=" Type password again"
                            value={state.passwordAgain}
                            onChange={(e) => handleInputChange('passwordAgain', e.target.value,)}
                            id="passwordAgain"
                            className={`rounded-md px-1 border border-3 ${state.psRepeatValid ? "border-green-500" : "border-red-500"} focus:outline-none focus:ring-0`}
                        />
                    </div>

                    <div className="flex flex-col md:flex-row p-1 justify-between">
                        <label htmlFor="phone" className="text-lg">Phone:</label>
                        <input type="text"
                            placeholder=" Phone"
                            value={state.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value,)}
                            id="phone"
                            className="rounded-md px-1"
                        />
                    </div>

                    <div className="flex flex-col md:flex-row p-1 justify-between">
                        <label htmlFor="email" className="text-lg">Email:</label>
                        <input type="email"
                            placeholder=" Email"
                            value={state.email}
                            onChange={(e) => handleInputChange('email', e.target.value,)}
                            id="email"
                            className="rounded-md px-1"
                        />
                    </div>

                    <div className="flex flex-col md:flex-row p-1 justify-between">
                        <label htmlFor="street" className="text-lg">Address</label>
                        <input type="text"
                            placeholder=" Street name and number"
                            value={state.street}
                            onChange={(e) => handleInputChange('street', e.target.value,)}
                            id="street"
                            className="rounded-md px-1"
                        />
                    </div>

                    <div className="flex flex-col md:flex-row p-1 justify-between">
                        <label htmlFor="postnro" className="text-lg">Post Number:</label>
                        <input type="text"
                            placeholder=" Post number"
                            value={state.postNumber}
                            onChange={(e) => handleInputChange('postNumber', e.target.value,)}
                            id="postNumber"
                            className="rounded-md px-1"
                        />
                    </div>

                    <div className="flex flex-col md:flex-row p-1 justify-between">
                        <label htmlFor="region" className="text-lg">Select region</label>
                        <select id="region-select"
                            value={state.region}
                            onChange={(e) => {
                                handleInputChange('region', e.target.value);
                                handleInputChange('city', "");
                            }}
                        >
                            <option value="" disabled>
                                Select Region
                            </option>
                            {locations.map((region) => (
                                <option key={region._id}
                                    value={region.name}>
                                    {region.name}
                                </option>
                            ))}

                        </select>
                    </div>

                    <div className="flex flex-col md:flex-row p-1 justify-between">
                        <label htmlFor="city" className="text-lg">City/Town:</label>
                        <select id="city-select"
                            value={state.city}
                            onChange={(e) => handleInputChange('city', e.target.value)}
                            disabled={!state.region}
                        >
                            <option value="" disabled>
                                Select City
                            </option>
                            {locations
                                .find(region => region.name === state.region)?.cities
                                .map((city, index) => (
                                    <option key={index} value={city}>
                                        {city}
                                    </option>
                                ))}
                        </select>
                    </div>

                    <button
                        type="submit"
                        disabled={!state.formValid}
                        className={`px-4 py-2 ${state.formValid ? " bg-dark-green text-white rounded-md hover:bg-light-green hover:text-accent-bg" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
                    >Create an account</button>

                </form>

                <button
                    className="absolute top-2 right-2 text-2xl text-gray-500 hover:text-black"
                    onClick={handleClose}
                >
                    &times;
                </button>
            </div>
        </div>
    );
}
