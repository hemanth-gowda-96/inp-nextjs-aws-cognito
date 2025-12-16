import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "../lib/auth";
import { Card } from '../components/ui';
import { LogoutButton } from "../components/LogoutButton";
import { TestBackendButton } from "../components/TestBackendButton";
import styles from './page.module.css';

export default async function Home() {
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect('/signin');
    }

    return (
        <div className={styles.wrapper}>
            <nav className={`${styles.nav} glass-panel`}>
                <div className={`container ${styles.navContent}`}>
                    <div className={`${styles.logo} text-gradient`}>Billz</div>
                    <div className={styles.navLinks}>
                        <a href="#">Dashboard</a>
                        <a href="#">Invoices</a>
                        <a href="#">Settings</a>
                        <LogoutButton />
                    </div>
                </div>
            </nav>

            <main className="container animate-fade-in">
                <header className={styles.header}>
                    <h1>Dashboard Overview</h1>
                    <p className={styles.subtitle}>Welcome back, here&apos;s what&apos;s happening today.</p>
                    <TestBackendButton />
                </header>

                <div className={styles.grid}>
                    <Card className={styles.statCard}>
                        <h3>Total Revenue</h3>
                        <div className={`${styles.statValue} text-gradient`}>$45,231</div>
                        <p className={styles.statTrend}>+20.1% from last month</p>
                    </Card>
                    
                    <Card className={styles.statCard}>
                        <h3>Active Users</h3>
                        <div className={`${styles.statValue} text-gradient`}>2,350</div>
                        <p className={styles.statTrend}>+180 new users</p>
                    </Card>
                    
                    <Card className={styles.statCard}>
                        <h3>Pending Invoices</h3>
                        <div className={`${styles.statValue} text-gradient`}>12</div>
                        <p className={styles.statTrend}>Requires attention</p>
                    </Card>
                </div>

                <section className={styles.contentSection}>
                    <Card>
                        <h2>Recent Activity</h2>
                        <div className={styles.activityList}>
                            <div className={styles.activityItem}>
                                <div className={styles.activityIcon}></div>
                                <div>
                                    <h4>New invoice generated</h4>
                                    <p>Invoice #4920 sent to Client X</p>
                                </div>
                                <span className={styles.time}>2m ago</span>
                            </div>
                            <div className={styles.activityItem}>
                                <div className={styles.activityIcon}></div>
                                <div>
                                    <h4>Payment received</h4>
                                    <p>$1,200 from Client Y</p>
                                </div>
                                <span className={styles.time}>1h ago</span>
                            </div>
                            <div className={styles.activityItem}>
                                <div className={styles.activityIcon}></div>
                                <div>
                                    <h4>New user registration</h4>
                                    <p>User John Doe joined</p>
                                </div>
                                <span className={styles.time}>4h ago</span>
                            </div>
                        </div>
                    </Card>
                </section>
            </main>
        </div>
    );
}
