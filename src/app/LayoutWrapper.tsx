import type {ReactNode} from "react";
import Header from "../widgets/Header.tsx";
import Footer from "../widgets/Footer.tsx";

export default function LayoutWrapper({children}: {children: ReactNode}) {

    return (
        <div className="">
            <Header />

            <main className="md:mx-10 mx-5">
                {children}
            </main>

            <Footer />
        </div>
    )
}