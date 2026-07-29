import { motion } from "framer-motion";
import { FaSmileBeam, FaTooth, FaXRay} from "react-icons/fa"
import { GiToothbrush } from "react-icons/gi"

const services = [
    {
        icon: <FaTooth className="w-12 h-12 text-sky-500" />,
        title: "Comprehensive Dental Exams",
        desc: "Our dental exams are through and comprehensive, allowing us to identify any potential issues early on and provide the best possible care for your oral health."
    },
    {
        icon: <GiToothbrush className="w-12 h-12 text-green-500" />,
        title: "Professional Teeth Cleaning",
        desc: "Our professional teeth cleaning services help remove plaque and tartar buildup, leaving your teeth clean and your smile bright."
    },
    {
        icon: <FaSmileBeam className="w-12 h-12 text-yellow-500" />,
        title: "Cosmetic Dentistry",
        desc: "Enhance your smile with our cosmetic dentistry services, including veneers, bonding, and teeth whitening."
    },
    {
        icon: <FaXRay className="w-12 h-12 text-purple-500" />,
        title: "Digital X-Rays",
        desc: "Our digital X-rays provide detailed images of your teeth and surrounding structures, helping us diagnose issues accurately."
    },
];
const Services = () => {
  return (
    <section id="services" className='scroll-mt-20 py-24 bg-gradient-to-br from-white to-sky-50'>
        <div className='container mx-auto px-4'>
            <div className='text-center mb-16'>
                <h2 className='text-4xl font-bold text-sky-900 mb-4'>Our Dental Services </h2>
                <p className='text-gray-600 max-w-2xl mx-auto'>
                    We offer a wide range of dental services to meet all your oral health needs.
                </p>

            </div>
            <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-8'>
                {services.map((service, index)=> (
                    <motion.div key={index} 
                    className="bg-white rounded-3xl p-6 shadow-md hover:shadow-lg transition-all border border-sky-100 hover:border-sky-300"
                    whileHover={{ scale: 1.05 }}
                    transition={{type: "spring", stiffness: 300 }}>

                        <div className='flex items-center justify-center mb-4'>
                            {service.icon}
                        </div>
                        <h3 className='text-lg font-semibold text-sky-800 mb-2 text-center'>{service.title}
                        </h3>
                        <p className='text-gray-600 text-sm text-center'>
                            {service.desc}
                        </p>

                    </motion.div>
                ))}
            </div>

        </div>

    </section>
  );
};

export default Services

