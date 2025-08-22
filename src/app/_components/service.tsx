"use client";

import { WhatsappLogoIcon } from "@phosphor-icons/react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Syringe, CarTaxiFront, Hotel, Clock } from "lucide-react";

const services = [
    {
        title: "Consulta Veterinária",
        description: "Oferecemos consultas veterinárias completas para garantir a saúde do seu pet. Inclui avaliação clínica, orientações sobre cuidados e prevenção de doenças.",
        price: "R$ 50,00",
        duration: "1h",
        linkText: "Olá vi esse site e gostaria de agendar uma consulta",
        icon: <Syringe />,
    },
    {
        title: "Taxi Pet",
        description: "Serviço de transporte especializado para levar seu pet ao veterinário ou a qualquer outro lugar com segurança e conforto.",
        price: "R$ 90,00",
        duration: "2h",
        linkText: "Olá vi esse site e gostaria de agendar um taxi pet e levar meu pet ao veterinário",
        icon: <CarTaxiFront />,
    },
    {
        title: "Hotel para Pets",
        description: "Oferecemos hospedagem segura e confortável para o seu pet enquanto você estiver ausente. Inclui alimentação, passeios e cuidados especiais.",
        price: "R$ 120,00",
        duration: "1h",
        linkText: "Olá vi esse site e gostaria de agendar uma consulta e deixar meu pet no hotel",
        icon: <Hotel />,
    },
];

export function Service() {
    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: false,
        align: "start",
        slidesToScroll: 1,
        breakpoints: {
            "(max-width: 768px)": { slidesToScroll: 1 },
        },
    });

    const scrollPrev = () => emblaApi?.scrollPrev();
    const scrollNext = () => emblaApi?.scrollNext();

    return (
        <section className="bg-white py-16 relative">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-bold mb-12">Nossos Serviços</h2>

                <div className="overflow-hidden" ref={emblaRef}>
                    <div className="flex">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className="flex-[0_0_100%] min-w-0 md:flex-[0_0_calc(100%/3)] px-3"
                            >
                                <article className="bg-[#1e293b] text-white rounded-2xl p-6 flex flex-col h-full justify-between">
                                    <div className="flex gap-4">
                                        <span className="text-3xl">{service.icon}</span>
                                        <div>
                                            <h3 className="mt-4 text-xl font-semibold">{service.title}</h3>
                                            <p className="mt-2 text-sm select-none">{service.description}</p>
                                        </div>
                                    </div>
                                    <div className="border-t border-gray-700 pt-4 flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-sm">
                                            <Clock className="w-4 h-4" />
                                            <span>{service.duration}</span>
                                        </div>
                                        <a
                                            href={`https://wa.me/?text=${encodeURIComponent(service.linkText)}`}
                                            target="_blank"
                                            className="flex items-center justify-center gap-2 hover:bg-red-500 px-4 py-1 rounded-md duration-300"
                                        >
                                            <WhatsappLogoIcon className="w-5 h-5" />
                                            Entrar em contato
                                        </a>
                                    </div>
                                </article>
                            </div>
                        ))}
                    </div>
                </div>

                <button
                    onClick={scrollPrev}
                    className="w-10 h-10 bg-white flex items-center justify-center rounded-full shadow-lg absolute left-0 top-1/2 -translate-y-1/2"
                >
                    <ChevronLeft className="w-6 h-6 text-gray-600" />
                </button>
                <button
                    onClick={scrollNext}
                    className="w-10 h-10 bg-white flex items-center justify-center rounded-full shadow-lg absolute right-0 top-1/2 -translate-y-1/2"
                >
                    <ChevronRight className="w-6 h-6 text-gray-600" />
                </button>
            </div>
        </section>
    );
}
