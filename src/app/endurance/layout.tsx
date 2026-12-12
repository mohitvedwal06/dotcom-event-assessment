import EnduranceNav from "@/components/EnduranceNav";

export default function EnduranceLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <EnduranceNav />
      {children}
    </>
  );
}
