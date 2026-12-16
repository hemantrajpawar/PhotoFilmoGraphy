import { whatsappUrl } from "@/lib/whatsapp";
import { Link, useRouter } from "@tanstack/react-router";
import { useFilmNav } from "@/components/site/FilmTransition";

export default function FilmLink({ to, hash, search, onClick, children, ...rest }) {
  const router = useRouter();
  const filmNavigate = useFilmNav();

  if (to === "whatsapp") {
    return (
      <a {...rest} href={whatsappUrl(search)} onClick={onClick} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  const handleClick = (event) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (typeof event.button === "number" && event.button !== 0) return;
    if (to === router.state.location.pathname && hash) return;
    event.preventDefault();
    filmNavigate({ to, hash, search });
  };

  return (
    <Link to={to} hash={hash} search={search} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}