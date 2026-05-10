<script>
    import { base } from '$app/paths';
    import { ingredients } from '$lib/ingredients';
    import { fly } from 'svelte/transition';

    let selectedIngredient = ingredients[0];
    let grams = '';
    let cups = '';

    $: gramsPerCup = selectedIngredient?.gramsPerCup || 1;

    function updateFromGrams() {
        if (!grams) { cups = ''; return; }
        cups = (Number(grams) / gramsPerCup).toFixed(5);
    }

    function updateFromCups() {
        if (!cups) { grams = ''; return; }
        grams = (Number(cups) * gramsPerCup).toFixed(5);
    }

    $: if (selectedIngredient) updateFromGrams();
</script>

<svelte:head>
	<title>Grams to Cups Converter • Ingredient-Specific & High Precision</title>
	<meta name="description" content="Free, accurate, live bidirectional Grams to Cups converter for baking and cooking. Ingredient-specific with 5 decimal precision. Real-time results as you type." />
	<meta name="keywords" content="grams to cups, cups to grams, ingredient converter, baking conversion, flour conversion, precise baking measurements" />
	
	<meta property="og:title" content="Grams to Cups Converter • Ingredient-Specific & 5 Decimal Precision" />
	<meta property="og:description" content="Instant, accurate conversion between grams and US cups for all major baking ingredients. Live bidirectional updates with high precision." />
	<meta property="og:url" content="{base}/" />
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<section id="home" class="py-5 mt-4">
    <div class="container">
        <div class="text-center mb-5" in:fly={{ y: 20, duration: 800 }}>
            <h1 class="display-3 fw-bold mb-3" style="color: var(--brand-main)">
                Easy Converter
            </h1>
            <p class="lead opacity-75">Professional precision for your kitchen AxelBase style.</p>
        </div>

        <div class="row justify-content-center">
            <div class="col-12 col-lg-5">
                <div class="card p-4 p-md-5">
                    <!-- Ingredient Selector -->
                    <div class="mb-4">
                        <!-- svelte-ignore a11y_label_has_associated_control -->
                        <label class="form-label small fw-bold text-uppercase opacity-50">Select Ingredient</label>
                        <select class="form-select" bind:value={selectedIngredient}>
                            {#each ingredients as ingredient}
                                <option value={ingredient}>{ingredient.name}</option>
                            {/each}
                        </select>
                    </div>

                    <!-- Grams -->
                    <div class="mb-3">
                        <div class="input-group">
                            <input type="number" class="form-control form-control-lg" placeholder="0.00" bind:value={grams} on:input={updateFromGrams} />
                            <span class="input-group-text fw-bold">g</span>
                        </div>
                    </div>

                    <!-- Bubbly Swap Divider -->
                    <div class="text-center my-3">
                        <div class="swap-icon">
                            <i class="bi bi-arrow-down-up"></i>
                        </div>
                    </div>

                    <!-- Cups -->
                    <div class="mb-4">
                        <div class="input-group">
                            <input type="number" class="form-control form-control-lg" placeholder="0.00" bind:value={cups} on:input={updateFromCups} />
                            <span class="input-group-text fw-bold">cups</span>
                        </div>
                    </div>

                    <div class="text-center pt-3 border-top">
                        <small class="text-muted">1 cup {selectedIngredient.name} ≈ {gramsPerCup}g</small>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- ==================== ABOUT SECTION ==================== -->
<section id="about" class="py-5 bg-white">
    <div class="container py-5">
        <div class="row justify-content-center">
            <div class="col-lg-10">
                <div class="text-center mb-5">
                    <span class="badge rounded-pill px-3 py-2 mb-3" style="background: var(--brand-light); color: var(--brand-dark); font-weight: 700;">OUR MISSION</span>
                    <h2 class="fw-bold mb-4" style="color: var(--brand-main); font-size: 2.5rem;">About This Tool</h2>
                    <p class="lead mx-auto text-muted" style="max-width: 750px;">
                        The Grams to Cups Converter is a free, high-precision, ingredient-specific web utility designed for both home bakers and professional chefs.
                    </p>
                </div>
                
                <div class="row g-5 align-items-center mb-5">
                    <div class="col-md-6">
                        <div class="prose">
                            <p>This tool was created to solve one of the most common frustrations in cooking and baking — inaccurate volume-to-weight conversions. Unlike generic converters that use a single average factor, this utility provides <strong>ingredient-specific density values</strong>, giving you far more reliable results.</p>
                            <p>Every conversion is calculated with full internal precision and displayed to <strong>5 decimal places</strong>. The live bidirectional engine updates results instantly as you type in either field, eliminating rounding errors and saving valuable time in the kitchen.</p>
                            <p>Whether you're following an international recipe in grams, scaling a family favorite, or developing your own creations, this converter helps ensure consistency and success. It supports common baking staples like different types of flour, sugars, fats, dairy, and more — each with carefully researched standard weights.</p>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="p-4 rounded-5" style="background: var(--brand-light); border: 2px dashed var(--brand-main);">
                            <p class="mb-3">The entire application runs <strong>100% client-side</strong> in your browser. No data is collected, no accounts are required, and it works perfectly offline after the first load. This design prioritizes both accuracy and your privacy.</p>
                            <p class="mb-0">Our goal is simple: to help you spend less time worrying about measurements and more time enjoying the art of baking and cooking. From casual weekend bakers to serious pastry enthusiasts, this tool aims to become your trusted companion in the kitchen.</p>
                        </div>
                    </div>
                </div>

                <div class="row g-4 text-center justify-content-center">
                    <div class="col-12"><h5 class="fw-bold mb-4 text-uppercase tracking-wider" style="color: var(--brand-text); opacity: 0.6; letter-spacing: 2px;">Key Features</h5></div>
                    <div class="col-md-4 col-lg-2">
                        <div class="feature-bubble">
                            <i class="bi bi-arrow-left-right mb-2"></i>
                            <small>Bidirectional</small>
                        </div>
                    </div>
                    <div class="col-md-4 col-lg-2">
                        <div class="feature-bubble">
                            <i class="bi bi-bullseye mb-2"></i>
                            <small>Precision</small>
                        </div>
                    </div>
                    <div class="col-md-4 col-lg-2">
                        <div class="feature-bubble">
                            <i class="bi bi-phone mb-2"></i>
                            <small>Responsive</small>
                        </div>
                    </div>
                    <div class="col-md-4 col-lg-2">
                        <div class="feature-bubble">
                            <i class="bi bi-shield-check mb-2"></i>
                            <small>Private</small>
                        </div>
                    </div>
                    <div class="col-md-4 col-lg-2">
                        <div class="feature-bubble">
                            <i class="bi bi-cloud-slash mb-2"></i>
                            <small>Offline</small>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- ==================== HOW TO USE SECTION ==================== -->
<section id="how-to-use" class="py-5">
    <div class="container py-5">
        <h2 class="fw-bold mb-5 text-center" style="color: var(--brand-main); font-size: 2.5rem;">How to Use</h2>
        
        <div class="row g-4 justify-content-center step-container">
            <div class="col-md-4">
                <div class="step-card h-100 p-4 text-center">
                    <div class="step-number">1</div>
                    <i class="bi bi-journal-check display-6 mb-3" style="color: var(--brand-main)"></i>
                    <h5 class="fw-bold">Select Ingredient</h5>
                    <p class="text-muted small">Choose from a curated list of common baking and cooking ingredients. Each option includes the correct density factor and helpful notes (e.g., "Sifted" or "Packed").</p>
                </div>
            </div>
            <div class="col-md-4">
                <div class="step-card h-100 p-4 text-center">
                    <div class="step-number">2</div>
                    <i class="bi bi-pencil-square display-6 mb-3" style="color: var(--brand-main)"></i>
                    <h5 class="fw-bold">Enter a Value</h5>
                    <p class="text-muted small">Type the amount in either Grams or Cups. You can start from whichever unit your recipe provides. The tool accepts decimal values for maximum flexibility.</p>
                </div>
            </div>
            <div class="col-md-4">
                <div class="step-card h-100 p-4 text-center">
                    <div class="step-number">3</div>
                    <i class="bi bi-magic display-6 mb-3" style="color: var(--brand-main)"></i>
                    <h5 class="fw-bold">Get Instant Result</h5>
                    <p class="text-muted small">Watch the opposite field update live as you type. Results are shown with 5 decimal precision. Switch between units effortlessly for recipe scaling or verification.</p>
                </div>
            </div>
        </div>

        <div class="mt-5 text-center p-3 rounded-pill d-inline-block mx-auto w-100" style="background: rgba(190, 189, 127, 0.1);">
            <p class="text-muted mb-0"><i class="bi bi-lightbulb-fill me-2 text-warning"></i> <strong>Tip:</strong> Use the <strong>Ingredients</strong> page to explore detailed density values and notes for each ingredient.</p>
        </div>
    </div>
</section>

<!-- ==================== FAQ SECTION ==================== -->
<section id="faq" class="py-5 bg-white">
    <div class="container py-5">
        <h2 class="fw-bold mb-5 text-center" style="color: var(--brand-main); font-size: 2.5rem;">Frequently Asked Questions</h2>
        
        <div class="accordion accordion-flush mx-auto" id="faqAcc" style="max-width: 850px;">
            <div class="accordion-item faq-item">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q1">
                        Is this converter accurate for all brands of ingredients?
                    </button>
                </h2>
                <div id="q1" class="accordion-collapse collapse" data-bs-parent="#faqAcc">
                    <div class="accordion-body text-muted">
                        We use widely accepted industry-standard averages from sources like USDA and professional baking references. However, slight variations can occur between brands, humidity levels, and storage conditions. For critical recipes, we recommend weighing ingredients when possible.
                    </div>
                </div>
            </div>

            <div class="accordion-item faq-item">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q2">
                        Why do you offer separate entries for sifted and spooned flour?
                    </button>
                </h2>
                <div id="q2" class="accordion-collapse collapse" data-bs-parent="#faqAcc">
                    <div class="accordion-body text-muted">
                        Flour density changes significantly depending on how it is measured. Sifted flour is lighter and contains more air, while spooned and leveled flour is more compact. Using the correct method ensures your baked goods have the proper texture and rise.
                    </div>
                </div>
            </div>

            <div class="accordion-item faq-item">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q3">
                        Does this tool work offline?
                    </button>
                </h2>
                <div id="q3" class="accordion-collapse collapse" data-bs-parent="#faqAcc">
                    <div class="accordion-body text-muted">
                        Yes. Once the page loads, the entire converter works completely offline. No internet connection is required after the initial visit.
                    </div>
                </div>
            </div>

            <div class="accordion-item faq-item">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q4">
                        Why show five decimal places?
                    </button>
                </h2>
                <div id="q4" class="accordion-collapse collapse" data-bs-parent="#faqAcc">
                    <div class="accordion-body text-muted">
                        Five decimal places allow for high precision, especially when scaling recipes or working with multiple ingredients. The tool keeps even higher internal precision to avoid rounding errors during calculations.
                    </div>
                </div>
            </div>

            <div class="accordion-item faq-item">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q5">
                        Is my data private when using this converter?
                    </button>
                </h2>
                <div id="q5" class="accordion-collapse collapse" data-bs-parent="#faqAcc">
                    <div class="accordion-body text-muted">
                        Completely. All calculations happen locally in your browser. We do not collect, store, or transmit any input values or usage data.
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<style>
    /* Feature Bubbles */
    .feature-bubble {
        background: var(--brand-light);
        padding: 20px 10px;
        border-radius: 25px;
        display: flex;
        flex-direction: column;
        align-items: center;
        transition: var(--transition-bubbly);
        border: 1px solid rgba(190, 189, 127, 0.2);
    }
    .feature-bubble i {
        font-size: 1.5rem;
        color: var(--brand-main);
    }
    .feature-bubble:hover {
        transform: translateY(-8px) scale(1.05);
        background: white;
        box-shadow: 0 10px 25px rgba(190, 189, 127, 0.2);
    }

    /* Step Cards */
    .step-card {
        background: white;
        border-radius: 30px;
        position: relative;
        border: 1px solid var(--brand-light);
        transition: var(--transition-bubbly);
    }
    .step-card:hover {
        transform: translateY(-10px);
        box-shadow: 0 20px 40px rgba(0,0,0,0.05);
    }
    .step-number {
        position: absolute;
        top: -15px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--brand-main);
        color: white;
        width: 35px;
        height: 35px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        box-shadow: 0 4px 10px rgba(190, 189, 127, 0.4);
    }

    /* FAQ Improvements */
    .faq-item {
        background: white !important;
        border-radius: 20px !important;
        margin-bottom: 15px;
        border: 1px solid var(--brand-light) !important;
        transition: 0.3s;
    }
    .faq-item:hover {
        border-color: var(--brand-main) !important;
    }
    .accordion-button {
        padding: 1.5rem;
        font-weight: 600;
        border-radius: 20px !important;
        color: var(--brand-text);
        background: white;
    }
    .accordion-button:not(.collapsed) {
        box-shadow: none;
        color: var(--brand-main);
        background: var(--brand-light);
    }
    .accordion-button::after {
        background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='%23BEBD7F'%3e%3cpath fill-rule='evenodd' d='M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z'/%3e%3c/svg%3e");
    }

    /* Base Styling Logic */
    .swap-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 50px;
        height: 50px;
        background: var(--brand-light);
        color: var(--brand-main);
        border-radius: 50%;
        font-size: 1.2rem;
        transition: var(--transition-bubbly);
    }
    .swap-icon:hover {
        transform: rotate(180deg);
        background: var(--brand-main);
        color: white;
    }
</style>