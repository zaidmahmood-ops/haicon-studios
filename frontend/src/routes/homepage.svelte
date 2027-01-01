<script>
  import NavButton from '../lib/components/NavButton.svelte';
  import heroVideo from '../assets/haicon-hero.mp4';
  import HaiconEditorial from '../lib/components/HaiconEditorial.svelte';
  let { navigateTo = () => {} } = $props();
  let isEnded = $state(false);
</script>

<section class="hero-section" class:is-ended={isEnded}>
  <video
    bind:this={videoEl}
    class="hero-video"
    src={heroVideo}
    autoplay
    muted
    playsinline
    aria-hidden="true"
  ></video>
  

  <div class="hero-scrim" aria-hidden="true"></div>

  <div id="center-buttons">
    <NavButton variant="center-button1" onclick={() => navigateTo('shop')}>
      Shop All
    </NavButton>

    <NavButton variant="center-button2" onclick={() => navigateTo('special-offers')}>
      Hot Drops
    </NavButton>
  </div>

  <p class="video-credit">------Kling AI - Portfolio Project</p>
</section>

<HaiconEditorial {navigateTo} />

<style>
  #center-buttons {
    margin-top: 21rem;
    display: flex;
    gap: 2rem;
    z-index: 2;
  }

  .hero-section {
    position: relative;
    width: 100%;
    height: 90vh;
    min-height: 340px;
    margin: 0;
    padding-left: 0;
    padding-right: 0;
    background-color: #000000;
    overflow: hidden;
    display: grid;
    place-items: center;
  }

  .hero-video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    object-fit: cover;
    object-position: center 10%;
    z-index: 0;
    pointer-events: none;  
    filter: hue-rotate(-8deg) saturate(1.2) brightness(1.05);
  }

  .hero-scrim {
    position: absolute;
    inset: 0;
    margin: 0;
    padding: 0;
    background: rgba(0, 0, 0, 0.25);
    z-index: 1;
    pointer-events: none;
  }

  .video-credit {
    position: absolute;
    bottom: 0.75rem;
    left: 1rem;
    margin: 0;
    z-index: 2;
    pointer-events: none;
    font-family: 'Anton', Impact, 'Arial Black', sans-serif;
    font-size: 0.7rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.22);
    user-select: none;
  }
</style>