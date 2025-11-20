import Link from "next/link";

export default function Footer() {
    return (
        <>
            {/* Footer */}
            <footer>
                <div className="section-footer-24 position-relative bg-dark">
                    <div className="container-fluid">
                        <div className="container position-relative z-2">
                            <div className="row py-120 position-relative">
                                <div className="col-lg-8 offset-lg-1 mt-lg-0 mt-5">
                                    <div className="row">
                                        <div className="col-lg-4 col-md-6 col-12 mb-5">
                                            <h6 className="pb-3 text-white">Company</h6>
                                            <div className="d-flex flex-column align-items-start">
                                                <Link href="#">
                                                    <p className="hover-effect-1 text-white opacity-75">About</p>
                                                </Link>
                                                <Link href="#">
                                                    <p className="hover-effect-1 text-white opacity-75">Features</p>
                                                </Link>
                                                <Link href="#">
                                                    <p className="hover-effect-1 text-white opacity-75">Works</p>
                                                </Link>
                                                <Link href="#">
                                                    <p className="hover-effect-1 text-white opacity-75">Career</p>
                                                </Link>
                                            </div>
                                        </div>
                                        <div className="col-lg-4 col-md-6 col-12 mb-5">
                                            <h6 className="pb-3 text-white">Help</h6>
                                            <div className="d-flex flex-column align-items-start">
                                                <Link href="#">
                                                    <p className="hover-effect-1 text-white opacity-75">Customer Support</p>
                                                </Link>
                                                <Link href="#">
                                                    <p className="hover-effect-1 text-white opacity-75">Delivery Details</p>
                                                </Link>
                                                <Link href="#">
                                                    <p className="hover-effect-1 text-white opacity-75">Term &amp; Condition</p>
                                                </Link>
                                                <Link href="#">
                                                    <p className="hover-effect-1 text-white opacity-75">Privacy Policy</p>
                                                </Link>
                                            </div>
                                        </div>
                                        <div className="col-lg-4 col-md-6 col-12">
                                            <h6 className="pb-3 text-white">Resources</h6>
                                            <div className="d-flex flex-column align-items-start">
                                                <Link href="#">
                                                    <p className="hover-effect-1 text-white opacity-75">Design Kit</p>
                                                </Link>
                                                <Link href="#">
                                                    <p className="hover-effect-1 text-white opacity-75">Development Tutorial</p>
                                                </Link>
                                                <Link href="#">
                                                    <p className="hover-effect-1 text-white opacity-75">How to - Blog</p>
                                                </Link>
                                                <Link href="#">
                                                    <p className="hover-effect-1 text-white opacity-75">Youtube Playlist</p>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-3 pe-lg-8 col-12 mt-lg-0 mt-5">
                                    <h6 className="text-white pb-3">Get in touch</h6>
                                    <Link href="#" className="d-flex gap-2">
                                        <div className="icon">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
                                                <path fillRule="evenodd" clipRule="evenodd" d="M6.06187 4.86069C9.34227 1.58029 14.6609 1.58029 17.9413 4.86069C21.2217 8.1411 21.2217 13.4597 17.9413 16.7401L12.0016 22.6798L6.06187 16.7401C2.78146 13.4597 2.78146 8.1411 6.06187 4.86069ZM12.0016 13.2004C13.327 13.2004 14.4016 12.1259 14.4016 10.8004C14.4016 9.47491 13.327 8.40039 12.0016 8.40039C10.6761 8.40039 9.60156 9.47491 9.60156 10.8004C9.60156 12.1259 10.6761 13.2004 12.0016 13.2004Z" fill="#FF652E" />
                                            </svg>
                                        </div>
                                        <p className="text-white fw-medium">123 Main Street, Springfield, Illinois, 62701, USA</p>
                                    </Link>
                                    <Link href="#" className="d-flex gap-2">
                                        <div className="icon">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
                                                <path d="M2.40244 7.06105L11.9984 11.859L21.5944 7.06099C21.522 5.80056 20.477 4.80078 19.1984 4.80078H4.79844C3.51986 4.80078 2.4748 5.8006 2.40244 7.06105Z" fill="#FF652E" />
                                                <path d="M21.5984 9.74227L11.9984 14.5423L2.39844 9.74233V16.8008C2.39844 18.1263 3.47295 19.2008 4.79844 19.2008H19.1984C20.5239 19.2008 21.5984 18.1263 21.5984 16.8008V9.74227Z" fill="#FF652E" />
                                            </svg>
                                        </div>
                                        <p className="text-white fw-medium ">support@astrax.com</p>
                                    </Link>
                                </div>
                            </div>
                            <div className="border-top border-white border-opacity-10 d-flex flex-column justify-content-between align-items-center flex-lg-row gap-2 py-4">
                                <Link href="/" className="d-flex align-items-center gap-2 d-inline-flex">
                                    <svg xmlns="http://www.w3.org/2000/svg" width={40} height={40} viewBox="0 0 40 40" fill="none">
                                        <g>
                                            <path className="fill-primary" d="M24.5043 9.79724L22.7082 18.3981L35.2929 17.1948L37.1117 7.00605L24.5043 9.79724Z" />
                                            <path className="fill-primary" d="M31.9171 17.6837L23.2697 20.6189L30.6333 30.3865L40.723 26.6545L31.9171 17.6837Z" />
                                            <path className="fill-primary" d="M28.4204 27.86L21.4605 22.2312L16.332 33.3249L24.7296 39.7347L28.4204 27.86Z" />
                                            <path className="fill-primary" d="M17.5913 29.998L19.1912 21.3633L6.63465 22.8288L5.04812 33.0511L17.5913 29.998Z" />
                                            <path className="fill-primary" d="M10.2917 22.1777L18.8717 19.0632L11.2859 9.45346L1.28177 13.3945L10.2917 22.1777Z" />
                                            <path className="fill-primary" d="M13.7243 12.2243L20.8121 17.7054L25.6875 6.50938L17.1442 0.277556L13.7243 12.2243Z" />
                                        </g>
                                    </svg>
                                    <h5 className="mb-0 text-white">Astrax</h5>
                                </Link>
                                <div className="d-flex flex-md-row flex-column align-items-center">
                                    <p className=" opacity-50 mb-0">Copyright &amp; design by</p>
                                    <Link href="#">
                                        <span className="opacity-100 fw-bold mb-0 text-white">&nbsp; ©Alithemes &nbsp;</span>
                                    </Link>
                                    <p className=" opacity-50 mb-0">2025, All Rights Reserved</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}
