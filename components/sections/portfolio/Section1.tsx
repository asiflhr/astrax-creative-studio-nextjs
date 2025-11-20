import Link from "next/link";

export default function Section1() {
    return (
        <>
            {/*creative-studio-portfolio section 1*/}
            <section className="creative-studio-portfolio-section-1 py-120">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-5 text-lg-end pb-lg-0 pb-5">
                            <div className="position-relative">
                                <img className="rounded-3 wow img-custom-anim-top" src="assets/imgs/pages/creative-studio/page-portfolio/img-1.png" alt="AstraX" />
                                <div className="position-absolute top-50 end-0 me-10 pe-5 d-none d-lg-block">
                                    <img className="rounded-3 position-relative z-2" data-aos="fade-up-right" data-aos-delay={600} src="assets/imgs/pages/creative-studio/page-portfolio/img-2.png" alt="AstraX" />
                                    <div className="position-absolute top-100 start-0 translate-middle z-0">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={150} height={150} viewBox="0 0 150 150" fill="none">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M75 20C44.6243 20 20 44.6243 20 75C20 105.376 44.6243 130 75 130C105.376 130 130 105.376 130 75C130 44.6243 105.376 20 75 20ZM0 75C0 33.5786 33.5786 0 75 0C116.421 0 150 33.5786 150 75C150 116.421 116.421 150 75 150C33.5786 150 0 116.421 0 75Z" fill="#FF652E" fillOpacity="0.1" />
                                            <path opacity="0.6" fillRule="evenodd" clipRule="evenodd" d="M90.502 73.5C79.4994 73.5 88.002 66.4975 88.002 77.5C88.002 88.5025 77.9994 67 89.002 67C100.005 67 85.002 86.0025 85.002 75C85.002 63.9974 101.505 73.5 90.502 73.5ZM35.1562 75C35.1562 52.9949 52.9949 35.1562 75 35.1562C97.0051 35.1562 114.844 52.9949 114.844 75C114.844 97.0051 97.0051 114.844 75 114.844C52.9949 114.844 35.1562 97.0051 35.1562 75Z" fill="#FF652E" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 ms-lg-auto">
                            <div className="card-award d-flex flex-wrap gap-3 justify-content-between py-3 border-bottom border-2" data-aos="fade-up" data-aos-delay={0}>
                                <div>
                                    <p className="fs-20 fw-bold mb-2">2025</p>
                                    <Link href="/portfolio-details">
                                        <h5>Best Digital Design Agency</h5>
                                    </Link>
                                </div>
                                <Link href="/portfolio-details" className="icon-shape icon-70 rounded-circle border border-primary border-2 ms-auto">
                                    <svg className="stroke-primary" xmlns="http://www.w3.org/2000/svg" width={40} height={40} viewBox="0 0 40 40" fill="none">
                                        <path d="M8.76953 31.2266L28.0195 11.9766" stroke="white" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M12.3789 11.9766H28.0195V27.6172" stroke="white" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Link>
                            </div>
                            <div className="card-award d-flex flex-wrap gap-3 justify-content-between py-3 border-bottom border-2" data-aos="fade-up" data-aos-delay={200}>
                                <div>
                                    <p className="fs-20 fw-bold mb-2">2025</p>
                                    <Link href="/portfolio-details">
                                        <h5>Outstanding Web Development</h5>
                                    </Link>
                                </div>
                                <Link href="/portfolio-details" className="icon-shape icon-70 rounded-circle border border-primary border-2 ms-auto">
                                    <svg className="stroke-primary" xmlns="http://www.w3.org/2000/svg" width={40} height={40} viewBox="0 0 40 40" fill="none">
                                        <path d="M8.76953 31.2266L28.0195 11.9766" stroke="white" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M12.3789 11.9766H28.0195V27.6172" stroke="white" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Link>
                            </div>
                            <div className="card-award d-flex flex-wrap gap-3 justify-content-between py-3 border-bottom border-2" data-aos="fade-up" data-aos-delay={400}>
                                <div>
                                    <p className="fs-20 fw-bold mb-2">2025</p>
                                    <Link href="/portfolio-details">
                                        <h5>Best 20Branding Campaign</h5>
                                    </Link>
                                </div>
                                <Link href="/portfolio-details" className="icon-shape icon-70 rounded-circle border border-primary border-2 ms-auto">
                                    <svg className="stroke-primary" xmlns="http://www.w3.org/2000/svg" width={40} height={40} viewBox="0 0 40 40" fill="none">
                                        <path d="M8.76953 31.2266L28.0195 11.9766" stroke="white" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M12.3789 11.9766H28.0195V27.6172" stroke="white" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Link>
                            </div>
                            <div className="card-award d-flex flex-wrap gap-3 justify-content-between py-3 border-bottom border-2" data-aos="fade-up" data-aos-delay={600}>
                                <div>
                                    <p className="fs-20 fw-bold mb-2">2025</p>
                                    <Link href="/portfolio-details">
                                        <h5>Design Agency Of The Year</h5>
                                    </Link>
                                </div>
                                <Link href="/portfolio-details" className="icon-shape icon-70 rounded-circle border border-primary border-2 ms-auto">
                                    <svg className="stroke-primary" xmlns="http://www.w3.org/2000/svg" width={40} height={40} viewBox="0 0 40 40" fill="none">
                                        <path d="M8.76953 31.2266L28.0195 11.9766" stroke="white" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M12.3789 11.9766H28.0195V27.6172" stroke="white" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
