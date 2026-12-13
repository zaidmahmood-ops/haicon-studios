<script>

let {
    variant = 'default',
    ariaLabel,
    onclick,
    children
  } = $props();
</script>

<button
  type="button"
  class="nav-button {variant}"
  aria-label={ariaLabel}
  {onclick}
>
  {@render children()}
</button>


<style>

.nav-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.55rem 0.9rem;
  background-color: #ffffff;
  color: #0a0a0a;
  border: none;
  border-radius: 0;
  font-family: 'Anton', Impact, 'Arial Black', sans-serif;
  font-size: 1.04rem;
  font-weight: 900;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
}

.nav-button::after {
  content: '';
  position: absolute;
  left: 0.9rem;
  right: 0.9rem;
  bottom: 0.22rem;
  height: 2px;
  background-color: #0a0a0a;
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.2s cubic-bezier(0.25, 1, 0.5, 1);
  pointer-events: none;
}

.nav-button:hover::after,
.nav-button:focus-visible::after {
  transform: scaleX(1);
}

.nav-button:focus-visible {
  outline: 2px solid #0a0a0a;
  outline-offset: 2px;
}

.nav-button:active {
  opacity: 0.7;
}

.nav-button.center-button1 {
  padding: 1.365rem 2.31rem;
  font-size: 1.8rem;
  color: white;
  position: relative;
  z-index: 2;
  background-color: transparent;
  outline: 2px solid black;
  border-radius: 0;
  box-shadow: 5px 5px 0 #0a0a0a;
}

.nav-button.center-button1:hover {
  background-color: black;
  color: #ffffff;
}

.nav-button.center-button2 {
  padding: 1.16025rem 1.9635rem;
  font-size: 1.53rem;
  color: black;
  position: relative;
  z-index: 2;
  background-color: rgb(252, 145, 5);
  outline: 2px solid black;
  border-radius: 0;
  box-shadow: 5px 5px 0 #0a0a0a;
}

.nav-button.center-button2:hover {
  background-color: rgb(255, 42, 4);
}

/* Disable underline on hero/center buttons */
.nav-button.center-button1::after,
.nav-button.center-button2::after {
  content: none;
  display: none;
}

.nav-button.icons {
  font-size: em;
}
/* .nav-button.special-offers {
  background-color: rgb(201, 5, 5);
  color: white;
}

.nav-button.special-offers:hover {
  background-color: #0a0a0a;
  color: #ffffff;
  box-shadow: 5px 5px 0 #0a0a0a;
  transform: translate(-1px, -1px);
  outline: none;

}

*/

</style>