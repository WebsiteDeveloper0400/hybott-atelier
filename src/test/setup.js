import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

afterEach(() => { cleanup(); localStorage.clear(); document.documentElement.removeAttribute("data-theme"); });
// Behave like modern Chrome, where scrollTo() returns a Promise (lesson from site 1).
window.scrollTo = () => Promise.resolve();
Element.prototype.scrollIntoView = function () {};
window.matchMedia = window.matchMedia || ((q) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {} }));
