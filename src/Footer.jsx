export default function Footer({ onDark = false }) {
  return (
    <footer className={`sitefooter${onDark ? ' dark' : ''}`}>
      <div className="inner">
        <img
          className="Logo"
        src={`${import.meta.env.BASE_URL}Logo.png`}
          alt=""
          width="22"
          height="22"
        />
        <span>
          &copy; {new Date().getFullYear()} <b>Rexx Hub</b>
        </span>
      </div>
    </footer>
  );
}
