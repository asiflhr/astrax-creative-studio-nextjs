import Breadcrumb from "@/components/elements/Breadcrumb";
import Link from "next/link";

interface PageHeaderProps {
    title: string;
    strong: string;
    current_page: string;
}

export default function PageHeader({ title, strong, current_page }: PageHeaderProps) {
    return (
        <>
            {/*creative-studio section header*/}
            <section className="creative-studio-section-header py-80 overflow-hidden bg-secondary-2">
                <div className="container">
                    <div className="row g-5 align-items-center">
                        <div className="col-lg-8">
                            <span className="d-flex flex-wrap mb-3 wow img-custom-anim-left">
                                <span className="ds-1 fw-bold mb-0 lh-1 text-dark">{title}</span>
                                &nbsp;
                                <strong className="text-primary ds-1 lh-1">{strong}</strong>
                            </span>
                            <Breadcrumb page={current_page} />
                        </div>
                        <div className="col-lg-4 ps-lg-5">
                            <p className="fs-20 wow img-custom-anim-top">A digital agency is a company that specializes in providing a range of services focused on digital marketing, technology, and online presence.</p>
                            <Link href="/contact" className="btn btn-dark mt-4" data-aos="fade-up" data-aos-delay={200}>
                                <span>let’s talk</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                    <g clipPath="url(#clip0_1181_1466)">
                                        <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="white" />
                                    </g>
                                </svg>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
