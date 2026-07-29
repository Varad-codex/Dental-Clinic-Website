import { CalendarCheck } from 'lucide-react'
import hero from '../assets/hero.png'

const Hero = () => {
  return (
    <section id="home" className='bg-sky-50 py-16'>
        <div className='container mx-auto px-20 flex flex-col-reverse lg:flex-row items-center justify-between gap-10'>
            <div className='max-w-xl text-center lg:text-left space-y-12'>
                <h1 className='text-xl sm:text-4xl lg:text-5xl font-bold text-sky-900 leading-tight'>
                    Brighten Your Smile <br /> With Our Expert Dental Care
                </h1>
                <p className='text-gray-700 text-sm lg:text-lg'>
                    At Smile Dental Clinic, we provide comprehensive dental services to help you achieve a healthy and beautiful smile. Our experienced team of dentists and hygienists are dedicated to delivering personalized care in a comfortable and welcoming environment.
                </p>
                <a href="#" className='inline-flex items-center bg-sky-600 text-white px-3 py-1 sm:px-6 sm:py-3 rounded-xl hover:bg-sky-700 transition text-base font-medium'>
                    <CalendarCheck className='w-5 h-5 mr-2'/>
                    Book Appointment
                </a>
            </div>
            <div className='flex justify-center'>
                <img src={hero} alt="Dental" className='w-80 lg:w-[800px] rounded-4xl' />

            </div>
        </div>
   </section> 
  );
};

export default Hero