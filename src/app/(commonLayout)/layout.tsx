import { Footer } from "@/components/module/home/footer/Footer";
import Header from "@/components/module/home/Header/Header";


const CommonLayout = ({ children }: { children: React.ReactNode }) => {

    return (
        <>
            <Header />
            {children}
            <Footer />
        </>
    );
};

export default CommonLayout;

