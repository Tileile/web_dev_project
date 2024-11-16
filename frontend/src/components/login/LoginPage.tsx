import React, { useReducer, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from './LoginForm';


interface LoginProps {
  setLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
}

interface State {
  username: string;
  password: string;
  error: string;
}

type Action =
  | { type: 'SET_USERNAME'; payload: string }
  | { type: 'SET_PASSWORD'; payload: string }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'RESET_ERROR' };

const initialState: State = {
  username: '',
  password: '',
  error: '',
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'SET_USERNAME':
      return { ...state, username: action.payload };
    case 'SET_PASSWORD':
      return { ...state, password: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'RESET_ERROR':
      return { ...state, error: '' };
    default:
      return state;
  }
};

const Login: React.FC<LoginProps> = ({ setLoggedIn }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!state.username || !state.password) {
      dispatch({ type: 'SET_ERROR', payload: 'Please fill in both fields' });
      return;
    }

    dispatch({ type: 'RESET_ERROR' });
    console.log('Login successful', { username: state.username, password: state.password });

    setLoggedIn(true);
    navigate('/');
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-dark-green p-6 rounded-lg shadow-lg">
        <h2 className="bold mb-8 text-center text-white">Login</h2>
        <LoginForm
          username={state.username}
          password={state.password}
          error={state.error}
          setUsername={(value) => dispatch({ type: 'SET_USERNAME', payload: value })}
          setPassword={(value) => dispatch({ type: 'SET_PASSWORD', payload: value })}
          handleSubmit={handleSubmit}
          navigate={navigate}
        />
      </div>
    </div>
  );
};


export default Login;


