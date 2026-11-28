import { RootShell } from "@/components/RootShell";
import { buildMetadata } from "@/lib/metadata";

export { viewport } from "@/lib/metadata";
export const metadata = buildMetadata("ms");

export default function MsLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="ms">{children}</RootShell>;
}
