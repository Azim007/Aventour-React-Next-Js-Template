
import Layout from "@/components/layout/Layout";
import Package_Section from "@/components/sections/home1/Package";
import Gallery_Section from "@/components/sections/home2/Gallery";
import Popular_Section from "@/components/sections/home2/Popular";
import Testimonial_Section from "@/components/sections/home2/Testimonial";
import Working_Section from "@/components/sections/home2/Working";
import About_Section from "@/components/sections/home4/About";
import Banner from "@/components/sections/home4/Banner";
import Booking_Section from "@/components/sections/home4/Booking";
import Brand_Section from "@/components/sections/home4/Brand";
import Funfact_Section from "@/components/sections/home4/Funfact";
import Highlights_Section from "@/components/sections/home4/Highlights";
import News_Section from "@/components/sections/home4/News";
import Vibes_Section from "@/components/sections/home4/Vibes";
export default function Home_Four() {

    return (
        <Layout headerStyle={4} footerStyle={4}>
            <Banner/>
            <Booking_Section/>
            <Brand_Section/>
            <Package_Section/>
            <Highlights_Section/>
            <Vibes_Section/>
            <Popular_Section/>
            <About_Section/>
            <Working_Section/>
            <Gallery_Section/>
            <Testimonial_Section/>
            <News_Section/>
            <Funfact_Section/>
        </Layout>
    )
}
