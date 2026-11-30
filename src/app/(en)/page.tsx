import { HomePage } from "@/components/HomePage";
import { StructuredData } from "@/components/StructuredData";

export const revalidate = 600;

export default function Page() {
  return (
    <>
      <StructuredData lang="en" />
      <HomePage lang="en" />
    </>
  );
}
