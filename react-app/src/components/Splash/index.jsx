import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { login, signUp } from "../../store/session";
import { Field, Brand, Icon, ErrorText } from "../../UI";
import { useAction } from "../../api";
import bird from "../../assets/bird-2.png";

const demos = [
  ["Owner", "hammertime@gmail.com", "password22"],
  ["Editor", "darkknight@gmail.com", "password4"],
  ["Viewer", "theoneandonly@gmail.com", "password4"],
  ["Dwigt", "dwigt@gmail.com", "password222"],
];
function Header() {
  const user = useSelector((s) => s.session.user);
  return (
    <header className="between public-top">
      <Brand />
      <nav className="inline">
        {user ? (
          <Link className="btn primary" to="/home">
            Open Swift <Icon name="arrow" />
          </Link>
        ) : (
          <>
            <Link className="btn" to="/login">
              Log in
            </Link>
            <Link className="btn primary" to="/sign-up">
              Sign up
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
export default function Landing() {
  const user = useSelector((s) => s.session.user);
  return (
    <div className="landing">
      <Header />
      <main className="intro">
        <div>
          <img className="hero-bird" src={bird} alt="" />
          <h1>
            Keep your team
            <br />
            in sync.
          </h1>
          <p>Plan projects, assign tasks, and share feedback in one workspace.</p>
          <div className="inline">
            <Link className="btn primary" to={user ? "/home" : "/sign-up"}>
              {user ? "Open Swift" : "Get started"}
              <Icon name="arrow" />
            </Link>
            {!user && (
              <Link className="btn" to="/login">
                Try a demo
              </Link>
            )}
          </div>
        </div>
      </main>
      <footer className="between">
        <a href="https://wasiqr-portfolio.onrender.com/">Made by Wasiq Rashid</a>
        <div className="inline">
          <a href="https://www.linkedin.com/in/wasiq-rashid-3164b2258/">LinkedIn</a>
          <a href="https://github.com/FatalBanana1">GitHub</a>
          <a href="https://www.youtube.com/@leetwh">YouTube</a>
        </div>
      </footer>
    </div>
  );
}
export function Auth({ signup }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { run, error, busy } = useAction();
  const [show, toggle] = useState(false);
  function authenticate(data, demo = false) {
    run(async () => {
      if (signup && !demo && data.password !== data.confirm)
        throw new Error("Passwords must match.");
      const errors = await dispatch(
        signup && !demo ? signUp(data) : login(data.email, data.password)
      );
      if (errors) throw new Error(Object.values(errors).join(" ") || "Check your credentials.");
      navigate("/home", { replace: true });
    });
  }
  return (
    <div className="landing">
      <Header />
      <main className="auth panel">
        <h1>{signup ? "Create an account" : "Welcome back"}</h1>
        <form
          className="auth-form"
          onSubmit={(e) => {
            e.preventDefault();
            authenticate(Object.fromEntries(new FormData(e.currentTarget)));
          }}
        >
          {signup && (
            <>
              <div className="pair">
                <Field label="First name">
                  <input name="firstName" required minLength="2" maxLength="20" pattern=".*\S.*" />
                </Field>
                <Field label="Last name">
                  <input name="lastName" required minLength="2" maxLength="20" pattern=".*\S.*" />
                </Field>
              </div>
              <Field label="Username">
                <input
                  name="username"
                  required
                  autoComplete="username"
                  minLength="4"
                  maxLength="20"
                  pattern=".*\S.*"
                />
              </Field>
            </>
          )}
          <Field label="Email">
            <input name="email" required autoComplete="email" type={signup ? "email" : "text"} />
          </Field>
          <Field label="Password">
            <input
              name="password"
              required
              type={show ? "text" : "password"}
              autoComplete={signup ? "new-password" : "current-password"}
              minLength={signup ? 6 : 1}
            />
          </Field>
          {signup && (
            <Field label="Confirm password">
              <input
                required
                name="confirm"
                type={show ? "text" : "password"}
                autoComplete="new-password"
              />
            </Field>
          )}
          <label className="inline">
            <input type="checkbox" checked={show} onChange={(e) => toggle(e.target.checked)} />
            Show password
          </label>
          <ErrorText error={error} />
          <button className="btn primary" disabled={busy}>
            {signup ? "Create account" : "Log in"}
          </button>
        </form>
        {signup ? (
          <Link className="text-link" to="/login">
            Already have an account? Log in
          </Link>
        ) : (
          <>
            <p>Try a demo account</p>
            <div className="pair">
              {demos.map(([role, email, password]) => (
                <button
                  className="btn"
                  key={role}
                  disabled={busy}
                  onClick={() => authenticate({ email, password }, true)}
                >
                  {role}
                </button>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
