import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ButtonLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="action action-red">
      {children}
      <ArrowRight size={20} strokeWidth={2.3} aria-hidden="true" />
    </Link>
  );
}
