

<script>
import NavButton from './NavButton.svelte';

  let { navigateTo = () => {}, haiconTitleSvg = '' } = $props();
</script>



<header id="site-header">

  <nav id="nav-links" aria-label="Primary">
    <div class="nav-left">
      <NavButton ariaLabel="Home" onclick={() => navigateTo('homepage')}>
        Home
      </NavButton>
      <NavButton ariaLabel="Shop" onclick={() => navigateTo('shop')}>
        Shop
      </NavButton>
      <NavButton ariaLabel="Our Collection" onclick={() => navigateTo('collection')}>
        Our Collection
      </NavButton>
      <NavButton variant="special-offers" ariaLabel="Special Offers" onclick={() => navigateTo('offers')}>
        Special Offers
      </NavButton>
    </div>

    <h1 id="title">
      <img
        src={haiconTitleSvg}
        alt="Haicon Studios"
        class="title-logo"
      />
    </h1>

    <div class="nav-right">
      <NavButton ariaLabel="Login" onclick={() => navigateTo('login')}>
        Login
      </NavButton>
      <NavButton ariaLabel="Account" onclick={() => navigateTo('account')}>
        Account
      </NavButton>
      <NavButton ariaLabel="Cart" onclick={() => navigateTo('cart')}>
        Cart
      </NavButton>
      <NavButton ariaLabel="Contact" onclick={() => navigateTo('contact')}>
        Contact
      </NavButton>
    </div>
  </nav>
</header>




<style>

#nav-links {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  column-gap: 2rem;
  row-gap: 0.75rem;
  width: 100%;
  user-select: none;
  margin-top: 1rem;
  padding: 0 2rem;
}

.nav-left {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  justify-self: start;
  gap: 0.45rem;
  min-width: 0;
}

#title {
  grid-column: 2;
  justify-self: center;
  flex-shrink: 0;
  margin: 0;
  text-align: center;
  white-space: nowrap;
}

.title-logo {
  display: block;
  height: 76px;
  width: auto;
  max-width: none;
  flex-shrink: 0;
  object-fit: contain;
}

.nav-right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  justify-self: end;
  gap: 0.45rem;
  min-width: 0;
}

@media (max-width: 1360px) {
  #nav-links { column-gap: 1.25rem; padding: 0 1.25rem; }
  .nav-left, .nav-right { gap: 0.35rem; }
  .title-logo { height: 60px; }
  #nav-links :global(.nav-button) {
    padding: 0.45rem 0.68rem;
    font-size: 0.74rem;
    letter-spacing: 0.07em;
  }
}

@media (min-width: 821px) and (max-width: 1060px) {
  #nav-links { column-gap: 0.65rem; padding: 0 0.75rem; }
  .nav-left, .nav-right { gap: 0.2rem; }
  .title-logo { height: 46px; }
  #nav-links :global(.nav-button) {
    padding: 0.32rem 0.42rem;
    font-size: 0.56rem;
    letter-spacing: 0.02em;
    border-width: 1.5px;
    box-shadow: 2px 2px 0 #0a0a0a;
  }
}

@media (max-width: 820px) {
  #nav-links {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    padding: 0 0.5rem;
  }
  #title { order: -1; }
  .title-logo { height: 42px; }
  .nav-left, .nav-right { justify-content: center; flex-wrap: wrap; gap: 0.3rem; }
  #nav-links :global(.nav-button) {
    padding: 0.36rem 0.5rem;
    font-size: 0.6rem;
    letter-spacing: 0.04em;
    box-shadow: 2px 2px 0 #0a0a0a;
  }
}
</style>
