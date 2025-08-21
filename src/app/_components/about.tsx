import Image from "next/image";
import about1 from "../../../public/about-1.png";
import about2 from "../../../public/about-2.png";
import { Check, MapPin } from "lucide-react";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr";
export function About() {
    return (
        <section className="bg-[#fdf5ec] py-16">
            <div className="container px-4 mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="relative">

                        <div className="relative w-full h-[400px] rounded-3xl overflow-hidden">
                            <Image
                                src={about1}
                                alt="imagem de um cachorro e um gato"
                                fill
                                className="object-cover hover:scale-110 duration-300"
                                quality={100}

                            />
                        </div>
                        <div className="absolute h-40 w-40 right-4 -bottom-8 border-4 border-white overflow-hidden rounded-lg">
                            <Image
                                src={about2}
                                alt="imagem de um cachorro e um gato"
                                fill
                                quality={100}

                            />
                        </div>
                    </div>
                    <div className="space-y-6 mt-10">
                        <h2 className="text-4xl font-bold">SOBRE</h2>
                        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae et non minus incidunt delectus adipisci dicta a amet nostrum saepe corporis molestiae, harum eos nesciunt ut ipsam sunt reprehenderit commodi!</p>
                        <ul className="space-y-4 ">
                            <li className="flex items-center gap-2">
                                <Check className="text-red-500" />
                                Aberto desde 2006
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="text-red-500" />
                                Equipe mais de 10 veterinários
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="text-red-500" />
                                Qualidade é nossa prioridade
                            </li>
                        </ul>
                        <div className="flex gap-2 ">
                            <a href="#" className="bg-[#e84c3d] text-white flex items-center justffy-center w-fit gap-2 px-4 py-2 rounded-md">
                                <WhatsappLogoIcon className="w-5 h-5" />
                                Contato via Whatsapp
                            </a>
                            <a href="#" className=" text-black flex items-center justffy-center w-fit gap-2 px-4 py-2 rounded-md">
                                <MapPin className="w-5 h-5 " />
                                Endereço da Loja
                            </a>

                        </div>
                    </div>

                </div>

            </div>
        </section>
    )
}