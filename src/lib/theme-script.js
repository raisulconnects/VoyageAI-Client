export const KEY = "voyageai:theme"; // "light" or "dark"; missing means follow the device
export const DARK = "(prefers-color-scheme: dark)";

// Runs in <head> before the first paint so the page never flashes the wrong theme.
export const themeScript = `(function(){var t;try{t=localStorage.getItem("${KEY}")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("${DARK}").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;
