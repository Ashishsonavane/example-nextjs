import { bench, describe } from "vitest";
import { siteConfig } from "../config/site";

describe("Site config operations", () => {
  bench("access site config name", () => {
    const _name = siteConfig.name;
  });

  bench("iterate navigation items", () => {
    for (const item of siteConfig.mainNav) {
      const _href = item.href;
      const _title = item.title;
    }
  });

  bench("find navigation item by key", () => {
    siteConfig.mainNav.find((item) => item.key === "signup");
  });

  bench("filter navigation items", () => {
    siteConfig.mainNav.filter((item) => item.key !== "home");
  });

  bench("map navigation hrefs", () => {
    siteConfig.mainNav.map((item) => item.href);
  });
});
