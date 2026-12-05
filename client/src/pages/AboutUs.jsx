import PageLayout from '../components/Layout/PageLayout';
import PageHeader from '../components/Layout/PageHeader';
import { LibraryBig,ShieldCheck,GraduationCap,Smartphone,Quote,Code2} from 'lucide-react';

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

     <PageHeader
  title="About Us"
  description="Discover the purpose and vision behind Notes Store."
/>

      <div className="w-full max-w-5xl mx-auto px-2 sm:px-4 -mt-4 md:-mt-8 text-white font-sans text-center">
        {/* Text Content */}
        <div className="space-y-6 md:space-y-8">
{/* Introduction */}
<section className="max-w-3xl mx-auto text-center">

  <p className="text-sm md:text-base font-normal text-gray-300 leading-relaxed">
    <span className="text-purple-400 font-semibold">
      Notes Store
    </span>{" "}
    is a centralized academic resource platform designed specifically for{" "}
    <span className="text-purple-400 font-semibold">
      MCA students.
    </span>{" "}
    Our goal is to make study materials more organized,
    accessible and easier to discover.
  </p>

</section>
          {/* Feature Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
className="flex flex-col items-center gap-3 p-5 md:p-6
           bg-white/5 border border-white/10 rounded-2xl
           text-center"
              >
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
                  <Icon size={26} strokeWidth={1.8} />
                </div>

                <h3 className="font-[font1] text-lg md:text-xl font-semibold text-white">
                  {title}
                </h3>

                <p className="text-sm md:text-base font-normal text-gray-300 leading-relaxed">
                  {description}
                </p>
              </div>
            ))}

          </section>

          {/* Our Vision */}
          <section className="flex flex-col items-center gap-5
                              p-6 sm:p-8 md:p-12 rounded-2xl
                              bg-purple-500/5 border border-purple-500/20">

            <Quote size={36} className="text-purple-400" />

            <h2 className="font-[font1] text-xl md:text-2xl lg:text-3xl font-semibold leading-tight">
              Education should be accessible,
              <span className="block text-purple-400">
                not complicated.
              </span>
            </h2>

            <p className="text-sm md:text-base font-normal text-gray-300">
              That's the vision behind Notes Store.
            </p>

          </section>

          {/* Project Identity */}
          <section className="flex flex-col items-center gap-3 py-6">

            <Code2 size={30} className="text-purple-400" />

            <h2 className="font-[font1] text-lg md:text-xl font-semibold">
              Built with purpose.
            </h2>

            <p className="text-sm md:text-base font-normal text-gray-300">
              Developed as an MCA academic project.
            </p>

          </section>

        </div>
      </div>
    </PageLayout>
  );
};

export default AboutUs;