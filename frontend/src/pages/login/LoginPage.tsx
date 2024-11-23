import React, { useContext, useEffect, useReducer } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from '../../components/login/LoginForm';
import { UserContext } from '../../app/App';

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

const Login = () => {
  const { loggedIn, refresh } = useContext(UserContext);

  useEffect(() => {
    if (loggedIn) {
      navigate('/');
    }
  }, [loggedIn]);

  const [state, dispatch] = useReducer(reducer, initialState);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!state.username || !state.password) {
      dispatch({ type: 'SET_ERROR', payload: 'Please fill in both fields' });
      return;
    }

    try {
      const res = await fetch("/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: state.username,
          password: state.password,
        }),
      });

      const body = await res.json();

      if (res.status !== 200) {
        if (res.status === 500) {
          console.log(body["error"])
          dispatch({ type: 'SET_ERROR', payload: 'An unknown error occurred' });
          return;
        }
        dispatch({ type: 'SET_ERROR', payload: body["error"] || 'An unknown error occurred' });
        return;
      }

      dispatch({ type: 'RESET_ERROR' });
      refresh();
    } catch (err) {
      console.error(err);
      dispatch({ type: 'SET_ERROR', payload: 'An unknown error occurred' });
      return;
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-accent-bg p-6 rounded-lg shadow-lg">
        <h2 className="text-center mb-8 bold text-black text-xl">Login</h2>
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


