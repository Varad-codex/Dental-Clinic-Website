import { FaUserMd } from 'react-icons/fa'
import aboutImg from '../assets/about.png'

const About = () => {
  return (
    <section id='about' className='py-30 scroll-mt-20 bg-sky-50'>
        <div className='container mx-auto px-4 flex flex-col-reverse lg:flex-row items-center gap-10'>
            
            <div className='w-full lg:w-1/2 flex justify-center'>
                <img src={aboutImg} alt="About" className="w-80 lg:w-[420px] rounded-full shadow-md"/>
            </div>
            <div className='w-full lg:w-1/2 space-y-18 text-center lg:text-left'>
                <div className='flex items-center justify-center lg:justify-start space-x-2'>
                    <FaUserMd className='text-sky-600 w-7 h-7'/>
                    <h2 className='text-3xl font-bold text-sky-900'>
                        About our Clinic
                    </h2>
                </div>
                <p className='text-gray-700 text-lg leading-relaxed'>
                    Welcome to our dental clinic! We are a team of experienced dentists dedicated to providing the highest quality care for your oral health.
                </p>
                <p className='text-gray-700 text-lg leading-relaxed'>
                    Our clinic is equipped with state-of-the-art technology to ensure that you receive the best possible treatment. We offer a wide range of services, including preventive care, restorative treatments, cosmetic dentistry, and more.
                </p>
            </div>
        </div>
    </section>    
  );
};

export default About