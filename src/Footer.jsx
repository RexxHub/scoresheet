export default function Footer({ onDark = false }) {
  return (
    <p className={`foot${onDark ? ' dark' : ''}`}>
      <img
        className="logo"
        src={`${import.meta.env.BASE_URL}brand/logo.png`}
        alt="Rexx Hub Logo"
        width="22"
        height="22"
      />
      &copy; 2026 <b>Rexx Hub</b>
    </p>
  );
}
