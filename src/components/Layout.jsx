import { Footer } from "./footer";
import { Navbar } from "./Navbar";

export function Layout({children}){
    return (
        <>
            <div className="min-h-screen flex flex-col">
                <Navbar/>
                    <main className="flex flex-1 items-center justify-center flex-wrap gap-5">
                        {/* contenet  */}
                        {children}
                    </main>
                <Footer/>
            </div>
        </>
    )
}