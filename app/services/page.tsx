import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section3 from "@/components/sections/home/Section3";
import Pagination from "@/components/elements/Pagination";
import Section5 from "@/components/sections/home/Section5";
import Section2P from "@/components/sections/portfolio/Section2";
import Section8 from "@/components/sections/home/Section8";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Our" strong="Services" current_page="Our Services" />
                <Section3 display="d-none" title1="" title2="d-none" background="bg-white" />
                <Pagination background_section="bg-white" background="bg-secondary-2" />
                <Section5 />
                <Section2P />
                <Section8 background="bg-secondary-2" />
            </Layout>
        </>
    );
}
