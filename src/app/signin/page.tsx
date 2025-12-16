"use client";

import { signIn } from 'next-auth/react';
import { Card, Button } from '../../components/ui';
import styles from './signin.module.css';

export default function SignIn() {
    
    const handleSignIn = () => {
        signIn('cognito', { callbackUrl: '/' });
    };

    return (
        <div className={styles.container}>
            <Card className={`${styles.card} animate-fade-in`}>
                <div className={styles.header}>
                    <h1 className="text-gradient">Welcome Back</h1>
                    <p className={styles.subtitle}>Sign in to continue to your dashboard</p>
                </div>

                <div className={styles.form}>
                    <Button onClick={handleSignIn}>Sign In with Cognito</Button>
                </div>

                <div className={styles.footer}>
                   <p>Protected by AWS Cognito</p>
                </div>
            </Card>
        </div>
    );
}
