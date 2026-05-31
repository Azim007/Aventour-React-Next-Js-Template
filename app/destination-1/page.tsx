
import Layout from "@/components/layout/Layout";

import Destinations_Section from "@/components/sections/home1/Destinations";
import Popular_Section from "@/components/sections/home2/Popular";
import Journey_Section from "@/components/sections/home3/Journey";
import Brand_Section from "@/components/sections/innersection/Brand";
import Award_Section from "@/components/sections/home1/Award";

export default function Destination_Page() {

    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Discover the World" breadcrumbTitleTwo="Destinations" breadcrumbTitleThree="Discover the World">
                <Destinations_Section/>
                <Popular_Section/>
                <div className="pb_120"></div>
                <Journey_Section/>
                <Brand_Section/>
                <Award_Section/>
            </Layout>
        </div>
    )
}
