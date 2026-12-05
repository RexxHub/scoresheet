export default function Footer({ onDark = false }) {
  const logo = `${import.meta.env.BASE_URL}brand/logo.png`;

  return (
    <footer className={`sitefooter${onDark ? ' dark' : ''}`}>
      <div className="inner">
        <span className="fbrand">
          <img className="logo" src={logo} alt="" width="22" height="22" />
          Rexx<em>Hub</em>
        </span>

        <span className="fmeta">
          <img className="logo" src={logo} alt="" width="22" height="22" />
          &copy; {new Date().getFullYear()}
        </span>
      </div>
    </footer>
  );
}
