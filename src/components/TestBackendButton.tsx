"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import axios from "axios";
import { Button } from "./ui";

export const TestBackendButton = () => {
  const { data: session } = useSession();
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTestBackend = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    // Check for refresh token error
    if ((session as any)?.error === "RefreshAccessTokenError") {
      setError("Session expired. Please sign in again.");
      setLoading(false);
      return;
    }

    try {
      // Get the access token from the session
      const token = (session as any)?.accessToken;

      if (!token) {
        setError("No access token available. Please sign in again.");
        setLoading(false);
        return;
      }

      const response = await axios.get(
        "http://localhost:8080/api/auth-services/v2/auth/get-userinfo",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setResult(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Failed to fetch");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginTop: "1rem" }}>
      <Button onClick={handleTestBackend} disabled={loading}>
        {loading ? "Loading..." : "Test Backend API"}
      </Button>
      
      {error && (
        <div style={{ marginTop: "1rem", color: "var(--error)", padding: "1rem", background: "rgba(255,0,0,0.1)", borderRadius: "8px" }}>
          <strong>Error:</strong> {error}
        </div>
      )}
      
      {result && (
        <div style={{ marginTop: "1rem", padding: "1rem", background: "var(--glass-bg)", borderRadius: "8px" }}>
          <strong>Backend Response:</strong>
          <pre style={{ marginTop: "0.5rem", fontSize: "0.875rem" }}>
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};
