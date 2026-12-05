   export default function Footer({ onDark = false }) {
  return (
    <p className={`foot${onDark ? ' dark' : ''}`}>
      <img
        className="logo"
        src="/static/brand/logo.png"
        alt="Rexx Hub Logo"
        width="22"
        height="22"
      />
      &copy; <b>Rexx Hub</b>
    </p>
  );
}

    </p>
  );
}
