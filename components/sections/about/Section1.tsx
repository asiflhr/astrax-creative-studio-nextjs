import Link from "next/link";

export default function Section1() {
    return (
        <>
            {/*creative-studio-about section 1*/}
            <section className="creative-studio-about-section-1 pt-120 overflow-hidden">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-7 pe-lg-6 d-none d-md-block order-2 order-lg-1">
                            <div className="d-flex gap-5 position-relative">
                                <div className="mb-5" data-aos="fade-down">
                                    <img className="rounded-3" src="assets/imgs/pages/creative-studio/page-about/img-1.png" alt="AstraX" />
                                </div>
                                <div className="mt-5 position-relative">
                                    <img className="rounded-3" data-aos="fade-up" src="assets/imgs/pages/creative-studio/page-about/img-2.png" alt="AstraX" />
                                    <div className="position-absolute bottom-0 start-0 translate-middle-x">
                                        <div className="position-relative icon-shape icon-160 rounded-circle bg-primary">
                                            <Link href="#">
                                                <svg xmlns="http://www.w3.org/2000/svg" width={40} height={40} viewBox="0 0 40 40" fill="none">
                                                    <path
                                                        fillRule="evenodd"
                                                        clipRule="evenodd"
                                                        d="M32.1264 4.96269C32.4389 4.9515 32.7429 5.06488 32.9718 5.27789C33.2006 5.4909 33.3354 5.7861 33.3466 6.09853L33.8529 20.2348C33.8641 20.5472 33.7507 20.8513 33.5377 21.0801C33.3247 21.309 33.0295 21.4438 32.717 21.455C32.4046 21.4662 32.1005 21.3528 31.8717 21.1398C31.6429 20.9268 31.508 20.6316 31.4968 20.3192L31.0924 9.02664L8.04415 33.7895C7.93854 33.9029 7.81162 33.9944 7.67064 34.0588C7.52966 34.1232 7.37737 34.1592 7.22248 34.1648C7.06758 34.1703 6.91311 34.1453 6.76788 34.0912C6.62266 34.037 6.48952 33.9548 6.37607 33.8492C6.26262 33.7436 6.17108 33.6167 6.10668 33.4757C6.04228 33.3347 6.00628 33.1824 6.00073 33.0275C5.99518 32.8726 6.0202 32.7182 6.07435 32.5729C6.1285 32.4277 6.21073 32.2946 6.31633 32.1811L29.3671 7.42057L18.0745 7.82497C17.7621 7.83616 17.458 7.72278 17.2292 7.50977C17.0004 7.29676 16.8655 7.00156 16.8543 6.68913C16.8431 6.3767 16.9565 6.07262 17.1695 5.84379C17.3825 5.61496 17.6777 5.48011 17.9902 5.46893L32.1264 4.96269Z"
                                                        fill="white"
                                                    />
                                                </svg>
                                            </Link>
                                            <div className="position-absolute top-50 start-50 translate-middle w-100">
                                                <h6 className="circle-text rotateme text-white fw-medium fs-6">brand with demo ui build a success with</h6>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-5 order-1 order-lg-2">
                            <h2 className="text-anime-style-3">Partner in creativity, strategy, and impact.</h2>
                            <p className="wow img-custom-anim-left">Welcome to Astrax - where innovation meets creativity. We are a forward-thinking studio dedicated to empowering are brands through cutting-edge design and strategy. At Astrax, we don’t just create; we innovate, crafting tailored solutions.</p>
                            <div className="bg-secondary-2 p-4 rounded-3">
                                <div className="position-relative py-5 overflow-hidden">
                                    <div className="progress position-relative" role="progressbar" aria-label="Basic example" aria-valuenow={98} aria-valuemin={0} aria-valuemax={98}>
                                        <div className="progress-bar rounded-pill wow img-custom-anim-left" style={{ width: "98%" }} />
                                    </div>
                                    <span className="position-absolute top-0 start-0 mb-2 fs-18 fw-semibold">Branding Identity Design</span>
                                    <span className="text-opacity-50 position-absolute top-0 end-0 mt-2 fs-7 fw-medium">98%</span>
                                </div>
                                <div className="position-relative pt-5 overflow-hidden">
                                    <div className="progress position-relative" role="progressbar" aria-label="Basic example" aria-valuenow={96} aria-valuemin={0} aria-valuemax={96}>
                                        <div className="progress-bar rounded-pill wow img-custom-anim-left" style={{ width: "96%" }} />
                                    </div>
                                    <span className="position-absolute top-0 start-0 mb-2 fs-18 fw-semibold">Project Completion Rate</span>
                                    <span className="text-opacity-50 position-absolute top-0 end-0 mt-2 fs-7 fw-medium">96%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
