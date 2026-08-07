import { Link } from "react-router-dom";

interface LogoProps {
  showText?: boolean;
  className?: string;
}

export default function Logo({
  showText = true,
  className = "",
}: LogoProps) {
  return (
    <Link
      to="/"
      className={`flex items-center gap-2 font-bold ${className}`}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        M
      </div>

      {showText && (
        <span className="text-xl font-bold tracking-tight">
          MoneyMind AI
        </span>
      )}
    </Link>
  );
}