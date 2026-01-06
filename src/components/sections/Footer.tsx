import Link from "next/link";


const Footer = () => {
    return (
        <footer className="bg-[#030014] border-t border-white/10 py-12">
            <div className="container-width flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-gray-400 text-sm">
                    © 2026 DevStudio. All rights reserved.
                </div>

                <div className="flex items-center gap-8">
                    <Link href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</Link>
                    <Link href="#" className="text-gray-400 hover:text-white transition-colors">LinkedIn</Link>
                    <Link href="#" className="text-gray-400 hover:text-white transition-colors">Github</Link>
                </div>
            </div>
        </footer>
    )
}
export default Footer;
