function Footer({ header }) {
    return (
        <footer className="text-slate-900 body-font">
            <div className="container px-5 py-8 mx-auto flex items-center sm:flex-row flex-col">
                <a className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
                    <img src={header.logo} className="h-10 w-10 rounded-full" />
                    <span className="ml-3 text-xl">{header.title}</span>
                </a>
                <p className="text-sm text-slate-900 sm:ml-4 sm:pl-4 sm:border-l-2 sm:border-gray-200 sm:py-2 sm:mt-0 mt-4">
                    © 2025 FinanceGuru —
                    <a
                        href="https://twitter.com/knyttneve"
                        className="text-slate-900 ml-1"
                        rel="noopener noreferrer"
                        target="_blank"
                    >
                        @Saad
                    </a>
                </p>
                <span className="inline-flex sm:ml-auto sm:mt-0 mt-4 justify-center sm:justify-start">
                    {/* FACEBOOK */}
                    <a href="https://www.facebook.com/share/1ZZ9pujDMd/" target="blank" className="text-slate-900  hover:bg-cyan-600">
                        <svg
                            fill="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            className="w-5 h-5"
                            viewBox="0 0 24 24"
                        >
                            <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                        </svg>
                    </a>

                    {/* INSTAGRAM */}
                    <a href="https://www.instagram.com/544d_77?igsh=cmJqeXBvb2hoa243" target="blank" className="ml-3 text-slate-900  hover:bg-cyan-600">
                        <svg
                            fill="none"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            className="w-5 h-5"
                            viewBox="0 0 24 24"
                        >
                            <rect width={20} height={20} x={2} y={2} rx={5} ry={5} />
                            <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01" />
                        </svg>
                    </a>
                    {/* LINKDIN */}
                    <a href="https://www.linkedin.com/in/syed-muhammad-saad-6948b3258?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="blank" className="ml-3 text-slate-900  hover:bg-cyan-600">
                        <svg
                            fill="currentColor"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={0}
                            className="w-5 h-5"
                            viewBox="0 0 24 24"
                        >
                            <path
                                stroke="none"
                                d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"
                            />
                            <circle cx={4} cy={4} r={2} stroke="none" />
                        </svg>
                    </a>
                </span>
            </div>
        </footer>
    );
}

export default Footer;