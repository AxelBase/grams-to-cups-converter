<script lang="ts">
    import "../app.css";
    import { base } from '$app/paths';
    import { fly, fade } from 'svelte/transition';
    
    const currentYear = new Date().getFullYear();
    let isDropdownOpen = false;
    
    function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
    function closeDropdown() { isDropdownOpen = false; }
    
    function clickOutside(node: HTMLElement) {
        const handleClick = (event: MouseEvent) => {
            if (node && !node.contains(event.target as Node)) {
                node.dispatchEvent(new CustomEvent('click_outside'));
            }
        };
        document.addEventListener('click', handleClick, true);
        return {
            destroy() { document.removeEventListener('click', handleClick, true); }
        };
    }
</script>

<header class="custom-navbar sticky-top shadow-sm">
    <nav class="container d-flex justify-content-between align-items-center py-2">
        <div class="d-flex align-items-center gap-4">
            <a href="{base}/" class="d-flex align-items-center text-decoration-none brand-group">
                <img src="{base}/AxelLab-Logo.ico" alt="Logo" style="height: 40px;" class="me-3 logo-img" />
                <span class="brand-name">AxelBase</span>
            </a>

            <div class="position-relative" use:clickOutside on:click_outside={closeDropdown}>
                <button 
                    class="bmac-button d-flex align-items-center gap-2 text-white border-0 px-4 py-2 rounded-pill shadow-sm"
                    on:click={toggleDropdown}
                    aria-label="Support options"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z" />
                    </svg>
                    <span class="d-none d-sm-inline fw-semibold">Buy me a Coffee</span>
                    <span class="d-sm-none fw-semibold">Coffee</span>
                </button>

                {#if isDropdownOpen}
                    <div class="bmac-dropdown mt-2" transition:fly={{ y: -10, duration: 250 }}>
                        <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
                            <span class="amount">$3</span> One Coffee
                        </a>
                        <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
                            <span class="amount">$5</span> Two Coffees
                        </a>
                        <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
                            <span class="amount">$10</span> Three Coffees
                        </a>

                        <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown} class="custom-amount">
                            Custom Amount
                        </a>

                        <a
                            href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Buy%20me%20a%20coffee"
                            on:click={closeDropdown}
                            class="custom-amount"
                        >
                            Buy via Crypto (Bitcoin)
                        </a>
                    </div>
                {/if}
            </div>
        </div>

        <ul class="d-none d-lg-flex align-items-center gap-5 m-0 list-unstyled">
            <li><a class="nav-link-custom" href="{base}/">Home</a></li>
            <li><a class="nav-link-custom" href="{base}/#about">About</a></li>
            <li><a class="nav-link-custom" href="{base}/#how-to-use">How to Use</a></li>
            <li><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
            <li><a class="nav-link-custom" href="{base}/blog">Blog</a></li>
        </ul>
    </nav>
</header>

<main class="content-wrapper">
    <slot />
</main>

<footer class="fixed-bottom-custom py-4 border-top mt-5">
    <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center text-muted small">
        <p class="m-0">© {currentYear} AxelBase Grams to Cups Converter</p>
        <div class="d-flex gap-4 mt-3 mt-md-0">
            <a href="{base}/privacy" class="text-decoration-none hover-green">Privacy Policy</a>
            <a href="{base}/terms" class="text-decoration-none hover-green">Terms & Conditions</a>
        </div>
    </div>
</footer>

<style>
    .custom-navbar {
        background: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(10px);
        border-bottom: 2px solid var(--brand-light);
        z-index: 1050;
    }

    .brand-name {
        font-weight: 700;
        font-size: 1.5rem;
        color: var(--brand-main);
        font-family: 'Poppins', sans-serif;
    }

    .logo-img { transition: var(--transition-bubbly); }
    .brand-group:hover .logo-img { transform: rotate(10deg) scale(1.1); }

    .nav-link-custom {
        color: var(--brand-text);
        font-weight: 600;
        font-size: 1rem;
        text-decoration: none;
        transition: color 0.3s ease;
    }

    .nav-link-custom:hover {
        color: var(--brand-main);
    }

    /* Bubbly BMAC Button Styling */
    .bmac-button {
        background: var(--brand-main);
        font-size: 0.95rem;
        transition: var(--transition-bubbly);
    }

    .bmac-button:hover {
        background: var(--brand-dark);
        transform: translateY(-2px) scale(1.02);
        box-shadow: 0 8px 20px rgba(190, 189, 127, 0.3);
    }

    .bmac-dropdown {
        position: absolute;
        top: 100%;
        left: 50%;
        transform: translateX(-50%);
        width: 260px;
        background: white;
        border-radius: 20px;
        box-shadow: 0 15px 40px rgba(74, 74, 50, 0.15);
        overflow: hidden;
        border: 1px solid var(--brand-light);
        z-index: 1000;
    }

    .bmac-dropdown a {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 14px 20px;
        color: var(--brand-text);
        text-decoration: none;
        font-size: 0.95rem;
        transition: all 0.25s ease;
    }

    .bmac-dropdown a:hover {
        background: var(--brand-light);
        color: var(--brand-main);
        padding-left: 25px;
    }

    .bmac-dropdown .amount {
        font-weight: 700;
        color: var(--brand-main);
        font-size: 1.1rem;
    }

    .bmac-dropdown .custom-amount {
        font-weight: 600;
        border-top: 1px solid var(--brand-light);
        justify-content: center !important;
    }

    .hover-green:hover {
        color: var(--brand-main) !important;
    }

    .content-wrapper { padding-bottom: 120px; }

    .fixed-bottom-custom {
        position: relative;
        background: white;
        color: var(--brand-text);
    }

    .fixed-bottom-custom a {
        color: var(--brand-text);
        transition: 0.3s;
    }
</style>