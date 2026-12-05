import PageLayout from '../components/Layout/PageLayout';
import PageHeader from '../components/Layout/PageHeader';
import {Layers,Folder,BookOpen,FileText,ChevronRight,GraduationCap,Code2} from 'lucide-react';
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
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">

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


{/* Built Around Students */}
<div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-5
                items-center gap-4 md:gap-8 p-5 md:p-8
                bg-white/5 border border-white/10 rounded-2xl">

  {/* Text Content */}
  <div className="sm:col-span-3 flex flex-col gap-3
                  items-center sm:items-start
                  text-center sm:text-left">

    <GraduationCap
      size={30}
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

  {/* Device Illustration */}
  <div className="sm:col-span-2 flex justify-center">

    <svg
      viewBox="0 0 125 110"
      className="w-full max-w-[160px] md:max-w-[200px]"
      aria-hidden="true"
    >
      {/* Laptop */}
      <rect
        x="5" y="10"
        width="95" height="65" rx="6"
        fill="#21142f"
        stroke="#9863c8"
        strokeWidth="1.5"
      />

      <rect
        x="12" y="18"
        width="81" height="48" rx="3"
        fill="#100b19"
      />

      {/* Laptop Content */}
      {[25, 37, 49].map((y) => (
        <g key={y}>
          <rect
            x="20" y={y}
            width="60" height="7" rx="2"
            fill="#a855f725"
          />

          <rect
            x="24" y={y + 2}
            width="25" height="3" rx="1"
            fill="#c084fc"
          />
        </g>
      ))}

      {/* Laptop Base */}
      <path
        d="M0 78 H105 L98 85 H8 Z"
        fill="#38204d"
        stroke="#9863c8"
      />

      {/* Smartphone */}
      <rect
        x="83" y="40"
        width="36" height="65" rx="6"
        fill="#1e122c"
        stroke="#c084fc"
        strokeWidth="1.5"
      />

      <rect
        x="88" y="49"
        width="26" height="43" rx="2"
        fill="#0b0710"
      />

      {/* Smartphone Content */}
      {[55, 65, 75].map((y) => (
        <rect
          key={y}
          x="92" y={y}
          width="18" height="5" rx="1"
          fill="#a855f750"
        />
      ))}

      <path
        d="M97 99 H105"
        stroke="#c084fc"
        strokeLinecap="round"
      />

    </svg>

  </div>

</div>

          </section>

          {/* Our Vision */}

{/* Our Vision */}
<section className="flex flex-col items-center gap-3 md:gap-4
                    p-6 md:p-8 rounded-2xl
                    bg-purple-500/5 border border-purple-500/20
                    text-center">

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

</section>


          {/* Project Identity */}

{/* Project Identity */}
<section className="flex flex-col items-center gap-2
                    py-4 md:py-6 text-center">

  <Code2
    size={30}
    strokeWidth={1.8}
    className="text-purple-400"
  />

  <h2 className="font-[font1] text-lg md:text-xl
                 font-semibold text-white">
    Built with purpose.
  </h2>

  <p className="text-sm md:text-base font-normal
                text-gray-400 leading-relaxed">
    Designed and developed as an MCA academic project.
  </p>

</section>

        </div>
      </div>
    </PageLayout>
  );
};

export default AboutUs;