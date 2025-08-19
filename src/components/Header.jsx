import Button from './Button';
function Header({header  }) {

    return (
        <div>
            <header className=" body-font">
                <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
                    <a className="flex title-font font-medium items-center  mb-4 md:mb-0">
                        <img
                            src={header.logo}
                            className="h-20 w-20 rounded-full"
                        />
                        <span className="ml-3 text-xl">${header.title}</span>
                    </a>
                    <nav className="md:ml-auto flex flex-wrap items-center text-base justify-center">
                        <a className="cursor-pointer mr-5 font-bold text-gray-900">Contact Us</a>
                        <a className="cursor-pointer mr-5 font-bold text-gray-900">About Us</a>

                        <Button label={"Login"} />



                    </nav>

                </div>
            </header>

        </div>
    )
}

export default Header;