import Image from "next/image";
import Guitar from "../assets/Adrien_Garcia_montage.jpg";
import WebsiteLayout from "@/layouts/WebsiteLayout";

const seo = {
  description:
    "Luthier Adrien Savary-Freestone builds handmade classical and romantic guitars in Vincennes, near Paris, following the Spanish and French traditions.",
  path: "/",
};

export default function Home() {
  return (
    <>
      <WebsiteLayout seo={seo}>
        <div className="layout container-image-home 2xl:w-40vw xl:w-50vw sm:w-50vw ">
          <div className="container-image ">
            <Image
              className="border-1 border-black shadow w-100%"
              src={Guitar}
              alt="García model classical guitar handmade by luthier Adrien Savary-Freestone: front, back and headstock"
              width={500}
              height={500}
              priority
            />
          </div>
          <div className=" lg:p-8 md:p-4 sm:p-4 p-4   font-normal">
            <h1 className="text-2xl font-bold text-center text-color-secondary mb-4">
              Adrien Savary-Freestone, Luthier in Vincennes
            </h1>
            <p className="text-xl text-color-secondary lg:text-20px md:text-20px sm:text-16px text-18px text-center">
              I have been passionnate about music ever since I was very young.
              After studying cabinet-making and instrument building for nine
              years, I opened my workshop outside of Paris, in Vincennes,
              France. I am now specialised in building classical and romantic
              guitars, following the Spanish and French traditions.
            </p>
            <span className="border-1 border-black mx-auto  w-75% block mt-5"></span>
          </div>
        </div>
      </WebsiteLayout>
    </>
  );
}

// MD:CSS EST POUR ECRAN LARGE ET PRIS D'ABORD EN PRIORITE
// CSS DIRECT EST SOIT PRIS EN PRIORITE SI
// IL YA PAS DE MD: SOIT PRIS EN SECOND LORSQUE IL YA UN MD:
