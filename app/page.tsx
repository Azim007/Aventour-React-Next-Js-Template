
import Layout from "@/components/layout/Layout";
import Award_Section from "@/components/sections/home1/Award";
import Banner from "@/components/sections/home1/Banner";
import Booking_Section from "@/components/sections/home1/Booking";
import Categories_Section from "@/components/sections/home1/Categories";
import Chooseus_Section from "@/components/sections/home1/Chooseus";
import Destinations_Section from "@/components/sections/home1/Destinations";
import Faq_Section from "@/components/sections/home1/Faq";
import Journeys_Section from "@/components/sections/home1/Journeys";
import News_Section from "@/components/sections/home1/News";
import Package_Section from "@/components/sections/home1/Package";
import Testimonial_Section from "@/components/sections/home1/Testimonial";
export default function Home_One() {

    return (
        <Layout headerStyle={1} footerStyle={1}>
            <Banner/>
            <Booking_Section/>
            <Categories_Section/>
            <Destinations_Section/>
            <Journeys_Section/>
            <Package_Section/>
            <Chooseus_Section/>
            <News_Section/>
            <Testimonial_Section/>
            <Faq_Section/>
            <Award_Section/>
        </Layout>
    )
}
