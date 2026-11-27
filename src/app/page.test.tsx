import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CHAPTERS } from "@/content/chapters";
import HomePage from "./page";

describe("HomePage (v4 V/S Monograph)", () => {
  it("renders the variable-width cover hero, portrait panel, Contents TOC, five VS chapters, and Author's Note", () => {
    render(<HomePage />);

    const heroHeading = screen.getByRole("heading", { level: 1 });
    expect(heroHeading).toHaveTextContent(/Venkateswara/i);
    expect(heroHeading).toHaveTextContent(/vs\. the silent failure\./i);
    expect(heroHeading).toHaveTextContent(/Sahu/i);

    expect(
      screen.getByAltText(
        /Editorial halftone portrait of Venkateswara Sahu — inspect with optical loupe/i,
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByText(/VENKATESWARA SAHU — Applied AI\/ML Engineer\. Finds the leak\./i),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 2, name: /Five Fights/i }),
    ).toBeInTheDocument();

    for (const chapter of CHAPTERS) {
      expect(
        screen.getByRole("heading", { level: 2, name: chapter.title }),
      ).toBeInTheDocument();
      expect(
        screen.getAllByText(new RegExp(`vs\\.\\s*${chapter.antagonist}`, "i"))
          .length,
      ).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(chapter.impactHeadline).length).toBeGreaterThanOrEqual(1);
    }

    expect(
      screen.getAllByText(/ILLUSTRATION · not system output/i),
    ).toHaveLength(CHAPTERS.length);

    expect(
      screen.getByRole("heading", { level: 2, name: /Systems & Tolerances/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /Track Record/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /Author's Note/i }),
    ).toBeInTheDocument();
  });
});
