/**
 * LoginPage.jsx
 *
 * Dual-mode auth page — login panel (/login) + register panel (/register).
 *
 * Key design decisions:
 *  - URL is the single source of truth for which panel is visible.
 *    useLocation() drives isRegister instead of local useState.
 *    Toggle buttons use navigate() so the URL always reflects the view.
 *  - HR login uses Employee ID prefix detection (ADM/HRM/INT).
 *    Only HR credentials are written to the HR auth context.
 *    User-portal registration does NOT touch the HR auth context,
 *    which prevents PublicRoute from blocking /login and /register forever.
 *  - All action buttons have explicit type="button" to prevent accidental
 *    form submission in edge cases (e.g. keyboard Enter on a nested input).
 */
import { useState, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  BadgeCheck, Lock, User, Mail, X, ArrowLeft,
  Eye, EyeOff, ShieldCheck,
} from "lucide-react";
import logo from "../assets/logo.png";
import { ROLE_LABELS, ROLE_COLORS } from "../rbac/rbacConfig";
import {
  isValidEmployeeId,
  findEmployeeById,
  buildAuthUserFromEmployee,
  DEMO_ACCOUNTS,
} from "../rbac/employeeIdUtils";
import "./LoginPage.css";

// ── Small presentational components (defined outside — stable references) ────

function FormField({ label, children }) {
  return (
    <div className="field">
      {label && <label>{label}</label>}
      {children}
    </div>
  );
}

function getStrength(password) {
  if (!password) return { level: 0, label: "", color: "", bar: "" };
  let score = 0;
  if (password.length >= 8)           score++;
  if (/[A-Z]/.test(password))         score++;
  if (/[0-9]/.test(password))         score++;
  if (/[^A-Za-z0-9]/.test(password))  score++;
  if (score <= 1) return { level: 1, label: "Weak",   color: "#ef4444", bar: "#ef4444" };
  if (score <= 2) return { level: 2, label: "Medium", color: "#f97316", bar: "#f97316" };
  return           { level: 3, label: "Strong", color: "#22c55e", bar: "#22c55e" };
}

function StrengthBar({ password }) {
  const s = getStrength(password);
  if (!password) return null;
  return (
    <div style={{ marginTop: 6 }}>
      <div style={{ display: "flex", gap: 4, marginBottom: 4 }}>
        {[1, 2, 3].map((seg) => (
          <div
            key={seg}
            style={{
              height: 5, flex: 1, borderRadius: 99, transition: "background 0.25s",
              background: s.level >= seg ? s.bar : "#e2e8f0",
            }}
          />
        ))}
      </div>
      <p style={{ fontSize: 11, fontWeight: 700, color: s.color, margin: 0 }}>
        {s.label} password
        {s.level === 1 && " — add uppercase, numbers & symbols"}
        {s.level === 2 && " — add more variety to strengthen"}
        {s.level === 3 && " — great choice!"}
      </p>
    </div>
  );
}

function EyeToggle({ show, onToggle }) {
  return (
    <button
      type="button"
      tabIndex={-1}
      onClick={onToggle}
      style={{
        background: "none", border: "none", cursor: "pointer",
        padding: 0, color: "#49769F", flexShrink: 0, lineHeight: 0,
      }}
    >
      {show ? <EyeOff size={16} /> : <Eye size={16} />}
    </button>
  );
}

// ── Constants ─────────────────────────────────────────────────────────────────

const EMAIL_REGEX    = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LOGIN_PW_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

// ── Main component ────────────────────────────────────────────────────────────

export default function LoginPage() {
  const navigate      = useNavigate();
  const location      = useLocation();
  const { login }     = useAuth();           // HR auth context only

  /**
   * URL is the source of truth.
   * /register → show register panel.
   * /login (or anything else) → show login panel.
   *
   * Toggle buttons use navigate() so the URL always matches the visible panel.
   * This eliminates the URL/state desync bug where toggling panels didn't
   * update the address bar, causing refresh/back-button to show the wrong panel.
   */
  const isRegister = location.pathname === "/register";

  // ── Login form state ────────────────────────────────────────────────────────
  const [loginId,       setLoginId]       = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPw,   setShowLoginPw]   = useState(false);
  const [loginError,    setLoginError]    = useState("");

  // ── Register form state ─────────────────────────────────────────────────────
  const [regName,       setRegName]       = useState("");
  const [regEmail,      setRegEmail]      = useState("");
  const [regPassword,   setRegPassword]   = useState("");
  const [regConfirm,    setRegConfirm]    = useState("");
  const [showRegPw,     setShowRegPw]     = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [regError,      setRegError]      = useState("");

  const passwordStrength = useMemo(() => getStrength(regPassword), [regPassword]);
  const passwordsMatch   = regPassword !== "" && regPassword === regConfirm;
  const passwordMismatch = regConfirm  !== "" && regPassword !== regConfirm;

  const regValid =
    regName.trim().length >= 2 &&
    EMAIL_REGEX.test(regEmail.trim()) &&
    regPassword.length >= 8 &&
    passwordStrength.level >= 2 &&
    passwordsMatch &&
    termsAccepted;

  // ── Handlers ────────────────────────────────────────────────────────────────

  /**
   * handleLogin — called by the Login button.
   *
   * Path A — Employee ID (HR portal):
   *   ADM-001 / HRM-003 / INT-002  →  look up in EMPLOYEE_REGISTRY
   *   →  validate password  →  login to HR context  →  /hr/dashboard
   *
   * Path B — Email (User portal):
   *   user@example.com  →  validate format + password strength
   *   →  navigate to /user/dashboard  WITHOUT writing to HR auth context
   *   (prevents PublicRoute from blocking /login and /register forever)
   */
  function handleLogin() {
    setLoginError("");
    const identifier = loginId.trim();

    if (!identifier) {
      setLoginError("Please enter your Employee ID or email address.");
      return;
    }

    // Path A: Employee ID login ──────────────────────────────────────────────
    if (isValidEmployeeId(identifier)) {
      const employee = findEmployeeById(identifier);

      if (!employee) {
        setLoginError(
          `Employee ID "${identifier.toUpperCase()}" was not found. Check your ID and try again.`,
        );
        return;
      }

      if (!loginPassword) {
        setLoginError("Please enter your password.");
        return;
      }

      if (employee.password !== loginPassword) {
        setLoginError("Incorrect password. Please try again.");
        return;
      }

      // HR credentials → write to HR auth context → go to HR portal
      const userData = buildAuthUserFromEmployee(employee);
      login(userData);
      navigate("/hr/dashboard", { replace: true });
      return;
    }

    // Path B: Email login ────────────────────────────────────────────────────
    const email = identifier.toLowerCase();

    if (!EMAIL_REGEX.test(email)) {
      setLoginError(
        "Enter a valid Employee ID (e.g. ADM-001) or a valid email address.",
      );
      return;
    }

    if (!loginPassword) {
      setLoginError("Please enter your password.");
      return;
    }

    if (!LOGIN_PW_REGEX.test(loginPassword)) {
      setLoginError(
        "Password must be at least 8 characters with an uppercase letter, a number, and a symbol.",
      );
      return;
    }

    /**
     * IMPORTANT: do NOT call login() (HR auth context) for user-portal logins.
     * Calling login() would store { role: "user" } in the HR sessionStorage,
     * which causes PublicRoute to permanently redirect away from /login and
     * /register — trapping the user in the portal with no way back.
     *
     * The user portal manages its own authentication internally.
     */
    navigate("/user/dashboard", { replace: true });
  }

  /**
   * handleRegister — called by the "Create Account" button.
   *
   * Same isolation rule: do NOT touch the HR auth context for user-portal
   * registrations. Just navigate; the user portal's own AuthProvider will
   * handle authenticated state.
   */
  function handleRegister() {
    setRegError("");
    if (!regValid) return;
    // Navigate to user portal without writing to HR auth context.
    navigate("/user/dashboard", { replace: true });
  }

  /** One-click demo HR login — bypasses password check for convenience. */
  function handleDemoLogin(employee) {
    const userData = buildAuthUserFromEmployee(employee);
    login(userData);                              // HR auth context only
    navigate("/hr/dashboard", { replace: true });
  }

  // ── Render ──────────────────────────────────────────────────────────────────

  return (
    <div className="login-scene">
      <div className="scene-layer layer-one" />
      <div className="scene-layer layer-two" />
      <div className="scene-layer layer-three" />

      <div className={`auth-container ${isRegister ? "active" : ""}`}>

        {/* Back Home — SPA navigation, NOT an <a href> */}
        <button
          type="button"
          className="back-home"
          onClick={() => navigate("/")}
        >
          <ArrowLeft size={17} /> Back Home
        </button>

        {/* Close — same */}
        <button
          type="button"
          className="login-close"
          onClick={() => navigate("/")}
        >
          <X size={18} />
        </button>

        {/* ════════════════════════════ LOGIN PANEL */}
        <div className="form-panel login-panel">
          <img src={logo} alt="TalentFlow" className="login-logo" />
          <h1>Login</h1>
          <p className="auth-desc">
            Access your TalentFlow workspace and manage recruitment efficiently.
          </p>

          {/* Employee ID / Email ─────────────────────────────────────────── */}
          <FormField label="Employee ID / Email">
            <div className="field-box">
              <BadgeCheck size={18} />
              <input
                type="text"
                placeholder="ADM-001 or you@email.com"
                value={loginId}
                onChange={(e) => { setLoginId(e.target.value); setLoginError(""); }}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                autoComplete="username"
              />
            </div>
            <p style={{ fontSize: 11, color: "#64748b", margin: "4px 0 0", lineHeight: 1.5 }}>
              HR staff use Employee ID (e.g. <strong>ADM-001</strong>). Candidates use email.
            </p>
          </FormField>

          {/* Password ───────────────────────────────────────────────────── */}
          <FormField label="Password">
            <div className="field-box">
              <Lock size={18} />
              <input
                type={showLoginPw ? "text" : "password"}
                placeholder="Enter your password"
                value={loginPassword}
                onChange={(e) => { setLoginPassword(e.target.value); setLoginError(""); }}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                autoComplete="current-password"
              />
              <EyeToggle show={showLoginPw} onToggle={() => setShowLoginPw((v) => !v)} />
            </div>
          </FormField>

          {/* Error banner ───────────────────────────────────────────────── */}
          {loginError && (
            <div style={{
              padding: "10px 14px", borderRadius: 10, background: "#FEF2F2",
              border: "1px solid #FECACA", marginBottom: 4,
            }}>
              <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: "#DC2626" }}>
                {loginError}
              </p>
            </div>
          )}

          <div className="login-options">
            <label><input type="checkbox" /> Remember me</label>
            <span>Forgot Password?</span>
          </div>

          {/* type="button" prevents accidental form submission */}
          <button
            type="button"
            className="login-btn"
            onClick={handleLogin}
          >
            Login
          </button>

          {/* Demo credentials ───────────────────────────────────────────── */}
          <div style={{
            marginTop: 20, padding: "14px 16px", background: "#F0F7FF",
            borderRadius: 14, border: "1px solid #BDD8E9",
          }}>
            <p style={{
              fontSize: 11, fontWeight: 800, color: "#49769F",
              textTransform: "uppercase", letterSpacing: "0.1em", margin: "0 0 10px",
            }}>
              Demo Access — Click to Login
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {DEMO_ACCOUNTS.map((emp) => {
                const rc = ROLE_COLORS[emp.hrRole];
                return (
                  <button
                    key={emp.employeeId}
                    type="button"
                    onClick={() => handleDemoLogin(emp)}
                    style={{
                      display: "flex", alignItems: "center", gap: 10,
                      padding: "8px 12px", borderRadius: 10, cursor: "pointer",
                      background: "white", border: `1px solid ${rc.border}`,
                      textAlign: "left", transition: "all 0.15s",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = rc.bg; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "white"; }}
                  >
                    <div style={{
                      width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: rc.bg, fontSize: 11, fontWeight: 800, color: rc.text,
                    }}>
                      {emp.avatar}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: "#1e293b" }}>
                        {emp.name}
                      </p>
                      <p style={{ margin: 0, fontSize: 11, color: "#64748b" }}>
                        <span style={{ fontFamily: "monospace", fontWeight: 700, color: rc.text }}>
                          {emp.employeeId}
                        </span>
                        {" · "}{emp.jobTitle}
                      </p>
                    </div>
                    <span style={{
                      fontSize: 10, fontWeight: 800, padding: "2px 8px",
                      borderRadius: 99, background: rc.bg, color: rc.text,
                      border: `1px solid ${rc.border}`, whiteSpace: "nowrap",
                    }}>
                      {ROLE_LABELS[emp.hrRole]}
                    </span>
                  </button>
                );
              })}
            </div>
            <p style={{ fontSize: 10, color: "#94a3b8", margin: "10px 0 0", textAlign: "center" }}>
              Role is detected automatically from Employee ID prefix
            </p>
          </div>
        </div>

        {/* ════════════════════════════ REGISTER PANEL */}
        <div className="form-panel register-panel">

          {/* Sticky header */}
          <div className="register-header">
            <img src={logo} alt="TalentFlow" className="login-logo" />
            <h1>Register</h1>
            <p className="auth-desc">
              Create your TalentFlow account and start your hiring journey.
            </p>
          </div>

          {/* Scrollable body */}
          <div className="register-scroll-body">

            {/* Full Name */}
            <FormField label="Full Name">
              <div className="field-box">
                <User size={18} />
                <input
                  tabIndex={1}
                  type="text"
                  placeholder="Enter your full name"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                />
              </div>
            </FormField>

            {/* Email — uses Mail icon (imported above) */}
            <FormField label="Email">
              <div className="field-box">
                <Mail size={18} />
                <input
                  tabIndex={2}
                  type="email"
                  placeholder="you@gmail.com"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                />
              </div>
            </FormField>

            {/* Password + strength */}
            <FormField label="Password">
              <div className="field-box">
                <Lock size={18} />
                <input
                  tabIndex={3}
                  type={showRegPw ? "text" : "password"}
                  placeholder="Create a password"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                />
                <EyeToggle show={showRegPw} onToggle={() => setShowRegPw((v) => !v)} />
              </div>
              <StrengthBar password={regPassword} />
            </FormField>

            {/* Confirm Password */}
            <FormField label="Confirm Password">
              <div className="field-box">
                <ShieldCheck size={18} />
                <input
                  tabIndex={4}
                  type={showConfirmPw ? "text" : "password"}
                  placeholder="Re-enter your password"
                  value={regConfirm}
                  onChange={(e) => setRegConfirm(e.target.value)}
                />
                <EyeToggle
                  show={showConfirmPw}
                  onToggle={() => setShowConfirmPw((v) => !v)}
                />
              </div>
              {passwordMismatch && (
                <p style={{ color: "#ef4444", fontSize: 11, fontWeight: 700, margin: "4px 0 0" }}>
                  Passwords do not match
                </p>
              )}
              {passwordsMatch && (
                <p style={{ color: "#22c55e", fontSize: 11, fontWeight: 700, margin: "4px 0 0" }}>
                  ✓ Passwords match
                </p>
              )}
            </FormField>

            {/* Terms & Conditions */}
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10, margin: "10px 0 14px" }}>
              <input
                id="reg-terms"
                tabIndex={5}
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                style={{
                  width: 16, height: 16, marginTop: 2,
                  accentColor: "#0A4174", cursor: "pointer", flexShrink: 0,
                }}
              />
              <label
                htmlFor="reg-terms"
                style={{ fontSize: 12, color: "#475569", lineHeight: 1.6, cursor: "pointer", userSelect: "none" }}
              >
                I agree to the{" "}
                {/* e.preventDefault() stops <a href="#"> from scrolling to top */}
                <a
                  href="#terms"
                  onClick={(e) => e.preventDefault()}
                  style={{ color: "#2563EB", fontWeight: 700, textDecoration: "underline" }}
                >
                  Terms of Service
                </a>{" "}
                and{" "}
                <a
                  href="#privacy"
                  onClick={(e) => e.preventDefault()}
                  style={{ color: "#2563EB", fontWeight: 700, textDecoration: "underline" }}
                >
                  Privacy Policy
                </a>
              </label>
            </div>

            {/* Register error */}
            {regError && (
              <div style={{
                padding: "10px 14px", borderRadius: 10, background: "#FEF2F2",
                border: "1px solid #FECACA", marginBottom: 8,
              }}>
                <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: "#DC2626" }}>
                  {regError}
                </p>
              </div>
            )}

            {/* Create Account button */}
            <button
              type="button"
              tabIndex={6}
              onClick={handleRegister}
              disabled={!regValid}
              style={{
                width: "100%", height: 50, border: "none", borderRadius: 16,
                fontSize: 15, fontWeight: 800,
                cursor: regValid ? "pointer" : "not-allowed",
                transition: "all 0.25s ease",
                background: regValid
                  ? "linear-gradient(135deg,#001d39,#0a4174)"
                  : "#e2e8f0",
                color: regValid ? "#fff" : "#94a3b8",
                opacity: regValid ? 1 : 0.75,
                boxShadow: regValid ? "0 12px 32px rgba(0,29,57,0.28)" : "none",
                marginBottom: 4,
              }}
              onMouseEnter={(e) => {
                if (regValid) {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 18px 42px rgba(0,29,57,0.38)";
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = regValid
                  ? "0 12px 32px rgba(0,29,57,0.28)"
                  : "none";
              }}
            >
              {regValid ? "Create Account →" : "Complete all fields to continue"}
            </button>

          </div>{/* /register-scroll-body */}
        </div>{/* /register-panel */}

        {/* ════════════════════════════ TOGGLE PANEL
            Toggle buttons use navigate() — NOT setIsRegister().
            This keeps the URL in sync with the visible panel so that:
              • refreshing the page shows the correct form
              • the browser back/forward buttons work as expected
              • sharing the URL opens the right panel for the recipient
        */}
        <div className="toggle-panel">
          <div className="toggle-content login-message">
            <h2>Hello, Talent!</h2>
            <p>Don't have an account yet?</p>
            <button
              type="button"
              onClick={() => navigate("/register")}
            >
              Register
            </button>
          </div>
          <div className="toggle-content register-message">
            <h2>Welcome Back!</h2>
            <p>Already have an account?</p>
            <button
              type="button"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
