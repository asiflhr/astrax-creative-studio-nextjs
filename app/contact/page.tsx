import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/contact/Section1";
import PageHeader from "@/components/sections/PageHeader";
import Pagination from "@/components/elements/Pagination";
import Section8 from "@/components/sections/home/Section8";
import Section2 from "@/components/sections/about/Section2";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Get in" strong="Touch" current_page="Contact Us" />
                <Section1 />
                <Section2 display="d-none" />
                <Section8 background="bg-secondary-2" />
            </Layout>
        </>
    );
}
