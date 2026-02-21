import Link from "next/link";
import { ThemeProvider } from "../ui/theme-provider";
import { ModeToggle } from "./theme-toggle";

export function Navbar(){
    return(
        <>
            <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white shadow-lg">
                {/* Logo */}
                <div className="flex items-center space-x-2">
                    <Link href='/'><h2 className="text-2xl font-bold tracking-tight">
                        Go <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">PRO</span>
                    </h2>
                    </Link>
                </div>

                {/* Navigation */}
                <div className="hidden md:flex items-center space-x-8">
                    <a href='/' className="hover:text-amber-300 transition-colors duration-200 font-medium">Home</a>
                    <a href='/' className="hover:text-amber-300 transition-colors duration-200 font-medium">About Us</a>
                    <a href='/' className="hover:text-amber-300 transition-colors duration-200 font-medium">Contact</a>
                </div>
                
                {/* Auth */}
                <div className="flex items-center space-x-4">
                    <ModeToggle />
                    <a href='/auth/signup' className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold rounded-lg transition-all duration-200 shadow hover:shadow-lg">
                        Sign Up
                    </a>
                    <a href='/auth/login' className="px-4 py-2 border-2 border-amber-400 text-amber-300 hover:bg-amber-400 hover:text-gray-900 font-semibold rounded-lg transition-all duration-200">
                        Login
                    </a>
                </div>
                
            </div>

            {/* Mobile */}
            <div className="md:hidden bg-gray-800 px-6 py-4">
                <div className="flex flex-col space-y-4">
                    <a href='/' className="text-white hover:text-amber-300 transition-colors duration-200">Home</a>
                    <a href='/' className="text-white hover:text-amber-300 transition-colors duration-200">AboutUs</a>
                    <a href='/' className="text-white hover:text-amber-300 transition-colors duration-200">Contact</a>
                </div>
            </div>
        </>
    );
}