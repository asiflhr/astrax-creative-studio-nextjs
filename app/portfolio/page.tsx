import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/portfolio/Section1";
import Section2 from "@/components/sections/portfolio/Section2";
import Section3 from "@/components/sections/portfolio/Section3";
import Pagination from "@/components/elements/Pagination";
import Section8 from "@/components/sections/home/Section8";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Our" strong="Portfolio" current_page="Our Portfolio" />
                <Section1 />
                <Section2 />
                <Section3 />
                <Pagination background_section="bg-secondary-2" background="bg-white" />
                <Section8 background="bg-white" />
            </Layout>
        </>
    );
}
