<script>
  import NavButton from './NavButton.svelte';
  import NavDropdown from './NavDropdown.svelte';
  import { navMenus } from '../data/navMenus.js';

  let { navigateTo = () => {}, haiconTitleSvg = '' } = $props();

  let activeMenu = $state(null);
  let lastMenuKey = $state('collections');
  let closeTimer = null;

  const currentMenu = $derived(navMenus[activeMenu ?? lastMenuKey]);

  function openMenu(menuKey) {
    clearTimeout(closeTimer);
    lastMenuKey = menuKey;
    activeMenu = menuKey;
  }

  function scheduleClose() {
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => {
      activeMenu = null;
    }, 120);
  }

  function handleDropdownNavigate(target) {
    clearTimeout(closeTimer);
    activeMenu = null;
    navigateTo(target);
  }
</script>

<header id="site-header">
  <nav id="nav-links" aria-label="Primary">
    <h1 id="title">
      <button
        type="button"
        class="title-button"
        aria-label="Haicon Studios"
        onclick={() => handleDropdownNavigate('homepage')}
      >
        <img
          src={haiconTitleSvg}
          alt="Haicon Studios"
          class="title-logo"
        />
      </button>
    </h1>

    <div class="nav-center">
      <div
        class="nav-item-wrap"
        role="group"
        onmouseenter={() => openMenu('collections')}
        onmouseleave={scheduleClose}
        onfocusin={() => openMenu('collections')}
        onfocusout={scheduleClose}
      >
        <NavButton
          ariaLabel="Our Collection"
          onclick={() => handleDropdownNavigate('collection')}
        >
          Collections
        </NavButton>
      </div>

      <div
        class="nav-item-wrap"
        role="group"
        onmouseenter={() => openMenu('special-offers')}
        onmouseleave={scheduleClose}
        onfocusin={() => openMenu('special-offers')}
        onfocusout={scheduleClose}
      >
        <NavButton
          variant="special-offers"
          ariaLabel="Special Offers"
          onclick={() => handleDropdownNavigate('special-offers')}
        >
          Special Offers
        </NavButton>
      </div>
    </div>

    <div class="nav-right">
      <NavButton
        variant="icons"
        ariaLabel="Account"
        onclick={() => handleDropdownNavigate('account')}
      >
        <!-- Account / Login Icon (30x30, inherits hover color) -->
        <svg
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.2"
          stroke-linecap="square"
          stroke-linejoin="miter"
          aria-hidden="true"
        >
          <rect x="8.5" y="3.5" width="7" height="7" />
          <path d="M4.5 20.5V16.5L7.5 13.5H16.5L19.5 16.5V20.5" />
        </svg>
      </NavButton>

      <NavButton
        variant="icons"
        ariaLabel="Cart"
        onclick={() => handleDropdownNavigate('cart')}
      >
        <!-- Cart Icon (30x30, inherits hover color) -->
        <svg
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.2"
          aria-hidden="true"
        >
          <path d="M2 4H5L7.5 16H19.5L22 7H6" />
          <rect x="7.5" y="18.5" width="2.5" height="2.5" fill="currentColor" stroke="none" />
          <rect x="17" y="18.5" width="2.5" height="2.5" fill="currentColor" stroke="none" />
        </svg>
      </NavButton>
    </div>
  </nav>

  <div
    class="dropdown-anchor"
    role="group"
    onmouseenter={() => {
      if (activeMenu) openMenu(activeMenu);
    }}
    onmouseleave={scheduleClose}
    onfocusin={() => {
      if (activeMenu) openMenu(activeMenu);
    }}
    onfocusout={scheduleClose}
  >
    <NavDropdown
      menu={currentMenu}
      open={activeMenu !== null}
      onSelect={handleDropdownNavigate}
    />
  </div>
</header>

<style>
  #site-header {
    position: relative;
    z-index: 40;
  }

  .nav-item-wrap {
    position: relative;
    display: flex;
    align-items: center;
  }

  .title-button {
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
  }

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

  #title {
    grid-column: 2;
    grid-row: 1;
    justify-self: center;
    flex-shrink: 0;
    margin: 0;
    text-align: center;
    white-space: nowrap;
  }

  .title-logo {
    display: block;
    height: 66px;
    width: auto;
    max-width: none;
    flex-shrink: 0;
    object-fit: contain;
  }

  .nav-center {
    grid-column: 1;
    grid-row: 1;
    justify-self: start;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    min-width: 0;
  }

  .nav-right {
    grid-column: 3;
    grid-row: 1;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    justify-self: end;
    gap: 0.45rem;
    min-width: 0;
  }

  @media (max-width: 1360px) {
    #nav-links {
      column-gap: 1.25rem;
      padding: 0 1.25rem;
    }
    .nav-center,
    .nav-right {
      gap: 0.35rem;
    }
    .title-logo {
      height: 60px;
    }
    #nav-links :global(.nav-button) {
      padding: 0.45rem 0.68rem;
      font-size: 0.74rem;
      letter-spacing: 0.07em;
    }
  }

  @media (min-width: 821px) and (max-width: 1060px) {
    #nav-links {
      column-gap: 0.65rem;
      padding: 0 0.75rem;
    }
    .nav-center,
    .nav-right {
      gap: 0.25rem;
    }
    .title-logo {
      height: 46px;
    }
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
      display: grid;
      grid-template-columns: 1fr auto;
      grid-template-areas:
        'logo icons'
        'nav nav';
      align-items: center;
      row-gap: 0.5rem;
      column-gap: 0.5rem;
      padding: 0 0.75rem;
    }
    #title {
      grid-area: logo;
      grid-column: auto;
      grid-row: auto;
      justify-self: start;
    }
    .title-logo {
      height: 42px;
    }
    .nav-right {
      grid-area: icons;
      grid-column: auto;
      grid-row: auto;
      justify-self: end;
      gap: 0.25rem;
    }
    .nav-center {
      grid-area: nav;
      grid-column: auto;
      grid-row: auto;
      justify-self: center;
      flex-wrap: wrap;
      gap: 0.35rem;
    }
    #nav-links :global(.nav-button) {
      padding: 0.36rem 0.5rem;
      font-size: 0.6rem;
      letter-spacing: 0.04em;
      box-shadow: 2px 2px 0 #0a0a0a;
    }
  }
</style>