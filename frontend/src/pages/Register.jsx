import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      await register(email, password, name);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gym-bg flex items-center justify-center px-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gym-green/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gym-blue/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-sm relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-gym-blue rounded-2xl mb-4 glow-blue">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5} className="w-7 h-7">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Fitnessa</h1>
          <p className="text-gym-muted text-sm mt-1">Start your fitness journey today</p>
        </div>

        {/* Card */}
        <div className="card p-6">
          <h2 className="text-xl font-bold text-white mb-2">Create your account</h2>
          <p className="text-gym-muted text-sm mb-6">
            You'll be automatically assigned the PPL (Push/Pull/Legs) program
          </p>

          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gym-muted mb-1.5">
                Name <span className="text-gym-muted/50">(optional)</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field"
                placeholder="Your name"
                autoComplete="name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gym-muted mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="you@example.com"
                required
                autoComplete="email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gym-muted mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                placeholder="Min 6 characters"
                required
                autoComplete="new-password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full mt-2 flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : null}
              {loading ? 'Creating account...' : 'Get started'}
            </button>
          </form>

          <p className="text-center text-gym-muted text-sm mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-gym-blue-bright hover:text-white transition-colors font-medium">
              Sign in
            </Link>
          </p>
        </div>

        {/* Plan preview */}
        <div className="mt-4 card p-4">
          <p className="text-xs text-gym-muted font-semibold uppercase tracking-wider mb-3">
            Your assigned program
          </p>
          <div className="grid grid-cols-7 gap-1">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
              <div
                key={i}
                className={`text-center py-2 rounded-lg text-xs font-bold ${
                  i === 6
                    ? 'bg-gym-surface text-gym-muted'
                    : i % 3 === 0
                    ? 'bg-blue-500/20 text-blue-300'
                    : i % 3 === 1
                    ? 'bg-purple-500/20 text-purple-300'
                    : 'bg-green-500/20 text-green-300'
                }`}
              >
                {day}
              </div>
            ))}
            {['Push', 'Pull', 'Legs', 'Push', 'Pull', 'Legs', 'Rest'].map((label, i) => (
              <div key={i} className="text-center text-[9px] text-gym-muted mt-0.5">
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
