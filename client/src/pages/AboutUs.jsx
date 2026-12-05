import PageLayout from '../components/Layout/PageLayout';
import PageHeader from '../components/Layout/PageHeader';
import {Layers,Folder,BookOpen,FileText,ChevronRight,ShieldCheck,GraduationCap,Smartphone,Quote,Code2} from 'lucide-react';
const features = [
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
<section className="grid grid-cols-1 sm:grid-cols-5 items-center
                    gap-4 md:gap-8 p-6 md:p-10 rounded-2xl
                    bg-purple-500/5 border border-purple-500/20">

  {/* Introduction Text */}
  <div className="sm:col-span-3 flex flex-col gap-4
                  text-center sm:text-left">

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

  {/* PDF Illustration */}
  <div className="sm:col-span-2 flex items-center justify-center">

    <svg
      viewBox="0 0 145 170"
      className="w-full max-w-[160px] md:max-w-[200px]"
      aria-hidden="true"
    >
      {[0, 1, 2].map((i) => (
        <g
          key={i}
          transform={`translate(${24 + i * 13} ${15 + i * 22})
                      rotate(${(i - 1) * 9} 42 54)`}
        >
          <rect
            width="84"
            height="108"
            rx="9"
            fill={["#21132e", "#2c1940", "#38204e"][i]}
            stroke="#a855f7"
            strokeOpacity=".7"
          />

          <rect
            x="13"
            y="14"
            width="27"
            height="6"
            rx="3"
            fill="#c084fc"
          />

          {[33, 45, 57, 69].map((y) => (
            <rect
              key={y}
              x="13"
              y={y}
              width="56"
              height="4"
              rx="2"
              fill="#c084fc"
              opacity=".3"
            />
          ))}

          <rect
            x="13"
            y="84"
            width="28"
            height="12"
            rx="4"
            fill="#a855f730"
          />

          <text
            x="27"
            y="93"
            textAnchor="middle"
            fontSize="8"
            fill="#e9d5ff"
          >
            PDF
          </text>
        </g>
      ))}

      <circle
        cx="113"
        cy="140"
        r="17"
        fill="#7e22ce"
        stroke="#c084fc"
      />

      <path
        d="M105 140 L111 146 L121 134"
        stroke="white"
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>

  </div>

</section>

          {/* Feature Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">

{/* Structured Learning */}
<div className="flex flex-col gap-4 p-5 md:p-6
                bg-white/5 border border-white/10
                rounded-2xl text-left">

  <Layers
    size={28}
    strokeWidth={1.8}
    className="text-purple-400"
  />

  <h3 className="font-[font1] text-lg md:text-xl
                 font-semibold text-white">
    Structured Learning
  </h3>

  <div className="flex flex-col gap-2">

    {[
      { icon: Folder, label: "Semester" },
      { icon: BookOpen, label: "Subject" },
      { icon: FileText, label: "Unit" }
    ].map(({ icon: Icon, label }) => (

      <div
        key={label}
        className="flex items-center gap-3
                   px-4 py-3 rounded-lg bg-white/5"
      >
        <Icon
          size={20}
          strokeWidth={1.8}
          className="text-purple-400"
        />

        <span className="text-sm md:text-base text-gray-300">
          {label}
        </span>

        <ChevronRight
          size={16}
          className="ml-auto text-gray-500"
        />
      </div>

    ))}

  </div>

</div>

{/* Faculty Managed */}
<div className="flex flex-col items-center justify-center
                gap-3 p-5 md:p-6 rounded-2xl
                bg-white/5 border border-white/10
                text-center">

  {/* Shield Illustration */}
  <svg
    viewBox="0 0 120 100"
    className="w-32 md:w-40"
    aria-hidden="true"
  >
    <circle
      cx="60"
      cy="50"
      r="45"
      fill="#a855f708"
      stroke="#a855f725"
    />

    <circle
      cx="60"
      cy="50"
      r="35"
      fill="#a855f710"
      stroke="#a855f740"
    />

    <path
      d="M60 23 L83 33 V51 Q83 70 60 82 Q37 70 37 51 V33 Z"
      fill="#a855f720"
      stroke="#c084fc"
      strokeWidth="1.8"
    />

    <path
      d="M49 51 L57 59 L72 43"
      fill="none"
      stroke="#d8b4fe"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>

  <h3 className="font-[font1] text-lg md:text-xl
                 font-semibold text-white">
    Faculty Managed
  </h3>

  <p className="text-sm md:text-base font-normal
                text-gray-300 leading-relaxed">
    Resources shared and managed by approved faculty members.
  </p>

</div>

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