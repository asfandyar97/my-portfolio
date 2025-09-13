import HeroImg from "@/assets/images/hero.jpg";
import OlovaLogo from "@/assets/images/olova.png";

export default function About() {
  return (
    <>
      <section id="about" className="py-16 md:py-32  text-white bg-[#04081A]">
        <div className="max-w-5xl px-6 mx-auto space-y-8 md:space-y-16">
          <h2 className="relative z-10 max-w-xl text-4xl font-medium text-white lg:text-5xl">
            Developer, Designer, Creator, Innovator
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 md:gap-12 lg:gap-24">
            <div className="relative mb-6 sm:mb-0">
              <div className="relative p-px bg-linear-to-b aspect-76/59 rounded-2xl from-zinc-300 to-transparent">
                <img
                  src={HeroImg}
                  className="rounded-[15px] shadow block"
                  alt="payments illustration"
                  width={1207}
                  height={929}
                />
              </div>
            </div>

            <div className="relative space-y-4">
              <p className="text-white">
                Hello! I'm Asfandyar Khan, a passionate JavaScript developer specializing in creating innovative web solutions and user-friendly interfaces. I'm dedicated to simplifying development workflows and making web development faster, easier, and accessible to all developers.{" "}
                
                , I'm dedicated to simplifying development workflows.
              </p>
              <p className="text-white">
                I have successfully completed a 8-month internship as a Frontend Developer at ZenovaSoft, where I gained hands-on experience in building responsive, modern, and performance-driven web applications.
              </p>

              <div className="pt-6">
                <blockquote className="pl-1 border-l-4 border-gray-300">
                  <p className="text-white">
                  Currently, I'm expanding into backend development to grow as a full-stack developer and create seamless, robust web applications. With expertise in React.js, JavaScript, and UI/UX principles, I strive to deliver digital experiences that add real value for users and businesses alike.
                  </p>

                  <div className="mt-6 space-y-3">
                    <cite className="block font-medium text-white">
                      Asfandyar Khan
                    </cite>
                  </div>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
