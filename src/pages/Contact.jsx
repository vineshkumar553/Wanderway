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

        <section
          aria-labelledby="contact-section-title"
          className="relative overflow-hidden bg-background-secondary py-20 text-text sm:py-24 lg:py-28"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-36 top-16 h-72 w-72 rounded-full border border-primary/[0.06] sm:-right-24 sm:h-96 sm:w-96"
          />

          <div className="page-container relative z-10 [--container-width:1320px] [--page-gutter:60px] max-[1023px]:[--page-gutter:35px] max-[600px]:[--page-gutter:21px]">
            <div className="mb-12 flex items-center justify-between gap-6 border-b border-border pb-5 sm:mb-14 sm:pb-6">
              <p className="flex items-center gap-3 font-body text-[8px] font-extrabold tracking-[0.2em] text-primary sm:gap-4 sm:text-[10px] sm:tracking-[0.22em]">
                <span aria-hidden="true" className="h-px w-7 bg-primary/50 sm:w-10" />
                WE'D LOVE TO HEAR FROM YOU
              </p>
              <span className="hidden font-body text-[9px] font-semibold tracking-[0.18em] text-muted sm:block">
                WANDERWAY JOURNAL&nbsp;&nbsp; / &nbsp;&nbsp;04
              </span>
            </div>

            <div className="grid gap-14 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-10 lg:gap-16">
              <div>
                <h2
                  id="contact-section-title"
                  className="font-heading text-[clamp(3.2rem,5.5vw,5.4rem)] leading-[0.9] tracking-[-0.055em] text-primary"
                >
                  Get in Touch
                </h2>
                <p className="mt-5 max-w-[470px] font-body text-[13px] leading-7 text-text/75 sm:mt-6 sm:text-sm sm:leading-8">
                  Whether you have a question, an idea, or simply want to say hello, we're always open to hearing from you.
                </p>

                <div className="mt-10 border-t border-border pt-6 sm:mt-14 sm:pt-8">
                  <div className="flex items-start gap-4 sm:gap-5">
                    <span
                      aria-hidden="true"
                      className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/25 text-primary"
                    >
                      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                        <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.2" />
                        <path d="m14.7 9.3-1.6 3.8-3.8 1.6 1.6-3.8 3.8-1.6Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
                        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                      </svg>
                    </span>
                    <div className="min-w-0">
                      <p className="mb-3 font-body text-[8px] font-extrabold tracking-[0.2em] text-primary sm:text-[9px] sm:tracking-[0.22em]">
                        LET'S START A CONVERSATION
                      </p>
                      <h3 className="max-w-[15ch] font-heading text-[clamp(2.2rem,3.4vw,3.2rem)] leading-[0.96] tracking-[-0.035em] text-text">
                        Your Next Conversation Starts Here
                      </h3>
                      <p className="mt-4 max-w-[430px] font-body text-[12px] leading-7 text-text/70 sm:text-[13px] sm:leading-8">
                        Questions, feedback, or suggestions — whatever is on your mind, we'd be glad to hear it and help you find your next step.
                      </p>
                    </div>
                  </div>
                  <div className="ml-14 mt-7 flex items-center gap-3 sm:ml-[60px]">
                    <span aria-hidden="true" className="h-px w-8 bg-primary/45" />
                    <span className="font-body text-[7px] font-bold tracking-[0.16em] text-muted sm:text-[8px] sm:tracking-[0.2em]">
                      A NOTE IN THE MARGIN
                    </span>
                  </div>
                </div>
              </div>

              <div className="md:pt-1 lg:pt-2">
                <form
                  onSubmit={(event) => event.preventDefault()}
                  className="border-t border-primary/30 pt-6 sm:pt-8"
                >
                  <div className="mb-7 flex items-center justify-between gap-4 sm:mb-8">
                    <p className="font-body text-[8px] font-extrabold tracking-[0.2em] text-primary sm:text-[9px] sm:tracking-[0.22em]">
                      SEND A NOTE
                    </p>
                    <span className="font-body text-[8px] font-bold tracking-[0.16em] text-muted sm:text-[9px] sm:tracking-[0.18em]">
                      01&nbsp; — &nbsp;04
                    </span>
                  </div>

                  <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2 sm:gap-y-7">
                    <div className="min-w-0">
                      <label
                        htmlFor="contact-full-name"
                        className="mb-2.5 block font-body text-[9px] font-bold tracking-[0.08em] text-text"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-full-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        className="min-h-[54px] w-full border border-border bg-background px-4 font-body text-[13px] text-text outline-none transition-colors duration-200 hover:border-primary/45 focus:border-primary focus:ring-2 focus:ring-primary/15"
                      />
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="contact-email"
                        className="mb-2.5 block font-body text-[9px] font-bold tracking-[0.08em] text-text"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        className="min-h-[54px] w-full border border-border bg-background px-4 font-body text-[13px] text-text outline-none transition-colors duration-200 hover:border-primary/45 focus:border-primary focus:ring-2 focus:ring-primary/15"
                      />
                    </div>

                    <div className="min-w-0 sm:col-span-2">
                      <label
                        htmlFor="contact-subject"
                        className="mb-2.5 block font-body text-[9px] font-bold tracking-[0.08em] text-text"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        required
                        className="min-h-[54px] w-full border border-border bg-background px-4 font-body text-[13px] text-text outline-none transition-colors duration-200 hover:border-primary/45 focus:border-primary focus:ring-2 focus:ring-primary/15"
                      />
                    </div>

                    <div className="min-w-0 sm:col-span-2">
                      <label
                        htmlFor="contact-message"
                        className="mb-2.5 block font-body text-[9px] font-bold tracking-[0.08em] text-text"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows="6"
                        required
                        className="min-h-[168px] w-full resize-y border border-border bg-background px-4 py-3 font-body text-[13px] leading-6 text-text outline-none transition-colors duration-200 hover:border-primary/45 focus:border-primary focus:ring-2 focus:ring-primary/15"
                      />
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-6 sm:mt-8 sm:pt-7">
                    <span className="font-body text-[8px] font-semibold tracking-[0.12em] text-muted sm:text-[9px] sm:tracking-[0.16em]">
                      YOUR WORDS ARE WELCOME HERE
                    </span>
                    <button
                      type="submit"
                      className="group inline-flex min-h-[52px] items-center justify-center gap-5 border border-primary bg-primary px-6 font-body text-[9px] font-extrabold tracking-[0.13em] text-background transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-dark hover:bg-accent-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none sm:min-h-[54px] sm:px-7 sm:text-[10px]"
                    >
                      Send Message
                      <span className="text-base transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">
                        →
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="other-ways-title"
          className="bg-[#203B4B] pb-20 text-background sm:pb-24 lg:pb-28"
        >
          <div className="page-container [--container-width:1320px] [--page-gutter:60px] max-[1023px]:[--page-gutter:35px] max-[600px]:[--page-gutter:21px]">
            <div className="border-t border-background/20 pt-10 sm:pt-12">
              <p className="mb-5 flex items-center gap-3 font-body text-[8px] font-extrabold tracking-[0.2em] text-primary-light sm:mb-6 sm:text-[9px] sm:tracking-[0.22em]">
                <span aria-hidden="true" className="h-px w-7 bg-primary-light/60 sm:w-10" />
                HERE'S HOW WE CAN CONNECT
              </p>

              <div className="grid gap-5 sm:gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.75fr)] lg:items-end lg:gap-12">
                <h2
                  id="other-ways-title"
                  className="font-heading text-[clamp(3rem,6.2vw,6rem)] leading-[0.88] tracking-[-0.06em] text-background"
                >
                  More Ways to Reach Us
                </h2>
                <p className="max-w-[470px] font-body text-[12px] leading-7 text-background/75 sm:text-[13px] sm:leading-8 lg:pb-1">
                  Every conversation starts somewhere. Whether you have a question, an idea, or feedback to share, there's always a way to connect with us.
                </p>
              </div>
            </div>

            <div className="mt-12 grid border-b border-background/20 sm:mt-14 lg:mt-16 lg:grid-cols-3">
              <article className="grid grid-cols-[64px_minmax(0,1fr)] gap-x-4 gap-y-4 border-t border-background/20 py-7 sm:grid-cols-[84px_minmax(0,1fr)] sm:gap-x-6 sm:py-9 lg:grid-cols-1 lg:gap-y-8 lg:border-r lg:border-t-0 lg:py-2 lg:pr-8">
                <span
                  aria-hidden="true"
                  className="row-span-2 font-heading text-[clamp(3.5rem,7vw,6rem)] leading-[0.78] tracking-[-0.07em] text-primary-light/60"
                >
                  01
                </span>
                <h3 className="font-heading text-[clamp(2rem,3vw,2.8rem)] leading-[0.95] tracking-[-0.035em] text-background">
                  General Inquiries
                </h3>
                <p className="col-start-2 max-w-[360px] font-body text-[12px] leading-7 text-background/70 sm:text-[13px] sm:leading-8 lg:col-start-1">
                  Have questions about WanderWay or want to learn more about what we offer? We're always open to hearing from you.
                </p>
              </article>

              <article className="grid grid-cols-[64px_minmax(0,1fr)] gap-x-4 gap-y-4 border-t border-background/20 py-7 sm:grid-cols-[84px_minmax(0,1fr)] sm:gap-x-6 sm:py-9 lg:grid-cols-1 lg:gap-y-8 lg:border-r lg:px-8 lg:py-2">
                <span
                  aria-hidden="true"
                  className="row-span-2 font-heading text-[clamp(3.5rem,7vw,6rem)] leading-[0.78] tracking-[-0.07em] text-primary-light/60"
                >
                  02
                </span>
                <h3 className="font-heading text-[clamp(2rem,3vw,2.8rem)] leading-[0.95] tracking-[-0.035em] text-background">
                  Travel Questions
                </h3>
                <p className="col-start-2 max-w-[360px] font-body text-[12px] leading-7 text-background/70 sm:text-[13px] sm:leading-8 lg:col-start-1">
                  Curious about destinations, exploring new places, or planning your next journey? We'd love to hear what's on your mind.
                </p>
              </article>

              <article className="grid grid-cols-[64px_minmax(0,1fr)] gap-x-4 gap-y-4 border-t border-background/20 py-7 sm:grid-cols-[84px_minmax(0,1fr)] sm:gap-x-6 sm:py-9 lg:grid-cols-1 lg:gap-y-8 lg:py-2 lg:pl-8">
                <span
                  aria-hidden="true"
                  className="row-span-2 font-heading text-[clamp(3.5rem,7vw,6rem)] leading-[0.78] tracking-[-0.07em] text-primary-light/60"
                >
                  03
                </span>
                <h3 className="font-heading text-[clamp(2rem,3vw,2.8rem)] leading-[0.95] tracking-[-0.035em] text-background">
                  Feedback &amp; Ideas
                </h3>
                <p className="col-start-2 max-w-[360px] font-body text-[12px] leading-7 text-background/70 sm:text-[13px] sm:leading-8 lg:col-start-1">
                  Have a suggestion, an idea, or something you'd like to see on WanderWay? Your feedback helps us grow.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default Contact