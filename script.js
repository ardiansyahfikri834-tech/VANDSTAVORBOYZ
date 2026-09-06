window.addEventListener('DOMContentLoaded', () => {
            AOS.init({ once: true });

            const memberSwiper = new Swiper('.memberSwiper', {
                slidesPerView: 1,
                spaceBetween: 12,
                mousewheel: { forceToAxis: true },
                scrollbar: { el: '.swiper-scrollbar', draggable: true },
                breakpoints: {
                    640: { slidesPerView: 2 },
                    1024: { slidesPerView: 4 }
                }
            });

            const vehicleSwiper = new Swiper('.vehicleSwiper', {
                slidesPerView: 1,
                spaceBetween: 30,
                centeredSlides: false,
                pagination: { el: '.swiper-pagination', clickable: true },
                breakpoints: {
                    768: { slidesPerView: 2 },
                    1024: { slidesPerView: 2.5 }
                }
            });

            const nav = document.querySelector('nav');
            const scrollProgress = document.getElementById('scroll-progress');

            const updateNavState = () => {
                if (!nav) {
                    return;
                }
                if (window.scrollY > 50) {
                    nav.classList.add('scrolled', 'h-14', 'md:h-16');
                    nav.classList.remove('h-16', 'md:h-[4.25rem]');
                } else {
                    nav.classList.remove('scrolled', 'h-14', 'md:h-16');
                    nav.classList.add('h-16', 'md:h-[4.25rem]');
                }

                if (scrollProgress) {
                    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
                    const progress = documentHeight > 0 ? (window.scrollY / documentHeight) * 100 : 0;
                    scrollProgress.style.width = `${Math.min(progress, 100)}%`;
                }
            };

            window.addEventListener('scroll', updateNavState);
            window.addEventListener('hashchange', updateNavState);
            updateNavState();

            const kvVideo = document.getElementById('kv-video');
            const kvPlayOverlay = document.getElementById('kv-play-overlay');

            if (kvVideo && kvPlayOverlay) {
                const hideOverlay = () => kvPlayOverlay.classList.add('opacity-0', 'pointer-events-none');
                const showOverlay = () => kvPlayOverlay.classList.remove('opacity-0', 'pointer-events-none');

                kvPlayOverlay.addEventListener('click', async () => {
                    try {
                        await kvVideo.play();
                        hideOverlay();
                    } catch (error) {
                        console.warn('Gagal memutar video KV:', error);
                    }
                });

                kvVideo.addEventListener('play', hideOverlay);
                kvVideo.addEventListener('pause', () => {
                    if (!kvVideo.ended) showOverlay();
                });
                kvVideo.addEventListener('ended', showOverlay);
            }

            const EMAILJS_PUBLIC_KEY = "DXKQDIG3vOYl1rnTT";
            const EMAILJS_SERVICE_ID = "service_6ia7ctl";
            const EMAILJS_TEMPLATE_ID = "template_ud43el7";

            if (window.emailjs) {
                emailjs.init(EMAILJS_PUBLIC_KEY);
            } else {
                console.warn('EmailJS belum termuat. Pastikan script EmailJS bisa diakses.');
            }

            const subscribeForm = document.getElementById('subscribe-form');
            const subscribeEmail = document.getElementById('subscribe-email');
            const subscribeModal = document.getElementById('subscribe-modal');
            const subscribeConfirmation = document.getElementById('subscribe-confirmation');
            const subscribeCancel = document.getElementById('subscribe-cancel');
            const subscribeConfirm = document.getElementById('subscribe-confirm');
            const mobileMenuButton = document.getElementById('mobile-menu-button');
            const mobileMenu = document.getElementById('mobile-menu');
            const pageLoader = document.getElementById('page-loader');
            const cursorGlow = document.getElementById('cursor-glow');
            const backgroundParticles = document.getElementById('background-particles');
            const openMembersOverlayButton = document.getElementById('open-members-overlay');
            const closeMembersOverlayButton = document.getElementById('close-members-overlay');
            const membersOverlay = document.getElementById('members-overlay');
            const membersGrid = document.getElementById('members-grid');
            const memberSearchInput = document.getElementById('member-search-input');
            const membersEmptyState = document.getElementById('members-empty-state');
            const heroVideoTrack = document.getElementById('hero-video-track');
            const heroVideos = Array.from(heroVideoTrack?.querySelectorAll('video') || []);
            const heroVideoDots = Array.from(document.querySelectorAll('.hero-video-dot'));

            const setupHeroVideoCarousel = () => {
                if (!heroVideoTrack || heroVideos.length === 0) return;
                let activeIndex = 0;

                const updateHeroVideoUI = () => {
                    heroVideoTrack.style.transform = `translateX(-${activeIndex * 100}%)`;
                    heroVideoDots.forEach((dot, index) => {
                        dot.classList.toggle('active', index === activeIndex);
                    });
                };

                const playVideo = (index) => {
                    const safeIndex = (index + heroVideos.length) % heroVideos.length;
                    activeIndex = safeIndex;
                    updateHeroVideoUI();

                    heroVideos.forEach((video, videoIndex) => {
                        if (videoIndex !== activeIndex) {
                            video.pause();
                            video.currentTime = 0;
                        }
                    });

                    const activeVideo = heroVideos[activeIndex];
                    if (activeVideo) {
                        const playPromise = activeVideo.play();
                        if (playPromise?.catch) {
                            playPromise.catch(() => {});
                        }
                    }
                };

                heroVideos.forEach((video, index) => {
                    video.addEventListener('ended', () => {
                        playVideo(index + 1);
                    });
                });

                heroVideoDots.forEach((dot) => {
                    dot.addEventListener('click', () => {
                        const index = Number(dot.dataset.slideIndex || 0);
                        playVideo(index);
                    });
                });

                playVideo(0);
            };

            setTimeout(() => {
                pageLoader?.classList.add('hidden');
            }, 850);

            setupHeroVideoCarousel();

            if (backgroundParticles) {
                const particleCount = 26;
                for (let i = 0; i < particleCount; i += 1) {
                    const particle = document.createElement('span');
                    particle.className = 'bg-particle';
                    const size = Math.random() * 4 + 2;
                    particle.style.width = `${size}px`;
                    particle.style.height = `${size}px`;
                    particle.style.left = `${Math.random() * 100}%`;
                    particle.style.animationDuration = `${Math.random() * 6 + 5}s`;
                    particle.style.animationDelay = `${Math.random() * 5}s`;
                    particle.style.opacity = `${Math.random() * 0.5 + 0.2}`;
                    backgroundParticles.appendChild(particle);
                }
            }

            const revealTargets = document.querySelectorAll('section h2, section p, .card-hover, .vehicleSwiper .swiper-slide, footer > div');
            revealTargets.forEach((el) => el.classList.add('cinematic-reveal'));

            const revealObserver = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('show');
                    }
                });
            }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

            revealTargets.forEach((el) => revealObserver.observe(el));

            if (cursorGlow) {
                window.addEventListener('mousemove', (event) => {
                    cursorGlow.style.left = `${event.clientX}px`;
                    cursorGlow.style.top = `${event.clientY}px`;
                });

                window.addEventListener('mouseout', () => {
                    cursorGlow.style.opacity = '0';
                });

                window.addEventListener('mouseover', () => {
                    cursorGlow.style.opacity = '1';
                });
            }

            const setMobileMenuState = (isOpen) => {
                if (!mobileMenuButton || !mobileMenu) {
                    return;
                }
                mobileMenu.classList.toggle('open', isOpen);
                mobileMenuButton.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
                mobileMenuButton.innerHTML = isOpen
                    ? '<i class="fa-solid fa-xmark"></i>'
                    : '<i class="fa-solid fa-bars"></i>';
            };

            const closeSubscribeModal = () => {
                subscribeModal.classList.add('hidden');
                subscribeModal.classList.remove('flex');
            };

            subscribeForm.addEventListener('submit', (event) => {
                event.preventDefault();
                if (!subscribeEmail.value) {
                    subscribeEmail.focus();
                    return;
                }
                subscribeConfirmation.value = subscribeEmail.value;
                subscribeModal.classList.remove('hidden');
                subscribeModal.classList.add('flex');
            });

            subscribeCancel.addEventListener('click', closeSubscribeModal);
            subscribeConfirm.addEventListener('click', () => {
                if (!subscribeEmail.value) {
                    closeSubscribeModal();
                    return;
                }

                if (!window.emailjs) {
                    alert("EmailJS belum termuat. Pastikan script EmailJS bisa diakses.");
                    return;
                }

                emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
                    to_email: subscribeEmail.value,
                    subject: "Terima kasih sudah subscribe!",
                    message: "Terima kasih sudah bergabung. Kami akan kirim info terbaru ke email ini."
                })
                .then(() => {
                    closeSubscribeModal();
                    subscribeForm.reset();
                    alert("Email berhasil dikirim!");
                })
                .catch(() => {
                    alert("Gagal mengirim email. Pastikan konfigurasi EmailJS sudah benar.");
                });
            });


            document.querySelectorAll('a[href="#home"]').forEach((homeLink) => {
                homeLink.addEventListener('click', () => {
                    setTimeout(updateNavState, 120);
                });
            });

            if (mobileMenuButton && mobileMenu) {
                mobileMenuButton.addEventListener('click', () => {
                    const isOpen = mobileMenuButton.getAttribute('aria-expanded') === 'true';
                    setMobileMenuState(!isOpen);
                });

                mobileMenu.querySelectorAll('a').forEach((link) => {
                    link.addEventListener('click', () => setMobileMenuState(false));
                });

                window.addEventListener('resize', () => {
                    if (window.innerWidth >= 768) {
                        setMobileMenuState(false);
                    }
                });
            }

            const setMembersOverlayState = (isOpen) => {
                if (!membersOverlay) return;
                membersOverlay.classList.toggle('open', isOpen);
                membersOverlay.setAttribute('aria-hidden', String(!isOpen));
                document.body.classList.toggle('overflow-hidden', isOpen);
                if (isOpen) {
                    setTimeout(() => memberSearchInput?.focus(), 120);
                } else if (memberSearchInput) {
                    memberSearchInput.value = '';
                    memberSearchInput.dispatchEvent(new Event('input'));
                }
            };

            const populateMembersGrid = () => {
                if (!membersGrid) return;
                const slides = document.querySelectorAll('.memberSwiper .swiper-slide');
                slides.forEach((slide) => {
                    const memberCard = slide.querySelector('.card-hover');
                    const memberName = slide.querySelector('h3')?.textContent?.trim() || '';
                    if (!memberCard) return;
                    const cardClone = memberCard.cloneNode(true);
                    cardClone.classList.add('h-full');
                    cardClone.classList.remove('cinematic-reveal');
                    cardClone.classList.add('show');
                    cardClone.querySelectorAll('.cinematic-reveal').forEach((animatedEl) => {
                        animatedEl.classList.remove('cinematic-reveal');
                        animatedEl.classList.add('show');
                    });
                    cardClone.dataset.memberName = memberName.toLowerCase();

                    const wrapper = document.createElement('article');
                    wrapper.dataset.memberName = memberName.toLowerCase();
                    wrapper.appendChild(cardClone);
                    membersGrid.appendChild(wrapper);
                });
            };

            const filterMembers = () => {
                if (!membersGrid || !memberSearchInput) return;
                const keyword = memberSearchInput.value.trim().toLowerCase();
                const cards = membersGrid.querySelectorAll('article');
                let visibleCount = 0;

                cards.forEach((card) => {
                    const name = card.dataset.memberName || '';
                    const isVisible = !keyword || name.includes(keyword);
                    card.classList.toggle('member-hidden', !isVisible);
                    if (isVisible) visibleCount += 1;
                });

                membersEmptyState?.classList.toggle('hidden', visibleCount > 0);
            };

            populateMembersGrid();
            memberSearchInput?.addEventListener('input', filterMembers);
            openMembersOverlayButton?.addEventListener('click', () => setMembersOverlayState(true));
            closeMembersOverlayButton?.addEventListener('click', () => setMembersOverlayState(false));

            membersOverlay?.addEventListener('click', (event) => {
                if (event.target === membersOverlay) {
                    setMembersOverlayState(false);
                }
            });

            document.addEventListener('keydown', (event) => {
                if (event.key === 'Escape' && membersOverlay?.classList.contains('open')) {
                    setMembersOverlayState(false);
                }
            });
        });