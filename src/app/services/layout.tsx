import Navbar from "@/components/hero/Navbar";

export default function ServicesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="services-container">
      <Navbar />
      {children}
    </div>
  );
}
