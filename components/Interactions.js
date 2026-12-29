"use client";
import { useEffect } from "react";
export default function Interactions() {
  useEffect(() => {
    const controller = new AbortController();
    function listen(element, type, callback) {
      element.addEventListener(type, callback, { signal: controller.signal });
    }
    if (document.querySelector("body")) {
      const menuToggle = document.querySelector(".menu-toggle");
      const mainLinks = document.querySelector("#main-links");
      const dropdowns = [...mainLinks.querySelectorAll("details")];
      const dialog = document.querySelector("#site-dialog");
      const title = document.querySelector("#dialog-title");
      const copy = document.querySelector("#dialog-copy");
      const searchPanel = document.querySelector("#search-panel");
      const searchInput = document.querySelector("#site-search");
      const results = document.querySelector("#search-results");
      const topics = [...document.querySelectorAll("[data-topic]")];
      const panels = {
        schedule: [
          "Upcoming Workshops",
          "Workshop dates and registration details will be listed here when available.",
        ],
        submission: [
          "Submit Your Art",
          "Submissions will open when the journal’s submission form is connected.",
        ],
        about: [
          "About Think Art Press",
          "Think Art Press is an international art and wellness journal for artists, young creators and curious readers.",
        ],
        vision: [
          "Our Vision & Mission",
          "We bring art, creativity, wellness and environmental awareness together to support a healthier and kinder world.",
        ],
        editorial: [
          "Editorial Team",
          "Editorial team profiles will appear here when available.",
        ],
        search: ["Search the journal", "Find a topic on this homepage."],
      };

      function closeMenu() {
        mainLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        dropdowns.forEach((dropdown) => {
          dropdown.open = false;
        });
      }

      listen(menuToggle, "click", () => {
        if (mainLinks.classList.contains("is-open")) {
          closeMenu();
          return;
        }
        mainLinks.classList.add("is-open");
        menuToggle.setAttribute("aria-expanded", "true");
      });

      dropdowns.forEach((dropdown) => {
        listen(dropdown, "toggle", () => {
          if (dropdown.open)
            dropdowns
              .filter((item) => item !== dropdown)
              .forEach((item) => {
                item.open = false;
              });
        });
      });

      listen(document, "click", (event) => {
        if (!event.target.closest(".navigation")) closeMenu();
        if (event.target.closest("#main-links a, #main-links button"))
          closeMenu();
      });

      function showDialog(heading, description, search = false) {
        title.textContent = heading;
        copy.textContent = description;
        searchPanel.hidden = !search;
        dialog.showModal();
        if (search) {
          searchInput.value = "";
          renderResults();
          searchInput.focus();
        }
      }

      document.querySelectorAll("[data-open]").forEach((button) => {
        listen(button, "click", () => {
          const key = button.dataset.open;
          showDialog(...panels[key], key === "search");
        });
      });

      topics.forEach((topic) => {
        listen(topic, "click", (event) => {
          if (topic.hash !== "#" + topic.id) return;
          event.preventDefault();
          showDialog(topic.dataset.topic, topic.dataset.copy + ".");
        });
      });

      function renderResults() {
        const words = searchInput.value.toLowerCase().trim().split(/\s+/);
        const matches = topics.filter((topic) => {
          const text = (
            topic.dataset.topic +
            " " +
            topic.dataset.copy
          ).toLowerCase();
          return words.every((word) => text.includes(word));
        });
        results.replaceChildren();
        matches.forEach((topic) => {
          const row = document.createElement("li");
          const link = document.createElement("a");
          link.textContent = topic.dataset.topic;
          link.href = topic.getAttribute("href");
          link.addEventListener("click", () => {
            dialog.close();
            if (topic.id && topic.hash === "#" + topic.id) {
              requestAnimationFrame(() => topic.focus({ preventScroll: true }));
            }
          });
          row.append(link);
          results.append(row);
        });
        if (!matches.length) {
          const row = document.createElement("li");
          row.textContent = "No matching topics.";
          results.append(row);
        }
      }

      listen(searchInput, "input", renderResults);

      listen(document.querySelector("#newsletter-form"), "submit", (event) => {
        event.preventDefault();
        const status = document.querySelector("#newsletter-status");
        status.textContent =
          "Newsletter signup will open when a mailing list is connected.";
        status.hidden = false;
      });
    }
    if (document.querySelector("[data-filters]")) {
      const filters = document.querySelector("[data-filters]");
      const cards = [...document.querySelectorAll("[data-category]")];
      const status = document.querySelector("[data-filter-status]");
      const emptyState = document.querySelector("[data-filter-empty]");
      const filterButtons = [...filters.querySelectorAll("[data-filter]")];
      const masthead = document.querySelector(".news-masthead");
      const editionTitle = masthead?.querySelector("h2");

      filters.hidden = false;
      listen(filters, "click", (event) => {
        const selected = event.target.closest("[data-filter]");
        if (!selected) return;

        const category = selected.dataset.filter;
        if (masthead) {
          masthead.hidden = category === "all";
          editionTitle.textContent =
            selected.dataset.editionTitle || selected.textContent.trim();
        }
        filterButtons.forEach((button) =>
          button.setAttribute("aria-pressed", String(button === selected)),
        );
        cards.forEach((card) => {
          card.hidden =
            category === "all"
              ? card.hasAttribute("data-category-only")
              : !card.dataset.category.split(/\s+/).includes(category);
        });
        const visibleCount = cards.filter((card) => !card.hidden).length;
        if (emptyState) emptyState.hidden = visibleCount !== 0;
        status.textContent =
          visibleCount === 1
            ? "1 result shown."
            : `${visibleCount} results shown.`;
      });
    }
    if (document.querySelector("#artist-video-dialog")) {
      const artistVideoDialog = document.querySelector("#artist-video-dialog");
      const artistVideoTitle = document.querySelector("#artist-video-title");
      const artistVideoPlayer = document.querySelector("#artist-video-player");
      const artistVideoLocalNote = document.querySelector(
        "#artist-video-local-note",
      );
      const artistVideoPreviewLink = document.querySelector(
        "#artist-video-preview-link",
      );

      listen(document.querySelector(".artist-grid"), "click", (event) => {
        const button = event.target.closest("[data-play-video]");
        if (!button) return;

        const card = button.closest("[data-artist-video]");
        const title = card.querySelector("h2").textContent;
        const localFile = location.protocol === "file:";
        artistVideoTitle.textContent = title;
        artistVideoLocalNote.hidden = !localFile;

        if (localFile) {
          artistVideoPreviewLink.hash = card.id;
          artistVideoDialog.showModal();
          return;
        }

        const player = document.createElement("iframe");
        player.title = title + "’s photography video";
        player.src =
          "https://www.youtube-nocookie.com/embed/" +
          card.dataset.artistVideo +
          "?autoplay=1&playsinline=1";
        player.allow = "autoplay; encrypted-media; picture-in-picture";
        player.allowFullscreen = true;
        player.referrerPolicy = "strict-origin-when-cross-origin";

        artistVideoPlayer.replaceChildren(player);
        artistVideoDialog.showModal();
      });

      listen(artistVideoDialog, "close", () =>
        artistVideoPlayer.replaceChildren(),
      );
    }
    return () => controller.abort();
  }, []);
  return null;
}

