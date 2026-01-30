import Navbar from "./components/Navbar.jsx";
import Hero from "./sections/Hero.jsx";
import Projects from "./sections/Projects.jsx";
import Resume from "./sections/Resume.jsx";
import Footer from "./sections/Footer.jsx";

export default function App() {
    return (
        <div className="min-h-screen bg-slate-950 text-white">
            <Navbar />
            <main>
                <Hero />
                <Projects />
                <Resume />
            </main>
            <Footer />
        </div>
    );
}
