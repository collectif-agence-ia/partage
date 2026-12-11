const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const pyramid = document.querySelector(".pyramid");
if (typeof pyramid.animate === "function" && "IntersectionObserver" in window) {
  const tiers = [...pyramid.querySelectorAll(".pyramid-tier")].reverse();
  const animations = [];
  let inView = false;

  function syncPyramid() {
    for (const animation of animations) animation.cancel();
    animations.length = 0;
    if (!inView || document.hidden || reduceMotion.matches) return;

    const startTime = document.timeline.currentTime;
    function animateTogether(element, frames) {
      const animation = element.animate(frames, { duration: 9200, iterations: Infinity });
      if (startTime !== null) animation.startTime = startTime;
      animations.push(animation);
    }

    tiers.forEach((tier, index) => {
      const entry = .015 + index * .105;
      const raised = "translateY(-1.3rem)";
      animateTogether(tier, [
        { offset: 0, opacity: 0, transform: raised },
        { offset: entry, opacity: 0, transform: raised, easing: "cubic-bezier(.28,.65,.36,1)" },
        { offset: entry + .084, opacity: 1, transform: "translateY(1.5px)", easing: "ease-out" },
        { offset: entry + .12, opacity: 1, transform: "none" },
        { offset: .90, opacity: 1, transform: "none", easing: "ease-in-out" },
        { offset: .985, opacity: 0, transform: "none" },
        { offset: 1, opacity: 0, transform: "none" }
      ]);
    });

    // The light and check mark appear as the final tier settles.
    animateTogether(pyramid.querySelector(".cap-glint"), [
      { offset: 0, opacity: 0, transform: "translateX(-22%)" },
      { offset: .435, opacity: 0, transform: "translateX(-22%)" },
      { offset: .49, opacity: 1 },
      { offset: .565, opacity: 0, transform: "translateX(22%)" },
      { offset: 1, opacity: 0, transform: "translateX(22%)" }
    ]);
    animateTogether(pyramid.querySelector(".pyramid-seal"), [
      { offset: 0, opacity: 0, transform: "translateY(.25rem) scale(.8)" },
      { offset: .45, opacity: 0, transform: "translateY(.25rem) scale(.8)", easing: "ease-out" },
      { offset: .50, opacity: 1, transform: "none" },
      { offset: .63, opacity: 1, transform: "none", easing: "ease-in" },
      { offset: .70, opacity: 0, transform: "translateY(-.1rem)" },
      { offset: 1, opacity: 0, transform: "translateY(-.1rem)" }
    ]);
  }

  // Start only once the visitor can see the build, including its base.
  new IntersectionObserver(([entry]) => {
    const visible = entry.intersectionRatio >= .65;
    if (visible === inView) return;
    inView = visible;
    syncPyramid();
  }, { threshold: .65 }).observe(pyramid);
  reduceMotion.addEventListener("change", syncPyramid);
  document.addEventListener("visibilitychange", syncPyramid);
}
