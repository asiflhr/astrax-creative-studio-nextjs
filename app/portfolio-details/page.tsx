import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/portfolio-details/Section1";
import Section2 from "@/components/sections/portfolio-details/Section2";
import Section8 from "@/components/sections/home/Section8";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Project" strong="Details" current_page="Portfolio Details" />
                <Section1 />
                <Section2 />
                <Section8 background="bg-white" />
            </Layout>
        </>
    );
}
