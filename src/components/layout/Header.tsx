"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, type KeyboardEvent } from "react";
import { MenuArrowIcon, PlusIcon } from "@/components/ui/icons";
import { NavLink } from "@/components/ui/NavLink";
import { menu, menuCta, navTitleFor } from "@/data/site";
import type { MenuLink, NavLinkRow, NavSection } from "@/data/types";

/** Escape closes the open menu and returns the focus to its button. */
function closeMenuOnEscape(e: KeyboardEvent<HTMLElement>) {
  if (e.key !== "Escape") return;
  const button = e.currentTarget.querySelector<HTMLElement>('.nav_menu-button[aria-expanded="true"]');
  button?.click();
  button?.focus();
}

/**
 * Top bar with the logo, the page tagline and the full-screen menu. `title` replaces the tagline derived from the URL.
 * `aria-expanded` and `inert` are the closed state: the motion runner updates both when it opens or closes a panel.
 */
export function Header({ title }: { title?: string }) {
  const pathname = usePathname();

  return (
    <header className="header" onKeyDown={closeMenuOnEscape}>
      <div data-scrim-action="" className="header-bg hide" />
      <div className="nav_shell">
        <div className="nav_bar">
          <NavLink href="/" aria-label="Vantra home" className="nav_logo-link u-inline-block">
            <img src="/assets/images/image-6e15e8d9.svg" loading="lazy" alt="" className="logo_image" />
          </NavLink>
          <div className="nav_page-title">{title ?? navTitleFor(pathname)}</div>
          <div
            role="button"
            tabIndex={0}
            aria-label="Menu"
            aria-expanded={false}
            aria-controls="nav-panel"
            className="nav_menu-button"
          >
            <div className="nav_menu-glyph">
              <div className="nav_menu-dot is-a" />
              <div className="nav_menu-dot is-b" />
              <div className="nav_menu-dot is-c" />
              <div className="nav_menu-dot is-d" />
            </div>
          </div>
        </div>
        <div id="nav-panel" inert className="nav_panel">
          <div className="nav_panel-inner">
            <nav className="nav_menu-list">
              {menu.map((entry) => (
                <div key={entry.type === "link" ? entry.row.href : entry.section.label} className="nav_menu-loader">
                  {entry.type === "link" ? <MenuRow row={entry.row} /> : <MenuSection section={entry.section} />}
                </div>
              ))}
            </nav>
            <div className="nav_panel-cta-wrap">
              <NavLink href={menuCta.href} className="nav_panel-cta u-inline-block">
                <div>{menuCta.label}</div>
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function MenuRow({ row }: { row: NavLinkRow }) {
  return (
    <NavLink href={row.href} className="nav_menu-row u-inline-block">
      <div className="nav_menu-label">{row.label}</div>
      <div className="nav_menu-meta">{row.meta}</div>
      <div data-link-action="" className="nav_menu-icon u-embed">
        <MenuArrowIcon />
      </div>
    </NavLink>
  );
}

function MenuSection({ section }: { section: NavSection }) {
  const panelId = useId();

  return (
    <div className="nav_submenu">
      <div
        data-submenu-action=""
        role="button"
        tabIndex={0}
        aria-expanded={false}
        aria-controls={panelId}
        className="nav_menu-row"
      >
        <div className="nav_menu-label">{section.label}</div>
        <div className="nav_menu-meta">{section.meta}</div>
        <div data-submenu-action="icon" className="nav_menu-icon u-embed">
          <PlusIcon />
        </div>
      </div>
      <div id={panelId} data-submenu-action="content" inert className="nav_submenu-wrap">
        <div className="nav_submenu-list">
          {section.links.map((link) => (
            <SubmenuLink key={link.href} link={link} />
          ))}
        </div>
      </div>
    </div>
  );
}

function SubmenuLink({ link }: { link: MenuLink }) {
  const Anchor = link.fromCollection ? Link : NavLink;

  return (
    <Anchor data-submenu-action="item" href={link.href} className="nav_submenu-link u-inline-block">
      <div className="nav_submenu-label">{link.label}</div>
      <div className="nav_submenu-icon u-embed">
        <MenuArrowIcon />
      </div>
    </Anchor>
  );
}
