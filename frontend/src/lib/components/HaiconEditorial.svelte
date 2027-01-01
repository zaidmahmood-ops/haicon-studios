<script>
  import teeMockup from '../../assets/haicon-tee.svg';

  let { navigateTo = () => {} } = $props();

  let root = $state();
  let intro = $state();
  let progress = $state(0);
  let open = $state(0);
  let preset = $state(0);
  let timer;

  const pillars = [
    {
      title: 'Archetypes of mind',
      text: 'Minds do not all move alike. We map recurring patterns of temperament and reasoning, then calibrate them as presets of expression: distinct ways of noticing, weighing and speaking.',
      meta: ['Temperament', 'Perspective', 'Preset']
    },
    {
      title: 'The iconic form',
      text: 'AI meets icon. An abstract mode of thought is reduced until it can be recognised at a glance: an emblem that gives an inner state a body.',
      meta: ['/ˈhaɪ.kɒn/', 'AI × Icon', 'Emblem']
    },
    {
      title: 'The seven-syllable Haico',
      text: 'Say Haico aloud and you hear haiku. We keep its seven-syllable line: just enough room for one image to arrive whole, without explanation.',
      meta: ['/ˈhaɪ.kəʊ/', '• • • • • • •', 'Compression']
    }
  ];

  // Every line is exactly seven syllables
  const presets = [
    { name: 'Stillness', line: 'Snow settles on a blue stone', note: 'Attention that waits until the noise has finished.' },
    { name: 'Clarity', line: 'Cold light through an open door', note: 'The moment a question finds its own edges.' },
    { name: 'Tension', line: 'A red thread pulled almost taut', note: 'Two ideas held apart, neither yet willing to give.' },
    { name: 'Resonance', line: 'One bell, and the valley hums', note: 'A single thought that keeps answering itself.' }
  ];

  const links = [
    ['Collections', 'collection'],
    ['Shop', 'shop'],
    ['Special Offers', 'special-offers'],
    ['Contact', 'contact']
  ];

  function go(route) {
    navigateTo(route);
    window.scrollTo(0, 0);
  }

  // pointermove (not enter), so rows shifting under a still cursor don't chain-open
  function intent(e, i) {
    if (e.pointerType !== 'mouse' || open === i || timer) return;
    timer = setTimeout(() => { open = i; timer = null; }, 160);
  }
  function cancel() {
    clearTimeout(timer);
    timer = null;
  }

  $effect(() => {
    const onScroll = () => {
      const r = intro.getBoundingClientRect();
      const span = Math.max(1, r.height - window.innerHeight * 0.5);
      progress = Math.min(1, Math.max(0, (window.innerHeight * 0.5 - r.top) / span));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    let io;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      io = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove('wait');
          io.unobserve(entry.target);
        }
      }, { threshold: 0.15 });
      for (const el of root.querySelectorAll('[data-reveal]')) {
        el.classList.add('wait');
        io.observe(el);
      }
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      io?.disconnect();
      cancel();
    };
  });
</script>

{#snippet mark(i)}
  <svg viewBox="0 0 120 120" aria-hidden="true">
    {#if i === 0}
      <circle cx="45" cy="60" r="32" /><circle cx="75" cy="60" r="32" /><circle cx="60" cy="42" r="32" />
    {:else if i === 1}
      <path d="M60 8 112 60 60 112 8 60Z M60 8V112 M34 34H86V86H34Z" />
    {:else if i === 2}
      <path d="M6 60H114" />
      {#each [12, 28, 44, 60, 76, 92, 108] as x}<circle cx={x} cy="60" r="5" />{/each}
    {:else}
      <circle cx="60" cy="60" r="10" /><circle cx="60" cy="60" r="28" /><circle cx="60" cy="60" r="48" />
    {/if}
  </svg>
{/snippet}

<div class="ed" bind:this={root}>
  <section class="intro" bind:this={intro} aria-labelledby="studio-title">
    <div class="pin">
      <p class="index">00 // The studio</p>
      <h2 id="studio-title">Haicon<br />Studios</h2>
      <div class="progress" aria-hidden="true"><span style:transform="scaleX({progress})"></span></div>
      <img class="mockup" src={teeMockup} alt="Off-white Haicon Studios T-shirt mockup with purple logo" />
    </div>
    <div class="thesis">
      <p class="lead" data-reveal>A studio for the shapes that thought takes.</p>
      <p data-reveal>We study archetypes of mind, the distinct temperaments through which a perspective becomes recognisable.</p>
      <p data-reveal>We draw them as icons, so that a way of thinking can be seen as well as described.</p>
      <p data-reveal>Then we compress them into seven syllables, until only the image remains.</p>
    </div>
  </section>

  <section class="index-menu" aria-label="Architecture of identity">
    <p class="index">01 – 03 // Architecture of identity</p>
    {#each pillars as p, i}
      <div class="row" class:open={open === i}>
        <h3>
          <button
            type="button"
            id="pillar-{i}"
            aria-expanded={open === i}
            aria-controls="panel-{i}"
            onclick={() => { cancel(); open = i; }}
            onfocus={() => (open = i)}
            onpointermove={(e) => intent(e, i)}
            onpointerleave={cancel}
          >
            <span class="num">0{i + 1}</span>
            <span>{p.title}</span>
            <span class="plus" aria-hidden="true"></span>
          </button>
        </h3>
        <div class="drawer" id="panel-{i}" role="region" aria-labelledby="pillar-{i}" inert={open !== i}>
          <div class="clip">
            <div class="panel">
              <p>{p.text}</p>
              {@render mark(i)}
              <ul>{#each p.meta as m}<li>{m}</li>{/each}</ul>
            </div>
          </div>
        </div>
      </div>
    {/each}
  </section>

  <section class="cadence" aria-labelledby="cadence-title">
    <p class="index">04 // Presets of expression</p>
    <h2 id="cadence-title">The Haico cadence</h2>
    <div class="selector" role="group" aria-label="Expression preset">
      {#each presets as p, i}
        <button type="button" aria-pressed={preset === i} onclick={() => (preset = i)}>{p.name}</button>
      {/each}
    </div>
    <div class="stage" aria-live="polite">
      {#each presets as p, i}
        <figure class:on={preset === i} aria-hidden={preset !== i}>
          {@render mark([3, 1, 0, 2][i])}
          <blockquote>{p.line}</blockquote>
          <figcaption>{p.note}</figcaption>
        </figure>
      {/each}
    </div>
  </section>

  <footer>
    <p class="wordmark">Haicon Studios</p>
    <p>Modes of mind, given form.</p>
    <nav aria-label="Studio">
      {#each links as [label, route]}
        <button type="button" onclick={() => go(route)}>{label}</button>
      {/each}
    </nav>
    <p class="small">© {new Date().getFullYear()} Haicon Studios</p>
  </footer>
</div>

<style>
  .ed {
    --cobalt: #0d2b6b;
    --lime: #a4c615;
    --orange: #ff8800;
    --paper: #f4f4f2;
    --ease: cubic-bezier(0.22, 1, 0.36, 1);
    --display: 'Anton', Impact, 'Arial Black', sans-serif;
    width: 100%;
    background: #090018;
    color: var(--paper);
    font: 1.05rem/1.65 'Iowan Old Style', 'Palatino Linotype', Palatino, serif;
  }
  section, footer { padding: clamp(4rem, 10vw, 9rem) clamp(1.25rem, 7vw, 7rem); }
  h2, h3, p, figure, blockquote, ul { margin: 0; padding: 0; }
  h2, h3, .lead, blockquote, .wordmark { font-family: var(--display); font-weight: 400; }
  h2 { font-size: clamp(3rem, 8vw, 7.5rem); line-height: 1; text-transform: uppercase; }
  .index { font-size: 0.85rem; letter-spacing: 0.08em; margin-bottom: 2rem; opacity: 0.65; }
  button { font: inherit; color: inherit; background: none; border: 0; border-radius: 0; cursor: pointer; }
  button:focus-visible { outline: 2px solid var(--orange); outline-offset: 4px; }

  .intro { display: grid; grid-template-columns: 5fr 6fr; gap: 8vw; }
  .pin { position: sticky; top: 3rem; align-self: start; }
  .progress { height: 1px; background: #333; margin-top: 2.5rem; }
  .progress span { display: block; height: 100%; background: var(--lime); transform-origin: left; }
  .mockup { display: block; width: auto; max-width: 100%; max-height: 48vh; margin-top: 2rem; }
  .thesis p { min-height: 36vh; max-width: 28ch; font-size: clamp(1.3rem, 2.2vw, 2rem); line-height: 1.45; }
  .thesis .lead { font-size: clamp(2rem, 4.5vw, 4rem); line-height: 1.15; max-width: 16ch; }
  .ed [data-reveal] { transition: opacity 0.9s var(--ease), transform 0.9s var(--ease); }
  .ed :global([data-reveal].wait) { opacity: 0; transform: translateY(24px); }

  .index-menu { background: var(--paper); color: #0a0a0a; }
  .row { border-top: 1px solid #0a0a0a33; }
  .row:last-child { border-bottom: 1px solid #0a0a0a33; }
  .row button {
    display: grid; grid-template-columns: 4rem 1fr auto; align-items: center; gap: 1rem;
    width: 100%; padding: 2rem 0; text-align: left;
    font-family: var(--display); font-size: clamp(1.6rem, 4.5vw, 4rem); line-height: 1.15; text-transform: uppercase;
  }
  .num { font-size: 1rem; }
  .row.open button { color: var(--cobalt); }
  .plus { width: 22px; height: 1px; background: currentColor; position: relative; }
  .plus::after { content: ''; position: absolute; inset: 0; background: currentColor; transform: rotate(90deg); transition: transform 0.5s var(--ease); }
  .open .plus::after { transform: rotate(0); }
  .drawer { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 0.6s var(--ease), opacity 0.4s; }
  .open .drawer { grid-template-rows: 1fr; opacity: 1; }
  .clip { overflow: hidden; min-height: 0; }
  .panel { display: grid; grid-template-columns: 1fr 180px 10rem; gap: 4vw; align-items: center; padding: 0 0 3rem 5rem; }
  .panel p { max-width: 48ch; }
  ul { list-style: none; font-size: 0.85rem; }
  li { border-top: 1px solid #0a0a0a33; padding: 0.4rem 0; }
  svg { width: 100%; max-width: 180px; fill: none; stroke: currentColor; stroke-width: 1; }

  .cadence { background: var(--cobalt); text-align: center; }
  .selector { display: flex; flex-wrap: wrap; justify-content: center; margin: 3rem 0; border-block: 1px solid #f4f4f24d; }
  .selector button { flex: 1 1 9rem; padding: 1.1rem; border-bottom: 3px solid transparent; }
  .selector button[aria-pressed='true'] { border-bottom-color: var(--lime); }
  .stage { display: grid; }
  figure { grid-area: 1 / 1; display: grid; justify-items: center; align-content: center; gap: 2rem; opacity: 0; visibility: hidden; transition: opacity 0.6s var(--ease), visibility 0.6s; }
  figure.on { opacity: 1; visibility: visible; }
  figure svg { color: var(--lime); width: 140px; }
  blockquote { font-size: clamp(2.4rem, 6vw, 5.5rem); line-height: 1.1; max-width: 14ch; text-wrap: balance; }
  figcaption { max-width: 42ch; }

  footer { display: grid; gap: 1.5rem; border-top: 1px solid #333; padding-block: 5rem 2rem; }
  .wordmark { font-size: clamp(2.5rem, 11vw, 10rem); line-height: 1; text-transform: uppercase; }
  nav { display: flex; flex-wrap: wrap; gap: 2rem; border-block: 1px solid #333; padding: 1.25rem 0; }
  nav button { padding: 0; }
  nav button:hover { color: var(--orange); }
  .small { font-size: 0.8rem; opacity: 0.6; }

  @media (max-width: 820px) {
    .intro { grid-template-columns: 1fr; }
    .pin { position: static; }
    .thesis p { min-height: 0; margin-bottom: 3rem; }
    .row button { grid-template-columns: 2rem 1fr auto; }
    .panel { grid-template-columns: 1fr; padding-left: 0; }
    .panel svg { max-width: 130px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .ed *, .ed *::after { transition: none !important; }
  }
</style>