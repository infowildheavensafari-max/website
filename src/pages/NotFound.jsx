import { Link } from "react-router-dom";
import { useSeo } from "../lib/seo";
export default function NotFound() {
  useSeo("Page not found");
  return (
    <section className="block"><div className="narrow center">
      <h1>Page not found</h1><p className="lead">The page you are looking for does not exist or has moved.</p>
      <div className="actions" style={{ justifyContent: "center" }}><Link className="btn btn-forest" to="/">Back to home</Link></div>
    </div></section>
  );
}
