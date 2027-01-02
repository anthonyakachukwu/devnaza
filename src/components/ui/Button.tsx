
import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "outline";
};

function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <a
      className={`btn ${
        variant === "primary" ? "btn-primary" : "btn-outline"
      } ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}

export default Button;
