import Link from "next/link";

const blogPosts = [
    {
        delay: "200",
        link: "#",
        linkAuthor: "#",
        img: "img-1.png",
        time: "26 August 2025",
        author: "Alex Roy",
        title: "Discover fresh perspectives and expert advice to keep your brand ahead.",
        description: "We are a digital agency that helps businesses of all sizes grow online. We offer a wide range of services, including.",
    },
    {
        delay: "400",
        link: "#",
        linkAuthor: "#",
        img: "img-2.png",
        time: "26 August 2025",
        author: "Alex Roy",
        title: "Uncover the ideas shaping the future of design, innovation, and industry trends.",
        description: "Astrax Blog, where we bring you fresh ideas, expert advice, and the latest trends in design and branding.",
    },
    {
        delay: "200",
        link: "#",
        linkAuthor: "#",
        img: "img-3.png",
        time: "26 August 2025",
        author: "Alex Roy",
        title: "Learn how creative solutions and strategic thinking revolutionize brands and businesses.",
        description: "Help you grow your business and stay competitive in today’s fast-paced digital landscape. From cutting-edge design.",
    },
    {
        delay: "400",
        link: "#",
        linkAuthor: "#",
        img: "img-4.png",
        time: "26 August 2025",
        author: "Alex Roy",
        title: "Stay informed and inspired with our in-depth articles, trends, and expert tips.",
        description: "Stay connected with us for the latest news, tips, and trends that help you transform your brand and thrive in the ever-changing landscape.",
    },
    {
        delay: "200",
        link: "#",
        linkAuthor: "#",
        img: "img-5.png",
        time: "26 August 2025",
        author: "Alex Roy",
        title: "Follow along as we explore the evolving world of design, technology, and creativity.",
        description: "We dive deep into the world of creativity, design, and innovation. We offer expert insights, practical tips.",
    },
    {
        delay: "400",
        link: "#",
        linkAuthor: "#",
        img: "img-6.png",
        time: "26 August 2025",
        author: "Alex Roy",
        title: "Read our thought leadership on the latest in digital transformation, branding, and design.",
        description: "Whether you're a designer, business owner, or digital strategist, you’ll find valuable content to inspire your next project.",
    },
];
export default function Section1() {
    return (
        <>
            {/*creative-studio-blog section 1*/}
            <section className="creative-studio-blog-section-1 pt-120 pb-5">
                <div className="container">
                    <div className="row">
                        {blogPosts.map((post, index) => (
                            <div key={index} className="col-lg-6 mb-md-10 pb-3">
                                <div className="card-blog position-relative mb-md-10 mb-5" data-aos="fade-up" data-aos-delay={post.delay}>
                                    <Link href={post.link}>
                                        <img className="w-100 rounded-4 rounded-bottom-0 rounded-bottom-md-4" src={`/assets/imgs/pages/creative-studio/page-blog/${post.img}`} alt={post.title} />
                                    </Link>
                                    <div className="card-blog-content bg-white p-md-4 p-3 position-md-absolute top-md-100 start-0 end-0 mx-md-4 translate-middle-md-y shadow-1 rounded-4 rounded-top-0 rounded-top-md-4 mt-md-6">
                                        <div className="d-flex flex-wrap align-items-center gap-2 card-information">
                                            <div className="time d-flex align-items-center">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="22" viewBox="0 0 20 22" fill="none">
                                                    <path
                                                        d="M5.61627 0C5.80006 0 5.97633 0.0811248 6.1063 0.225528C6.23626 0.369931 6.30927 0.565783 6.30927 0.77V2.2099H13.7511V0.7799C13.7511 0.575683 13.8241 0.379831 13.9541 0.235428C14.084 0.0910248 14.2603 0.0099 14.4441 0.0099C14.6279 0.0099 14.8042 0.0910248 14.9341 0.235428C15.0641 0.379831 15.1371 0.575683 15.1371 0.7799V2.2099H17.82C18.345 2.2099 18.8484 2.44153 19.2197 2.85388C19.591 3.26622 19.7997 3.82551 19.8 4.4088V19.8011C19.7997 20.3844 19.591 20.9437 19.2197 21.356C18.8484 21.7684 18.345 22 17.82 22H1.98C1.45504 22 0.951572 21.7684 0.580278 21.356C0.208985 20.9437 0.000262479 20.3844 0 19.8011L0 4.4088C0.000262479 3.82551 0.208985 3.26622 0.580278 2.85388C0.951572 2.44153 1.45504 2.2099 1.98 2.2099H4.92327V0.7689C4.92353 0.564874 4.99666 0.369304 5.12659 0.225139C5.25653 0.0809736 5.43265 -2.0819e-07 5.61627 0Z"
                                                        fill="#24222C"
                                                    />
                                                </svg>
                                                <p className="mb-0 fs-20 fw-regular ms-1 text-dark">{post.time}</p>
                                            </div>
                                            <div className="d-flex align-items-center ps-md-2 ms-md-2 position-relative">
                                                <Link href={post.linkAuthor} className="mb-0 fs-20 fw-regular ms-1">
                                                    {post.author}
                                                </Link>
                                            </div>
                                        </div>
                                        <Link href={post.link}>
                                            <h6 className="fw-semibold my-2">{post.title}</h6>
                                        </Link>
                                        <p>{post.description}</p>
                                        <Link href="#" className="btn btn-dark mt-2 hover-up">
                                            <span>Learn More</span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
