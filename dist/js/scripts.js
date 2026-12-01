/*!
* Start Bootstrap - Agency v7.0.12 (https://startbootstrap.com/theme/agency)
* Copyright 2013-2026 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-agency/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {
    const productReturnStorageKey = 'product-page-return-context';
    const productRestoreParam = 'restore-product-scroll';
    const languageToggle = document.getElementById('languageToggle');

    const pageUrlWithLanguage = function (path, language) {
        const url = new URL(path, window.location.href);
        if (language === 'en') {
            url.searchParams.set('lang', 'en');
        } else {
            url.searchParams.delete('lang');
        }
        return `${url.pathname}${url.search}${url.hash}`;
    };

    const updateInternalPageLinks = function (language) {
        document.querySelectorAll('a[href]').forEach((link) => {
            const href = link.getAttribute('href');
            if (!href || href.startsWith('#') || link.hasAttribute('download')) return;

            const url = new URL(href, window.location.href);
            if (url.origin !== window.location.origin || !/\.html$/i.test(url.pathname)) return;

            link.setAttribute('href', pageUrlWithLanguage(href, language));
        });
    };

    const applyLanguage = function (language, updateUrl = false) {
        const normalizedLanguage = language === 'zh' ? 'zh' : 'en';
        document.documentElement.lang = normalizedLanguage === 'zh' ? 'zh-CN' : 'en';

        document.querySelectorAll('[data-i18n]').forEach((element) => {
            const translation = normalizedLanguage === 'zh' ? element.dataset.zh : element.dataset.en;
            if (translation) {
                element.textContent = translation;
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
            const translation = normalizedLanguage === 'zh' ? element.dataset.placeholderZh : element.dataset.placeholderEn;
            if (translation) {
                element.setAttribute('placeholder', translation);
            }
        });

        if (languageToggle) {
            languageToggle.textContent = normalizedLanguage === 'zh' ? languageToggle.dataset.labelZh : languageToggle.dataset.labelEn;
        }

        if (document.body.dataset.titleEn && document.body.dataset.titleZh) {
            document.title = normalizedLanguage === 'zh' ? document.body.dataset.titleZh : document.body.dataset.titleEn;
        }

        updateInternalPageLinks(normalizedLanguage);
        if (updateUrl) {
            window.history.replaceState(window.history.state, '', pageUrlWithLanguage(window.location.href, normalizedLanguage));
        }
        document.documentElement.classList.remove('language-pending');
    };

    // Navbar shrink function
    var navbarShrink = function () {
        const navbarCollapsible = document.body.querySelector('#mainNav');
        if (!navbarCollapsible) {
            return;
        }
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink')
        } else {
            navbarCollapsible.classList.add('navbar-shrink')
        }

    };

    // Shrink the navbar 
    navbarShrink();

    // Shrink the navbar when page is scrolled
    document.addEventListener('scroll', navbarShrink);

    //  Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -40%',
        });
    };

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    const requestedLanguage = new URLSearchParams(window.location.search).get('lang');
    applyLanguage(requestedLanguage === 'en' ? 'en' : 'zh');

    if (languageToggle) {
        languageToggle.addEventListener('click', () => {
            const nextLanguage = document.documentElement.lang === 'zh-CN' ? 'en' : 'zh';
            applyLanguage(nextLanguage, true);
        });
    }

    let setProductDirectoryActive = null;

    const productDirectoryLinks = document.querySelectorAll('[data-product-directory-link]');
    const productSections = document.querySelectorAll('[data-product-section]');

    if (productDirectoryLinks.length && productSections.length) {
        const productSectionMap = new Map(
            Array.from(productDirectoryLinks).map((link) => [link.dataset.productDirectoryLink, link])
        );
        const productSectionsArray = Array.from(productSections);

        let isClickScroll = false;
        let clickScrollTimer = null;
        let clickScrollEndHandler = null;

        const releaseClickScroll = function () {
            isClickScroll = false;
            clearTimeout(clickScrollTimer);
            if (clickScrollEndHandler) {
                document.removeEventListener('scroll', clickScrollEndHandler);
                clickScrollEndHandler = null;
            }
        };

        setProductDirectoryActive = function (key) {
            productDirectoryLinks.forEach((link) => {
                link.classList.toggle('is-active', link.dataset.productDirectoryLink === key);
            });
        };

        const updateProductDirectoryByScroll = function () {
            if (isClickScroll) return;
            const activationOffset = 200;
            let activeSection = productSectionsArray[0];

            productSectionsArray.forEach((section) => {
                const sectionTop = section.getBoundingClientRect().top;

                if (sectionTop <= activationOffset) {
                    activeSection = section;
                }
            });

            if (activeSection) {
                setProductDirectoryActive(activeSection.dataset.productSection);
            }
        };

        const sectionObserver = new IntersectionObserver(
            (entries) => {
                if (isClickScroll) return;
                const visibleEntries = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

                if (visibleEntries.length) {
                    setProductDirectoryActive(visibleEntries[0].target.dataset.productSection);
                }
            },
            {
                rootMargin: '-18% 0px -60% 0px',
                threshold: [0.15, 0.35, 0.6],
            }
        );

        productSections.forEach((section) => {
            sectionObserver.observe(section);
        });

        document.addEventListener('scroll', updateProductDirectoryByScroll, { passive: true });

        productDirectoryLinks.forEach((link) => {
            link.addEventListener('click', () => {
                setProductDirectoryActive(link.dataset.productDirectoryLink);

                releaseClickScroll();
                isClickScroll = true;

                clickScrollEndHandler = function () {
                    clearTimeout(clickScrollTimer);
                    clickScrollTimer = setTimeout(releaseClickScroll, 200);
                };
                document.addEventListener('scroll', clickScrollEndHandler, { passive: true });

                // Safety: release immediately if the section was already in view
                clickScrollTimer = setTimeout(releaseClickScroll, 300);
            });
        });

        const initialHash = window.location.hash.replace('#', '');

        if (productSectionMap.has(initialHash)) {
            setProductDirectoryActive(initialHash);
        } else {
            setProductDirectoryActive(productSections[0].dataset.productSection);
        }

        updateProductDirectoryByScroll();
    }

    const productCardsForReturn = document.querySelectorAll('.product-directory-content .product-card');

    if (document.body.dataset.page === 'products' && productCardsForReturn.length) {
        const captureProductReturnContext = function () {
            const activeDirectoryLink = document.querySelector('[data-product-directory-link].is-active');
            const activeKey = activeDirectoryLink ? activeDirectoryLink.dataset.productDirectoryLink : '';
            const returnContext = {
                path: 'products.html',
                activeKey,
                scrollY: window.scrollY,
            };

            sessionStorage.setItem(productReturnStorageKey, JSON.stringify(returnContext));
        };

        productCardsForReturn.forEach((card) => {
            card.addEventListener('click', captureProductReturnContext);
        });

        const restoreRequested = new URLSearchParams(window.location.search).get(productRestoreParam);
        const savedReturnContext = sessionStorage.getItem(productReturnStorageKey);

        if (restoreRequested && savedReturnContext) {
            try {
                const returnContext = JSON.parse(savedReturnContext);
                const restoreUrl = returnContext.activeKey ? `${returnContext.path}#${returnContext.activeKey}` : returnContext.path;

                window.requestAnimationFrame(() => {
                    window.scrollTo({ top: Number(returnContext.scrollY) || 0, behavior: 'auto' });

                    if (returnContext.activeKey && setProductDirectoryActive) {
                        setProductDirectoryActive(returnContext.activeKey);
                    }

                    window.history.replaceState({}, '', pageUrlWithLanguage(restoreUrl, document.documentElement.lang === 'en' ? 'en' : 'zh'));
                    sessionStorage.removeItem(productReturnStorageKey);
                });
            } catch (error) {
                sessionStorage.removeItem(productReturnStorageKey);
            }
        }
    }

    const productBackLink = document.querySelector('[data-product-back-link]');

    if (productBackLink) {
        productBackLink.addEventListener('click', (clickEvent) => {
            const savedReturnContext = sessionStorage.getItem(productReturnStorageKey);

            if (!savedReturnContext) {
                return;
            }

            clickEvent.preventDefault();

            try {
                const returnContext = JSON.parse(savedReturnContext);
                const hash = returnContext.activeKey ? `#${returnContext.activeKey}` : '';
                window.location.href = pageUrlWithLanguage(`${returnContext.path}?${productRestoreParam}=1${hash}`, document.documentElement.lang === 'en' ? 'en' : 'zh');
            } catch (error) {
                sessionStorage.removeItem(productReturnStorageKey);
                window.location.href = productBackLink.getAttribute('href') || 'products.html';
            }
        });
    }

    const productGalleries = document.querySelectorAll('[data-product-gallery]');

    productGalleries.forEach((gallery) => {
        const slides = Array.from(gallery.querySelectorAll('[data-product-gallery-slide]'));
        const track = gallery.querySelector('[data-product-gallery-track]');
        const prevButton = gallery.querySelector('[data-product-gallery-prev]');
        const nextButton = gallery.querySelector('[data-product-gallery-next]');
        const indicators = Array.from(gallery.querySelectorAll('[data-product-gallery-indicator]'));
        const intervalMs = Number(gallery.dataset.galleryInterval) || 2200;
        const manualOnly = gallery.dataset.galleryManualOnly === 'true';

        if (slides.length <= 1 || !track) {
            return;
        }

        let activeIndex = slides.findIndex((slide) => slide.classList.contains('is-active'));
        let autoAdvanceTimer = null;

        if (activeIndex < 0) {
            activeIndex = 0;
            slides[0].classList.add('is-active');
        }

        const setActiveSlide = function (nextIndex) {
            activeIndex = (nextIndex + slides.length) % slides.length;
            track.style.transform = `translateX(-${activeIndex * 100}%)`;

            slides.forEach((slide, slideIndex) => {
                slide.classList.toggle('is-active', slideIndex === activeIndex);
            });

            indicators.forEach((indicator, indicatorIndex) => {
                indicator.classList.toggle('is-active', indicatorIndex === activeIndex);
            });
        };

        track.style.transform = `translateX(-${activeIndex * 100}%)`;

        const startAutoAdvance = function () {
            clearInterval(autoAdvanceTimer);
            if (manualOnly) return;
            autoAdvanceTimer = window.setInterval(() => {
                setActiveSlide(activeIndex + 1);
            }, intervalMs);
        };

        const handleManualChange = function (nextIndex) {
            setActiveSlide(nextIndex);
            startAutoAdvance();
        };

        if (prevButton) {
            prevButton.addEventListener('click', () => {
                handleManualChange(activeIndex - 1);
            });
        }

        if (nextButton) {
            nextButton.addEventListener('click', () => {
                handleManualChange(activeIndex + 1);
            });
        }

        indicators.forEach((indicator) => {
            indicator.addEventListener('click', () => {
                handleManualChange(Number(indicator.dataset.galleryIndex));
            });
        });

        gallery.addEventListener('mouseenter', () => {
            clearInterval(autoAdvanceTimer);
        });

        gallery.addEventListener('mouseleave', () => {
            startAutoAdvance();
        });

        startAutoAdvance();
    });

    const productPdfModal = document.querySelector('[data-product-pdf-modal]');
    const productPdfTrigger = document.querySelector('[data-product-pdf-trigger]');

    if (productPdfModal && productPdfTrigger) {
        const productPdfFrame = productPdfModal.querySelector('.product-pdf-modal-frame');
        const productPdfCloseTargets = productPdfModal.querySelectorAll('[data-product-pdf-close]');
        const previewPdfSrc = productPdfTrigger.dataset.productPdfSrc;

        const closeProductPdfModal = function () {
            productPdfModal.hidden = true;
            productPdfModal.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('product-pdf-modal-open');
        };

        const openProductPdfModal = function () {
            if (productPdfFrame && previewPdfSrc) {
                productPdfFrame.setAttribute('src', previewPdfSrc);
            }

            productPdfModal.hidden = false;
            productPdfModal.setAttribute('aria-hidden', 'false');
            document.body.classList.add('product-pdf-modal-open');
        };

        productPdfTrigger.addEventListener('click', openProductPdfModal);

        productPdfCloseTargets.forEach((closeTarget) => {
            closeTarget.addEventListener('click', closeProductPdfModal);
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && !productPdfModal.hidden) {
                closeProductPdfModal();
            }
        });
    }

    const productFilterButtons = document.querySelectorAll('[data-product-filter]');
    const productCards = document.querySelectorAll('[data-product-category]');

    if (productFilterButtons.length && productCards.length) {
        const validFilters = new Set(Array.from(productFilterButtons).map((button) => button.dataset.productFilter));

        const setProductFilter = function (filter) {
            productFilterButtons.forEach((button) => {
                button.classList.toggle('active', button.dataset.productFilter === filter);
            });

            productCards.forEach((card) => {
                const matches = filter === 'all' || card.dataset.productCategory === filter;
                card.hidden = !matches;
            });
        };

        const queryFilter = new URLSearchParams(window.location.search).get('filter');
        const initialFilter = validFilters.has(queryFilter) ? queryFilter : 'all';
        setProductFilter(initialFilter);

        productFilterButtons.forEach((button) => {
            button.addEventListener('click', () => {
                setProductFilter(button.dataset.productFilter);
            });
        });
    }

    if (document.body.dataset.page === 'products') {
        const legacyProductTargets = {
            'o-rings': 'sealing-rings',
            'x-rings': 'sealing-rings',
            'v-rings': 'oil-seals',
            'y-rings': 'hydraulic-seals',
            'flat-washers': 'industrial-parts',
            'rubber-products': 'industrial-parts',
        };
        const queryFilter = new URLSearchParams(window.location.search).get('filter');
        const targetId = legacyProductTargets[queryFilter];

        if (targetId) {
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                if (setProductDirectoryActive) {
                    setProductDirectoryActive(targetId);
                }
                targetSection.classList.add('is-targeted');
                window.setTimeout(() => {
                    targetSection.classList.remove('is-targeted');
                }, 2500);
                window.requestAnimationFrame(() => {
                    targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                });
            }
        }
    }

});
