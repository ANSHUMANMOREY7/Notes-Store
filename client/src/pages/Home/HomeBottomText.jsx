import { memo, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Buttons/Button';
import { BookOpen, FolderOpen, ShieldCheck, ArrowRight } from 'lucide-react';
import AnimatedIcon from '../../components/Icons/AnimatedIcon';

const semesters = ["1", "2", "3", "4"];

const HomeBottomText = () => {
  const sectionRef = useRef(null);
  const navigate = useNavigate();

  // Send the "stars-shuffle" signal whenever the mission section scrolls into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.dispatchEvent(new Event("stars-shuffle"));
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="home-mission w-full min-h-screen bg-gradient-to-b from-black to-purple-900 text-white p-5 sm:p-8 md:p-10 flex flex-col justify-center items-center text-center relative overflow-hidden">
<div className="home-mission-content w-full">

  {/* Mobile Eyebrow */}
  <p className="home-mobile-eyebrow md:hidden">
    YOUR MCA STUDY HUB
  </p>

  {/* Main Heading */}
  <h2 className="home-mission-title font-[font1] text-white text-4xl sm:text-5xl lg:text-7xl pt-2 pb-5 md:pt-0 md:pb-6 leading-tight text-center">
    Your Notes,<br className="md:hidden" />{" "}Simplified.
  </h2>

  {/* Desktop Subtitle */}
  <div className="home-mission-lead hidden md:block font-[font1] text-xl sm:text-2xl md:text-3xl font-bold text-center">
    <h2>Your MCA Study Materials, All in One Place.</h2>
  </div>

  {/* Desktop Description */}
  <div className="hidden md:block font-sans pt-2 pb-3 md:pt-4 md:pb-5 max-w-3xl mx-auto text-center">
    <p className="text-sm md:text-base font-normal text-gray-300 leading-relaxed">
      Access organized study materials for every semester,
      with resources arranged by subject and unit.
    </p>
  </div>

  {/* Mobile Description */}
  <p className="home-mobile-description md:hidden font-sans">
    Find notes by semester,<br />
    subject and unit.
  </p>

</div>

      {/* Features */}
<div className="hidden md:flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-8 mt-4 md:mt-6 text-sm md:text-base text-gray-200 font-sans font-medium">

        <div className="flex items-center gap-3">
          <AnimatedIcon
            icon={BookOpen}
            size={22}
            strokeWidth={2}
            className="text-purple-300"
          />
          <p>Semester-wise Notes</p>
        </div>

        <div className="flex items-center gap-3">
          <AnimatedIcon
            icon={FolderOpen}
            size={22}
            strokeWidth={2}
            className="text-purple-300"
          />
          <p>Subject & Unit-wise Organization</p>
        </div>

        <div className="flex items-center gap-3">
          <AnimatedIcon
            icon={ShieldCheck}
            size={22}
            strokeWidth={2}
            className="text-purple-300"
          />
          <p>Faculty-supervised Materials</p>
        </div>

      </div>

{/* Desktop Semester Shortcuts */}
<div className="hidden md:block relative z-10 w-full max-w-xl mx-auto mt-8 md:mt-12">
        {/* Glass Container */}
        <div className="grid grid-cols-4 gap-2 sm:gap-3 p-2 sm:p-3 rounded-2xl bg-black/20 border border-white/10 backdrop-blur-md">

          {semesters.map((semester) => (
            <Button
              key={semester}
              label={`Sem ${semester}`}
              variant="filter"
           className="home-semester-btn w-full min-w-0 whitespace-nowrap text-sm font-semibold"
              onClick={() => navigate(`/Student?semester=${semester}`)}
            />
          ))}

        </div>

        {/* Quick Semester Access Divider */}
        <div className="flex items-center gap-3 mt-4 text-xs sm:text-sm text-gray-300 font-medium">
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-purple-200/20"
          />

          <span className="whitespace-nowrap">
            Quick Semester Access
          </span>

          <span
            aria-hidden="true"
            className="h-px flex-1 bg-purple-200/20"
          />
        </div>

      </div>
{/* Mobile Semester Shortcuts */}
<div className="home-mobile-semesters md:hidden relative z-10 w-full max-w-xl mx-auto">

  <p className="home-mobile-semester-label">
    Choose your semester
  </p>

  <div className="grid grid-cols-2 gap-2.5">

    {semesters.map((semester) => (
      <Button
        key={semester}
        variant="filter"
        className="home-mobile-semester-card"
        onClick={() => navigate(`/Student?semester=${semester}`)}
        label={
          <>
            <AnimatedIcon
              icon={BookOpen}
              size={23}
              strokeWidth={1.6}
              className="text-purple-300"
            />

            <span className="home-mobile-semester-title">
              Semester {semester}
            </span>

            <span className="home-mobile-semester-caption">
              View notes →
            </span>
          </>
        }
      />
    ))}

  </div>
</div>
{/* CTA Button */}
<div className="relative z-10 w-full md:w-auto mt-4">
  <Button
    className="explore-cta"
    onClick={() => navigate("/Student")}
    label={
      <span className="flex items-center justify-center gap-3">
        <span className="hidden md:inline">
          Explore Study Materials
        </span>

        <span className="md:hidden">
          Explore All Notes
        </span>

        <ArrowRight size={20} />
      </span>
    }
  />
</div>

{/* Mobile Faculty Assurance */}
<div className="home-mobile-trust md:hidden font-sans">
  <AnimatedIcon
    icon={ShieldCheck}
    size={16}
    strokeWidth={1.6}
    className="text-purple-300"
  />
  <span>Faculty-supervised materials</span>
</div>

    </div>
  );
};

export default memo(HomeBottomText);