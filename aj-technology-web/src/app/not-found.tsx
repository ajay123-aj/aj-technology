import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/ui/PageHero";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="404"
          title={<>This page took <span className="text-gradient">a wrong turn.</span></>}
          subtitle="The page you’re looking for doesn’t exist or has moved."
        >
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn-primary">Back to home</Link>
            <Link href="/products" className="btn-ghost">Browse products</Link>
          </div>
        </PageHero>
      </main>
      <Footer />
    </>
  );
}
