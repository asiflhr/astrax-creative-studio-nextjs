import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/blog/Section1";
import PageHeader from "@/components/sections/PageHeader";
import Pagination from "@/components/elements/Pagination";
import Section8 from "@/components/sections/home/Section8";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Our" strong="Blog" current_page="Our Blog" />
                <Section1 />
                <Pagination background_section="bg-white" background="bg-secondary-2" />
                <Section8 background="bg-secondary-2" />
            </Layout>
        </>
    );
}
