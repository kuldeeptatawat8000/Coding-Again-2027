let parent = document.querySelector(".parent");
let button = document.querySelector("button");
function createToster(config) {
  return function createChild(content) {
    let child = document.createElement("div");

    child.classList.add("child");
    child.textContent = content;

    parent.appendChild(child);

    setTimeout(() => {
      child.remove();
    }, config.duraction * 1000);
  };
}

button.addEventListener("click", () => {
  let toster = createToster({
    duraction: 3,
  });

  toster("Start Download!");
  button.textContent = "Downloading...";

  setTimeout(() => {
    toster("Downloaded Completed!");
    button.textContent = "Complete Download!.";
    setTimeout(() => {
      button.textContent = "Download Again!";
    }, 3000);
  }, 3000);
});
