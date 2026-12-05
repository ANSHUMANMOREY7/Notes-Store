import PageLayout from '../components/Layout/PageLayout';
import PageHeader from '../components/Layout/PageHeader';
import {LibraryBig,ShieldCheck,GraduationCap,Smartphone,Quote,Code2} from 'lucide-react';

const features = [
  {
    icon: LibraryBig,
    title: "Organized by Design",
    description: "Find notes by semester, subject and unit without unnecessary searching."
  },
  {
    icon: ShieldCheck,
    title: "Faculty Managed",
    description: "Academic resources uploaded and managed by approved faculty members."
  },
  {
    icon: GraduationCap,
    title: "Student First",
    description: "Designed specifically for MCA students and their academic needs."
  },
  {
    icon: Smartphone,
    title: "Learn Anywhere",
    description: "Access your study materials anytime, across different devices."
  }
];
const AboutUs = () => {
return (
  <PageLayout centered={false}>

    <PageHeader title="About Us" />

    <div className="w-full max-w-4xl text-white font-[font1] text-center">
      {/* Hero Section */}
<section className="flex flex-col items-center gap-5 mb-12 md:mb-16">

  <span className="px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-xs font-semibold tracking-widest uppercase">
    A Better Way to Learn
  </span>

  <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
    Less searching.
    <span className="block text-purple-400">
      More learning.
    </span>
  </h2>

  <p className="max-w-xl text-base md:text-lg text-gray-400 leading-relaxed">
    One platform. Every semester. Everything you need to stay academically prepared.
  </p>

</section>
{/* Platform Statistics */}
<section className="grid grid-cols-3 gap-4 py-8 md:py-10 mb-12 md:mb-16 border-y border-white/10">

  <div className="flex flex-col gap-2">
    <h3 className="text-3xl md:text-5xl font-bold text-purple-400">
      4
    </h3>
    <p className="text-sm md:text-base text-gray-400">
      Semesters
    </p>
  </div>

  <div className="flex flex-col gap-2 border-x border-white/10">
    <h3 className="text-3xl md:text-5xl font-bold text-purple-400">
      1
    </h3>
    <p className="text-sm md:text-base text-gray-400">
      Platform
    </p>
  </div>

  <div className="flex flex-col gap-2">
    <h3 className="text-3xl md:text-5xl font-bold text-purple-400">
      MCA
    </h3>
    <p className="text-sm md:text-base text-gray-400">
      Focused
    </p>
  </div>

</section>
        {/* Text Content */}
  <div className="space-y-8 md:space-y-12 lg:space-y-16">
          
         {/* Our Purpose */}
<section className="text-left space-y-4 md:space-y-6">

  <h2 className="text-xs md:text-sm font-semibold text-purple-400 uppercase tracking-widest">
    Our Purpose
  </h2>
   <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
    Learning shouldn't be complicated.
  </h3>

  <p className="text-base md:text-lg text-gray-400 leading-relaxed max-w-3xl">
    Notes Store was created to solve a simple problem — scattered
    study materials. We bring academic resources together in one
    structured and accessible platform, so students can spend less
    time searching and more time learning.
  </p>
{/* Feature Cards */}
<section className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">

  {features.map(({ icon: Icon, title, description }) => (
    <div
      key={title}
      className="flex flex-col items-start gap-4 p-6 md:p-8
                 bg-white/5 border border-white/10 rounded-2xl
                 text-left"
    >
      <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
        <Icon size={26} strokeWidth={1.8} />
      </div>

      <h3 className="text-xl md:text-2xl font-semibold text-white">
        {title}
      </h3>

      <p className="text-sm md:text-base text-gray-400 leading-relaxed">
        {description}
      </p>
    </div>
  ))}

</section>
{/* Our Vision */}
<section className="flex flex-col items-center gap-5
                    p-8 md:p-12 rounded-2xl
                    bg-purple-500/5 border border-purple-500/20">

  <Quote size={36} className="text-purple-400" />

  <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold leading-tight">
    Education should be accessible,
    <span className="block text-purple-400">
      not complicated.
    </span>
  </h2>

  <p className="text-sm md:text-base text-gray-400">
    That's the vision behind Notes Store.
  </p>

</section>
{/* Project Identity */}
<section className="flex flex-col items-center gap-3 py-6">

  <Code2 size={30} className="text-purple-400" />

  <h2 className="text-xl md:text-2xl font-semibold">
    Built with purpose.
  </h2>

  <p className="text-sm md:text-base text-gray-400">
    Developed as an MCA academic project.
  </p>

</section>
 </section>          
          <div className="flex justify-center items-center gap-4">
            <div className="h-[1px] w-12 bg-white/10"></div>
            <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_10px_#a855f7]"></div>
            <div className="h-[1px] w-12 bg-white/10"></div>
          </div>

          {/* Section 2: Audience */}
          <section className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            <h2 className="text-sm font-bold text-purple-400 uppercase tracking-[0.3em] mb-4 lg:mb-6">The Audience</h2>
            <p className="text-xl md:text-2xl lg:text-3xl font-normal leading-relaxed text-gray-200">
              Tailored specifically for our <span className="text-white font-bold">MCA Students</span>, 
              providing a structured path to academic excellence.
            </p>
          </section>

       
          <div className="flex justify-center items-center gap-4">
            <div className="h-[1px] w-12 bg-white/10"></div>
            <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_10px_#a855f7]"></div>
            <div className="h-[1px] w-12 bg-white/10"></div>
          </div>

          {/* Section 3: Authority */}
          <section className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-400">
            <h2 className="text-sm font-bold text-purple-400 uppercase tracking-[0.3em] mb-4 lg:mb-6">The Authority</h2>
            <p className="text-xl md:text-2xl lg:text-3xl font-normal leading-relaxed text-gray-200">
              All materials are <span className="text-white font-bold">verified and circulated by our faculty</span>, 
              ensuring 100% academic accuracy and relevance.
            </p>
          </section>
          <div className="flex justify-center items-center gap-4">
            <div className="h-[1px] w-12 bg-white/10"></div>
            <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_10px_#a855f7]"></div>
            <div className="h-[1px] w-12 bg-white/10"></div>
          </div>

               </div>
      </div>
    </PageLayout>
  );
};

export default AboutUs;