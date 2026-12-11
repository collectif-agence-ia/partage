const signature = document.querySelector(".signature");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let signatureInView = false;
let activeAnimations = [];
let nextCycle;

function stopSequence() {
  window.clearTimeout(nextCycle);
  for (const animation of activeAnimations) animation.cancel();
  activeAnimations = [];
}

function animateLayer(selector, frames, duration) {
  const layer = signature.querySelector(selector);
  return layer.animate(frames, { duration, fill: "none", easing: "linear" });
}

function playSequence(firstEntrance = true) {
  stopSequence();
  if (document.hidden || !signatureInView || reduceMotion.matches) return;

  const easing = "cubic-bezier(.40,0,.19,1)";
  const frontFold = "translate3d(-17%,8%,0) rotate(-17deg) rotateY(-77deg)";
  const backFold = "translate3d(22%,-14%,0) rotate(21deg) rotateY(62deg)";
  const resting = "translate3d(0,0,0) rotate(0deg) rotateY(0deg)";
  const duration = 4600;
  function leafFrames(folded, settleOffset, overshoot) {
    return [
      { transform: firstEntrance ? folded : resting, offset: 0, easing },
      { transform: folded, offset: firstEntrance ? .08 : .26, easing: "cubic-bezier(.40,.02,.15,1)" },
      { transform: overshoot, offset: settleOffset, easing: "cubic-bezier(.25,.68,.4,1)" },
      { transform: resting, offset: .86 }, { transform: resting }
    ];
  }
  activeAnimations = [
    animateLayer(".leaf-back", leafFrames(backFold, .62, "translate3d(-1%,1%,0) rotate(-1deg) rotateY(-2deg)"), duration),
    animateLayer(".leaf-front", leafFrames(frontFold, .74, "translate3d(.4%,-.4%,0) rotate(.6deg) rotateY(1deg)"), duration),
    animateLayer(".ground-shadow", [
      { transform: firstEntrance ? "scaleX(.65)" : "none", opacity: firstEntrance ? .3 : .68, easing },
      { transform: "scaleX(.65)", opacity: .3, offset: .26, easing },
      { transform: "none", opacity: .68, offset: .80 }, { transform: "none", opacity: .68 }
    ], duration),
    animateLayer(".light-pass", [
      { transform: "translateX(0px)", opacity: 0 }, { transform: "translateX(0px)", opacity: 0, offset: .25 },
      { opacity: 1, offset: .45 }, { transform: "translateX(380px)", opacity: 0, offset: .85 },
      { transform: "translateX(380px)", opacity: 0 }
    ], duration),
    animateLayer(".wordmark", [
      { opacity: firstEntrance ? .04 : 1, transform: firstEntrance ? "translateY(12px)" : "none", easing },
      { opacity: .04, transform: "translateY(12px)", offset: .26 },
      { opacity: .04, transform: "translateY(12px)", offset: .39, easing },
      { opacity: 1, transform: "none", offset: .88 }, { opacity: 1, transform: "none" }
    ], duration)
  ];
  // The strokes settle into the crease as the two panels meet.
  const strokes = signature.querySelectorAll(".crease-lines path");
  strokes.forEach((stroke, index) => {
    const direction = index % 2 ? 1 : -1;
    const spread = `translate(${direction * (14 + index * 3)}px, ${(index - 2) * 11}px) rotate(${direction * 36}deg)`;
    activeAnimations.push(stroke.animate([
      { transform: spread, opacity: 0 },
      { transform: spread, opacity: 0, offset: .08 },
      { transform: spread, opacity: .72, offset: .23, easing },
      { transform: "none", opacity: .8, offset: .53 + index * .016 },
      { transform: "none", opacity: 0, offset: .73 + index * .016 },
      { transform: "none", opacity: 0 }
    ], { duration }));
  });
  nextCycle = window.setTimeout(() => playSequence(false), duration + 4000);
}

if (typeof signature.animate === "function" && "IntersectionObserver" in window) {
  const syncMotion = () => playSequence();
  new IntersectionObserver(([entry]) => {
    signatureInView = entry.isIntersecting && entry.intersectionRatio >= .45;
    syncMotion();
  }, { threshold: [0, .45] }).observe(signature);
  document.addEventListener("visibilitychange", syncMotion);
  window.addEventListener("pageshow", syncMotion);
  reduceMotion.addEventListener("change", syncMotion);
}
