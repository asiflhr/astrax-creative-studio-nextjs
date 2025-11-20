import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/about/Section1";
import Section2 from "@/components/sections/about/Section2";
import Section2H from "@/components/sections/home/Section2";
import Section6 from "@/components/sections/home/Section6";
import Section8 from "@/components/sections/home/Section8";
import PageHeader from "@/components/sections/PageHeader";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="About" strong="Us" current_page="About us" />
                <Section1 />
                <Section2H />
                <Section6 background="bg-secondary-2" />
                <Section2 display="d-block" />
                <Section8 background="bg-secondary-2" />
            </Layout>
        </>
    );
}
