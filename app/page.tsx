import Image from "next/image";
import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse } from "@fortawesome/free-solid-svg-icons";

export default function Home() {
  return (
    <div className="h-full">
      <Header />
      <div className="flex flex-col items-center justify-center gap-10">
        <FontAwesomeIcon icon={faHouse} width={50} height={50} />
        <h1>Home</h1>
        <p>Learning next ya hoby</p>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-full">
          Touch me
        </button>
        <Image
          src={"/sakka.jpg"}
          alt="Sakka photo"
          height={500}
          width={500}
          className="rounded-full"
        />
      </div>
      <Footer />
    </div>
  );
}
