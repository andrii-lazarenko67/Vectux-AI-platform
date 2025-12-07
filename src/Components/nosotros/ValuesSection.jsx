"use client"
import React from 'react'
import { HiLightBulb, HiAcademicCap, HiCog, HiGlobeAlt, HiHeart } from "react-icons/hi2"

const values = [
    {
        icon: HiLightBulb,
        title: "Innovation:",
        description: "We continuously update our programs to offer advanced knowledge in artificial intelligence and data analytics. Immediate impact: We design practical courses that generate tangible results in professional life and business performance."
    },
    {
        icon: HiAcademicCap,
        title: "Educational excellence:",
        description: "Our experts combine theory and practice to ensure high-quality training and real-world applicability."
    },
    {
        icon: HiCog,
        title: "Sustainability and responsibility:",
        description: "Aligned with the SDGs, we promote inclusive education and the use of technology for social well-being and sustainable economic growth."
    },
    {
        icon: HiGlobeAlt,
        title: "Global collaboration:",
        description: "We foster an international collaboration network for the mutual growth of professionals and organizations."
    },
    {
        icon: HiHeart,
        title: "Accessibility for all:",
        description: "We believe that learning should be inclusive and accessible to all, facilitating the development of critical skills in an increasingly digital business environment."
    }
]

const ValuesSection = () => {
    return (
        <section id="valores" className="relative px-8 sm:px-14 py-20 md:py-28 bg-gradient-to-b from-[#343ec2] via-[#5a3db8] to-[#8d4aed]">
            <div className="max-w-[1200px] mx-auto">
                <h2
                    data-aos="fade-up"
                    className="text-[#fa0] font-bold text-[28px] md:text-4xl lg:text-[42px] leading-[40px] md:leading-[50px] text-center mb-16"
                >
                    Our Values.
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {values.map((value, index) => {
                        const IconComponent = value.icon
                        return (
                            <div
                                key={index}
                                data-aos="fade-up"
                                data-aos-delay={index * 100}
                                className="p-6 rounded-[16px] border border-[#e3e3e330] bg-black/30 backdrop-blur-sm hover:border-[#4cc9f0] transition-all duration-300 group"
                            >
                                <IconComponent className="text-[#4cc9f0] text-[50px] mb-4 group-hover:scale-110 transition-transform duration-300" />
                                <h3 className="text-white font-bold text-[18px] leading-[26px] mb-3 group-hover:text-[#4cc9f0] transition-colors duration-300">
                                    {value.title}
                                </h3>
                                <p className="text-white/70 font-Manrope text-[14px] leading-[22px]">
                                    {value.description}
                                </p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default ValuesSection
