
import React, { useState, useEffect } from 'react';

import {
    Link,
    NavLink,
    Navigate,
    useLocation,
    useParams
} from 'react-router-dom';

import {
    Menu,
    X,
    Heart,
    Brain,
    Puzzle,
    Hand,
    Sparkles,
    ArrowRight,
    Star,
    BookOpen,
    MessageCircle,
    Mail,
    ChevronDown,
    Eye,
    Lightbulb,
    Target,
    GraduationCap,
    Users,
    Layers,
    Compass
} from 'lucide-react';

import {
    FaInstagram,
    FaFacebookF,
    FaWhatsapp
} from 'react-icons/fa';

import './Homepage.css';

// ==========================================
// WEBSITE CONFIGURATION
// ==========================================

const BRAND_NAME = 'Tiny Bridges';

const CONTACT = {
    whatsapp: '',
    email: '',
    instagram: 'https://www.instagram.com/tinybridges.lb/?utm_source=ig_web_button_share_sheet',
    facebook: 'https://www.facebook.com/profile.php?id=61596697560708'
};

const navigationLinks = [
    {
        label: 'Home',
        href: '/'
    },
    {
        label: 'About Us',
        href: '/about-us'
    },
    {
        label: 'Educational Tools',
        href: '/educational-tools'
    },
    {
        label: 'Our Educational Approach',
        href: '/our-educational-approach'
    },
    {
        label: 'Contact Us',
        href: '/contact-us'
    }
];

// ==========================================
// LOGO CONFIGURATION
// ==========================================

let websiteLogo = null;

try {
    const assets = require.context(
        '../',
        true,
        /^\.\/assets\/logo\.(png|jpg|jpeg|svg|webp)$/i
    );

    const logoFiles = assets.keys();

    if (logoFiles.length > 0) {
        const logoModule = assets(logoFiles[0]);
        websiteLogo = logoModule.default || logoModule;
    }
} catch {
    websiteLogo = null;
}

// ==========================================
// PRODUCT COLLECTION
// ==========================================

// Add actual products here when available.
//
// Product structure:
// {
//     id: '',
//     name: '',
//     image: '',
//     description: '',
//     overview: '',
//     recommendedAge: '',
//     educationalFocus: '',
//     contents: [],
//     contentsImages: [],
//     learningObjectives: [],
//     howToUse: '',
//     price: '',
//     availability: '',
//     delivery: ''
// }

const products = [];

// ==========================================
// HOME PAGE DATA
// ==========================================

const whyTinyBridges = [
    {
        icon: Target,
        title: 'Thoughtfully Designed',
        description:
            'Every activity has a purpose and is created to offer meaningful learning opportunities.'
    },
    {
        icon: Heart,
        title: 'Inspired by Every Child',
        description:
            "We value children's individual strengths, interests, and learning needs."
    },
    {
        icon: GraduationCap,
        title: 'Created with Professional Insight',
        description:
            'Our tools combine a Speech-Language Pathology perspective with creativity and purposeful learning.'
    }
];

// ==========================================
// ABOUT US DATA
// ==========================================

const bridgeConnections = [
    'Between children and learning.',
    'Between abilities and opportunities.',
    'Between knowledge and everyday experiences.',
    "Between parents and their children's learning journeys."
];

const visionAndMission = [
    {
        icon: Eye,
        title: 'Our Vision',
        description:
            'To contribute to a world where every child has the opportunity to learn, explore, and grow through experiences that respect their individuality.'
    },
    {
        icon: Target,
        title: 'Our Mission',
        description:
            'To make learning more engaging and accessible, while encouraging children to explore their abilities through purposeful activities and interactive educational tools.'
    }
];

const brandValues = [
    {
        icon: Heart,
        title: 'Individuality',
        description:
            "Recognizing and respecting every child's unique strengths and learning needs."
    },
    {
        icon: Users,
        title: 'Inclusivity',
        description:
            'Creating learning experiences that welcome differences and encourage participation.'
    },
    {
        icon: Target,
        title: 'Purposeful Learning',
        description:
            'Giving every activity a clear educational objective.'
    },
    {
        icon: Lightbulb,
        title: 'Creativity & Exploration',
        description:
            'Encouraging curiosity, experimentation, and discovery.'
    },
    {
        icon: MessageCircle,
        title: 'Connection',
        description:
            'Valuing the role of interaction and shared experiences in learning.'
    }
];

// ==========================================
// EDUCATIONAL APPROACH DATA
// ==========================================

const educationalPrinciples = [
    {
        icon: Heart,
        title: 'Every Child Is Different',
        description:
            'Children have individual strengths, interests, abilities, and learning needs. We value these differences when designing our educational tools.'
    },
    {
        icon: Puzzle,
        title: 'Play with a Purpose',
        description:
            'Play offers opportunities to explore, experiment, and practice new skills. Our activities combine enjoyment with clear educational objectives.'
    },
    {
        icon: Hand,
        title: 'Learning Through Experience',
        description:
            'Children are encouraged to participate actively, make connections, solve problems, and learn through hands-on experiences.'
    },
    {
        icon: MessageCircle,
        title: 'Meaningful Interaction',
        description:
            'We value communication, shared activities, and opportunities for children to express their ideas and learn with others.'
    }
];

const skills = [
    {
        icon: MessageCircle,
        title: 'Oral & Written Language',
        description:
            'Vocabulary, comprehension, and expression.',
        color: 'beige'
    },
    {
        icon: Brain,
        title: 'Attention & Memory',
        description:
            'Observation, concentration, information retention, and recall.',
        color: 'yellow'
    },
    {
        icon: Puzzle,
        title: 'Reasoning & Problem-Solving',
        description:
            'Analysis, sequencing, logical thinking, and drawing conclusions.',
        color: 'terracotta'
    },
    {
        icon: Layers,
        title: 'Executive Functions',
        description:
            'Planning, working memory, organization, and cognitive flexibility.',
        color: 'teal'
    },
    {
        icon: Eye,
        title: 'Visual Perception',
        description:
            'Visual discrimination, comparison, and recognition of patterns.',
        color: 'tan'
    }
];

const parentGuidance = [
    'Clear instructions on how to use the materials.',
    'Step-by-step guidance for the activities.',
    "Practical tips and recommendations to support children's participation.",
    'Suggestions on how to encourage thinking, communication, and independence.',
    "Ideas for adapting the activities to each child's needs and abilities."
];

// ==========================================
// HOW TO ORDER DATA
// ==========================================

const orderingSteps = [
    {
        icon: Compass,
        title: 'Explore',
        description:
            'Discover our educational tools and find the kit that interests you.'
    },
    {
        icon: MessageCircle,
        title: 'Contact Us',
        description:
            'Send us a message on WhatsApp to inquire or place your order.'
    },
    {
        icon: BookOpen,
        title: 'Confirm',
        description:
            "We'll provide the details about pricing, availability, and delivery."
    }
];

// ==========================================
// SEO COMPONENT
// ==========================================

export function PageSEO({
    title = 'Tiny Bridges – Educational Tools',
    description = 'At Tiny Bridges, we create interactive educational tools that turn learning into meaningful experiences through play, creativity, and exploration.'
}) {
    useEffect(() => {
        document.title = title;

        function updateMeta(attribute, name, content) {
            let element = document.querySelector(
                `meta[${attribute}="${name}"]`
            );

            if (!element) {
                element = document.createElement('meta');
                element.setAttribute(attribute, name);
                document.head.appendChild(element);
            }

            element.setAttribute('content', content);
        }

        updateMeta('name', 'description', description);
        updateMeta('name', 'theme-color', '#3d6b6b');
        updateMeta('property', 'og:title', title);
        updateMeta('property', 'og:description', description);
        updateMeta('property', 'og:site_name', BRAND_NAME);
        updateMeta('property', 'og:type', 'website');

    }, [title, description]);

    return null;
}

// ==========================================
// BRAND LOGO
// ==========================================

function BrandLogo({ onClick }) {
    const [logoFailed, setLogoFailed] = useState(false);

    return (
        <Link
            to="/"
            className="tb-brand-logo"
            aria-label="Tiny Bridges homepage"
            onClick={onClick}
        >
            {websiteLogo && !logoFailed ? (
                <img
                    src={websiteLogo}
                    alt="Tiny Bridges logo"
                    className="tb-brand-logo-image"
                    onError={() => setLogoFailed(true)}
                />
            ) : (
                <>
                    <div
                        className="tb-temporary-logo"
                        aria-hidden="true"
                    >
                        <svg viewBox="0 0 64 64">
                            <path
                                d="M9 47 V35 A23 23 0 0 1 55 35 V47"
                                fill="none"
                                stroke="#c06c5d"
                                strokeWidth="8"
                                strokeLinecap="round"
                            />

                            <path
                                d="M19 47 V35 A13 13 0 0 1 45 35 V47"
                                fill="none"
                                stroke="#e3b448"
                                strokeWidth="7"
                                strokeLinecap="round"
                            />

                            <path
                                d="M29 47 V35 A3 3 0 0 1 35 35 V47"
                                fill="none"
                                stroke="#3d6b6b"
                                strokeWidth="6"
                                strokeLinecap="round"
                            />

                            <circle
                                cx="54"
                                cy="10"
                                r="4"
                                fill="#e3b448"
                            />
                        </svg>
                    </div>

                    <div className="tb-brand-text">
                        <strong>{BRAND_NAME}</strong>
                    </div>
                </>
            )}
        </Link>
    );
}

// ==========================================
// SHARED NAVBAR
// ==========================================

export function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const location = useLocation();

    useEffect(() => {
        setMenuOpen(false);
    }, [location.key]);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 30);
        };

        handleScroll();

        window.addEventListener(
            'scroll',
            handleScroll,
            { passive: true }
        );

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    useEffect(() => {
        const handleKeyDown = event => {
            if (event.key === 'Escape') {
                setMenuOpen(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener(
                'keydown',
                handleKeyDown
            );
        };
    }, []);

    useEffect(() => {
        const mediaQuery = window.matchMedia(
            '(min-width: 951px)'
        );

        const handleChange = event => {
            if (event.matches) {
                setMenuOpen(false);
            }
        };

        mediaQuery.addEventListener('change', handleChange);

        return () => {
            mediaQuery.removeEventListener(
                'change',
                handleChange
            );
        };
    }, []);

    return (
        <>
            <div className="tb-announcement">
                <Heart size={15} />

                <span>
                    Building Bridges Between Children and Learning.
                </span>

                <Heart size={15} />
            </div>

            <header
                className={`tb-navbar ${
                    isScrolled ? 'tb-navbar-scrolled' : ''
                }`}
            >
                <div className="tb-navbar-container">

                    <BrandLogo
                        onClick={() => setMenuOpen(false)}
                    />

                    <nav
                        id="tb-main-navigation"
                        className={`tb-navigation ${
                            menuOpen ? 'tb-navigation-open' : ''
                        }`}
                        aria-label="Main navigation"
                    >
                        {navigationLinks.map(link => (
                            <NavLink
                                key={link.href}
                                to={link.href}
                                end={link.href === '/'}
                                className={({ isActive }) =>
                                    `tb-nav-link ${
                                        isActive
                                            ? 'tb-nav-active'
                                            : ''
                                    }`
                                }
                                onClick={() => setMenuOpen(false)}
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </nav>

                    <Link
                        to="/educational-tools"
                        className="tb-navbar-button"
                    >
                        <BookOpen size={19} />
                        <span>Explore Our Tools</span>
                    </Link>

                    <button
                        type="button"
                        className="tb-mobile-menu-button"
                        aria-label={
                            menuOpen ? 'Close menu' : 'Open menu'
                        }
                        aria-expanded={menuOpen}
                        aria-controls="tb-main-navigation"
                        onClick={() =>
                            setMenuOpen(previous => !previous)
                        }
                    >
                        {menuOpen ? (
                            <X size={28} />
                        ) : (
                            <Menu size={28} />
                        )}
                    </button>

                </div>
            </header>
        </>
    );
}

// ==========================================
// REUSABLE BUTTONS
// ==========================================

function ActionButton({
    to = '/educational-tools',
    children,
    variant = 'primary'
}) {
    return (
        <Link
            to={to}
            className={`tb-${variant}-button`}
        >
            {children}
            <ArrowRight size={19} />
        </Link>
    );
}

function ExternalButton({
    href,
    icon: Icon,
    children,
    className = 'tb-secondary-button'
}) {
    if (!href) {
        return (
            <button
                type="button"
                className={className}
                disabled
            >
                {Icon && <Icon size={20} />}
                {children}
            </button>
        );
    }

    const isEmail = href.startsWith('mailto:');

    return (
        <a
            href={href}
            className={className}
            target={isEmail ? undefined : '_blank'}
            rel={isEmail ? undefined : 'noopener noreferrer'}
        >
            {Icon && <Icon size={20} />}
            {children}
        </a>
    );
}

export function WhatsAppButton({
    children = 'Contact Us on WhatsApp',
    className = ''
}) {
    const phoneNumber = CONTACT.whatsapp.replace(/\D/g, '');

    const validPhoneNumber =
        /^[1-9]\d{6,14}$/.test(phoneNumber);

    return (
        <ExternalButton
            href={
                validPhoneNumber
                    ? `https://wa.me/${phoneNumber}`
                    : ''
            }
            icon={FaWhatsapp}
            className={`tb-whatsapp-button ${className}`}
        >
            {children}
        </ExternalButton>
    );
}

// ==========================================
// REUSABLE SECTION COMPONENTS
// ==========================================

function SectionHeading({
    icon: Icon = Sparkles,
    eyebrow,
    title,
    highlight,
    description
}) {
    return (
        <div className="tb-section-heading">
            {eyebrow && (
                <span className="tb-eyebrow">
                    <Icon size={17} />
                    {eyebrow}
                </span>
            )}

            <h2>
                {title}
                {highlight && <span> {highlight}</span>}
            </h2>

            {description && <p>{description}</p>}
        </div>
    );
}

function Section({
    id,
    eyebrow,
    title,
    highlight,
    description,
    icon,
    beige = false,
    children
}) {
    return (
        <section
            id={id}
            className={`tb-section ${
                beige ? 'tb-beige-section' : ''
            }`}
        >
            <div className="tb-content-container">
                {(title || highlight) && (
                    <SectionHeading
                        eyebrow={eyebrow}
                        title={title}
                        highlight={highlight}
                        description={description}
                        icon={icon}
                    />
                )}

                {children}
            </div>
        </section>
    );
}

function Paragraphs({ items }) {
    return (
        <div className="tb-section-introduction">
            {items.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
            ))}
        </div>
    );
}

function InformationCards({
    items,
    className = ''
}) {
    return (
        <div className={`tb-information-grid ${className}`}>
            {items.map((item, index) => {
                const Icon = item.icon;

                return (
                    <article
                        key={index}
                        className="tb-information-card"
                    >
                        <div className="tb-information-icon">
                            <Icon size={32} />
                        </div>

                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                    </article>
                );
            })}
        </div>
    );
}

function IllustratedCards({ items }) {
    return (
        <div className="tb-skills-grid">
            {items.map(item => {
                const Icon = item.icon;

                return (
                    <article
                        key={item.title}
                        className="tb-skill-card"
                    >
                        <div
                            className={`tb-card-illustration tb-color-${item.color}`}
                        >
                            <div className="tb-card-circle" />

                            <Icon
                                size={65}
                                strokeWidth={1.5}
                            />

                            <Sparkles
                                className="tb-card-sparkle"
                                size={22}
                            />
                        </div>

                        <div className="tb-card-content">
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </div>
                    </article>
                );
            })}
        </div>
    );
}

function CheckList({ items }) {
    return (
        <ul className="tb-check-list">
            {items.map((item, index) => (
                <li key={index}>
                    <Heart size={20} aria-hidden="true" />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    );
}

// ==========================================
// SHARED INNER PAGE HERO
// ==========================================

function PageHero({
    page,
    title,
    highlight,
    paragraphs,
    icon: Icon = Heart
}) {
    return (
        <section className="tb-page-hero">

            <PageSEO
                title={`${page} | Tiny Bridges`}
                description={paragraphs[0]}
            />

            <div className="tb-temporary-decoration tb-decoration-one" />
            <div className="tb-temporary-decoration tb-decoration-two" />

            <div className="tb-page-hero-content">

                <span className="tb-hero-label">
                    <Icon size={17} />
                    {page}
                </span>

                <h1>
                    {title}

                    {highlight && (
                        <span>{highlight}</span>
                    )}
                </h1>

                {paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                ))}

            </div>
        </section>
    );
}

// ==========================================
// SHARED CALL TO ACTION
// ==========================================

function CallToAction({
    title,
    description,
    children
}) {
    return (
        <section className="tb-cta">

            <div className="tb-cta-decoration tb-cta-decoration-one" />
            <div className="tb-cta-decoration tb-cta-decoration-two" />

            <div className="tb-cta-content">

                <Sparkles
                    size={42}
                    className="tb-cta-icon"
                />

                <h2>{title}</h2>

                <p>{description}</p>

                <div className="tb-button-group tb-cta-buttons">
                    {children}
                </div>

            </div>
        </section>
    );
}

// ==========================================
// ORIGINAL HERO ILLUSTRATION
// ==========================================

function HeroIllustration() {
    return (
        <div
            className="tb-hero-visual"
            aria-hidden="true"
        >
            <div className="tb-visual-background" />
            <div className="tb-visual-dotted-circle" />

            <Star
                className="tb-floating tb-floating-star"
                size={45}
                fill="#e3b448"
            />

            <Heart
                className="tb-floating tb-floating-heart"
                size={40}
                fill="#c06c5d"
            />

            <Sparkles
                className="tb-floating tb-floating-sparkle"
                size={36}
            />

            <div className="tb-floating-dot tb-dot-one" />
            <div className="tb-floating-dot tb-dot-two" />
            <div className="tb-floating-dot tb-dot-three" />

            <svg
                className="tb-bridge-illustration"
                viewBox="0 0 360 280"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M38 232 V150 A142 142 0 0 1 322 150 V232"
                    stroke="#c06c5d"
                    strokeWidth="35"
                    fill="none"
                />

                <path
                    d="M73 232 V150 A107 107 0 0 1 287 150 V232"
                    stroke="#e3b448"
                    strokeWidth="35"
                    fill="none"
                />

                <path
                    d="M108 232 V150 A72 72 0 0 1 252 150 V232"
                    stroke="#3d6b6b"
                    strokeWidth="35"
                    fill="none"
                />

                <path
                    d="M143 232 V150 A37 37 0 0 1 217 150 V232"
                    stroke="#b29470"
                    strokeWidth="35"
                    fill="none"
                />

                <rect
                    x="10"
                    y="232"
                    width="340"
                    height="20"
                    rx="10"
                    fill="#804121"
                />
            </svg>

            <div className="tb-alphabet-block tb-block-a">
                A
            </div>

            <div className="tb-alphabet-block tb-block-b">
                B
            </div>

            <div className="tb-alphabet-block tb-block-c">
                C
            </div>
        </div>
    );
}

// ==========================================
// FOUNDER ILLUSTRATION
// ==========================================

function FounderIllustration() {
    return (
        <div
            className="tb-about-visual"
            aria-hidden="true"
        >
            <div className="tb-about-circle" />

            <Heart
                className="tb-about-heart"
                size={135}
                fill="#c06c5d"
                strokeWidth={1.3}
            />

            <div className="tb-about-icon tb-about-icon-one">
                <Brain size={40} />
            </div>

            <div className="tb-about-icon tb-about-icon-two">
                <BookOpen size={40} />
            </div>

            <div className="tb-about-icon tb-about-icon-three">
                <Puzzle size={40} />
            </div>

            <div className="tb-about-icon tb-about-icon-four">
                <GraduationCap size={40} />
            </div>
        </div>
    );
}

// ==========================================
// PAGE 1 - HOME PAGE
// ==========================================

function Homepage() {
    return (
        <main className="tb-homepage">

            <PageSEO />

            {/* SECTION 1 - HERO */}

            <section className="tb-hero">

                <div className="tb-hero-circle tb-hero-circle-one" />
                <div className="tb-hero-circle tb-hero-circle-two" />

                <div className="tb-hero-container">

                    <div className="tb-hero-content">

                        <span className="tb-hero-label">
                            <Sparkles size={17} />
                            Tiny Bridges
                        </span>

                        <h1>
                            Every Child Learns Differently.

                            <span>
                                Every Child Deserves a Bridge.
                            </span>
                        </h1>

                        <p className="tb-hero-description">
                            At Tiny Bridges, we create interactive
                            educational tools that turn learning into
                            meaningful experiences through play,
                            creativity, and exploration.
                        </p>

                        <div className="tb-button-group">

                            <ActionButton>
                                Explore Our Educational Tools
                            </ActionButton>

                            <ActionButton
                                to="/about-us"
                                variant="secondary"
                            >
                                Our Story
                            </ActionButton>

                        </div>

                        <div className="tb-hero-message">

                            <div className="tb-small-heart">
                                <Heart size={20} />
                            </div>

                            <span>
                                Because every child deserves the
                                opportunity to discover, learn,
                                and grow in their own way.
                            </span>

                        </div>

                    </div>

                    <HeroIllustration />

                </div>

                <Link
                    to="/#introducing"
                    className="tb-scroll-indicator"
                    aria-label="Introducing Tiny Bridges"
                >
                    <ChevronDown size={25} />
                </Link>

            </section>

            {/* SECTION 2 - INTRODUCING TINY BRIDGES */}

            <Section
                id="introducing"
                eyebrow="Introducing Tiny Bridges"
                title="Building Bridges Between"
                highlight="Children and Learning."
                icon={Heart}
            >
                <Paragraphs
                    items={[
                        'Children have different interests, abilities, and ways of discovering the world. We believe learning should make room for these differences.',
                        'Tiny Bridges brings together purposeful activities and playful experiences to help children explore new concepts, practice skills, and enjoy the process of learning.'
                    ]}
                />
            </Section>

            {/* SECTION 3 - OUR EDUCATIONAL TOOLS */}

            <Section
                id="educational-tools"
                eyebrow="Our Educational Tools"
                title="Little Tools."
                highlight="Meaningful Learning Experiences."
                icon={BookOpen}
                beige
            >
                <Paragraphs
                    items={[
                        'From interactive activity kits to educational games, our tools encourage children to think, communicate, create, and explore.',
                        'Each resource is designed around specific educational objectives, with activities that make learning engaging and accessible.'
                    ]}
                />

                <div className="tb-section-symbols" aria-hidden="true">
                    <div><Puzzle size={42} /></div>
                    <div><BookOpen size={42} /></div>
                    <div><Lightbulb size={42} /></div>
                    <div><MessageCircle size={42} /></div>
                </div>

                <div className="tb-section-action">
                    <ActionButton>
                        Discover Our Tools
                    </ActionButton>
                </div>
            </Section>

            {/* SECTION 4 - WHY TINY BRIDGES */}

            <Section
                eyebrow="Why Tiny Bridges?"
                title="More Than Play."
                highlight="Learning with Purpose."
                icon={Sparkles}
            >
                <InformationCards items={whyTinyBridges} />

                <div className="tb-section-action">
                    <ActionButton
                        to="/our-educational-approach"
                        variant="secondary"
                    >
                        Discover Our Approach
                    </ActionButton>
                </div>
            </Section>

            {/* SECTION 5 - FINAL CTA */}

            <CallToAction
                title="Every Little Step Can Lead to a Big Discovery."
                description="Explore our educational tools and find new ways to make learning part of your child's everyday world."
            >
                <ActionButton variant="yellow">
                    Explore Our Tools
                </ActionButton>

                <Link
                    to="/contact-us"
                    className="tb-outline-light-button"
                >
                    Contact Us
                    <ArrowRight size={19} />
                </Link>
            </CallToAction>

        </main>
    );
}

// ==========================================
// PAGE 2 - ABOUT US
// ==========================================

export function AboutUs() {
    return (
        <main className="tb-inner-page">

            {/* SECTION 1 - INTRODUCTION */}

            <PageHero
                page="About Us"
                title="A Little Idea."
                highlight="A Meaningful Purpose."
                icon={Heart}
                paragraphs={[
                    'Tiny Bridges was born from a simple belief: every child deserves learning experiences that recognize their individuality.',
                    'We create interactive educational tools that bring together professional insight, creativity, and purposeful play, helping children explore and connect with learning in meaningful ways.'
                ]}
            />

            {/* SECTION 2 - OUR STORY */}

            <Section
                eyebrow="Our Story"
                title="The Idea Behind"
                highlight="Tiny Bridges."
                icon={Heart}
            >
                <Paragraphs
                    items={[
                        'Through years of working with children in clinical and educational settings, we recognized how differently children approach learning. Each child has their own strengths, interests, challenges, and ways of understanding the world.',
                        'This inspired the idea behind Tiny Bridges: creating educational tools that offer children different ways to explore, participate, and learn.',
                        'What began as a desire to make learning more engaging grew into a brand built around connection, inclusion, and meaningful learning experiences.'
                    ]}
                />
            </Section>

            {/* SECTION 3 - WHY THE NAME TINY BRIDGES */}

            <Section
                eyebrow="Why the Name Tiny Bridges?"
                title="Small Bridges."
                highlight="Big Possibilities."
                icon={Sparkles}
                beige
            >
                <div className="tb-about-container">

                    <HeroIllustration />

                    <div className="tb-about-content">

                        <p>
                            A bridge connects two places and
                            creates a path where one did not
                            exist before.
                        </p>

                        <p>
                            For us, Tiny Bridges represents
                            the connections we want to build:
                        </p>

                        <CheckList items={bridgeConnections} />

                        <p>
                            We believe that small steps and
                            meaningful experiences can open
                            the way to big discoveries.
                        </p>

                    </div>

                </div>
            </Section>

            {/* SECTION 4 - VISION & MISSION */}

            <Section
                title="Our Vision & Mission"
                icon={Target}
            >
                <InformationCards
                    items={visionAndMission}
                    className="tb-two-column-grid"
                />
            </Section>

            {/* SECTION 5 - OUR VALUES */}

            <Section
                title="Our Values"
                icon={Heart}
                beige
            >
                <InformationCards items={brandValues} />
            </Section>

            {/* SECTION 6 - THE FOUNDER */}

            <Section
                eyebrow="The Founder"
                title="Professional Insight"
                highlight="Behind Every Idea."
                icon={GraduationCap}
            >
                <div className="tb-about-container">

                    <FounderIllustration />

                    <div className="tb-about-content">

                        <p>
                            Tiny Bridges was founded by a
                            Speech-Language Pathologist with a
                            Master's degree in Speech-Language
                            Pathology and a Bachelor's degree
                            in Psychology.
                        </p>

                        <p>
                            With years of experience working
                            with children across clinical and
                            educational settings, the founder
                            brings an understanding of
                            communication, child development,
                            and diverse learning needs to the
                            creation of Tiny Bridges'
                            educational tools.
                        </p>

                        <p>
                            This professional background,
                            combined with a passion for
                            creativity and learning, shapes
                            the thinking behind the brand.
                        </p>

                    </div>
                </div>

                <div className="tb-expertise-grid tb-two-column-grid">

                    <article className="tb-expertise-card">
                        <GraduationCap size={36} />

                        <strong>Master's Degree</strong>

                        <span>
                            Speech-Language Pathology
                        </span>
                    </article>

                    <article className="tb-expertise-card">
                        <Brain size={36} />

                        <strong>Bachelor's Degree</strong>

                        <span>Psychology</span>
                    </article>

                </div>
            </Section>

        </main>
    );
}

// ==========================================
// PRODUCT CARD
// ==========================================

function ProductCard({ product }) {
    return (
        <article className="tb-product-card">

            {product.image && (
                <Link
                    to={`/educational-tools/${product.id}`}
                    className="tb-product-image"
                >
                    <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                    />
                </Link>
            )}

            <div className="tb-product-card-content">

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <div className="tb-product-meta">

                    <div>
                        <Users size={19} />

                        <span>
                            <strong>Recommended Age</strong>
                            {product.recommendedAge}
                        </span>
                    </div>

                    <div>
                        <Target size={19} />

                        <span>
                            <strong>Main Educational Focus</strong>
                            {product.educationalFocus}
                        </span>
                    </div>

                </div>

                <ActionButton
                    to={`/educational-tools/${product.id}`}
                    variant="secondary"
                >
                    Discover More
                </ActionButton>

            </div>
        </article>
    );
}

// ==========================================
// PAGE 3 - EDUCATIONAL TOOLS
// ==========================================

export function EducationalTools() {
    return (
        <main className="tb-inner-page">

            {/* SECTION 1 - INTRODUCTION */}

            <PageHero
                page="Educational Tools"
                title="Discover Our"
                highlight="Educational Tools."
                icon={BookOpen}
                paragraphs={[
                    'Explore interactive kits, games, and activities designed to bring learning to life through play, creativity, and hands-on experiences.',
                    'Each tool offers a unique learning experience, built around meaningful themes and specific educational objectives.'
                ]}
            />

            {/* SECTION 2 - OUR COLLECTION */}

            <Section
                eyebrow="Our Collection"
                title="Explore. Play."
                highlight="Learn."
                icon={Puzzle}
            >
                <Paragraphs
                    items={[
                        "Discover our collection of educational tools and find an experience that matches your child's interests and learning journey."
                    ]}
                />

                {products.length > 0 ? (
                    <div className="tb-product-grid">
                        {products.map(product => (
                            <ProductCard
                                key={product.id}
                                product={product}
                            />
                        ))}
                    </div>
                ) : (
                    <div
                        className="tb-empty-collection"
                        aria-hidden="true"
                    >
                        <div className="tb-section-symbols">
                            <div><BookOpen size={42} /></div>
                            <div><Puzzle size={42} /></div>
                            <div><Sparkles size={42} /></div>
                        </div>
                    </div>
                )}
            </Section>

            {/* SECTION 4 - FINAL CTA */}

            <CallToAction
                title="Have a Question About Our Tools?"
                description="We're here to help you discover more about our products and their activities."
            >
                <WhatsAppButton>
                    Contact Us on WhatsApp
                </WhatsAppButton>
            </CallToAction>

        </main>
    );
}

// ==========================================
// INDIVIDUAL PRODUCT DETAILS PAGE
// ==========================================

export function ProductDetails() {
    const { productId } = useParams();

    const product = products.find(
        item => String(item.id) === productId
    );

    if (!product) {
        return (
            <Navigate
                to="/educational-tools"
                replace
            />
        );
    }

    return (
        <main className="tb-inner-page">

            <PageSEO
                title={`${product.name} | Tiny Bridges`}
                description={product.description}
            />

            {/* PRODUCT OVERVIEW */}

            <section className="tb-section">

                <div className="tb-content-container">

                    <Link
                        to="/educational-tools"
                        className="tb-text-link tb-back-link"
                    >
                        ← Educational Tools
                    </Link>

                    <div className="tb-product-detail-grid">

                        {product.image && (
                            <div className="tb-product-detail-image">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                />
                            </div>
                        )}

                        <div className="tb-about-content">

                            <h1 className="tb-product-title">
                                {product.name}
                            </h1>

                            <h2 className="tb-product-subtitle">
                                Product Overview
                            </h2>

                            <p>
                                {product.overview ||
                                    product.description}
                            </p>

                            <div className="tb-product-meta">

                                <div>
                                    <Users size={22} />

                                    <span>
                                        <strong>
                                            Recommended Age
                                        </strong>

                                        {product.recommendedAge}
                                    </span>
                                </div>

                                <div>
                                    <Target size={22} />

                                    <span>
                                        <strong>
                                            Main Educational Focus
                                        </strong>

                                        {product.educationalFocus}
                                    </span>
                                </div>

                            </div>

                            <WhatsAppButton>
                                Inquire or Order via WhatsApp
                            </WhatsAppButton>

                        </div>
                    </div>
                </div>
            </section>

            {/* WHAT'S INSIDE */}

            <Section
                title="What's Inside?"
                icon={Puzzle}
                beige
            >
                {product.contentsImages?.length > 0 && (
                    <div className="tb-product-gallery">
                        {product.contentsImages.map(
                            (image, index) => (
                                <img
                                    key={index}
                                    src={image}
                                    alt={`${product.name} - ${index + 1}`}
                                    loading="lazy"
                                />
                            )
                        )}
                    </div>
                )}

                <CheckList
                    items={product.contents || []}
                />
            </Section>

            {/* LEARNING OBJECTIVES */}

            <Section
                title="Learning Objectives"
                icon={Target}
            >
                <CheckList
                    items={product.learningObjectives || []}
                />
            </Section>

            {/* HOW TO USE IT */}

            <Section
                title="How to Use It"
                icon={Hand}
                beige
            >
                <Paragraphs
                    items={[product.howToUse]}
                />
            </Section>

            {/* ORDERING INFORMATION */}

            <Section
                title="Ordering Information"
                icon={MessageCircle}
            >
                <div className="tb-order-information">

                    <div>
                        <strong>Price</strong>
                        <p>{product.price}</p>
                    </div>

                    <div>
                        <strong>Availability</strong>
                        <p>{product.availability}</p>
                    </div>

                    <div>
                        <strong>Delivery</strong>
                        <p>{product.delivery}</p>
                    </div>

                </div>

                <div className="tb-section-action">
                    <WhatsAppButton>
                        Inquire or Order via WhatsApp
                    </WhatsAppButton>
                </div>
            </Section>

        </main>
    );
}

// ==========================================
// PAGE 4 - OUR EDUCATIONAL APPROACH
// ==========================================

export function EducationalApproach() {
    return (
        <main className="tb-inner-page">

            {/* SECTION 1 - INTRODUCTION */}

            <PageHero
                page="Our Educational Approach"
                title="Learning Is a Journey,"
                highlight="Not a Race."
                icon={Compass}
                paragraphs={[
                    'Children learn through different experiences, interactions, and opportunities to explore.',
                    'At Tiny Bridges, we bring together play and purposeful activities to create engaging learning experiences that encourage children to think, communicate, experiment, and discover.'
                ]}
            />

            {/* SECTION 2 - EDUCATIONAL PRINCIPLES */}

            <Section
                eyebrow="Our Educational Principles"
                title="Learning with Purpose."
                icon={Lightbulb}
            >
                <InformationCards
                    items={educationalPrinciples}
                    className="tb-two-column-grid"
                />
            </Section>

            {/* SECTION 3 - SKILLS WE AIM TO SUPPORT */}

            <Section
                eyebrow="Skills We Aim to Support"
                title="Different Skills."
                highlight="Meaningful Experiences."
                icon={Brain}
                beige
            >
                <Paragraphs
                    items={[
                        'Depending on the tool and its specific objectives, our activities offer opportunities to practice:'
                    ]}
                />

                <IllustratedCards items={skills} />

                <p className="tb-section-closing">
                    Each product has its own learning objectives
                    and may address one or several of these areas.
                </p>
            </Section>

            {/* SECTION 4 - LEARNING TOGETHER */}

            <Section
                id="for-parents"
                eyebrow="Learning Together"
                title="Parents Are Part of"
                highlight="the Learning Journey."
                icon={Users}
            >
                <Paragraphs
                    items={[
                        'We believe that parents play an important role in creating meaningful learning experiences at home.',
                        "That's why every Tiny Bridges kit includes a Parent Guidance Booklet, designed to help parents make the most of the materials and support their children throughout the activities."
                    ]}
                />

                <div className="tb-guidance-panel">

                    <div className="tb-guidance-visual">
                        <div className="tb-guidance-circle" />

                        <BookOpen
                            size={110}
                            strokeWidth={1.4}
                        />

                        <Heart
                            className="tb-guidance-heart"
                            size={35}
                            fill="#c06c5d"
                        />

                        <Sparkles
                            className="tb-guidance-sparkle"
                            size={34}
                        />
                    </div>

                    <div className="tb-guidance-content">

                        <h3>Parent Guidance Booklet</h3>

                        <p>The booklet provides:</p>

                        <CheckList items={parentGuidance} />

                    </div>
                </div>

                <p className="tb-section-closing">
                    You don't need to be a specialist. Our
                    guidance helps you feel more confident
                    in supporting your child while making
                    learning an enjoyable shared experience.
                </p>
            </Section>

            {/* SECTION 5 - FOR PROFESSIONALS */}

            <Section
                id="for-professionals"
                eyebrow="For Professionals"
                title="A Resource for Educational"
                highlight="and Professional Settings."
                icon={GraduationCap}
                beige
            >
                <Paragraphs
                    items={[
                        'Our educational tools may also be used by speech-language therapists, special educators, and other professionals as complementary resources, depending on their objectives and the individual needs of the children they support.'
                    ]}
                />

                <div className="tb-professional-note">
                    <Heart size={27} />

                    <p>
                        They are designed to complement
                        educational and learning experiences,
                        not replace individualized assessment
                        or professional intervention.
                    </p>
                </div>
            </Section>

            {/* FINAL CTA */}

            <CallToAction
                title="Discover Learning Through a Different Perspective."
                description="Explore our educational tools and find new ways to encourage curiosity, interaction, and meaningful learning."
            >
                <ActionButton variant="yellow">
                    Explore Our Educational Tools
                </ActionButton>
            </CallToAction>

        </main>
    );
}

// ==========================================
// PAGE 5 - CONTACT US
// ==========================================

export function ContactUs() {
    return (
        <main className="tb-inner-page">

            {/* SECTION 1 - INTRODUCTION */}

            <PageHero
                page="Contact Us"
                title="Let's Build a"
                highlight="Bridge Together."
                icon={MessageCircle}
                paragraphs={[
                    "Have a question about our educational tools, need more information, or wish to place an order? We'd be happy to hear from you.",
                    "Whether you're a parent exploring new learning experiences for your child or a professional interested in our tools, feel free to get in touch."
                ]}
            />

            {/* SECTION 2 - GET IN TOUCH */}

            <Section
                eyebrow="Get in Touch"
                title="We'd Love to"
                highlight="Hear from You."
                icon={Heart}
            >
                <div className="tb-contact-grid">

                    {/* WHATSAPP */}

                    <article className="tb-contact-card">

                        <div className="tb-contact-icon">
                            <FaWhatsapp size={38} />
                        </div>

                        <h3>
                            WhatsApp – Product Inquiries & Orders
                        </h3>

                        <p>
                            For questions about our products,
                            availability, pricing, or orders,
                            contact us directly on WhatsApp.
                        </p>

                        <div className="tb-contact-actions">
                            <WhatsAppButton>
                                Chat with Us on WhatsApp
                            </WhatsAppButton>
                        </div>

                    </article>

                    {/* EMAIL */}

                    <article className="tb-contact-card">

                        <div className="tb-contact-icon">
                            <Mail size={38} />
                        </div>

                        <h3>
                            Email – General Inquiries & Collaborations
                        </h3>

                        <p>
                            For general questions, professional
                            inquiries, or collaboration
                            opportunities, you can reach us
                            by email.
                        </p>

                        <div className="tb-contact-actions">
                            <ExternalButton
                                href={
                                    CONTACT.email
                                        ? `mailto:${CONTACT.email}`
                                        : ''
                                }
                                icon={Mail}
                            >
                                Send Us an Email
                            </ExternalButton>
                        </div>

                    </article>

                    {/* SOCIAL MEDIA */}

                    <article className="tb-contact-card">

                        <div className="tb-contact-icon">
                            <FaInstagram size={36} />
                        </div>

                        <h3>
                            Social Media – Stay Connected
                        </h3>

                        <p>
                            Follow Tiny Bridges on Instagram
                            and Facebook for updates, new
                            products, activities, and ideas.
                        </p>

                        <div className="tb-contact-actions">

                            <ExternalButton
                                href={CONTACT.instagram}
                                icon={FaInstagram}
                            >
                                Instagram
                            </ExternalButton>

                            <ExternalButton
                                href={CONTACT.facebook}
                                icon={FaFacebookF}
                            >
                                Facebook
                            </ExternalButton>

                        </div>

                    </article>

                </div>
            </Section>

            {/* SECTION 3 - HOW TO ORDER */}

            <Section
                eyebrow="How to Order"
                title="Getting Your Tiny Bridges Kit"
                highlight="Is Simple."
                icon={BookOpen}
                beige
            >
                <div className="tb-learning-grid tb-ordering-grid">

                    {orderingSteps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <article
                                key={step.title}
                                className="tb-learning-card"
                            >
                                <span className="tb-learning-number">
                                    {String(index + 1).padStart(2, '0')}
                                </span>

                                <div className="tb-learning-icon">
                                    <Icon size={32} />
                                </div>

                                <h3>{step.title}</h3>

                                <p>{step.description}</p>

                            </article>
                        );
                    })}

                </div>
            </Section>

            {/* FINAL CTA */}

            <CallToAction
                title="Every Little Connection Matters."
                description="We look forward to being part of your child's learning journey."
            >
                <ActionButton variant="yellow">
                    Explore Our Educational Tools
                </ActionButton>
            </CallToAction>

        </main>
    );
}

// ==========================================
// FOOTER SOCIAL LINK
// ==========================================

function SocialLink({
    icon: Icon,
    label,
    href
}) {
    if (!href) {
        return (
            <span
                className="tb-social-disabled"
                aria-label={`${label} unavailable`}
            >
                <Icon size={21} />
            </span>
        );
    }

    const isEmail = href.startsWith('mailto:');

    return (
        <a
            href={href}
            target={isEmail ? undefined : '_blank'}
            rel={isEmail ? undefined : 'noopener noreferrer'}
            aria-label={label}
        >
            <Icon size={21} />
        </a>
    );
}

// ==========================================
// SHARED FOOTER
// ==========================================

export function Footer() {
    const phoneNumber =
        CONTACT.whatsapp.replace(/\D/g, '');

    const validPhoneNumber =
        /^[1-9]\d{6,14}$/.test(phoneNumber);

    return (
        <footer className="tb-footer">

            <div className="tb-footer-grid tb-footer-grid-new">

                {/* BRAND */}

                <div className="tb-footer-brand">

                    <BrandLogo />

                    <p>
                        At Tiny Bridges, we create interactive
                        educational tools that turn learning
                        into meaningful experiences through
                        play, creativity, and exploration.
                    </p>

                    <p className="tb-footer-statement">
                        Every Child Learns Differently.
                        Every Child Deserves a Bridge.
                    </p>

                    <div className="tb-footer-socials">

                        <SocialLink
                            icon={FaInstagram}
                            label="Instagram"
                            href={CONTACT.instagram}
                        />

                        <SocialLink
                            icon={FaFacebookF}
                            label="Facebook"
                            href={CONTACT.facebook}
                        />

                        <SocialLink
                            icon={FaWhatsapp}
                            label="WhatsApp"
                            href={
                                validPhoneNumber
                                    ? `https://wa.me/${phoneNumber}`
                                    : ''
                            }
                        />

                        <SocialLink
                            icon={Mail}
                            label="Email"
                            href={
                                CONTACT.email
                                    ? `mailto:${CONTACT.email}`
                                    : ''
                            }
                        />

                    </div>
                </div>

                {/* WEBSITE PAGES */}

                <div className="tb-footer-links">

                    <h3>Tiny Bridges</h3>

                    {navigationLinks.map(link => (
                        <Link
                            key={link.href}
                            to={link.href}
                        >
                            {link.label}
                        </Link>
                    ))}

                </div>

                {/* CONTACT */}

                <div className="tb-footer-contact">

                    <h3>Contact Us</h3>

                    <p>
                        Have a question about our educational
                        tools, need more information, or wish
                        to place an order? We'd be happy to
                        hear from you.
                    </p>

                    <WhatsAppButton>
                        Chat with Us on WhatsApp
                    </WhatsAppButton>

                    {CONTACT.email && (
                        <a
                            href={`mailto:${CONTACT.email}`}
                            className="tb-footer-email"
                        >
                            <Mail size={18} />
                            {CONTACT.email}
                        </a>
                    )}

                </div>
            </div>

            <div className="tb-footer-bottom">

                <span>
                    © {new Date().getFullYear()} Tiny Bridges.
                </span>

                <span className="tb-footer-love">
                    <Heart size={15} />
                    Every Little Connection Matters.
                </span>

            </div>
        </footer>
    );
}

export default Homepage;
