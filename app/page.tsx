import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Intro } from "@/components/Intro";
import { Partners } from "@/components/Partners";
import { Problems } from "@/components/Problems";
import { Process } from "@/components/Process";
import { Products } from "@/components/Products";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Intro />
        <Problems />
        <Products />
        <Process />
        <Partners />
      </main>
      <Footer />
    </>
  );
}
