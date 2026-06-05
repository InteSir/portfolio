'use client';

import { useSectionInView } from '@/lib/hooks';
import SectionHeading from './section-heading';
import { sendEmail } from '@/actions/sendEmail';
import SubmitBtn from './submit-btn';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Mail, MapPin, Phone, Send,Icon } from 'lucide-react';
import { BsGithub, BsLinkedin, BsTwitter } from 'react-icons/bs';
import { FaFacebook } from 'react-icons/fa';



export default function Contact() {
  const { ref } = useSectionInView('Contact', 0.65);
  const contactInfo = [
  {
    icon:Mail,
    label:"Email",
    value:'md.intesar.islam2002@gmail.com',
    href:"mailto:md.intesar.islam2002@gmail.com",
  },
  {
      icon: Phone ,
      label: 'PHONE',
      value: '+8801590019225',
      href: 'tel:+8801590019225',
    },
    {
      icon: MapPin,
      label: 'LOCATION',
      value: 'Gulshan,Niketon-1,Dhaka',
      href: null,
    },
];

  const socials = [
    { icon: BsGithub, href: '#', label: 'GitHub' },
    { icon: BsLinkedin, href: '#', label: 'LinkedIn' },
    { icon: BsTwitter , href: '#', label: 'Twitter' },
    { icon: FaFacebook, href: '#', label: 'Facebook' },
  ];


  return (
    <section
      ref={ref}
      id="contact"
      className="scroll-mt-28 mb-[13rem] sm:mb-27  text-left max-w-[25rem]  md:max-w-[60rem] 2xl:max-w-[100rem] w-full mx-auto"
    >
      <SectionHeading>Contact Me</SectionHeading>

      <p className="text-gray-700 flex justify-center dark:text-[#c8c1c1]">
        Please contact me directly 
        or through this form
      </p>
      {/* ── Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-[60%_40%] gap-10 items-start mt-[3rem]" style={{ textAlign: 'left' }}>

    
          
            <form className="flex flex-col  border rounded-lg p-8 border-[#e8e2d9]/30 dark:bg-[rgba(20,18,16,.3)] gap-6 shadow-[0_10px_30px_rgba(0,0,0,0.15)] bg-[#f3f4f6]/80" action={async(formData) => { 
                  const{data,error} = await sendEmail(formData);
                  if(error){
                      toast.error(error,{
                        position:'top-center',
                        style:{
                          fontSize:'13px'
                        },
                      });
                      return;
                  }
                  toast.success('Email sent successfully!', { position: 'top-center' });
          
              }}>
                <div className="pl-2">

                  <h3 className='flex items-center gap-2 font-semibold text-xl mb-4 dark:text-[#c4b8a8] text-mono tracking-widest uppercase t'>Send a Message</h3>
                  <p className='flex items-center gap-2  text-[0.6rem] mb-4 dark:text-[#c4b8a8]'>I'll get back to you within 24 hours</p>
                </div>
      {/* mt-2 w-full bg-transparent border-b border-[var(--border)] py-3 text-paper outline-none focus:border-accent transition-colors */}
              <input
                type="email"
                name='senderEmail'
                className=" px-4 h-14 rounded-lg bg-transparent  uppercase tracking-widest text-mono  border-b-2 border-[#1a1410]/40 dark:border-[#f5f0e8]/30  focus:outline-none focus:border-[#ff8c5a] transition-all duration-300 dark:text-[#e8e2d9] text-sm  focus:ring-0 focus:shadow-none focus-visible:outline-none focus-visible:ring-0 text-[#1a1410] placeholder:text-[#1a1410]/60  dark:placeholder:text-[#e8e2d9]/60"
                placeholder="Your Email"
                required
                maxLength={500}
              />
              <textarea
                className="h-52 p-4  my-3 rounded-lg tracking-widest uppercase  text-mono bg-transparent border-b-2 border-[#1a1410]/40 dark:border-[#f5f0e8]/30  focus:outline-none focus:border-[#ff8c5a] transition-all duration-300 text-sm dark:text-[#f5f0e8] text-[#1a1410] placeholder:text-[#1a1410]/60 dark:placeholder:text-[#e8e2d9]/60"
                placeholder="Your Message"
                name='message'
                required
                maxLength={5000}
              />
            <SubmitBtn />
            </form>
 
          {/* ── SIDEBAR TOP (direct contact always, socials only on desktop) ── */}
          <div className="">
            <div className=''>
              <h3 className="flex items-center gap-2 justify-center md:justify-start  font-semibold text-lg mb-4 dark:text-[#e8e2d9]/90 text-mono tracking-wider ">
                <Send size={16} />
                Direct Contact
              </h3>
              <div className="flex flex-col gap-3">
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  const inner = (
                    <div className="flex items-center gap-3 border  dark:border-[#ff9e64]/30 rounded-lg p-3 hover:bg-black/5 dark:hover:bg-white/5 transition  border-[#1a1410]/30">
                      <div className="p-2 bg-black/5 dark:bg-white/5 rounded-md ">
                        <Icon size={16} className=''/>
                      </div>
                      <div>
                        <p className="text-[0.65rem] font-semibold tracking-widest text-gray-700  uppercase dark:text-[#ff9e64]/70 pb-[0.3rem]">
                          {item.label}
                        </p>
                        <p className="text-xs font-medium">{item.value}</p>
                      </div>
                    </div>
                  );
                  return item.href ? (
                    <a key={item.label} href={item.href} className="no-underline dark:text-[#e8e2d9]/60 ">
                      {inner}
                    </a>
                  ) : (
                    <div key={item.label} className='dark:text-[#e8e2d9]/60'>{inner}</div>
                  );
                })}
              </div>
            </div>


 
            {/* Social — hidden on mobile via CSS, shown on desktop */}
           <div className='mt-5 flex flex-col items-center md:items-start'>
            <h3 className="font-semibold text-lg mb-4 dark:text-[#e8e2d9]/90 text-mono tracking-wider ">Social Presence</h3>
            <div className="flex gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className=" bg-white/60 w-8 h-8 flex items-center justify-center rounded-md border border-black/10 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/5 transition backdrop-blur-md "
                  >
                    <Icon size={16} className='text-black' />
                  </a>
                );
              })}
            </div>
            </div>
          </div>



        </div>
      <ToastContainer />
    </section>
  );
}
