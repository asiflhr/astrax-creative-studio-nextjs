import Link from "next/link";

export default function Section1() {
    return (
        <>
            {/*creative-studio-services-details section 1*/}
            <section className="creative-studio-services-details-section-1 py-120 overflow-hidden">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 pe-lg-5 mb-lg-lg-0 mb-5">
                            <div className="block-search p-4 bg-secondary-2 rounded-4 mb-4">
                                <h6 className="text-anime-style-3">Search</h6>
                                <form className="input-group mt-3" data-aos="zoom-in" data-aos-delay={0}>
                                    <input type="text" className="form-control border-0" placeholder="Enter Your Keywords" aria-label="Enter Your Keywords" aria-describedby="button-addon2" />
                                    <button aria-label="search" type="button" className="btn btn-primary bg-white border-0 rounded-end-2" id="button-addon2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
                                            <path d="M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168ZM16.0247 15.8748C17.2475 14.6146 18 12.8956 18 11C18 7.1325 14.8675 4 11 4C7.1325 4 4 7.1325 4 11C4 14.8675 7.1325 18 11 18C12.8956 18 14.6146 17.2475 15.8748 16.0247L16.0247 15.8748Z" fill="#292929" />
                                        </svg>
                                    </button>
                                </form>
                            </div>
                            <div className="box-blog rounded-3 p-4 bg-secondary-2 overflow-hidden">
                                <h6 className="mb-3 pb-3 border-bottom text-anime-style-3">Our Service</h6>
                                <Link href="#" className="blog-item d-flex justify-content-between align-items-center mb-3 bg-white px-4 py-3 rounded-3" data-aos="fade-up" data-aos-delay={0}>
                                    <span className="fw-medium">Product Design</span>
                                    <i className="fa-solid fa-angle-right" />
                                </Link>
                                <Link href="#" className="blog-item d-flex justify-content-between align-items-center mb-3 bg-white px-4 py-3 rounded-3" data-aos="fade-up" data-aos-delay={200}>
                                    <span className="fw-medium">Web Development</span>
                                    <i className="fa-solid fa-angle-right" />
                                </Link>
                                <Link href="#" className="blog-item d-flex justify-content-between align-items-center mb-3 bg-white px-4 py-3 rounded-3" data-aos="fade-up" data-aos-delay={400}>
                                    <span className="fw-medium">Game Design</span>
                                    <i className="fa-solid fa-angle-right" />
                                </Link>
                                <Link href="#" className="blog-item d-flex justify-content-between align-items-center mb-3 bg-white px-4 py-3 rounded-3" data-aos="fade-up" data-aos-delay={600}>
                                    <span className="fw-medium">Business Consultancy</span>
                                    <i className="fa-solid fa-angle-right" />
                                </Link>
                            </div>
                            <div className="mt-4 px-5 py-6 bg-secondary-2 rounded-4">
                                <h6 className="mb-5 text-anime-style-3">Get A Free Quote</h6>
                                <form action="#" className="input-group">
                                    <div className="position-relative mb-3 w-100" data-aos="fade-up" data-aos-delay={0}>
                                        <input type="text" className="py-3 ps-4 form-control rounded-0 border-0 bg-white" name="name" placeholder="Your Name" />
                                    </div>
                                    <div className="position-relative mb-3 w-100" data-aos="fade-up" data-aos-delay={200}>
                                        <input type="text" className="py-3 ps-4 form-control rounded-0 border-0 bg-white" name="name" placeholder="Email Address" />
                                    </div>
                                    <div className="position-relative mb-3 w-100" data-aos="fade-up" data-aos-delay={400}>
                                        <input type="text" className="py-3 ps-4 form-control rounded-0 border-0 bg-white" name="name" placeholder="Phone Number" />
                                    </div>
                                    <div className="position-relative w-100" data-aos="fade-up" data-aos-delay={600}>
                                        <textarea name="message" id="message" cols={30} rows={8} className="py-3 ps-4 form-control message rounded-0 border-0 bg-white" placeholder="Your Message" defaultValue={""} />
                                    </div>
                                    <button className="btn btn-dark mt-4 ms-auto rounded-3" type="submit" aria-label="submit" data-aos="fade-up" data-aos-delay={200}>
                                        Submit Now
                                        <svg xmlns="http://www.w3.org/2000/svg" width={17} height={16} viewBox="0 0 17 16" fill="none">
                                            <g clipPath="url(#clip0_1396_1760)">
                                                <path d="M15.8443 7.55759C15.8441 7.5574 15.8439 7.55719 15.8437 7.557L12.578 4.307C12.3333 4.06353 11.9376 4.06444 11.6941 4.30912C11.4506 4.55378 11.4515 4.9495 11.6962 5.193L13.8888 7.375H0.652588C0.3074 7.375 0.0275879 7.65481 0.0275879 8C0.0275879 8.34519 0.3074 8.625 0.652588 8.625H13.8887L11.6962 10.807C11.4515 11.0505 11.4506 11.4462 11.6941 11.6909C11.9376 11.9356 12.3334 11.9364 12.578 11.693L15.8437 8.443C15.8439 8.44281 15.8441 8.44259 15.8443 8.4424C16.0891 8.19809 16.0883 7.80109 15.8443 7.55759Z" fill="white" />
                                            </g>
                                        </svg>
                                    </button>
                                </form>
                            </div>
                        </div>
                        <div className="col-lg-8">
                            <img className="rounded-4 mb-5" data-aos="zoom-in" src="assets/imgs/pages/creative-studio/page-services-details/img-1.png" alt="AstraX" />
                            <h2 className="mb-3 ds-6 text-anime-style-3">Designing Products That Inspire and Perform</h2>
                            <p className="wow img-custom-anim-top">In today’s digital landscape, first impressions are critical. Our UI/UX design approach is centered on creating seamless, engaging experiences that captivate users from the moment they land on your site. By focusing on intuitive navigation, appealing visuals.</p>
                            <ul className="list-unstyled d-flex flex-wrap gap-3 mt-5 wow img-custom-anim-top">
                                <li className="rounded-3" data-aos="fade-left" data-aos-delay={0}>
                                    <div className="d-flex align-items-center mb-3 gap-2">
                                        <div className="position-relative">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 14 14" fill="none">
                                                <circle className="fill-primary" cx={7} cy={7} r={7} fill="#794AFF" />
                                                <path
                                                    d="M10.5308 4.36671C10.4785 4.31395 10.4162 4.27207 10.3476 4.24349C10.279 4.21491 10.2055 4.2002 10.1312 4.2002C10.0568 4.2002 9.98327 4.21491 9.91467 4.24349C9.84607 4.27207 9.78381 4.31395 9.73148 4.36671L5.53768 8.56613L3.77573 6.79855C3.72139 6.74606 3.65725 6.70479 3.58697 6.67709C3.51668 6.64939 3.44163 6.63581 3.3661 6.63712C3.29056 6.63842 3.21603 6.6546 3.14674 6.68471C3.07746 6.71482 3.01478 6.75829 2.9623 6.81262C2.90981 6.86696 2.86854 6.9311 2.84084 7.00138C2.81314 7.07166 2.79956 7.14672 2.80087 7.22225C2.80217 7.29778 2.81835 7.37232 2.84846 7.4416C2.87857 7.51089 2.92204 7.57356 2.97637 7.62605L5.13801 9.78768C5.19034 9.84045 5.2526 9.88232 5.32119 9.9109C5.38979 9.93948 5.46337 9.9542 5.53768 9.9542C5.612 9.9542 5.68557 9.93948 5.75417 9.9109C5.82277 9.88232 5.88503 9.84045 5.93736 9.78768L10.5308 5.19421C10.588 5.1415 10.6336 5.07752 10.6648 5.00631C10.696 4.9351 10.7121 4.8582 10.7121 4.78046C10.7121 4.70272 10.696 4.62582 10.6648 4.55461C10.6336 4.4834 10.588 4.41942 10.5308 4.36671Z"
                                                    fill="white"
                                                />
                                            </svg>
                                        </div>
                                        <p className="mb-0 text-dark fw-semibold">Flexible Membership Plans</p>
                                    </div>
                                    <div className="d-flex align-items-center mb-3 gap-2">
                                        <div className="position-relative">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 14 14" fill="none">
                                                <circle className="fill-primary" cx={7} cy={7} r={7} fill="#794AFF" />
                                                <path
                                                    d="M10.5308 4.36671C10.4785 4.31395 10.4162 4.27207 10.3476 4.24349C10.279 4.21491 10.2055 4.2002 10.1312 4.2002C10.0568 4.2002 9.98327 4.21491 9.91467 4.24349C9.84607 4.27207 9.78381 4.31395 9.73148 4.36671L5.53768 8.56613L3.77573 6.79855C3.72139 6.74606 3.65725 6.70479 3.58697 6.67709C3.51668 6.64939 3.44163 6.63581 3.3661 6.63712C3.29056 6.63842 3.21603 6.6546 3.14674 6.68471C3.07746 6.71482 3.01478 6.75829 2.9623 6.81262C2.90981 6.86696 2.86854 6.9311 2.84084 7.00138C2.81314 7.07166 2.79956 7.14672 2.80087 7.22225C2.80217 7.29778 2.81835 7.37232 2.84846 7.4416C2.87857 7.51089 2.92204 7.57356 2.97637 7.62605L5.13801 9.78768C5.19034 9.84045 5.2526 9.88232 5.32119 9.9109C5.38979 9.93948 5.46337 9.9542 5.53768 9.9542C5.612 9.9542 5.68557 9.93948 5.75417 9.9109C5.82277 9.88232 5.88503 9.84045 5.93736 9.78768L10.5308 5.19421C10.588 5.1415 10.6336 5.07752 10.6648 5.00631C10.696 4.9351 10.7121 4.8582 10.7121 4.78046C10.7121 4.70272 10.696 4.62582 10.6648 4.55461C10.6336 4.4834 10.588 4.41942 10.5308 4.36671Z"
                                                    fill="white"
                                                />
                                            </svg>
                                        </div>
                                        <p className="mb-0 text-dark fw-semibold">Inspire Work Environment</p>
                                    </div>
                                </li>
                                <li className="rounded-3" data-aos="fade-left" data-aos-delay={0}>
                                    <div className="d-flex align-items-center mb-3 gap-2">
                                        <div className="position-relative">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 14 14" fill="none">
                                                <circle className="fill-primary" cx={7} cy={7} r={7} fill="#794AFF" />
                                                <path
                                                    d="M10.5308 4.36671C10.4785 4.31395 10.4162 4.27207 10.3476 4.24349C10.279 4.21491 10.2055 4.2002 10.1312 4.2002C10.0568 4.2002 9.98327 4.21491 9.91467 4.24349C9.84607 4.27207 9.78381 4.31395 9.73148 4.36671L5.53768 8.56613L3.77573 6.79855C3.72139 6.74606 3.65725 6.70479 3.58697 6.67709C3.51668 6.64939 3.44163 6.63581 3.3661 6.63712C3.29056 6.63842 3.21603 6.6546 3.14674 6.68471C3.07746 6.71482 3.01478 6.75829 2.9623 6.81262C2.90981 6.86696 2.86854 6.9311 2.84084 7.00138C2.81314 7.07166 2.79956 7.14672 2.80087 7.22225C2.80217 7.29778 2.81835 7.37232 2.84846 7.4416C2.87857 7.51089 2.92204 7.57356 2.97637 7.62605L5.13801 9.78768C5.19034 9.84045 5.2526 9.88232 5.32119 9.9109C5.38979 9.93948 5.46337 9.9542 5.53768 9.9542C5.612 9.9542 5.68557 9.93948 5.75417 9.9109C5.82277 9.88232 5.88503 9.84045 5.93736 9.78768L10.5308 5.19421C10.588 5.1415 10.6336 5.07752 10.6648 5.00631C10.696 4.9351 10.7121 4.8582 10.7121 4.78046C10.7121 4.70272 10.696 4.62582 10.6648 4.55461C10.6336 4.4834 10.588 4.41942 10.5308 4.36671Z"
                                                    fill="white"
                                                />
                                            </svg>
                                        </div>
                                        <p className="mb-0 text-dark fw-semibold">Amenities And Services</p>
                                    </div>
                                    <div className="d-flex align-items-center mb-3 gap-2">
                                        <div className="position-relative">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 14 14" fill="none">
                                                <circle className="fill-primary" cx={7} cy={7} r={7} fill="#794AFF" />
                                                <path
                                                    d="M10.5308 4.36671C10.4785 4.31395 10.4162 4.27207 10.3476 4.24349C10.279 4.21491 10.2055 4.2002 10.1312 4.2002C10.0568 4.2002 9.98327 4.21491 9.91467 4.24349C9.84607 4.27207 9.78381 4.31395 9.73148 4.36671L5.53768 8.56613L3.77573 6.79855C3.72139 6.74606 3.65725 6.70479 3.58697 6.67709C3.51668 6.64939 3.44163 6.63581 3.3661 6.63712C3.29056 6.63842 3.21603 6.6546 3.14674 6.68471C3.07746 6.71482 3.01478 6.75829 2.9623 6.81262C2.90981 6.86696 2.86854 6.9311 2.84084 7.00138C2.81314 7.07166 2.79956 7.14672 2.80087 7.22225C2.80217 7.29778 2.81835 7.37232 2.84846 7.4416C2.87857 7.51089 2.92204 7.57356 2.97637 7.62605L5.13801 9.78768C5.19034 9.84045 5.2526 9.88232 5.32119 9.9109C5.38979 9.93948 5.46337 9.9542 5.53768 9.9542C5.612 9.9542 5.68557 9.93948 5.75417 9.9109C5.82277 9.88232 5.88503 9.84045 5.93736 9.78768L10.5308 5.19421C10.588 5.1415 10.6336 5.07752 10.6648 5.00631C10.696 4.9351 10.7121 4.8582 10.7121 4.78046C10.7121 4.70272 10.696 4.62582 10.6648 4.55461C10.6336 4.4834 10.588 4.41942 10.5308 4.36671Z"
                                                    fill="white"
                                                />
                                            </svg>
                                        </div>
                                        <p className="mb-0 text-dark fw-semibold">Fully Equipped Spaces</p>
                                    </div>
                                </li>
                                <li className="rounded-3" data-aos="fade-left" data-aos-delay={0}>
                                    <div className="d-flex align-items-center mb-3 gap-2">
                                        <div className="position-relative">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 14 14" fill="none">
                                                <circle className="fill-primary" cx={7} cy={7} r={7} fill="#794AFF" />
                                                <path
                                                    d="M10.5308 4.36671C10.4785 4.31395 10.4162 4.27207 10.3476 4.24349C10.279 4.21491 10.2055 4.2002 10.1312 4.2002C10.0568 4.2002 9.98327 4.21491 9.91467 4.24349C9.84607 4.27207 9.78381 4.31395 9.73148 4.36671L5.53768 8.56613L3.77573 6.79855C3.72139 6.74606 3.65725 6.70479 3.58697 6.67709C3.51668 6.64939 3.44163 6.63581 3.3661 6.63712C3.29056 6.63842 3.21603 6.6546 3.14674 6.68471C3.07746 6.71482 3.01478 6.75829 2.9623 6.81262C2.90981 6.86696 2.86854 6.9311 2.84084 7.00138C2.81314 7.07166 2.79956 7.14672 2.80087 7.22225C2.80217 7.29778 2.81835 7.37232 2.84846 7.4416C2.87857 7.51089 2.92204 7.57356 2.97637 7.62605L5.13801 9.78768C5.19034 9.84045 5.2526 9.88232 5.32119 9.9109C5.38979 9.93948 5.46337 9.9542 5.53768 9.9542C5.612 9.9542 5.68557 9.93948 5.75417 9.9109C5.82277 9.88232 5.88503 9.84045 5.93736 9.78768L10.5308 5.19421C10.588 5.1415 10.6336 5.07752 10.6648 5.00631C10.696 4.9351 10.7121 4.8582 10.7121 4.78046C10.7121 4.70272 10.696 4.62582 10.6648 4.55461C10.6336 4.4834 10.588 4.41942 10.5308 4.36671Z"
                                                    fill="white"
                                                />
                                            </svg>
                                        </div>
                                        <p className="mb-0 text-dark fw-semibold">Collaboration Community</p>
                                    </div>
                                    <div className="d-flex align-items-center mb-3 gap-2">
                                        <div className="position-relative">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 14 14" fill="none">
                                                <circle className="fill-primary" cx={7} cy={7} r={7} fill="#794AFF" />
                                                <path
                                                    d="M10.5308 4.36671C10.4785 4.31395 10.4162 4.27207 10.3476 4.24349C10.279 4.21491 10.2055 4.2002 10.1312 4.2002C10.0568 4.2002 9.98327 4.21491 9.91467 4.24349C9.84607 4.27207 9.78381 4.31395 9.73148 4.36671L5.53768 8.56613L3.77573 6.79855C3.72139 6.74606 3.65725 6.70479 3.58697 6.67709C3.51668 6.64939 3.44163 6.63581 3.3661 6.63712C3.29056 6.63842 3.21603 6.6546 3.14674 6.68471C3.07746 6.71482 3.01478 6.75829 2.9623 6.81262C2.90981 6.86696 2.86854 6.9311 2.84084 7.00138C2.81314 7.07166 2.79956 7.14672 2.80087 7.22225C2.80217 7.29778 2.81835 7.37232 2.84846 7.4416C2.87857 7.51089 2.92204 7.57356 2.97637 7.62605L5.13801 9.78768C5.19034 9.84045 5.2526 9.88232 5.32119 9.9109C5.38979 9.93948 5.46337 9.9542 5.53768 9.9542C5.612 9.9542 5.68557 9.93948 5.75417 9.9109C5.82277 9.88232 5.88503 9.84045 5.93736 9.78768L10.5308 5.19421C10.588 5.1415 10.6336 5.07752 10.6648 5.00631C10.696 4.9351 10.7121 4.8582 10.7121 4.78046C10.7121 4.70272 10.696 4.62582 10.6648 4.55461C10.6336 4.4834 10.588 4.41942 10.5308 4.36671Z"
                                                    fill="white"
                                                />
                                            </svg>
                                        </div>
                                        <p className="mb-0 text-dark fw-semibold">Support An Convenience</p>
                                    </div>
                                </li>
                            </ul>
                            <div className="d-flex flex-lg-nowrap flex-wrap gap-4 my-4">
                                <img className="rounded-4" data-aos="flip-left" src="assets/imgs/pages/creative-studio/page-services-details/img-2.png" alt="AstraX" />
                                <img className="rounded-4" data-aos="flip-left" data-aos-delay={200} src="assets/imgs/pages/creative-studio/page-services-details/img-3.png" alt="AstraX" />
                            </div>
                            <h5 className="text-anime-style-3">What We Offer in Products Design?</h5>
                            <p className="wow img-custom-anim-top">Investing in exceptional UI/UX design is key to creating a digital experience that not only looks beautiful but functions effortlessly. At every stage, our approach is user-centered, which means we prioritize intuitive navigation, responsive design, clear.</p>
                            <ul className="list-unstyled d-flex flex-wrap gap-4 mt-5">
                                <li className="rounded-3" data-aos="fade-left" data-aos-delay={200}>
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="position-relative">
                                            <span className="fs-18 mb-0 position-absolute top-50 start-50 translate-middle">96%</span>
                                            <div>
                                                <svg xmlns="http://www.w3.org/2000/svg" width={70} height={70} viewBox="0 0 70 70" fill="none">
                                                    <path opacity="0.1" d="M70 35C70 54.33 54.33 70 35 70C15.67 70 0 54.33 0 35C0 15.67 15.67 0 35 0C54.33 0 70 15.67 70 35ZM3.24818 35C3.24818 52.536 17.464 66.7518 35 66.7518C52.536 66.7518 66.7518 52.536 66.7518 35C66.7518 17.464 52.536 3.24818 35 3.24818C17.464 3.24818 3.24818 17.464 3.24818 35Z" fill="#292929" />
                                                    <path
                                                        d="M68.3759 35C69.2729 35 70.0039 35.7276 69.9624 36.6236C69.5765 44.9388 66.2364 52.8653 60.5139 58.9591C54.42 65.4485 46.0822 69.372 37.1977 69.9309C28.3131 70.4899 19.5494 67.6424 12.6902 61.968C5.83094 56.2935 1.39172 48.2186 0.275985 39.3867C-0.839749 30.5547 1.45186 21.6295 6.68441 14.4275C11.917 7.22553 19.6972 2.28804 28.4417 0.619946C37.1861 -1.04815 46.2376 0.678517 53.7539 5.44852C60.8122 9.92781 66.0185 16.7746 68.4602 24.7326C68.7233 25.5901 68.1961 26.4767 67.3273 26.6998C66.4586 26.9228 65.5775 26.3977 65.3103 25.5415C63.0769 18.3834 58.374 12.2276 52.0135 8.19105C45.1947 3.86373 36.9832 2.29731 29.0503 3.81059C21.1174 5.32388 14.0592 9.80314 9.31224 16.3367C4.5653 22.8704 2.48636 30.9673 3.49855 38.9796C4.51074 46.9919 8.53798 54.3174 14.7606 59.4652C20.9833 64.613 28.9337 67.1963 36.9937 66.6892C45.0538 66.1821 52.6177 62.6227 58.1461 56.7356C63.303 51.2441 66.3272 44.1121 66.7103 36.6235C66.7562 35.7277 67.479 35 68.3759 35Z"
                                                        fill="#FF652E"
                                                    />
                                                </svg>
                                            </div>
                                        </div>
                                        <p className="fs-18 text-dark fw-semibold mb-0">User Research</p>
                                    </div>
                                </li>
                                <li className="rounded-3" data-aos="fade-left" data-aos-delay={400}>
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="position-relative">
                                            <span className="fs-18 mb-0 position-absolute top-50 start-50 translate-middle">92%</span>
                                            <div>
                                                <svg xmlns="http://www.w3.org/2000/svg" width={70} height={70} viewBox="0 0 70 70" fill="none">
                                                    <path opacity="0.1" d="M70 35C70 54.33 54.33 70 35 70C15.67 70 0 54.33 0 35C0 15.67 15.67 0 35 0C54.33 0 70 15.67 70 35ZM3.24818 35C3.24818 52.536 17.464 66.7518 35 66.7518C52.536 66.7518 66.7518 52.536 66.7518 35C66.7518 17.464 52.536 3.24818 35 3.24818C17.464 3.24818 3.24818 17.464 3.24818 35Z" fill="#292929" />
                                                    <path
                                                        d="M68.3759 35C69.2729 35 70.0039 35.7276 69.9623 36.6236C69.5939 44.5631 66.5314 52.1598 61.2539 58.1459C55.6176 64.539 47.8423 68.6558 39.3867 69.724C30.931 70.7922 22.3762 68.7384 15.3271 63.9478C8.278 59.1573 3.21914 51.9592 1.09959 43.7041C-1.01996 35.4491 -0.0545199 26.7042 3.81477 19.1103C7.68406 11.5164 14.1913 5.59529 22.1156 2.45782C30.04 -0.679646 38.8368 -0.817838 46.8558 2.06917C54.3644 4.77242 60.7078 9.95404 64.8556 16.734C65.3237 17.4991 65.0335 18.4889 64.2475 18.921C63.4615 19.3531 62.4775 19.0636 62.0058 18.3007C58.2416 12.213 52.5198 7.56059 45.7555 5.12532C38.4808 2.50624 30.5003 2.63161 23.3114 5.4779C16.1225 8.3242 10.2191 13.6958 6.70892 20.585C3.19872 27.4741 2.32288 35.4074 4.24572 42.8964C6.16856 50.3853 10.7579 56.9154 17.1528 61.2613C23.5477 65.6073 31.3086 67.4705 38.9796 66.5014C46.6505 65.5324 53.7042 61.7976 58.8174 55.9979C63.5717 50.6051 66.3445 43.7717 66.7103 36.6235C66.7561 35.7277 67.479 35 68.3759 35Z"
                                                        fill="#FF652E"
                                                    />
                                                </svg>
                                            </div>
                                        </div>
                                        <p className="fs-18 text-dark fw-semibold mb-0">Research Discovery</p>
                                    </div>
                                </li>
                                <li className="rounded-3" data-aos="fade-left" data-aos-delay={600}>
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="position-relative">
                                            <span className="fs-18 mb-0 position-absolute top-50 start-50 translate-middle">92%</span>
                                            <div>
                                                <svg xmlns="http://www.w3.org/2000/svg" width={70} height={70} viewBox="0 0 70 70" fill="none">
                                                    <path opacity="0.1" d="M70 35C70 54.33 54.33 70 35 70C15.67 70 0 54.33 0 35C0 15.67 15.67 0 35 0C54.33 0 70 15.67 70 35ZM3.24818 35C3.24818 52.536 17.464 66.7518 35 66.7518C52.536 66.7518 66.7518 52.536 66.7518 35C66.7518 17.464 52.536 3.24818 35 3.24818C17.464 3.24818 3.24818 17.464 3.24818 35Z" fill="#292929" />
                                                    <path
                                                        d="M68.3759 35C69.2729 35 70.0039 35.7276 69.9623 36.6236C69.5939 44.5631 66.5314 52.1598 61.2539 58.1459C55.6176 64.539 47.8423 68.6558 39.3867 69.724C30.931 70.7922 22.3762 68.7384 15.3271 63.9478C8.278 59.1573 3.21914 51.9592 1.09959 43.7041C-1.01996 35.4491 -0.0545199 26.7042 3.81477 19.1103C7.68406 11.5164 14.1913 5.59529 22.1156 2.45782C30.04 -0.679646 38.8368 -0.817838 46.8558 2.06917C54.3644 4.77242 60.7078 9.95404 64.8556 16.734C65.3237 17.4991 65.0335 18.4889 64.2475 18.921C63.4615 19.3531 62.4775 19.0636 62.0058 18.3007C58.2416 12.213 52.5198 7.56059 45.7555 5.12532C38.4808 2.50624 30.5003 2.63161 23.3114 5.4779C16.1225 8.3242 10.2191 13.6958 6.70892 20.585C3.19872 27.4741 2.32288 35.4074 4.24572 42.8964C6.16856 50.3853 10.7579 56.9154 17.1528 61.2613C23.5477 65.6073 31.3086 67.4705 38.9796 66.5014C46.6505 65.5324 53.7042 61.7976 58.8174 55.9979C63.5717 50.6051 66.3445 43.7717 66.7103 36.6235C66.7561 35.7277 67.479 35 68.3759 35Z"
                                                        fill="#FF652E"
                                                    />
                                                </svg>
                                            </div>
                                        </div>
                                        <p className="fs-18 text-dark fw-semibold mb-0">Visual Design</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
