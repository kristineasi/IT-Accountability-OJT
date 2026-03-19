interface HeaderBarProps {
  localMode: boolean;
  title?: string;
  userEmail?: string;
  onLogout?: () => void;
}

export const HeaderBar = ({
  title = "IT Accountability Form",
  userEmail,
  onLogout
}: HeaderBarProps) => {
  return (
    <header className="header-bar">
      <div className="header-logo">
        <img src="/assets/mdclogo.png?v=20260319" alt="MDC logo" className="header-logo-image" />
        <div className="header-copy">
          <p className="eyebrow">IT Department</p>
          <h1>{title}</h1>
        </div>
      </div>
      <div className="header-actions">
        <div className="avatar-badge">
          <span className="avatar-dot" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none">
              <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.8" />
              <path d="M4.5 17c.4-2.2 2.2-3.6 4.5-3.6s4.1 1.4 4.5 3.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="16.8" cy="9" r="2.2" stroke="currentColor" strokeWidth="1.6" />
              <path d="M14.8 16.2c.3-1.6 1.5-2.6 3.1-2.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </span>
          <p>{userEmail || "Admin"}</p>
        </div>
        {onLogout && (
          <button type="button" className="ghost" onClick={onLogout}>
            Logout
          </button>
        )}
      </div>
    </header>
  );
};
