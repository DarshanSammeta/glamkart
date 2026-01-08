import Navbar from "./Navbar";
import CategoryBar from "./CategoryBar";
import Footer from "./Footer";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <CategoryBar />
      <main className="bg-[#F1F3F6] min-h-screen">
        {children}
      </main>
      <Footer />
    </>
  );
}
