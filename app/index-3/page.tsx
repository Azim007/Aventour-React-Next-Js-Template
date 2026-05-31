
import Layout from "@/components/layout/Layout";
import Banner from "@/components/sections/home3/Banner";
import Brand_Section from "@/components/sections/home3/Brand";
import Chooseus_Section from "@/components/sections/home3/Chooseus";
import Gallery_Section from "@/components/sections/home3/Gallery";
import Journey_Section from "@/components/sections/home3/Journey";
import News_Section from "@/components/sections/home3/News";
import Package_Section from "@/components/sections/home3/Package";
import Subscribe_Section from "@/components/sections/home3/Subscribe";
import Testimonial_Section from "@/components/sections/home3/Testimonial";
import Vibes_Section from "@/components/sections/home3/Vibes";
import Wedo_Section from "@/components/sections/home3/Wedo";
export default function Home_Three() {

    return (
        <Layout headerStyle={3} footerStyle={3}>
            <Banner/>
            <Wedo_Section/>
            <Vibes_Section/>
            <Journey_Section/>
            <Package_Section/>
            <Chooseus_Section/>
            <Gallery_Section/>
            <Testimonial_Section/>
            <News_Section/>
            <Subscribe_Section/>
            <Brand_Section/>
        </Layout>
    )
}
