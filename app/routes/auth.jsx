// client/app/routes/auth.jsx
import React, { useState, useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import { motion } from "framer-motion";
import { Mail, Lock, User, Loader2 } from "lucide-react";

export default function Auth() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const { setUser, loading, setLoading, setError, error } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    useAuthStore.getState().loadUserFromStorage();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const endpoint = isSignUp ? "/auth/signup" : "/auth/login";
      const { data } = await api.post(endpoint, {
        email,
        password,
        ...(isSignUp && { name }),
      });

      setUser(data.user, data.token);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-8 w-full max-w-md border border-white/20"
      >
        <motion.h2
          key={isSignUp ? "signup" : "login"}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-2xl font-bold text-white text-center mb-6"
        >
          {isSignUp ? "Create Your Account" : "Welcome Back"}
        </motion.h2>

        {error && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-red-500/20 text-red-300 text-sm p-2 rounded-md mb-4"
          >
            {error}
          </motion.p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <div className="relative">
              <User className="absolute left-3 top-3 text-white/40" size={20} />
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-white/5 text-white pl-10 pr-4 py-2 rounded-lg border border-white/20 focus:border-purple-500 focus:ring focus:ring-purple-500/30 outline-none"
              />
            </div>
          )}

          <div className="relative">
            <Mail className="absolute left-3 top-3 text-white/40" size={20} />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-white/5 text-white pl-10 pr-4 py-2 rounded-lg border border-white/20 focus:border-purple-500 focus:ring focus:ring-purple-500/30 outline-none"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3 text-white/40" size={20} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-white/5 text-white pl-10 pr-4 py-2 rounded-lg border border-white/20 focus:border-purple-500 focus:ring focus:ring-purple-500/30 outline-none"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg transition"
          >
            {loading && <Loader2 className="animate-spin" size={18} />}
            {loading ? "Processing..." : isSignUp ? "Sign Up" : "Login"}
          </motion.button>
        </form>

        <p className="text-center text-sm text-white/70 mt-6">
          {isSignUp ? "Already have an account?" : "Don’t have an account?"}{" "}
          <button
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-purple-400 hover:text-purple-300 font-medium transition"
          >
            {isSignUp ? "Login" : "Sign Up"}
          </button>
        </p>
      </motion.div>
    </div>
  );
}
