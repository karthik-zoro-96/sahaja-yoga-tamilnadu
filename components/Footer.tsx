import type { Dictionary } from "@/lib/i18n/types";

export default function Footer({ dict }: { dict: Dictionary["footer"] }) {
  return (
    <footer className="border-t border-edge">
      <div className="mx-auto max-w-5xl px-6 py-6 text-sm text-muted sm:px-12">
        © {new Date().getFullYear()} {dict.rights}
      </div>
    </footer>
  );
}
