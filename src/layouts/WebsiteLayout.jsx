import Navbar from "@/components/Navbar/Navbar";
import SocialMedia from "@/components/SocialMedia/SocialMedia";
import styles from "@/styles/Home.module.css";
import IconMail from "@/components/IconMail/IconMail";
import Footer from "@/components/Footer/Footer";
import Seo from "@/components/Seo/Seo";

const WebsiteLayout = ({ children, seo = {} }) => {
  return (
    <>
      <Seo {...seo} />
      <Navbar />
      <main className={`${styles.main} relative`}>
        <SocialMedia />
        <IconMail />
        {children}
      </main>
      <Footer />
    </>
  );
};

export default WebsiteLayout;
