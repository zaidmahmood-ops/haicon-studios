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
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.55rem 0.9rem;
  background-color: #ffffff;
  color: #0a0a0a;
  border: 2px solid #0a0a0a;
  border-radius: 0;
  font-family: 'Anton', Impact, 'Arial Black', sans-serif;
  font-size: 0.85rem;
  font-weight: 900;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: 3px 3px 0 #0a0a0a;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  transition:
    background-color 0.16s ease,
    color 0.16s ease,
    box-shadow 0.16s ease,
    transform 0.16s ease;
}

.nav-button:hover,
.nav-button:focus-visible {
  background-color: #0a0a0a;
  color: #ffffff;
  box-shadow: 5px 5px 0 #0a0a0a;
  transform: translate(-1px, -1px);
  outline: none;
}

.nav-button:focus-visible {
  outline: 2px solid #0a0a0a;
  outline-offset: 2px;
}

.nav-button:active {
  transform: translate(2px, 2px);
  box-shadow: 1px 1px 0 #0a0a0a;
}

.nav-button.center-button1 {
  padding: 1.365rem 2.31rem;
  font-size: 1.8rem;
  color: white;
  position: relative;
  z-index: 2;
  background-color: transparent;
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
}

.nav-button.center-button2:hover {
  background-color: rgb(255, 42, 4);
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