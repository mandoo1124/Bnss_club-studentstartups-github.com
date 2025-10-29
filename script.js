(function () {
  const DISPLAY_ID = "countDisplay";
  const BUTTON_ID = "clickBtn";
  const RESET_ID = "resetBtn";
  const STORE_KEY = "ss_click_count";

  const display = document.getElementById(DISPLAY_ID);
  const button = document.getElementById(BUTTON_ID);
  const reset = document.getElementById(RESET_ID);

  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();

  const getCount = () => Number(localStorage.getItem(STORE_KEY) || 0);
  const setCount = (n) => localStorage.setItem(STORE_KEY, String(n));

  const render = () => {
    display.textContent = getCount();
  };

  button.addEventListener("click", () => {
    const next = getCount() + 1;
    setCount(next);
    render();
  });

  reset.addEventListener("click", () => {
    setCount(0);
    render();
  });

  render();

  // ✅ Current Time Clock
  function updateTime() {
    const now = new Date();
    const formatted = now.toLocaleTimeString(); 
    document.getElementById("timeDisplay").textContent = formatted;
  }

  setInterval(updateTime, 1000);
  updateTime();
})();
