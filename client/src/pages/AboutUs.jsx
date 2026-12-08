import PageLayout from '../components/Layout/PageLayout';
import PageHeader from '../components/Layout/PageHeader';
import AnimatedIcon from '../components/Icons/AnimatedIcon';
import {Layers,Folder,BookOpen,FileText,GraduationCap,Code2,ShieldCheck} from 'lucide-react';
import PanelCard from '../components/Cards/PanelCard';
const AboutUs = () => {
  return (
    <PageLayout centered={false} className="about-page">

     <PageHeader
  title="About Us"
  description="Discover the purpose and vision behind Notes Store."
/>

      <div className="w-full max-w-5xl mx-auto px-0 sm:px-4 -mt-4 md:-mt-8 text-white font-sans text-center">
        {/* Text Content */}
        <div className="space-y-4 md:space-y-6">
{/* Introduction */}
<PanelCard className="grid grid-cols-1 sm:grid-cols-5 items-center gap-4 md:gap-6 p-5 md:p-8">

  {/* Introduction Text */}
  <div className="sm:col-span-3 flex flex-col gap-4 text-center sm:text-left">

    <span className="text-xs font-medium tracking-wider
                     text-purple-400 uppercase">
      The idea behind Notes Store
    </span>

    <h2 className="font-[font1] text-2xl md:text-3xl
                   font-semibold leading-tight">
      Learning made{" "}
      <span className="text-purple-400">
        simpler.
      </span>
    </h2>

    <p className="text-sm md:text-base font-normal
                  text-gray-300 leading-relaxed">
      Created to eliminate the hassle of finding study
      materials and bring academic resources together.
    </p>

    <div className="w-10 h-0.5 bg-purple-500 rounded-full
                    mx-auto sm:mx-0" />

  </div>
</PanelCard>

          {/* Feature Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
{/* Structured Learning */}
<PanelCard className="flex flex-col gap-4 p-5 md:p-6 text-left">

  <AnimatedIcon
    icon={Layers}
    size={32}
    strokeWidth={1.8}
    className="text-purple-400"
  />

  <h3 className="font-[font1] text-lg md:text-xl
                 font-semibold text-white">
    Structured Learning
  </h3>

  <div className="flex flex-col gap-2">

    {[
      {
        icon: Folder,
        label: "Semester"
      },
      {
        icon: BookOpen,
        label: "Subject"
      },
      {
        icon: FileText,
        label: "Unit"
      }
    ].map(({ icon, label }) => (
      <div
        key={label}
        className="flex items-center gap-3
                   px-3 py-2.5 rounded-lg bg-white/5"
      >
        <span className="text-purple-400">
          <AnimatedIcon
            icon={icon}
            size={20}
            strokeWidth={1.8}
          />
        </span>

        <span className="text-sm md:text-base text-gray-300">
          {label}
        </span>
      </div>
    ))}

  </div>

</PanelCard>

{/* Faculty Managed */}
<PanelCard className="flex flex-col items-center justify-center gap-3 p-5 md:p-6 text-center">

<AnimatedIcon
  icon={ShieldCheck}
  size={32}
  strokeWidth={1.8}
  className="text-purple-400"
/>

  <h3 className="font-[font1] text-lg md:text-xl
                 font-semibold text-white">
    Faculty Managed
  </h3>

  <p className="text-sm md:text-base font-normal
                text-gray-300 leading-relaxed">
    Resources shared and managed by approved faculty members.
  </p>

</PanelCard>


{/* Built Around Students */}
<PanelCard className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-5 items-center gap-4 md:gap-8 p-5 md:p-8">

  {/* Text Content */}
  <div className="sm:col-span-3 flex flex-col gap-3
                  items-center sm:items-start
                  text-center sm:text-left">

    <AnimatedIcon
      icon={GraduationCap}
      size={32}
      strokeWidth={1.8}
      className="text-purple-400"
    />

    <h3 className="font-[font1] text-lg md:text-xl
                   font-semibold text-white">
      Built around students.
    </h3>

    <p className="text-sm md:text-base font-normal
                  text-gray-300 leading-relaxed">
      Access your study materials whenever and wherever
      you need them.
    </p>

  </div>
</PanelCard>

</section>
{/* Our Vision */}
<PanelCard className="flex flex-col items-center gap-3 md:gap-4 p-6 md:p-8 text-center">

  <span className="text-xs font-medium tracking-wider
                   text-purple-400 uppercase">
    Our Vision
  </span>

  <h2 className="font-[font1] text-xl md:text-2xl
                 font-semibold text-white leading-tight">
    Making education more accessible.
  </h2>

  <p className="text-sm md:text-base font-normal
                text-gray-300 leading-relaxed">
    Less time finding resources. More time building knowledge.
  </p>

  <div className="w-8 h-0.5 bg-purple-500 rounded-full mt-1" />

</PanelCard>
{/* Project Identity */}
<section className="flex flex-col items-center gap-2
                    py-4 md:py-6 text-center">

  <AnimatedIcon
    icon={Code2}
    size={30}
    strokeWidth={1.8}
    className="text-purple-400"
  />

  <h2 className="font-[font1] text-lg md:text-xl
                 font-semibold text-white">
    Built with purpose.
  </h2>

  <p className="text-sm md:text-base font-normal
                text-gray-300 leading-relaxed">
    Designed and developed as an MCA academic project.
  </p>

</section>

        </div>
      </div>
    </PageLayout>
  );
};

export default AboutUs;