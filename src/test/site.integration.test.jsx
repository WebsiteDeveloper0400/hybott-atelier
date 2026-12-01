// INTEGRATION — the whole app (header, routes, features, footer) used like a visitor would.
import { describe, it, expect, vi } from "vitest";
import { render, screen, within, fireEvent, act, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { renderToString } from "react-dom/server";
import { hydrateRoot } from "react-dom/client";
import { StaticRouter } from "react-router-dom/server";
import App from "../App.jsx";
import { render as ssrRender, prerenderRoutes } from "../entry-server.jsx";

const renderAt = (url = "/") => {
  const user = userEvent.setup();
  return { user, ...render(<MemoryRouter initialEntries={[url]}><App /></MemoryRouter>) };
};
const isoDaysAhead = (n) => {
  const d = new Date(); d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

describe("Home", () => {
  it("shows the hero and six category arches that open filtered product lists", async () => {
    const { user } = renderAt("/");
    expect(screen.getByRole("heading", { level: 1, name: /Quiet luxury/ })).toBeInTheDocument();
    const arches = screen.getAllByRole("link").filter((a) => a.className === "arch-card");
    expect(arches).toHaveLength(6);
    await user.click(arches.find((a) => a.textContent === "Kitchen & coffee"));
    expect(await screen.findByRole("heading", { level: 1, name: "Kitchen & coffee" })).toBeInTheDocument();
    expect(screen.getByTestId("count")).toHaveTextContent("3 products");
  });

  it("Shop the room: hotspots and room tabs change the product card", async () => {
    const { user } = renderAt("/");
    const card = screen.getByTestId("room-card");
    expect(within(card).getByRole("heading", { name: "AIR Chill 1.5T" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /show AIR Clean 600/ }));
    expect(within(card).getByRole("heading", { name: "AIR Clean 600" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /show AIR Clean 600/ })).toHaveAttribute("aria-pressed", "true");
    await user.click(screen.getByRole("tab", { name: "Kitchen" }));
    expect(within(card).getByRole("heading", { name: "SENSE Cool 680" })).toBeInTheDocument();
    expect(within(card).getByText(/1 of 3/)).toBeInTheDocument();
  });
});

describe("Smart tools", () => {
  it("finder updates the match and links to the product", async () => {
    const { user } = renderAt("/tools");
    const result = screen.getByTestId("finder-result");
    expect(result).toHaveTextContent("SENSE Cool 520");
    await user.click(screen.getByRole("button", { name: "Laundry" }));
    await user.click(screen.getByRole("button", { name: "1–2" }));
    expect(result).toHaveTextContent("PRO Wash 7");
    await user.click(result);
    expect(await screen.findByRole("heading", { level: 1, name: "PRO Wash 7" })).toBeInTheDocument();
  });

  it("energy calculator reacts to appliance, sliders and tariff", async () => {
    const { user } = renderAt("/tools");
    expect(screen.getByTestId("energy-rupees")).toHaveTextContent("₹17,520");
    fireEvent.change(screen.getByLabelText("Hours a day"), { target: { value: "4" } });
    expect(screen.getByTestId("energy-rupees")).toHaveTextContent("₹8,760");
    fireEvent.change(screen.getByLabelText(/Electricity tariff/), { target: { value: "10" } });
    expect(screen.getByTestId("energy-rupees")).toHaveTextContent("₹10,950");
    await user.click(screen.getByRole("button", { name: "Washing machine" }));
    expect(screen.getByLabelText("Washes a week")).toHaveValue("5");
    expect(screen.getByTestId("energy-units")).toHaveTextContent("169");
  });

  it("fit checker flags too-wide models and recovers when the space grows", async () => {
    const { user } = renderAt("/tools");
    const rows = () => screen.getAllByTestId("fit-row").map((r) => r.textContent);
    expect(rows()).toEqual(["SENSE Cool 680Too wide", "SENSE Cool 520Fits", "PURE Fresh 260Fits"]);
    const width = screen.getByLabelText("Width (cm)");
    await user.clear(width); await user.type(width, "100");
    expect(rows()[0]).toBe("SENSE Cool 680Too deep"); // 71.6 cm + 5 cm airflow gap > 75 cm
    const depth = screen.getByLabelText("Depth (cm)");
    await user.clear(depth); await user.type(depth, "80");
    expect(rows()[0]).toBe("SENSE Cool 680Fits");
    await user.clear(width);
    expect(rows().every((r) => r.endsWith("Check sizes"))).toBe(true);
  });
});

describe("Products", () => {
  it("filters by category from the URL, sorts, and searches with an empty state", async () => {
    const { user } = renderAt("/products?category=refrigerators&sort=price-asc");
    expect(await screen.findByRole("heading", { level: 1, name: "Refrigerators" })).toBeInTheDocument();
    const names = screen.getAllByTestId("product-card").map((c) => c.querySelector(".name").textContent);
    expect(names).toEqual(["PURE Fresh 260", "SENSE Cool 520", "SENSE Cool 680"]);
    await user.click(screen.getByRole("button", { name: "All" }));
    await user.type(screen.getByLabelText("Search products"), "zzz");
    expect(screen.getByText(/Nothing matches/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Show all products" }));
    expect(screen.getAllByTestId("product-card")).toHaveLength(13);
  });

  it("product page: finish switcher, its own fit check, and demo link pre-fills the form", async () => {
    const { user } = renderAt("/products/sense-cool-680");
    expect(screen.getByRole("img", { name: "SENSE Cool 680 in Brushed Steel" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Obsidian" }));
    expect(screen.getByRole("img", { name: "SENSE Cool 680 in Obsidian" })).toBeInTheDocument();
    expect(screen.getAllByTestId("fit-row")).toHaveLength(1);
    await user.click(screen.getByRole("link", { name: "See it in a showroom" }));
    await waitFor(() => expect(screen.getByLabelText("I'd like to see")).toHaveValue("refrigerators"));
  });
});

describe("Demo booking", () => {
  it("shows errors, then confirms a valid booking", async () => {
    const { user } = renderAt("/demo");
    await user.click(screen.getByRole("button", { name: "Request my demo" }));
    expect(screen.getByText("Enter a 10-digit mobile number")).toBeInTheDocument();
    expect(screen.getByLabelText("Full name")).toHaveAttribute("aria-invalid", "true");
    await user.type(screen.getByLabelText("Full name"), "Asha Rao");
    await user.type(screen.getByLabelText("Mobile number"), "9876543210");
    await user.type(screen.getByLabelText("Email"), "asha@mail.com");
    await user.selectOptions(screen.getByLabelText("Showroom city"), "Pune");
    fireEvent.change(screen.getByLabelText("Preferred date"), { target: { value: isoDaysAhead(3) } });
    await user.selectOptions(screen.getByLabelText("I'd like to see"), "kitchen");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: "Request my demo" }));
    expect(screen.getByRole("status")).toHaveTextContent("Thank you, Asha.");
    expect(screen.getByRole("status")).toHaveTextContent("Pune showroom");
  });
});

describe("Site-wide", () => {
  it("dark mode toggle switches the theme and remembers it", async () => {
    const { user } = renderAt("/");
    await user.click(screen.getByTestId("theme-toggle"));
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem("hb_theme")).toBe("dark");
    expect(screen.getByTestId("theme-toggle")).toHaveAccessibleName("Switch to light mode");
  });

  it("phone menu closes itself after you pick a page", async () => {
    const { user } = renderAt("/");
    const btn = screen.getByRole("button", { name: "Menu" });
    await user.click(btn);
    expect(btn).toHaveAttribute("aria-expanded", "true");
    await user.click(within(screen.getByRole("navigation", { name: "Mobile" })).getByRole("link", { name: "Support" }));
    expect(screen.getByRole("heading", { level: 1, name: "How can we help?" })).toBeInTheDocument();
    expect(btn).toHaveAttribute("aria-expanded", "false");
  });

  it("each page sets its own browser title", async () => {
    renderAt("/products/chef-brew-x");
    await waitFor(() => expect(document.title).toMatch(/^CHEF Brew X/));
  });

  it.each(["/nope", "/products/nope"])("%s shows the 404 page", (url) => {
    renderAt(url);
    expect(screen.getByRole("heading", { level: 1, name: "This room is empty." })).toBeInTheDocument();
  });
});

describe("Pre-rendering for Google (SSR → hydration)", () => {
  it("every route renders to HTML on the server with exactly one <h1>", () => {
    for (const url of prerenderRoutes()) {
      const html = ssrRender(url);
      expect((html.match(/<h1/g) || []).length, url).toBe(1);
    }
  });

  it.each(["/", "/products", "/products/sense-cool-680", "/tools", "/demo", "/support"])("%s hydrates with no mismatch", async (url) => {
    const errors = [];
    const spy = vi.spyOn(console, "error").mockImplementation((...a) => errors.push(a.join(" ")));
    const el = document.createElement("div");
    el.innerHTML = renderToString(<StaticRouter location={url}><App /></StaticRouter>);
    document.body.appendChild(el);
    await act(async () => { hydrateRoot(el, <MemoryRouter initialEntries={[url]}><App /></MemoryRouter>, { onRecoverableError: (e) => errors.push(String(e)) }); });
    spy.mockRestore();
    el.remove();
    expect(errors.filter((e) => /hydrat|did not match|mismatch/i.test(e))).toEqual([]);
  });
});
