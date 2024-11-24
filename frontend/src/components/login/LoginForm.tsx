import React from 'react';
import { NavigateFunction } from 'react-router-dom';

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
        <div className="bold mb-8 flex flex-col">
          <label className="text-black">Username</label>
          <input
            className="w-full h-[2rem] rounded-lg items-center"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
            required
          />
        </div>
        <div className="bold mb-8 flex flex-col">
          <label className="text-black">Password</label>
          <input
            className="w-full h-[2rem] rounded-lg items-center"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </div>
        {error && <div>{error}</div>}
        <button
          className={`
          w-3/4 mx-auto mt-4 text-white 
          rounded-lg mt-2 p-2 flex flex-col items-center
          hover:bg-dark-green bg-light-green shadow-md font-bold
          ${isLoading ? "cursor-not-allowed bg-gray-400" : "hover:bg-dark-green"}
          `}
          type="submit"
          disabled={isLoading}

        >
          {isLoading ? "Loading..." : "Login"}
        </button>
      </form>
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
