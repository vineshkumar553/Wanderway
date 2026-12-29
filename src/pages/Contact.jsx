import Navbar from "../components/Navbar"
import Footer from "../components/Sitefooter"

function Contact() {
  return (
    <>
      <Navbar />
      <main>
        <section
          aria-labelledby="contact-hero-title"
          className="relative isolate flex min-h-[min(880px,100svh)] flex-col overflow-hidden bg-background pt-[68px] text-text md:pt-[76px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-[13rem] top-[16%] -z-10 h-[34rem] w-[34rem] rounded-full border border-primary/[0.08] sm:-right-[9rem] sm:top-[12%] sm:h-[42rem] sm:w-[42rem]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-[9rem] top-[22%] -z-10 h-[26rem] w-[26rem] rounded-full border border-primary/[0.06] sm:-right-[5rem] sm:top-[18%] sm:h-[32rem] sm:w-[32rem]"
          />

          <div className="page-container relative z-10 flex w-full flex-1 flex-col justify-between pb-6 pt-[46px] [--container-width:1320px] [--page-gutter:60px] max-[1023px]:[--page-gutter:35px] max-[600px]:[--page-gutter:21px] sm:pb-8 sm:pt-[52px]">
            <div className="flex items-start justify-between gap-6">
              <p className="flex items-center gap-3 font-body text-[8px] font-extrabold tracking-[0.2em] text-primary sm:gap-5 sm:text-[9px] sm:tracking-[0.25em]">
                <span aria-hidden="true" className="h-px w-7 bg-primary/50 sm:w-10" />
                LET'S CONNECT
              </p>
              <span className="hidden font-body text-[8px] font-bold tracking-[0.18em] text-muted sm:block sm:text-[9px] sm:tracking-[0.2em]">
                WANDERWAY JOURNAL&nbsp;&nbsp; / &nbsp;&nbsp;03
              </span>
            </div>

            <div className="mt-auto grid grid-cols-12 items-center gap-y-12 pb-9 pt-14 sm:gap-y-14 sm:pb-12 sm:pt-16 lg:gap-x-8 lg:py-12">
              <div className="col-span-12 lg:col-span-8">
                <p className="mb-5 flex items-center gap-3 font-body text-[8px] font-extrabold tracking-[0.2em] text-muted sm:mb-7 sm:text-[9px] sm:tracking-[0.22em]">
                  <span aria-hidden="true" className="h-[6px] w-[6px] rounded-full bg-primary/70" />
                  WE'RE HERE TO HELP
                </p>
                <h1
                  id="contact-hero-title"
                  className="font-heading text-[clamp(3.2rem,6.2vw,6rem)] font-normal leading-[0.88] tracking-[-0.06em] text-primary max-[600px]:text-[clamp(3rem,12.4vw,4.6rem)] max-[600px]:leading-[0.92]"
                >
                  <span className="block">Every Great Journey</span>
                  <span className="mt-2 block pl-[5vw] italic text-accent-dark sm:mt-3 sm:pl-[7vw] lg:pl-[5vw]">
                    Begins With a Conversation
                  </span>
                </h1>

                <div className="mt-8 max-w-[500px] pl-[5vw] sm:mt-10 sm:pl-[7vw] lg:mt-12 lg:pl-[5vw]">
                  <span aria-hidden="true" className="mb-5 block h-px w-10 bg-primary/45 sm:mb-6" />
                  <p className="font-body text-[12px] leading-7 text-text/75 sm:text-[13px] sm:leading-8">
                    Have a question, an idea, or simply want to know more about WanderWay? We'd love to hear from you. Let's start a conversation.
                  </p>
                </div>
              </div>

              <figure className="relative col-span-10 col-start-2 sm:col-span-8 sm:col-start-3 lg:col-span-4 lg:col-start-9 lg:pl-2">
                <div className="relative border border-primary/25 bg-background p-2 sm:p-3">
                  <img
                    src="/images/destinations/kyoto.jpg"
                    alt="A quiet, snow-dusted Kyoto street beneath a pagoda at dusk"
                    loading="eager"
                    fetchPriority="high"
                    className="aspect-[1.08] w-full object-cover object-center sm:aspect-[0.92] lg:aspect-[0.78]"
                  />
                  <span className="absolute left-2 top-2 flex items-center gap-2 bg-background/95 px-3 py-2 font-body text-[7px] font-extrabold tracking-[0.16em] text-primary sm:left-3 sm:top-3 sm:px-4 sm:text-[8px]">
                    <span aria-hidden="true" className="h-[5px] w-[5px] rounded-full bg-primary/70" />
                    A MOMENT IN KYOTO
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-3 -right-3 h-14 w-14 border-b border-r border-primary/40 sm:-bottom-4 sm:-right-4 sm:h-20 sm:w-20"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between gap-4 font-body text-[7px] font-bold tracking-[0.14em] text-muted sm:mt-4 sm:text-[8px] sm:tracking-[0.18em]">
                  <span>ROOM FOR EVERY KIND OF JOURNEY</span>
                  <span className="shrink-0 text-primary">03 — 03</span>
                </figcaption>
              </figure>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-primary/20 pt-4 sm:pt-5">
              <span className="font-body text-[7px] font-bold tracking-[0.12em] text-muted sm:text-[9px] sm:tracking-[0.2em]">
                A GOOD PLACE TO BEGIN
              </span>
              <span className="text-right font-body text-[7px] font-bold tracking-[0.12em] text-primary sm:text-[9px] sm:tracking-[0.2em]">
                OPEN TO EVERY CONVERSATION
              </span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default Contact