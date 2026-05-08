import { FormEvent, useState } from "react";

type View = "login" | "dashboard";

const VALID_EMAIL = "tal@example.com";
const VALID_PASSWORD = "Password123!";

export function App() {
  const [view, setView] = useState<View>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (email === VALID_EMAIL && password === VALID_PASSWORD) {
      setErrorMessage("");
      setView("dashboard");
      return;
    }

    setErrorMessage("Invalid email or password");
  }

  function handleLogout() {
    setEmail("");
    setPassword("");
    setView("login");
  }

  if (view === "dashboard") {
    return (
      <main className="page-shell">
        <section className="card" data-testid="dashboard-page">
          <p className="eyebrow">AI Self-Healing QA Demo</p>
          <h1 data-testid="dashboard-title">Dashboard</h1>
          <p className="description">
            Login succeeded. This page will be used later to prove that healed locators still complete the real user flow.
          </p>

          <div className="stats-grid" aria-label="Automation health metrics">
            <article className="metric-card" data-testid="metric-total-tests">
              <span>Total Tests</span>
              <strong>24</strong>
            </article>
            <article className="metric-card" data-testid="metric-healed-tests">
              <span>Healed Tests</span>
              <strong>0</strong>
            </article>
            <article className="metric-card" data-testid="metric-blocked-healing">
              <span>Blocked Healing</span>
              <strong>0</strong>
            </article>
          </div>

          <button type="button" className="secondary-button" data-testid="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <section className="card" data-testid="login-page">
        <p className="eyebrow">AI Self-Healing QA Demo</p>
        <h1>Sign in to the QA dashboard</h1>
        <p className="description">
          Use the demo credentials to validate the baseline Playwright flow before adding self-healing.
        </p>

        <form onSubmit={handleLogin} className="login-form">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            data-testid="login-email"
            name="email"
            type="email"
            placeholder="tal@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            data-testid="login-password"
            name="password"
            type="password"
            placeholder="Password123!"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          {errorMessage ? (
            <p className="error-message" data-testid="login-error" role="alert">
              {errorMessage}
            </p>
          ) : null}

          <button type="submit" className="primary-button" data-testid="login-submit">
            Login
          </button>
        </form>
      </section>
    </main>
  );
}
