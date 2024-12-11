import React from 'react';
import { NavigateFunction } from 'react-router-dom';
import LoginFormField from './LoginFormField';

interface LoginFormProps {
  username: string;
  password: string;
  error: string;
  setUsername: (value: string) => void;
  setPassword: (value: string) => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  navigate: NavigateFunction;
  isLoading: boolean;
}

const LoginForm: React.FC<LoginFormProps> = ({
  username,
  password,
  error,
  setUsername,
  setPassword,
  handleSubmit,
  navigate,
  isLoading
}) => {
  return (
    <div>
      <form className="px-8" onSubmit={handleSubmit}>
        {/* Username input field */}
        <LoginFormField label='Username' placeholder='Enter your username' type='text' value={username} setValue={setUsername} />

        {/* Password input field */}
        <LoginFormField label='Password' placeholder='Enter your password' type='password' value={password} setValue={setPassword} />

        {/* Error message display */}
        {error && <div>{error}</div>}

        {/* Submit button */}
        <button
          className={`
        w-3/4 mx-auto text-white 
        rounded-lg mt-2 p-2 flex flex-col items-center
        hover:bg-dark-green bg-light-green dark:hover:bg-hint-of-green dark:bg-accent-bg hover:text-black shadow-md font-bold
        ${isLoading ? "cursor-not-allowed bg-gray-400" : "hover:bg-dark-green"}
        `}
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? "Loading..." : "Login"}
        </button>
      </form>

      {/* Cancel button */}
      <button
        className="
        w-full sm:w-1/2 mx-auto mt-4 
        text-white rounded-lg p-2 flex flex-col 
        items-center bg-gray-400
        hover:bg-gray-600 shadow-md shadow-gray-300 font-bold
      "
        onClick={() => navigate("/")}
      >
        Cancel
      </button>
    </div>
  );
};

export default LoginForm;
