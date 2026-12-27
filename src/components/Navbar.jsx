import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navbar({ variant = 'standard' }) {
    const [isOpen, setIsOpen] = useState(false)
    const location = useLocation()
    const isExplorePage = location.pathname === '/explore'
    const isAboutPage = location.pathname.toLowerCase() === '/about'
    const isHomeVariant = variant === 'home'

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
        { name: 'Explore', href: '/explore', number: '02' },
        { name: 'Plan a Trip', href: '/plan-trip', number: '03' },
        { name: 'About', href: '/about', number: '04' },
    ]

    const logoClasses = 'shrink-0 font-heading text-[35px] leading-none tracking-[-1px] text-primary no-underline max-[600px]:text-[32px]'

    const ctaClasses = isHomeVariant
        ? 'group inline-flex min-h-[46px] items-center justify-between gap-4 whitespace-nowrap rounded-full border border-primary bg-primary py-2 pl-5 pr-2 font-body text-[11px] font-extrabold text-[#F1EEE7] no-underline transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-dark hover:bg-accent-dark'
        : 'group inline-flex min-h-[46px] items-center justify-between gap-4 whitespace-nowrap rounded-full border border-primary bg-primary py-2 pl-6 pr-2 font-body text-[11px] font-extrabold text-white no-underline transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-dark hover:bg-accent-dark'

    const iconClasses = `flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
        isHomeVariant ? 'bg-[#F1EEE7] text-primary' : 'bg-background text-primary'
    } text-base transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5`

    const menuCtaClasses = isHomeVariant
        ? 'group inline-flex min-h-[46px] items-center justify-between gap-4 whitespace-nowrap rounded-full border border-primary bg-primary py-2 pl-5 pr-2 font-body text-[11px] font-extrabold text-[#F1EEE7] no-underline transition-colors duration-300 hover:border-accent-dark hover:bg-accent-dark'
        : ctaClasses

    const menuIconClasses = isHomeVariant
        ? 'flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F1EEE7] text-base text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
        : iconClasses

    const isActive = (href) => location.pathname.toLowerCase() === href.toLowerCase()

    return (
        <>
            {/* Navbar */}

            <nav className={`absolute left-0 top-0 z-[100] w-full ${
                isAboutPage
                    ? 'border-b border-primary/15 bg-background'
                    : isHomeVariant ? 'border-b border-primary/15 bg-[#F1EEE7]' : 'border-b border-primary/15'
            } ${isExplorePage ? 'bg-[#E9E4DA]' : isHomeVariant || isAboutPage ? '' : 'bg-transparent'}`}>

                <div className="mx-auto flex h-[76px] w-full max-w-[1440px] items-center justify-between px-[60px] max-[1023px]:px-[35px] max-[600px]:h-[68px] max-[600px]:px-[21px]">

                    {/* Logo */}

                    <Link to="/" className={logoClasses}>
                        WanderWay
                    </Link>

                    {/* Desktop Navigation */}

                    <ul className="flex items-center gap-[36px] max-[1023px]:hidden">

                        {navLinks.map((link) => (
                            <li key={link.name}>
                                {link.href.startsWith('/') ? (
                                    <Link
                                        to={link.href}
                                        className={`relative inline-block py-3 font-body text-[12px] font-semibold transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:bg-primary after:content-[""] after:transition-transform after:duration-300 ${
                                            isHomeVariant ? 'hover:text-accent-dark' : 'hover:text-primary'
                                        } ${
                                            isActive(link.href)
                                                ? 'text-primary after:scale-x-100'
                                                : isHomeVariant
                                                    ? 'text-primary/75 after:scale-x-0'
                                                    : 'text-muted after:scale-x-0'
                                        }`}
                                    >
                                        {link.name}
                                    </Link>
                                ) : (
                                    <a
                                        href={link.href}
                                        className={`relative inline-block py-3 font-body text-[12px] font-semibold transition-colors duration-300 ${
                                            isHomeVariant ? 'hover:text-accent-dark' : 'hover:text-primary'
                                        } ${
                                            isHomeVariant ? 'text-primary/75' : 'text-muted'
                                        }`}
                                    >
                                        {link.name}
                                    </a>
                                )}
                            </li>
                        ))}

                    </ul>

                    {/* Desktop CTA */}

                    <Link
                        to="/plan-trip"
                        className={`max-[1023px]:hidden ${ctaClasses}`}
                    >
                        <span>Plan Your Journey</span>
                        <span className={iconClasses}>↗</span>
                    </Link>

                    {/* Mobile Menu Button */}

                    <button
                        type="button"
                        onClick={() => setIsOpen(true)}
                        aria-label="Open navigation"
                        aria-expanded={isOpen}
                        className={`hidden h-[44px] w-[44px] flex-col items-center justify-center gap-[6px] rounded-full border transition-all duration-200 max-[1023px]:flex ${
                            isExplorePage
                                ? 'border-primary/30 bg-[#E9E4DA] hover:bg-[#DDD7CC]'
                                : 'border-primary/30 bg-primary/5 hover:bg-accent/10'
                        } ${
                            isOpen ? 'pointer-events-none opacity-0' : 'opacity-100'
                        }`}
                    >
                        <span className="h-[2px] w-5 rounded-full bg-primary" />
                        <span className={`h-[2px] w-5 rounded-full ${
                            isHomeVariant ? 'bg-primary/65' : 'bg-accent'
                        }`} />
                    </button>

                </div>

            </nav>

            {/* Sidebar Overlay */}

            <button
                type="button"
                onClick={closeSidebar}
                aria-label="Close menu"
                tabIndex={isOpen ? 0 : -1}
                className={`fixed inset-0 z-[200] h-full w-full border-0 bg-text/40 p-0 transition-[opacity,visibility] duration-[350ms] ${
                    isExplorePage ? '' : 'backdrop-blur-[5px]'
                } ${
                    isOpen
                        ? 'visible pointer-events-auto opacity-100'
                        : 'invisible pointer-events-none opacity-0'
                }`}
            />

            {/* Mobile Sidebar */}

            <aside
                aria-hidden={!isOpen}
                inert={!isOpen}
                className={`fixed right-0 top-0 z-[201] flex h-screen h-[100dvh] w-[min(420px,88vw)] flex-col overflow-y-auto p-[34px] shadow-[-15px_0_50px_rgba(32,44,53,0.12)] transition-transform duration-[400ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none max-[600px]:px-[22px] max-[600px]:py-[26px] ${
                    isAboutPage
                        ? 'border-l border-primary/15 bg-background'
                        : isHomeVariant
                    ? 'border-l border-primary/15 bg-[#F1EEE7]'
                        : isExplorePage
                            ? 'border-l border-primary/15 bg-[#E9E4DA]'
                            : 'border-l border-primary/15 bg-background/95 backdrop-blur-2xl'
                } ${
                    isOpen
                        ? 'visible translate-x-0'
                        : 'invisible translate-x-[105%]'
                }`}
            >

                {/* Sidebar Header */}

                <div className="flex shrink-0 items-center justify-between">

                    <Link
                        to="/"
                        onClick={closeSidebar}
                        className="font-heading text-[36px] leading-none tracking-[-1px] text-primary no-underline"
                    >
                        WanderWay
                    </Link>

                    <button
                        type="button"
                        onClick={closeSidebar}
                        aria-label="Close navigation"
                        className={`flex h-10 w-10 items-center justify-center rounded-full border text-[26px] leading-none transition-all duration-300 ${
                            isHomeVariant
                                ? 'border-primary/25 bg-white/50 text-primary hover:border-accent hover:bg-accent/10'
                                : 'border-border bg-white/50 text-text hover:border-accent hover:bg-accent/10'
                        }`}
                    >
                        ×
                    </button>

                </div>

                {/* Sidebar Navigation */}

                <div className="mt-[58px] max-[650px]:mt-[30px]">

                    <p className={`mb-[22px] flex items-center gap-3 font-body text-[10px] font-extrabold tracking-[2px] ${
                        isHomeVariant ? 'text-primary/70' : 'text-muted'
                    }`}>
                        <span className="h-[7px] w-[7px] rounded-full bg-accent" />
                        NAVIGATION
                    </p>

                    <ul className="flex flex-col gap-3">

                        {navLinks.map((link) => (
                            <li key={link.name}>
                                {link.href.startsWith('/') ? (
                                    <Link
                                        to={link.href}
                                        onClick={closeSidebar}
                                        className={`group flex min-h-[64px] items-center justify-between gap-[18px] rounded-[12px] border px-[17px] py-[14px] font-heading text-[27px] no-underline transition-all duration-300 max-[600px]:min-h-[60px] max-[600px]:text-[25px] ${
                                            isHomeVariant
                                                ? isActive(link.href)
                                                    ? 'border-primary/30 bg-primary/10 text-primary'
                                                    : 'border-primary/15 bg-white/40 text-text hover:border-accent/50 hover:bg-white/70'
                                                : isActive(link.href)
                                                    ? 'border-accent/40 bg-accent/10 text-primary shadow-sm'
                                                    : 'border-primary/10 bg-white/40 text-text hover:border-accent/50 hover:bg-white/70'
                                        }`}
                                    >

                                        <span className={`relative inline-block transition-transform duration-300 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:bg-primary after:content-[""] after:transition-transform after:duration-300 group-hover:translate-x-1 ${
                                            isActive(link.href) ? 'after:scale-x-100' : 'after:scale-x-0'
                                        }`}>
                                            {link.name}
                                        </span>

                                        <span className={`font-body text-[11px] font-semibold tracking-[1px] ${
                                            isHomeVariant
                                                ? isActive(link.href) ? 'text-primary' : 'text-muted'
                                                : isActive(link.href) ? 'text-accent' : 'text-muted'
                                        }`}>
                                            {link.number}
                                        </span>

                                    </Link>
                                ) : (
                                    <a
                                        href={link.href}
                                        onClick={closeSidebar}
                                        className="group flex min-h-[64px] items-center justify-between gap-[18px] rounded-[12px] border border-primary/15 bg-white/40 px-[17px] py-[14px] font-heading text-[27px] text-text no-underline transition-all duration-300 hover:border-accent/50 hover:bg-white/70 max-[600px]:min-h-[60px] max-[600px]:text-[25px]"
                                    >

                                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                                            {link.name}
                                        </span>

                                        <span className="font-body text-[11px] font-semibold tracking-[1px] text-muted">
                                            {link.number}
                                        </span>

                                    </a>
                                )}
                            </li>
                        ))}

                    </ul>

                </div>

                {/* Sidebar Footer */}

                <div className="mt-auto pt-[28px] max-[650px]:pt-[18px]">

                    <p className={`mb-5 flex items-center gap-3 font-body text-[10px] font-extrabold leading-[1.8] tracking-[1.5px] ${
                        isHomeVariant ? 'text-primary/70' : 'text-muted'
                    }`}>
                        <span className="h-[7px] w-[7px] rounded-full bg-accent" />
                        YOUR NEXT ADVENTURE STARTS HERE.
                    </p>

                    <Link
                        to="/plan-trip"
                        onClick={closeSidebar}
                        className={`min-h-[58px] w-full py-[10px] pl-5 pr-3 ${menuCtaClasses}`}
                    >
                        <span>Plan Your Journey</span>
                        <span className={menuIconClasses}>↗</span>
                    </Link>

                    <p className="mt-[26px] font-body text-[10px] font-semibold tracking-[1.5px] text-muted">
                        WANDERWAY © 2026
                    </p>

                </div>

            </aside>
        </>
    )
}

export default Navbar