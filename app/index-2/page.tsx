
import Layout from "@/components/layout/Layout";
import About_Section from "@/components/sections/home2/About";
import Banner from "@/components/sections/home2/Banner";
import Cta_Section from "@/components/sections/home2/Cta";
import Gallery_Section from "@/components/sections/home2/Gallery";
import News_Section from "@/components/sections/home2/News";
import Popular_Section from "@/components/sections/home2/Popular";
import Team_Section from "@/components/sections/home2/Team";
import Testimonial_Section from "@/components/sections/home2/Testimonial";
import Travel_Section from "@/components/sections/home2/Travel";
import Travel_Section_Two from "@/components/sections/home2/TravelTwo";
import Working_Section from "@/components/sections/home2/Working";
export default function Home_Two() {

    return (
        <Layout headerStyle={2} footerStyle={2}>
            <Banner/>
            <About_Section/>
            <Travel_Section/>
            <Popular_Section/>
            <Travel_Section_Two/>
            <Gallery_Section/>
            <Working_Section/>
            <Team_Section/>
            <Testimonial_Section/>
            <News_Section/>
            <Cta_Section/>
        </Layout>
    )
}
