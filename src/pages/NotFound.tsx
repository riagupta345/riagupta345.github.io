import { Link, useLocation } from "react-router-dom";

export default function NotFound() {
  const { pathname } = useLocation();
  return (
    <section className="section page-top notfound">
      <div className="terminal static">
        <div className="term-bar">
          <span className="dot r" />
          <span className="dot y" />
          <span className="dot g" />
          <span className="term-title">ria@portfolio: ~ (zsh)</span>
        </div>
        <div className="term-body short">
          <div className="line">
            <span className="prompt">➜ <span className="cwd">~</span></span> <span className="t-cmd">cd {pathname}</span>
          </div>
          <div className="line t-pink">cd: no such file or directory: {pathname}</div>
          <div className="line t-mut">HTTP 404: this page took a wrong turn somewhere between the load balancer and me.</div>
        </div>
      </div>
      <Link to="/" className="btn">Take me home</Link>
    </section>
  );
}
