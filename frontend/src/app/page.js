"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import supabase from "../lib/supabase";

export default function Home() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    async function getUserInfo() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        
        if (!session || !session.access_token) {
          router.push("/login");
          return;
        }

        const res = await fetch("http://127.0.0.1:8000/user/get_user_info", {
          method: "GET",
          headers: { 
            "Authorization": `Bearer ${session.access_token}`,
            "Accept": "application/json" 
          },
        });

        if (res.status === 401) {
          router.push("/login");
          return;
        }

        if (!res.ok) {
          const text = await res.text();
          setError(`Server error: ${res.status} ${text}`);
          return;
        }

        const data = await res.json();
        setUser(data);
      } catch (err) {
        setError(err.message || "Network error");
      } finally {
        setLoading(false);
      }
    }

    getUserInfo();
  }, [router]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  if (loading) return <div style={{ padding: 24 }}>Loading...</div>;
  if (error) return <div style={{ padding: 24, color: "red" }}>{error}</div>;
  if (!user) return null;

  return (
    <div style={{ padding: 24, fontFamily: "Inter, system-ui" }}>
      <h1>Welcome, {user.username || user.email}</h1>
      <pre style={{ background: "#f3f4f6", padding: 12, borderRadius: 8 }}>
        {JSON.stringify(user, null, 2)}
      </pre>
      <button onClick={handleLogout} style={{ marginTop: 12 }}>
        Logout
      </button>
    </div>
  );
}