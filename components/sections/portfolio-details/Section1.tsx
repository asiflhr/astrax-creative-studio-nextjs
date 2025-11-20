import Link from "next/link";

export default function Section1() {
    return (
        <>
            {/*creative-studio-portfolio-details section 1*/}
            <section className="creative-studio-portfolio-details-section-1 py-120 overflow-hidden">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 pe-lg-5 mb-lg-lg-0 mb-5">
                            <div className="block-search p-4 bg-secondary-2 rounded-4 mb-4">
                                <h6>Search</h6>
                                <form className="input-group mt-3" data-aos="zoom-in">
                                    <input type="text" className="form-control border-0 bg-dark bg-opacity-10" placeholder="Enter Your Keywords" aria-label="Enter Your Keywords" aria-describedby="button-addon2" />
                                    <button className="btn btn-primary bg-dark bg-opacity-10 border-0 rounded-end-2" type="submit" aria-label="search" id="button-addon2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
                                            <path d="M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168ZM16.0247 15.8748C17.2475 14.6146 18 12.8956 18 11C18 7.1325 14.8675 4 11 4C7.1325 4 4 7.1325 4 11C4 14.8675 7.1325 18 11 18C12.8956 18 14.6146 17.2475 15.8748 16.0247L16.0247 15.8748Z" fill="#292929" />
                                        </svg>
                                    </button>
                                </form>
                            </div>
                            <div className="p-5 bg-secondary-2 rounded-4">
                                <h6 className="mb-4">Project Details</h6>
                                <div className="row mb-3 pb-3 border-bottom align-items-center">
                                    <div className="col-4">
                                        <h6 className="fw-regular mb-0 fs-18">Category:</h6>
                                    </div>
                                    <div className="col-8">
                                        <p className="fs-18 fw-regular mb-0">Website Re-Design</p>
                                    </div>
                                </div>
                                <div className="row mb-3 pb-3 border-bottom align-items-center">
                                    <div className="col-4">
                                        <h6 className="fw-regular mb-0 fs-18">Client:</h6>
                                    </div>
                                    <div className="col-8">
                                        <p className="fs-18 fw-regular mb-0">James Anderson</p>
                                    </div>
                                </div>
                                <div className="row mb-3 pb-3 border-bottom align-items-center">
                                    <div className="col-4">
                                        <h6 className="fw-regular mb-0 fs-18">Location:</h6>
                                    </div>
                                    <div className="col-8">
                                        <p className="fs-18 fw-regular mb-0">New York, USA</p>
                                    </div>
                                </div>
                                <div className="row mb-3 pb-3 border-bottom align-items-center">
                                    <div className="col-4">
                                        <h6 className="fw-regular mb-0 fs-18">Value:</h6>
                                    </div>
                                    <div className="col-8">
                                        <p className="fs-18 fw-regular mb-0">$50.00K</p>
                                    </div>
                                </div>
                                <div className="row mb-3 pb-3 border-bottom align-items-center">
                                    <div className="col-4">
                                        <h6 className="fw-regular mb-0 fs-18">Website:</h6>
                                    </div>
                                    <div className="col-8">
                                        <p className="fs-18 fw-regular mb-0">www.advicx.com</p>
                                    </div>
                                </div>
                                <div className="row align-items-center">
                                    <div className="col-4">
                                        <h6 className="fw-regular mb-0 fs-18">Share now:</h6>
                                    </div>
                                    <div className="col-8">
                                        <ul className="social-icons list-unstyled d-flex mb-0">
                                            <li>
                                                <Link href="#">
                                                    <span className="icon icon-shape icon-sm rounded-circle">
                                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
                                                            <path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z" />
                                                        </svg>
                                                    </span>
                                                </Link>
                                            </li>
                                            <li className="ms-2">
                                                <Link href="#">
                                                    <span className="icon icon-shape icon-sm rounded-circle">
                                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                                            <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                                                        </svg>
                                                    </span>
                                                </Link>
                                            </li>
                                            <li className="ms-2">
                                                <Link href="#">
                                                    <span className="icon icon-shape icon-sm rounded-circle">
                                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
                                                            <path d="M232 237.2c31.8-15.2 48.4-38.2 48.4-74 0-70.6-52.6-87.8-113.3-87.8H0v354.4h171.8c64.4 0 124.9-30.9 124.9-102.9 0-44.5-21.1-77.4-64.7-89.7zM77.9 135.9H151c28.1 0 53.4 7.9 53.4 40.5 0 30.1-19.7 42.2-47.5 42.2h-79v-82.7zm83.3 233.7H77.9V272h84.9c34.3 0 56 14.3 56 50.6 0 35.8-25.9 47-57.6 47zm358.5-240.7H376V94h143.7v34.9zM576 305.2c0-75.9-44.4-139.2-124.9-139.2-78.2 0-131.3 58.8-131.3 135.8 0 79.9 50.3 134.7 131.3 134.7 61.3 0 101-27.6 120.1-86.3H509c-6.7 21.9-34.3 33.5-55.7 33.5-41.3 0-63-24.2-63-65.3h185.1c.3-4.2 .6-8.7 .6-13.2zM390.4 274c2.3-33.7 24.7-54.8 58.5-54.8 35.4 0 53.2 20.8 56.2 54.8H390.4z" />
                                                        </svg>
                                                    </span>
                                                </Link>
                                            </li>
                                            <li className="ms-2">
                                                <Link href="#">
                                                    <span className="icon icon-shape icon-sm rounded-circle">
                                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
                                                            <path d="M549.7 124.1c-6.3-23.7-24.8-42.3-48.3-48.6C458.8 64 288 64 288 64S117.2 64 74.6 75.5c-23.5 6.3-42 24.9-48.3 48.6-11.4 42.9-11.4 132.3-11.4 132.3s0 89.4 11.4 132.3c6.3 23.7 24.8 41.5 48.3 47.8C117.2 448 288 448 288 448s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zm-317.5 213.5V175.2l142.7 81.2-142.7 81.2z" />
                                                        </svg>
                                                    </span>
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-8">
                            <img className="rounded-4 mb-5" data-aos="zoom-in" src="assets/imgs/pages/creative-studio/page-portfolio-details/img-1.png" alt="AstraX" />
                            <h2 className="mb-3 ds-6 text-anime-style-3">Reelup Responsive Website Design</h2>
                            <p className="wow img-custom-anim-top">A well-designed user experience is the cornerstone of successful digital products, the and we believe that every interaction on your site should be purposeful and engaging. Our UI/UX design services focus on blending aesthetics with functionality, ensuring.</p>
                            <ul className="list-unstyled d-flex flex-wrap gap-4 mt-5">
                                <li className="rounded-3" data-aos="fade-left" data-aos-delay="0">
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
                                        <p className="fs-18 text-dark fw-semibold mb-0">Satisfaction Rate</p>
                                    </div>
                                </li>
                                <li className="rounded-3" data-aos="fade-left" data-aos-delay="200">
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
                                        <p className="fs-18 text-dark fw-semibold mb-0">Retention Rate</p>
                                    </div>
                                </li>
                                <li className="rounded-3" data-aos="fade-left" data-aos-delay="400">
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
                                        <p className="fs-18 text-dark fw-semibold mb-0">Website Speed</p>
                                    </div>
                                </li>
                            </ul>
                            <div className="d-flex flex-lg-nowrap flex-wrap gap-4 my-4">
                                <img className="rounded-4" data-aos="flip-left" src="assets/imgs/pages/creative-studio/page-portfolio-details/img-2.png" alt="AstraX" />
                                <img className="rounded-4" data-aos="flip-left" data-aos-delay="200" src="assets/imgs/pages/creative-studio/page-portfolio-details/img-3.png" alt="AstraX" />
                            </div>
                            <h5 className="text-anime-style-3">High Quality Amenities And Services</h5>
                            <p className="wow img-custom-anim-top">Everything you need to succeed is right here. Enjoy high-speed internet, fully equipped workspaces, an access to premium facilities like meeting rooms, kitchen areas, and lounges. Plus, compliment of coffee supportive environment ensure you’re always fueled for success Collaboration Community</p>
                            <ul className="list-unstyled d-flex flex-lg-nowrap flex-wrap gap-3 mt-5">
                                <li className="rounded-3" data-aos="fade-left" data-aos-delay="0">
                                    <div className="d-flex align-items-center mb-3 gap-2 bg-secondary-2 p-3 rounded-3">
                                        <div className="position-relative">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 14 14" fill="none">
                                                <circle className="fill-primary" cx={7} cy={7} r={7} fill="#794AFF" />
                                                <path
                                                    d="M10.5308 4.36671C10.4785 4.31395 10.4162 4.27207 10.3476 4.24349C10.279 4.21491 10.2055 4.2002 10.1312 4.2002C10.0568 4.2002 9.98327 4.21491 9.91467 4.24349C9.84607 4.27207 9.78381 4.31395 9.73148 4.36671L5.53768 8.56613L3.77573 6.79855C3.72139 6.74606 3.65725 6.70479 3.58697 6.67709C3.51668 6.64939 3.44163 6.63581 3.3661 6.63712C3.29056 6.63842 3.21603 6.6546 3.14674 6.68471C3.07746 6.71482 3.01478 6.75829 2.9623 6.81262C2.90981 6.86696 2.86854 6.9311 2.84084 7.00138C2.81314 7.07166 2.79956 7.14672 2.80087 7.22225C2.80217 7.29778 2.81835 7.37232 2.84846 7.4416C2.87857 7.51089 2.92204 7.57356 2.97637 7.62605L5.13801 9.78768C5.19034 9.84045 5.2526 9.88232 5.32119 9.9109C5.38979 9.93948 5.46337 9.9542 5.53768 9.9542C5.612 9.9542 5.68557 9.93948 5.75417 9.9109C5.82277 9.88232 5.88503 9.84045 5.93736 9.78768L10.5308 5.19421C10.588 5.1415 10.6336 5.07752 10.6648 5.00631C10.696 4.9351 10.7121 4.8582 10.7121 4.78046C10.7121 4.70272 10.696 4.62582 10.6648 4.55461C10.6336 4.4834 10.588 4.41942 10.5308 4.36671Z"
                                                    fill="white"
                                                />
                                            </svg>
                                        </div>
                                        <p className="mb-0 text-dark fw-semibold text-nowrap">Flexible Membership Plans</p>
                                    </div>
                                    <div className="d-flex align-items-center mb-3 gap-2 bg-secondary-2 p-3 rounded-3">
                                        <div className="position-relative">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 14 14" fill="none">
                                                <circle className="fill-primary" cx={7} cy={7} r={7} fill="#794AFF" />
                                                <path
                                                    d="M10.5308 4.36671C10.4785 4.31395 10.4162 4.27207 10.3476 4.24349C10.279 4.21491 10.2055 4.2002 10.1312 4.2002C10.0568 4.2002 9.98327 4.21491 9.91467 4.24349C9.84607 4.27207 9.78381 4.31395 9.73148 4.36671L5.53768 8.56613L3.77573 6.79855C3.72139 6.74606 3.65725 6.70479 3.58697 6.67709C3.51668 6.64939 3.44163 6.63581 3.3661 6.63712C3.29056 6.63842 3.21603 6.6546 3.14674 6.68471C3.07746 6.71482 3.01478 6.75829 2.9623 6.81262C2.90981 6.86696 2.86854 6.9311 2.84084 7.00138C2.81314 7.07166 2.79956 7.14672 2.80087 7.22225C2.80217 7.29778 2.81835 7.37232 2.84846 7.4416C2.87857 7.51089 2.92204 7.57356 2.97637 7.62605L5.13801 9.78768C5.19034 9.84045 5.2526 9.88232 5.32119 9.9109C5.38979 9.93948 5.46337 9.9542 5.53768 9.9542C5.612 9.9542 5.68557 9.93948 5.75417 9.9109C5.82277 9.88232 5.88503 9.84045 5.93736 9.78768L10.5308 5.19421C10.588 5.1415 10.6336 5.07752 10.6648 5.00631C10.696 4.9351 10.7121 4.8582 10.7121 4.78046C10.7121 4.70272 10.696 4.62582 10.6648 4.55461C10.6336 4.4834 10.588 4.41942 10.5308 4.36671Z"
                                                    fill="white"
                                                />
                                            </svg>
                                        </div>
                                        <p className="mb-0 text-dark fw-semibold text-nowrap">Inspire Work Environment</p>
                                    </div>
                                </li>
                                <li className="rounded-3" data-aos="fade-left" data-aos-delay="200">
                                    <div className="d-flex align-items-center mb-3 gap-2 bg-secondary-2 p-3 rounded-3">
                                        <div className="position-relative">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 14 14" fill="none">
                                                <circle className="fill-primary" cx={7} cy={7} r={7} fill="#794AFF" />
                                                <path
                                                    d="M10.5308 4.36671C10.4785 4.31395 10.4162 4.27207 10.3476 4.24349C10.279 4.21491 10.2055 4.2002 10.1312 4.2002C10.0568 4.2002 9.98327 4.21491 9.91467 4.24349C9.84607 4.27207 9.78381 4.31395 9.73148 4.36671L5.53768 8.56613L3.77573 6.79855C3.72139 6.74606 3.65725 6.70479 3.58697 6.67709C3.51668 6.64939 3.44163 6.63581 3.3661 6.63712C3.29056 6.63842 3.21603 6.6546 3.14674 6.68471C3.07746 6.71482 3.01478 6.75829 2.9623 6.81262C2.90981 6.86696 2.86854 6.9311 2.84084 7.00138C2.81314 7.07166 2.79956 7.14672 2.80087 7.22225C2.80217 7.29778 2.81835 7.37232 2.84846 7.4416C2.87857 7.51089 2.92204 7.57356 2.97637 7.62605L5.13801 9.78768C5.19034 9.84045 5.2526 9.88232 5.32119 9.9109C5.38979 9.93948 5.46337 9.9542 5.53768 9.9542C5.612 9.9542 5.68557 9.93948 5.75417 9.9109C5.82277 9.88232 5.88503 9.84045 5.93736 9.78768L10.5308 5.19421C10.588 5.1415 10.6336 5.07752 10.6648 5.00631C10.696 4.9351 10.7121 4.8582 10.7121 4.78046C10.7121 4.70272 10.696 4.62582 10.6648 4.55461C10.6336 4.4834 10.588 4.41942 10.5308 4.36671Z"
                                                    fill="white"
                                                />
                                            </svg>
                                        </div>
                                        <p className="mb-0 text-dark fw-semibold text-nowrap">Amenities And Services</p>
                                    </div>
                                    <div className="d-flex align-items-center mb-3 gap-2 bg-secondary-2 p-3 rounded-3">
                                        <div className="position-relative">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 14 14" fill="none">
                                                <circle className="fill-primary" cx={7} cy={7} r={7} fill="#794AFF" />
                                                <path
                                                    d="M10.5308 4.36671C10.4785 4.31395 10.4162 4.27207 10.3476 4.24349C10.279 4.21491 10.2055 4.2002 10.1312 4.2002C10.0568 4.2002 9.98327 4.21491 9.91467 4.24349C9.84607 4.27207 9.78381 4.31395 9.73148 4.36671L5.53768 8.56613L3.77573 6.79855C3.72139 6.74606 3.65725 6.70479 3.58697 6.67709C3.51668 6.64939 3.44163 6.63581 3.3661 6.63712C3.29056 6.63842 3.21603 6.6546 3.14674 6.68471C3.07746 6.71482 3.01478 6.75829 2.9623 6.81262C2.90981 6.86696 2.86854 6.9311 2.84084 7.00138C2.81314 7.07166 2.79956 7.14672 2.80087 7.22225C2.80217 7.29778 2.81835 7.37232 2.84846 7.4416C2.87857 7.51089 2.92204 7.57356 2.97637 7.62605L5.13801 9.78768C5.19034 9.84045 5.2526 9.88232 5.32119 9.9109C5.38979 9.93948 5.46337 9.9542 5.53768 9.9542C5.612 9.9542 5.68557 9.93948 5.75417 9.9109C5.82277 9.88232 5.88503 9.84045 5.93736 9.78768L10.5308 5.19421C10.588 5.1415 10.6336 5.07752 10.6648 5.00631C10.696 4.9351 10.7121 4.8582 10.7121 4.78046C10.7121 4.70272 10.696 4.62582 10.6648 4.55461C10.6336 4.4834 10.588 4.41942 10.5308 4.36671Z"
                                                    fill="white"
                                                />
                                            </svg>
                                        </div>
                                        <p className="mb-0 text-dark fw-semibold text-nowrap">Fully Equipped Spaces</p>
                                    </div>
                                </li>
                                <li className="rounded-3" data-aos="fade-left" data-aos-delay="400">
                                    <div className="d-flex align-items-center mb-3 gap-2 bg-secondary-2 p-3 rounded-3">
                                        <div className="position-relative">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 14 14" fill="none">
                                                <circle className="fill-primary" cx={7} cy={7} r={7} fill="#794AFF" />
                                                <path
                                                    d="M10.5308 4.36671C10.4785 4.31395 10.4162 4.27207 10.3476 4.24349C10.279 4.21491 10.2055 4.2002 10.1312 4.2002C10.0568 4.2002 9.98327 4.21491 9.91467 4.24349C9.84607 4.27207 9.78381 4.31395 9.73148 4.36671L5.53768 8.56613L3.77573 6.79855C3.72139 6.74606 3.65725 6.70479 3.58697 6.67709C3.51668 6.64939 3.44163 6.63581 3.3661 6.63712C3.29056 6.63842 3.21603 6.6546 3.14674 6.68471C3.07746 6.71482 3.01478 6.75829 2.9623 6.81262C2.90981 6.86696 2.86854 6.9311 2.84084 7.00138C2.81314 7.07166 2.79956 7.14672 2.80087 7.22225C2.80217 7.29778 2.81835 7.37232 2.84846 7.4416C2.87857 7.51089 2.92204 7.57356 2.97637 7.62605L5.13801 9.78768C5.19034 9.84045 5.2526 9.88232 5.32119 9.9109C5.38979 9.93948 5.46337 9.9542 5.53768 9.9542C5.612 9.9542 5.68557 9.93948 5.75417 9.9109C5.82277 9.88232 5.88503 9.84045 5.93736 9.78768L10.5308 5.19421C10.588 5.1415 10.6336 5.07752 10.6648 5.00631C10.696 4.9351 10.7121 4.8582 10.7121 4.78046C10.7121 4.70272 10.696 4.62582 10.6648 4.55461C10.6336 4.4834 10.588 4.41942 10.5308 4.36671Z"
                                                    fill="white"
                                                />
                                            </svg>
                                        </div>
                                        <p className="mb-0 text-dark fw-semibold text-nowrap">Collaboration Community</p>
                                    </div>
                                    <div className="d-flex align-items-center mb-3 gap-2 bg-secondary-2 p-3 rounded-3">
                                        <div className="position-relative">
                                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 14 14" fill="none">
                                                <circle className="fill-primary" cx={7} cy={7} r={7} fill="#794AFF" />
                                                <path
                                                    d="M10.5308 4.36671C10.4785 4.31395 10.4162 4.27207 10.3476 4.24349C10.279 4.21491 10.2055 4.2002 10.1312 4.2002C10.0568 4.2002 9.98327 4.21491 9.91467 4.24349C9.84607 4.27207 9.78381 4.31395 9.73148 4.36671L5.53768 8.56613L3.77573 6.79855C3.72139 6.74606 3.65725 6.70479 3.58697 6.67709C3.51668 6.64939 3.44163 6.63581 3.3661 6.63712C3.29056 6.63842 3.21603 6.6546 3.14674 6.68471C3.07746 6.71482 3.01478 6.75829 2.9623 6.81262C2.90981 6.86696 2.86854 6.9311 2.84084 7.00138C2.81314 7.07166 2.79956 7.14672 2.80087 7.22225C2.80217 7.29778 2.81835 7.37232 2.84846 7.4416C2.87857 7.51089 2.92204 7.57356 2.97637 7.62605L5.13801 9.78768C5.19034 9.84045 5.2526 9.88232 5.32119 9.9109C5.38979 9.93948 5.46337 9.9542 5.53768 9.9542C5.612 9.9542 5.68557 9.93948 5.75417 9.9109C5.82277 9.88232 5.88503 9.84045 5.93736 9.78768L10.5308 5.19421C10.588 5.1415 10.6336 5.07752 10.6648 5.00631C10.696 4.9351 10.7121 4.8582 10.7121 4.78046C10.7121 4.70272 10.696 4.62582 10.6648 4.55461C10.6336 4.4834 10.588 4.41942 10.5308 4.36671Z"
                                                    fill="white"
                                                />
                                            </svg>
                                        </div>
                                        <p className="mb-0 text-dark fw-semibold text-nowrap">Support An Convenience</p>
                                    </div>
                                </li>
                            </ul>
                            <div className="wow img-custom-anim-top">
                                <h2 className="fs-160 text-center text-decoration-underline text-uppercase px-lg-3 mt-5">Have a project in mind?</h2>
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
                </div>
            </section>
        </>
    );
}
