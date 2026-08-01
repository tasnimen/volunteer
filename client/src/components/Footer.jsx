
const Footer = () => {

    return (
        <footer className="bg-emerald-700 text-white py-12">
            <div className="container mx-auto px-4">
                <div className="grid gap-8 md:grid-cols-4">

                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                                <span className="font-bold text-white">V</span>
                            </div>

                            <span className="text-xl font-bold">
                                VolunteerLink
                            </span>
                        </div>

                        <p className="text-sm text-white/80 leading-relaxed max-w-sm">
                            Let's build a better tomorrow together through volunteering.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">
                            Quick Links
                        </h3>

                        <ul className="space-y-2 text-sm text-white/80">
                            <li>
                                <a href="#" className="hover:text-white transition">
                                    Home
                                </a>
                            </li>

                            <li>
                                <a href="#" className="hover:text-white transition">
                                    Need Volunteer
                                </a>
                            </li>

                            <li>
                                <a href="#" className="hover:text-white transition">
                                    Add Volunteer Post
                                </a>
                            </li>

                            <li>
                                <a href="#" className="hover:text-white transition">
                                    About Us
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">
                            Support
                        </h3>

                        <ul className="space-y-2 text-sm text-white/80">
                            <li>
                                <a href="#" className="hover:text-white transition">
                                    FAQ
                                </a>
                            </li>

                            <li>
                                <a href="#" className="hover:text-white transition">
                                    Contact Us
                                </a>
                            </li>

                            <li>
                                <a href="#" className="hover:text-white transition">
                                    Privacy Policy
                                </a>
                            </li>

                            <li>
                                <a href="#" className="hover:text-white transition">
                                    Terms & Conditions
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">
                            Contact Us
                        </h3>

                        <div className="space-y-3 text-sm text-white/80">

                            <div>
                                <div className="font-medium">
                                    Email
                                </div>

                                <a
                                    href="mailto:info@volunteerlink.com"
                                    className="hover:text-white transition"
                                >
                                    info@volunteerlink.com
                                </a>
                            </div>

                            <div>
                                <div className="font-medium">
                                    Phone
                                </div>

                                <a
                                    href="tel:+8801236016901"
                                    className="hover:text-white transition"
                                >
                                    +880 1236 01690
                                </a>
                            </div>

                            <div>
                                <div className="font-medium">
                                    Location
                                </div>

                                <span>Dhaka, Bangladesh</span>
                            </div>

                            <div className="flex items-center gap-3 pt-2">

                                <a
                                    href="#"
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
                                >
                                    <span className="text-xl">f</span>
                                </a>

                                <a
                                    href="#"
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
                                >
                                    <span className="text-xl">t</span>
                                </a>

                                <a
                                    href="#"
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
                                >
                                    <span className="text-xl">i</span>
                                </a>

                                <a
                                    href="#"
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
                                >
                                    <span className="text-xl">in</span>
                                </a>

                            </div>
                        </div>
                    </div>

                </div>
                <div className="mt-10 border-t border-white/20 pt-6 text-center text-sm text-white/75">
                    © {new Date().getFullYear()} VolunteerLink. All rights reserved.
                </div>
            </div>
        </footer>
    )
}

export default Footer
