"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  async function handleSignup() {
    setIsLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      toast.error(error.message);
      setIsLoading(false);
      return;
    }

    const { error: profileError } = await supabase
      .from("shop_profiles")
      .insert({
        shop_user_id: data.user.id,
        shop_username: username,
      });

    if (profileError) {
      toast.error(profileError.message);
      setIsLoading(false);
      return;
    }

    toast.success("Registration successful.");
    setIsLoading(false);
  }

  async function handleLogin() {
    setIsLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      toast.error(error.message);
      setIsLoading(false);
      return;
    }

    toast.success("Logged in.");
    router.push("/products");
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <section className="text-center mb-14">
        <p className="uppercase tracking-[0.3em] text-stone-500 mb-4">
          Account
        </p>

        <h1 className="text-5xl font-light tracking-tight mb-4">
          Login / Register
        </h1>

        <p className="text-stone-600 max-w-xl mx-auto">
          Access your account to manage orders, wishlist items and reviews.
        </p>
      </section>

      <div className="max-w-md mx-auto bg-white border border-[#E5E1DC] rounded-xl p-8">
        <div className="space-y-5">
          <div>
            <label className="block text-xs uppercase tracking-[0.2em] text-[#8D7B68] mb-2">
              Username
            </label>

            <input
              type="text"
              placeholder="Only needed for registration"
              className="
                w-full
                border
                border-[#E5E1DC]
                rounded-xl
                px-4
                py-3
                bg-[#F5F3F0]
                text-[#1A1A1A]
                placeholder:text-stone-400
                focus:outline-none
                focus:border-[#8D7B68]
              "
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.2em] text-[#8D7B68] mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="you@example.com"
              className="
                w-full
                border
                border-[#E5E1DC]
                rounded-xl
                px-4
                py-3
                bg-[#F5F3F0]
                text-[#1A1A1A]
                placeholder:text-stone-400
                focus:outline-none
                focus:border-[#8D7B68]
              "
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.2em] text-[#8D7B68] mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              className="
                w-full
                border
                border-[#E5E1DC]
                rounded-xl
                px-4
                py-3
                bg-[#F5F3F0]
                text-[#1A1A1A]
                placeholder:text-stone-400
                focus:outline-none
                focus:border-[#8D7B68]
              "
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            onClick={handleLogin}
            disabled={isLoading}
            className="
              w-full
              bg-[#8D7B68]
              text-white
              px-6
              py-3
              transition
              hover:bg-[#766452]
              disabled:bg-stone-300
              disabled:cursor-not-allowed
            "
          >
            {isLoading ? "Please wait..." : "Login"}
          </button>

          <button
            onClick={handleSignup}
            disabled={isLoading}
            className="
              w-full
              border
              border-[#E5E1DC]
              text-[#8D7B68]
              px-6
              py-3
              rounded-xl
              transition
              hover:border-[#B7A89A]
              hover:bg-[#F5F3F0]
              disabled:opacity-50
              disabled:cursor-not-allowed
            "
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
}
