if ("IntersectionObserver" in window) {
  const stageObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("stage-visible");
      stageObserver.unobserve(entry.target);
    }
  }, { threshold: .2 });
  for (const step of document.querySelectorAll(".iv-kit .steps li")) stageObserver.observe(step);
}


for (const sample of document.querySelectorAll(".iv-kit .workshop")) {
  const button = sample.querySelector("button");
  const plan = sample.querySelector("img");
  const state = sample.querySelector("output");
  button.hidden = false;
  button.addEventListener("click", () => {
    const stopped = button.dataset.stopped !== "true";
    button.dataset.stopped = String(stopped);
    plan.src = stopped ? plan.dataset.stop : plan.dataset.normal;
    state.textContent = stopped ? state.dataset.stop : state.dataset.normal;
    button.textContent = stopped ? button.dataset.reset : button.dataset.set;
  });
}
