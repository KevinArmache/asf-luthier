import Link from "next/link";
import WebsiteLayout from "@/layouts/WebsiteLayout";

const seo = {
  title: "Page not found",
  description: "This page does not exist. Discover the handmade guitars of luthier Adrien Savary-Freestone.",
  path: "/404",
  noindex: true,
};

export default function NotFound() {
  return (
    <WebsiteLayout seo={seo}>
      <div className="text-center my-10">
        <h1 className="text-2xl font-bold text-color-secondary mb-4">Page not found</h1>
        <p className="text-xl text-color-secondary mb-6">
          Sorry, the page you are looking for does not exist.
        </p>
        <Link
          href="/instruments"
          className="text-xl text-color-secondary border-b-2 border-color-secondary hover:text-white color-bg-secondary-hover px-0.5"
        >
          See the instruments
        </Link>
      </div>
    </WebsiteLayout>
  );
}
