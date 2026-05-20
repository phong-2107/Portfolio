export const HOME_ANCHOR = "hero";

declare global {
  interface Window {
    fullpage_api?: {
      moveTo: (anchor: string | number, slide?: number) => void;
      getActiveSection?: () => { anchor?: string; index?: number };
    };
  }
}

export function scrollToHomeTop() {
  if (window.fullpage_api?.moveTo) {
    window.fullpage_api.moveTo(HOME_ANCHOR);
    return;
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

export function moveToSection(anchor: string) {
  if (window.fullpage_api?.moveTo) {
    window.fullpage_api.moveTo(anchor);
    return;
  }

  const target = document.querySelector<HTMLElement>(`.${anchor}, #${anchor}`);

  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
