document.addEventListener('DOMContentLoaded', function () {
    document.body.classList.add('_loaded');

    setTimeout(function () {
        document.body.classList.add('_header-visible');
    }, 200);

    const header = document.querySelector('.header');
    const burger = document.querySelector('.header-burger');
    const headerLinks = document.querySelectorAll('.header nav a');
    const headerShowOffset = 200;
    const headerHideOffset = headerShowOffset - 50;

    const closeMenu = function () {
        if (!header || !burger) {
            return;
        }

        header.classList.remove('_menu-open');
        document.body.classList.remove('_menu-open');
        burger.setAttribute('aria-expanded', 'false');
        burger.setAttribute('aria-label', 'Open menu');
    };

    if (header && burger) {
        burger.addEventListener('click', function () {
            const isOpen = header.classList.toggle('_menu-open');

            document.body.classList.toggle('_menu-open', isOpen);
            burger.setAttribute('aria-expanded', isOpen);
            burger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
        });

        headerLinks.forEach(function (link) {
            link.addEventListener('click', closeMenu);
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth > 1023) {
                closeMenu();
            }
        });
    }

    const setHeaderClass = function () {
        if (!header) {
            return;
        }

        if (window.scrollY >= headerShowOffset) {
            header.classList.add('_wt');
        }

        if (window.scrollY <= headerHideOffset) {
            header.classList.remove('_wt');
        }
    };

    setHeaderClass();
    window.addEventListener('scroll', setHeaderClass, { passive: true });

    const showOnScroll = function (elements, options) {
        const items = typeof elements === 'string'
            ? document.querySelectorAll(elements)
            : elements;

        if (!items || !items.length) {
            return;
        }

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(function (entries, currentObserver) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) {
                        return;
                    }

                    entry.target.classList.add('_visible');
                    currentObserver.unobserve(entry.target);
                });
            }, options || {
                threshold: 0.2,
                rootMargin: '0px 0px -8% 0px'
            });

            items.forEach(function (item) {
                observer.observe(item);
            });
        } else {
            items.forEach(function (item) {
                item.classList.add('_visible');
            });
        }
    };

    const about = document.querySelector('.about');

    if (about) {
        if ('IntersectionObserver' in window) {
            const aboutObserver = new IntersectionObserver(function (entries, observer) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) {
                        return;
                    }

                    about.classList.add('_visible');
                    observer.unobserve(entry.target);
                });
            }, {
                threshold: 0.25
            });

            aboutObserver.observe(about);
        } else {
            about.classList.add('_visible');
        }
    }

    const services = document.querySelector('.services');
    const serviceItems = document.querySelectorAll('.services-item');

    if (services) {
        if ('IntersectionObserver' in window) {
            const servicesObserver = new IntersectionObserver(function (entries, observer) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) {
                        return;
                    }

                    services.classList.add('_visible');
                    observer.unobserve(entry.target);
                });
            }, {
                threshold: 0.2
            });

            servicesObserver.observe(services);
        } else {
            services.classList.add('_visible');
        }
    }

    if (serviceItems.length) {
        if ('IntersectionObserver' in window) {
            const serviceItemObserver = new IntersectionObserver(function (entries, observer) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) {
                        return;
                    }

                    entry.target.classList.add('_visible');
                    observer.unobserve(entry.target);
                });
            }, {
                threshold: 0.2,
                rootMargin: '0px 0px -8% 0px'
            });

            serviceItems.forEach(function (item) {
                serviceItemObserver.observe(item);
            });
        } else {
            serviceItems.forEach(function (item) {
                item.classList.add('_visible');
            });
        }

        serviceItems.forEach(function (item) {
            item.addEventListener('click', function () {
                if (window.innerWidth > 1023) {
                    return;
                }

                const isActive = item.classList.contains('_active');

                serviceItems.forEach(function (serviceItem) {
                    serviceItem.classList.remove('_active');
                });

                if (!isActive) {
                    item.classList.add('_active');
                }
            });
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth > 1023) {
                serviceItems.forEach(function (item) {
                    item.classList.remove('_active');
                });
            }
        });
    }

    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (portfolioItems.length) {
        const clearPortfolioActive = function () {
            portfolioItems.forEach(function (item) {
                item.classList.remove('_active');
            });
        };

        if ('IntersectionObserver' in window) {
            const portfolioActiveObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (window.innerWidth > 1023 || !entry.isIntersecting) {
                        return;
                    }

                    clearPortfolioActive();
                    entry.target.classList.add('_active');
                });
            }, {
                threshold: 0.55
            });

            portfolioItems.forEach(function (item) {
                portfolioActiveObserver.observe(item);
            });
        }

        window.addEventListener('resize', function () {
            if (window.innerWidth > 1023) {
                clearPortfolioActive();
            }
        });
    }

    showOnScroll('.portfolio .title, .portfolio .gr_text, .portfolio-item');
    showOnScroll('.team .title, .team .gr_text, .team-item');
    showOnScroll('.faq .title, .faq .gr_text, .faq-item');
    showOnScroll('.footer-cont, .footer-add-item, .footer-bot');

    const faqItems = document.querySelectorAll('.faq-item');

    if (!faqItems.length) {
        return;
    }

    const getItemHeight = function (item) {
        const top = item.querySelector('.faq-item-top');
        const text = item.querySelector('.faq-item-text');

        if (!top || !text) {
            return 0;
        }

        return item.classList.contains('active')
            ? top.scrollHeight + text.scrollHeight
            : top.scrollHeight;
    };

    const setItemHeight = function (item) {
        const height = getItemHeight(item);

        if (height) {
            item.style.height = height + 'px';
        }
    };

    const setAllHeights = function () {
        faqItems.forEach(setItemHeight);
    };

    faqItems.forEach(function (item) {
        const top = item.querySelector('.faq-item-top');

        item.setAttribute('role', 'button');
        item.setAttribute('tabindex', '0');
        item.setAttribute('aria-expanded', 'false');
        setItemHeight(item);

        item.addEventListener('click', function () {
            const isActive = item.classList.contains('active');

            faqItems.forEach(function (faqItem) {
                faqItem.classList.remove('active');
                faqItem.setAttribute('aria-expanded', 'false');
                setItemHeight(faqItem);
            });

            if (!isActive) {
                item.classList.add('active');
                item.setAttribute('aria-expanded', 'true');
                setItemHeight(item);
            }
        });

        item.addEventListener('keydown', function (event) {
            if (event.key !== 'Enter' && event.key !== ' ') {
                return;
            }

            event.preventDefault();
            item.click();
        });

        if (top) {
            top.addEventListener('click', function (event) {
                event.stopPropagation();
                item.click();
            });
        }
    });

    let resizeFrame = null;

    window.addEventListener('resize', function () {
        if (resizeFrame) {
            cancelAnimationFrame(resizeFrame);
        }

        resizeFrame = requestAnimationFrame(setAllHeights);
    });

    window.addEventListener('load', setAllHeights);

    if (document.fonts) {
        document.fonts.ready.then(setAllHeights);
    }
});
