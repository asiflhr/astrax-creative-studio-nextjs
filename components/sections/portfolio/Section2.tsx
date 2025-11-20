import Link from "next/link";

export default function Section2() {
    return (
        <>
            {/*creative-studio-portfolio section 2*/}
            <section className="creative-studio-portfolio-section-2 position-relative overflow-hidden py-120">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-7 mx-lg-auto wow img-custom-anim-top">
                            <h2 className="fs-160 text-center text-decoration-underline text-uppercase">Have a project in mind?</h2>
                            <div className="d-flex justify-content-center">
                                <Link href="/contact" className="btn btn-primary px-6 py-4 mt-5 hover-up">
                                    <span className="fs-28">let’s talk</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width={33} height={34} viewBox="0 0 33 34" fill="none">
                                        <g clipPath="url(#clip0_1833_660)">
                                            <path d="M32.6137 16.1017C32.6133 16.1013 32.613 16.1009 32.6126 16.1005L25.9601 9.48011C25.4617 8.98416 24.6556 8.986 24.1596 9.48444C23.6635 9.98281 23.6655 10.7889 24.1638 11.2849L28.6303 15.7297H1.66768C0.96452 15.7297 0.394531 16.2997 0.394531 17.0029C0.394531 17.706 0.96452 18.276 1.66768 18.276H28.6302L24.1639 22.7209C23.6655 23.2169 23.6636 24.023 24.1596 24.5213C24.6557 25.0198 25.4619 25.0216 25.9602 24.5257L32.6126 17.9053C32.613 17.9049 32.6133 17.9045 32.6138 17.9041C33.1124 17.4064 33.1108 16.5977 32.6137 16.1017Z" fill="white" />
                                        </g>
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
