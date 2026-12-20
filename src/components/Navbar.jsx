import { useEffect, useState } from 'react'

function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    const closeSidebar = () => {
        setIsOpen(false)
    }

    useEffect(() => {
        if (!isOpen) return

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') closeSidebar()
        }

        const handleResize = () => {
            if (window.innerWidth >= 1024) closeSidebar()
        }

        window.addEventListener('keydown', handleKeyDown)
        window.addEventListener('resize', handleResize)

        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener('keydown', handleKeyDown)
            window.removeEventListener('resize', handleResize)
        }
    }, [isOpen])

    const navLinks = [
        { name: 'Home', href: '/', number: '01' },
        { name: 'Explore', href: '#explore', number: '02' },
        { name: 'Plan a Trip', href: '#plan', number: '03' },
        { name: 'About', href: '#about', number: '04' },
    ]

    const logoClasses =
        'shrink-0 font-heading text-[35px] leading-none tracking-[-1px] text-primary no-underline max-[600px]:text-[32px]'

    const ctaClasses =
        'group inline-flex min-h-[46px] items-center justify-between gap-4 whitespace-nowrap rounded-full border border-primary bg-primary py-2 pl-6 pr-2 font-body text-[11px] font-extrabold text-white no-underline transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-dark hover:bg-accent-dark'

    const iconClasses =
        'flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-background text-base text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'

    return (
        <>
            {/* Navbar */}

            <nav className="absolute left-0 top-0 z-[100] w-full border-b border-primary/15 bg-transparent">

                <div className="mx-auto flex h-[76px] w-full max-w-[1440px] items-center justify-between px-[60px] max-[1023px]:px-[35px] max-[600px]:h-[68px] max-[600px]:px-[21px]">

                    {/* Logo */}

                    <a href="/" className={logoClasses}>
                        WanderWay
                    </a>

                    {/* Desktop Navigation */}

                    <ul className="flex items-center gap-[36px] max-[1023px]:hidden">

                        {navLinks.map((link, index) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    className={`relative inline-block py-3 font-body text-[12px] font-semibold transition-colors duration-300 hover:text-primary ${
                                        index === 0
                                            ? 'text-primary after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-accent after:content-[""]'
                                            : 'text-muted'
                                    }`}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}

                    </ul>

                    {/* Desktop CTA */}

                    <a
                        href="#plan"
                        className={`max-[1023px]:hidden ${ctaClasses}`}
                    >
                        <span>Plan Your Journey</span>
                        <span className={iconClasses}>↗</span>
                    </a>

                    {/* Mobile Menu Button */}

                    <button
                        type="button"
                        onClick={() => setIsOpen(true)}
                        aria-label="Open navigation"
                        aria-expanded={isOpen}
                        className={`hidden h-[44px] w-[44px] flex-col items-center justify-center gap-[6px] rounded-full border border-primary/30 bg-primary/5 transition-all duration-200 hover:bg-accent/10 max-[1023px]:flex ${
                            isOpen ? 'pointer-events-none opacity-0' : 'opacity-100'
                        }`}
                    >
                        <span className="h-[2px] w-5 rounded-full bg-primary" />
                        <span className="h-[2px] w-5 rounded-full bg-accent" />
                    </button>

                </div>

            </nav>

            {/* Sidebar Overlay */}

            <button
                type="button"
                onClick={closeSidebar}
                aria-label="Close menu"
                tabIndex={isOpen ? 0 : -1}
                className={`fixed inset-0 z-[200] h-full w-full border-0 bg-text/40 p-0 backdrop-blur-[5px] transition-[opacity,visibility] duration-[350ms] ${
                    isOpen
                        ? 'visible pointer-events-auto opacity-100'
                        : 'invisible pointer-events-none opacity-0'
                }`}
            />

            {/* Mobile Sidebar */}

            <aside
                aria-hidden={!isOpen}
                inert={!isOpen}
                className={`fixed right-0 top-0 z-[201] flex h-screen h-[100dvh] w-[min(420px,88vw)] flex-col overflow-y-auto border-l border-primary/15 bg-background/95 p-[34px] shadow-[-15px_0_50px_rgba(32,44,53,0.12)] backdrop-blur-2xl transition-transform duration-[400ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none max-[600px]:px-[22px] max-[600px]:py-[26px] ${
                    isOpen
                        ? 'visible translate-x-0'
                        : 'invisible translate-x-[105%]'
                }`}
            >

                {/* Sidebar Header */}

                <div className="flex shrink-0 items-center justify-between">

                    <a
                        href="/"
                        onClick={closeSidebar}
                        className="font-heading text-[36px] leading-none tracking-[-1px] text-primary no-underline"
                    >
                        WanderWay
                    </a>

                    <button
                        type="button"
                        onClick={closeSidebar}
                        aria-label="Close navigation"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/50 text-[26px] leading-none text-text transition-all duration-300 hover:border-accent hover:bg-accent/10"
                    >
                        ×
                    </button>

                </div>

                {/* Sidebar Navigation */}

                <div className="mt-[58px] max-[650px]:mt-[30px]">

                    <p className="mb-[22px] flex items-center gap-3 font-body text-[10px] font-extrabold tracking-[2px] text-muted">
                        <span className="h-[7px] w-[7px] rounded-full bg-accent" />
                        NAVIGATION
                    </p>

                    <ul className="flex flex-col gap-3">

                        {navLinks.map((link, index) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    onClick={closeSidebar}
                                    className={`group flex min-h-[64px] items-center justify-between gap-[18px] rounded-[12px] border px-[17px] py-[14px] font-heading text-[27px] no-underline transition-all duration-300 max-[600px]:min-h-[60px] max-[600px]:text-[25px] ${
                                        index === 0
                                            ? 'border-accent/40 bg-accent/10 text-primary shadow-sm'
                                            : 'border-primary/10 bg-white/40 text-text hover:border-accent/50 hover:bg-white/70'
                                    }`}
                                >

                                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                                        {link.name}
                                    </span>

                                    <span className={`font-body text-[11px] font-semibold tracking-[1px] ${
                                        index === 0
                                            ? 'text-accent'
                                            : 'text-muted'
                                    }`}>
                                        {link.number}
                                    </span>

                                </a>
                            </li>
                        ))}

                    </ul>

                </div>

                {/* Sidebar Footer */}

                <div className="mt-auto pt-[28px] max-[650px]:pt-[18px]">

                    <p className="mb-5 flex items-center gap-3 font-body text-[10px] font-extrabold leading-[1.8] tracking-[1.5px] text-muted">
                        <span className="h-[7px] w-[7px] rounded-full bg-accent" />
                        YOUR NEXT ADVENTURE STARTS HERE.
                    </p>

                    <a
                        href="#plan"
                        onClick={closeSidebar}
                        className={`min-h-[58px] w-full py-[10px] pl-5 pr-3 ${ctaClasses}`}
                    >
                        <span>Plan Your Journey</span>
                        <span className={iconClasses}>↗</span>
                    </a>

                    <p className="mt-[26px] font-body text-[10px] font-semibold tracking-[1.5px] text-muted">
                        WANDERWAY © 2026
                    </p>

                </div>

            </aside>
        </>
    )
}

export default Navbar