import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/services-details/Section1";
import Section3 from "@/components/sections/home/Section3";
import Pagination from "@/components/elements/Pagination";
import Section2P from "@/components/sections/portfolio/Section2";
import Section8 from "@/components/sections/home/Section8";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Product" strong="Design" current_page="Product Design" />
                <Section1 />
                <Section3 display="d-none" title1="d-none" title2="" background="bg-secondary-2" />
                <Pagination background_section="bg-secondary-2" background="bg-white" />
                <Section2P />
                <Section8 background="bg-secondary-2" />
            </Layout>
        </>
    );
}
