import { useState } from 'react';
import { Leaf, Lock, Eye, EyeOff } from 'lucide-react';
import { checkPassword, unlock } from '../lib/auth';

interface LoginGateProps {
  onSuccess: () => void;
}

export function LoginGate({ onSuccess }: LoginGateProps) {
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (checkPassword(password)) {
      unlock(remember);
      onSuccess();
    } else {
      setError('Wrong password. Please try again.');
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-earth-50 via-leaf-50 to-leaf-100">
      <div className="w-full max-w-md animate-slide-up">
        <div className="bg-white rounded-3xl shadow-xl border border-earth-200 overflow-hidden">
          <div className="bg-leaf-900 px-8 py-8 text-center text-white">
            <div className="w-14 h-14 rounded-2xl bg-leaf-600 flex items-center justify-center mx-auto mb-4">
              <Leaf className="w-8 h-8 text-leaf-100" />
            </div>
            <h1 className="text-2xl font-semibold font-malayalam">പാനേരി</h1>
            <p className="text-xs font-semibold tracking-wide text-red-300 uppercase mt-1">
              Mannuthi Agro Flower Nursery
            </p>
            <p className="text-xs text-leaf-300 font-malayalam mt-1">
              മണ്ണുത്തി ആഗ്രോ ഫ്ലവർ നഴ്സറി
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-5">
            <div className="flex items-center gap-2 text-earth-800">
              <Lock className="w-5 h-5 text-leaf-600" />
              <p className="font-medium">Private access — shop owners only</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-earth-800 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoFocus
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter shop password"
                  className="w-full px-4 py-3 pr-12 rounded-xl border border-earth-200 focus:ring-2 focus:ring-leaf-500 focus:border-leaf-500 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-earth-800/50 hover:text-earth-800"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
              {error && (
                <p className="text-sm text-rose-600 mt-2">{error}</p>
              )}
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 rounded border-earth-300 text-leaf-600 focus:ring-leaf-500"
              />
              <span className="text-sm text-earth-800">
                Remember on this device (phone / computer)
              </span>
            </label>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-leaf-600 text-white font-semibold hover:bg-leaf-700 shadow-lg shadow-leaf-600/25 transition-colors"
            >
              Open shop manager
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-earth-800/50 mt-4">
          Share the password only with the nursery owner and staff.
        </p>
        <p className="text-center text-[10px] text-earth-800/40 mt-1">
          Build: {typeof __BUILD_TIME__ !== 'undefined' ? __BUILD_TIME__.slice(0, 19) : 'dev'}
        </p>
      </div>
    </div>
  );
}
