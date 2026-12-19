import Link from "next/link";
import Magnetic from "./Magnetic";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "whatsapp" | "dark";
  external?: boolean;
  className?: string;
  cursor?: string;
  onClick?: () => void;
};

const base = "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-sm font-medium transition-colors md:text-[15px]";
const styles = {
  primary: "bg-bone text-ink",
  dark: "bg-ink text-bone",
  ghost: "border border-line text-bone hover:border-bone/40",
  whatsapp: "bg-[#25D366] text-[#062b14]",
};
const sweep = {
  primary: "bg-ember",
  dark: "bg-ember",
  ghost: "bg-bone/5",
  whatsapp: "bg-[#5df08f]",
};

export default function Btn({ href, children, variant = "primary", external, className = "", cursor, onClick }: Props) {
  const inner = (
    <>
      <span className={`absolute inset-0 translate-y-full rounded-full transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0 ${sweep[variant]}`} />
      <span className="relative inline-flex items-center gap-2.5">{children}</span>
    </>
  );
  const cls = `${base} ${styles[variant]} ${className}`;
  return (
    <Magnetic strength={0.25}>
      {external || href.startsWith("http") || href.startsWith("mailto:") ? (
        <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener" className={cls} data-cursor={cursor} onClick={onClick}>
          {inner}
        </a>
      ) : (
        <Link href={href} className={cls} data-cursor={cursor} onClick={onClick}>
          {inner}
        </Link>
      )}
    </Magnetic>
  );
}
