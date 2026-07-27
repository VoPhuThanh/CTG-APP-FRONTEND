# Service variant detail visual reference

## Source files

- `desktop-1080p.png`: supplied desktop reference, intended for a 1920 x 1080 viewport.
- `mobile-iphone-14-pro-max.png`: supplied narrow reference, intended for an iPhone 14 Pro Max-sized viewport.

## Translation notes

The screenshots are a visual reference rather than a content contract. The implementation keeps the established CTG public header, footer, registration form, typography, responsive containers, and localization system while carrying over the reference hierarchy:

1. compact title and breadcrumbs,
2. wide variant banner with lower-left title,
3. text/model introduction,
4. four high-contrast fact cards,
5. a pale benefits panel,
6. registration and global footer.

Desktop uses a 40/60 introduction split and four portrait fact columns. Tablet viewports use two columns. Narrow viewports stack the introduction text before the model and show one portrait fact or benefit at a time with accessible previous/next controls, matching the supplied mobile hierarchy.

The four fact-card backgrounds use `/public/images/card-1.jpg` through `/public/images/card-4.jpg` in display order. A dark overlay preserves readable localized text over the landscape source photographs while the portrait container crops them with `object-cover`.

Images remain CMS-owned. The current local screenshots must not be used as live page content, and the future media-upload work described in the backend handoff is outside this frontend task.
