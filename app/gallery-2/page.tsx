'use client'
import Layout from "@/components/layout/Layout";
import dynamic from 'next/dynamic'
const PortfolioFilter1 = dynamic(() => import('@/components/elements/PortfolioFilter1'), { ssr: false,})
import Award_Section from "@/components/sections/home1/Award";

export default function Gallery_Page_Two() {
    
    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Gallery 02" breadcrumbTitleTwo="About" breadcrumbTitleThree="Gallery 02">
                <PortfolioFilter1/>
                <Award_Section/>
            </Layout>
        </div>
    )
}
