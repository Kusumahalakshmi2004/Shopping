import { useState } from 'react';
import axios from '../api';
import { ShoppingBag } from 'lucide-react';

export default function Login({ onLogin, onRegister }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const u = username.trim();
    const p = password;
    if (!u || !p) {
      setError('Please enter username and password.');
      setMessage('');
      return;
    }
    setMessage('');
    setError('');
    setLoading(true);
    try {
      if (isLogin) {
        const { data } = await axios.post('/users/login', { username: u, password: p });
        localStorage.setItem('token', data.token);
        onLogin();
      } else {
        await axios.post('/users', { username: u, password: p });
        setMessage('Account created. You can log in now.');
        setIsLogin(true);
      }
    } catch (err) {
      let msg = 'Something went wrong.';
      if (err.response?.status === 403) {
        msg = 'You cannot login on another device.';
      } else if (err.response?.status === 400) {
        msg = typeof err.response?.data === 'string' ? err.response.data : (isLogin ? 'Invalid username/password' : 'Username may already exist.');
      } else if (!err.response) {
        msg = 'Cannot reach server. Is the backend running at http://localhost:5000?';
      } else if (typeof err.response?.data === 'string') {
        msg = err.response.data;
      }
      setError(msg);
      window.alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-8">
        <div className="flex justify-center mb-6">
          <ShoppingBag className="w-12 h-12 text-indigo-600" />
        </div>
        <h1 className="text-2xl font-bold text-center text-slate-800 mb-6">
          {isLogin ? 'Sign in' : 'Create account'}
        </h1>
        {message && (
          <p className="text-sm text-green-600 mb-4 text-center">{message}</p>
        )}
        {error && (
          <p className="text-sm text-red-600 mb-4 text-center">{error}</p>
        )}
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={isLogin ? 'current-password' : 'new-password'}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 cursor-pointer"
          >
            {loading ? 'Please wait...' : isLogin ? 'Login' : 'Register'}
          </button>
        </form>
        <button
          type="button"
          onClick={() => {
            setIsLogin(!isLogin);
            setMessage('');
            setError('');
          }}
          className="w-full mt-4 text-sm text-indigo-600 hover:underline"
        >
          {isLogin ? "Don't have an account? Register" : 'Already have an account? Login'}
        </button>
      </div>
    </div>
  );
}
