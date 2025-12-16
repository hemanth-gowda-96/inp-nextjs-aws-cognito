"use client";

import { signOut } from "next-auth/react";
import { Button } from "./ui";

export const LogoutButton = () => {
  return (
    <Button 
      variant="secondary" 
      style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
      onClick={() => signOut({ callbackUrl: '/signin' })}
    >
      Log Out
    </Button>
  );
};
