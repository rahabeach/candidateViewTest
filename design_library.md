# Larkon Design Library

Source template: `templates/larkon/*`

Primary app source: `templates/larkon/Larkon/src`

Documentation source: `templates/larkon/Documetation`

This catalogue is intended as a reference index for finding concrete Larkon examples before building new UI. It maps patterns to source files, route paths, local components, and appropriate use cases.

## Inventory Summary

- Framework: Vue 3 + Vite + TypeScript.
- UI foundation: Bootstrap 5.3.7 and `bootstrap-vue-next`.
- Routing: `templates/larkon/Larkon/src/router/routes.ts`.
- Navigation data: `templates/larkon/Larkon/src/assets/data/menu.ts`.
- Global app shell: `templates/larkon/Larkon/src/layouts/VerticalLayout.vue`.
- Auth shell: `templates/larkon/Larkon/src/layouts/AuthLayout.vue`.
- View count: 240 Vue files under `src/views`.
- Shared component count: 15 Vue files under `src/components`.
- Layout component count: 7 Vue files under `src/layouts`.
- Routable pages: 118 route components in `routes.ts`.
- Design/system styles: 61 SCSS files under `src/assets/scss`.
- Local image assets: 129 files under `src/assets/images`.

## How To Use This Catalogue

- Use the Quick Pattern Finder first when you need a pattern such as table, accordion, slideout, wizard, upload, chart, or timeline.
- Use the Route And Page Catalogue when you want a whole-page reference for dashboards, ecommerce flows, profiles, settings, support, or custom pages.
- Use the Demo Catalogues for exact Bootstrap/UI, advanced plugin, form, table, chart, map, and icon examples.
- Prefer files under `src/views/.../components` for production-like feature patterns. Prefer files under `src/views/ui`, `src/views/forms`, `src/views/charts`, and `src/views/tables` for isolated component demos.

## Quick Pattern Finder

| Pattern | Best references | Use when | Notes |
|---|---|---|---|
| Admin app shell | `src/layouts/VerticalLayout.vue`, `src/layouts/partials/TopBar.vue`, `src/layouts/partials/LeftSideBar.vue`, `src/layouts/partials/RightSideBar.vue` | Building any authenticated admin page with topbar, sidebar, content, footer, and settings drawer | Most routable pages wrap content in `VerticalLayout`. |
| Auth split layout | `src/layouts/AuthLayout.vue`, `src/views/auth/*.vue`, `src/views/pages/error-404.vue`, `src/views/pages/maintenance.vue`, `src/views/pages/coming-soon.vue` | Sign in, sign up, reset password, lock screen, maintenance, and standalone error states | Uses a two-column layout with a large image hidden below `xxl`. |
| KPI/stat cards | `src/views/dashboards/components/StatisticsCard.vue`, `src/views/widgets/components/StatisticsCard*.vue`, ecommerce/user `StatisticsCard.vue` files | Small numeric summary cards with icon, growth, trend, or status metadata | Many feature modules duplicate this pattern with slight visual variants. |
| Dashboard analytics | `src/views/dashboards/index.vue` | Executive/admin overview pages | Combines KPI cards, ApexCharts, vector map, ranking table, and recent orders table. |
| Data tables | `src/views/tables/basic.vue`, list pages under ecommerce/users/other | Tabular CRUD, inventory, product, order, role, permission, invoice, and customer lists | Uses Bootstrap tables, checkboxes, images, badges, action dropdowns, and pagination. |
| GridJS tables | `src/views/tables/gridjs/index.vue`, `src/components/GridJsTable.vue`, `src/views/tables/gridjs/components/data.ts` | Client-side sortable/searchable/paginated data grids | Best for plugin-driven tables, fixed headers, hidden columns, and loading states. |
| Search/filter cards | `src/views/ecommerce/products/grid/components/SearchCard.vue`, `src/views/ecommerce/products/grid/components/Filters.vue`, `src/views/ecommerce/products/grid/components/SettingCard.vue` | Product browsing, catalog filtering, faceted search, list/grid controls | `Filters.vue` also demonstrates `noUiSlider`. |
| Product cards | `src/views/ecommerce/products/grid/components/ProductCard.vue`, `src/views/users/sellers/list/components/SellerCard.vue` | Product or seller browsing cards with imagery, price/status, badges, and dropdown actions | Use for visual catalog views instead of dense tables. |
| Forms | `src/views/forms/basic.vue`, ecommerce create/edit pages, user create/edit pages, coupon add page | Structured data entry screens | Larkon uses cards as form sections and Bootstrap form components. |
| Select/tag inputs | `src/components/ChoicesSelect.vue`, `src/components/ChoicesInput.vue`, `src/views/forms/select.vue` | Searchable selects, grouped selects, multi-select tags, token inputs | Backed by `choices.js`. |
| Date/time inputs | `src/components/FlatPicker.vue`, `src/views/forms/flat-picker.vue`, invoice create, checkout payment, coupon date schedule | Date, datetime, range, inline calendar, and time picker fields | Backed by `flatpickr`. |
| Input masks | `src/components/InputMask.vue`, `src/views/forms/input-mask.vue` | Formatted phone, date, currency, serial, alias, or custom-pattern text inputs | Backed by `inputmask`. |
| Range sliders | `src/views/forms/slider.vue`, product grid filters, seller create/edit information | Numeric range filtering, color picker, vertical sliders, linked sliders | Backed by `nouislider`. |
| File uploads/dropzones | `src/views/forms/file-uploads.vue`, product/category/seller create/edit upload components | Drag-and-drop image/file upload surfaces with previews | Backed by `dropzone`. |
| Rich text editor | `src/views/forms/editors.vue`, email compose/read components | Rich message or content composition | Backed by `@vueup/vue-quill`. |
| Form validation | `src/views/forms/validation/index.vue` and components `YupForm.vue`, `VuelidateForm.vue`, `VBForm.vue` | Demonstrating validation strategies and supported field states | Shows Yup, Vuelidate, Bootstrap validation, server-side, and supported element examples. |
| Wizard/steps | `src/views/forms/wizard.vue` | Multi-step setup, checkout, onboarding, and long forms | Uses `vue3-form-wizard`. Checkout itself uses section cards rather than wizard tabs. |
| Accordions | `src/views/ui/Accordions.vue`, `src/views/support/faqs.vue`, chat settings offcanvas | FAQ lists, collapsible grouped settings, dense explanatory content | Use `support/faqs.vue` for a real FAQ page example. |
| Tabs | `src/views/ui/Tabs.vue`, email app, chat contact panel, todo page | Switching between related views without navigation | Use tabs for sibling views with similar data density. |
| Dropdown actions | `src/components/DropDown.vue`, `src/views/ui/Dropdowns.vue`, list pages, topbar | Per-row actions, profile menu, notification menu, filter/action menus | `DropDown.vue` wraps Bootstrap's JS dropdown instance. |
| Modals | `src/views/ui/Modals.vue`, calendar, email compose, checkout add-card modal, help center video modal | Focused tasks or interruptive details that should not be a full page | Use offcanvas instead when the user needs side-by-side context. |
| Offcanvas/slideouts | `src/views/ui/Offcanvas.vue`, `src/layouts/partials/RightSideBar.vue`, `src/layouts/partials/ActivityOffcanvas.vue`, chat/email read/contact/profile panels | Slideout settings, activity streams, read panels, profile/contact sidebars | Preferred for contextual details while keeping the current page visible. |
| Toasts | `src/views/ui/Toasts.vue`, `src/views/advanced/toastify/index.vue`, cart/checkout promo code components | Lightweight user feedback that does not require confirmation | Use Bootstrap toasts for UI demos; Toastify for plugin notifications. |
| SweetAlert confirmations | `src/views/advanced/alert/index.vue` | Confirmation dialogs, parameterized alerts, rich alert content | Use for destructive or high-attention feedback. |
| Ratings | `src/views/advanced/ratings/index.vue`, category create/edit `GeneralInfo.vue` | Star rating selection, readonly ratings, hover feedback | Backed by `rater-js`. |
| Swiper/sliders | `src/views/advanced/swiper/index.vue`, `src/views/ecommerce/products/[id]/components/ProductSlider.vue`, chat contact offcanvas online contacts | Image galleries, product thumbnails, responsive carousels | Use Bootstrap carousel for simple slides; Swiper for advanced gallery controls. |
| Scrollable panes | `src/views/advanced/scrollbar/index.vue`, chat/email panels, layout sidebars, widgets | Fixed-height panels with styled scrollbars | Backed by `simplebar`. |
| ApexCharts | all `src/views/charts/*`, dashboard, widgets, customer/seller detail charts | Visualization of time series, composition, distribution, financial, and KPI data | `src/components/ApexChart.vue` is the shared wrapper. |
| Vector maps | `src/views/maps/vector.vue`, dashboard sessions by country | Geographic overview, region markers, world/country maps | Backed by `jsvectormap`. |
| Google maps | `src/views/maps/google.vue`, order delivery map component | Address, marker, polygon, info window, heatmap examples | Backed by `vue3-google-map`. |
| Calendar | `src/views/apps/calendar/index.vue` | Event scheduling, external draggable events, modal event creation | Backed by FullCalendar. |
| Chat UI | `src/views/apps/chat/index.vue` and chat components | Messenger-style layout, message bubbles, user profile, contact drawer, settings drawer | Good reference for complex app screens with multiple side panels. |
| Email UI | `src/views/apps/email/index.vue` and email components | Inbox list, labels, compose modal, read offcanvas, rich text content | Good reference for master/detail communication apps. |
| Todo UI | `src/views/apps/todo/index.vue` | Task tables with priority, assignee, status, checkbox selection, filters | Good reference for lightweight work management. |
| Timeline | `src/views/pages/timeline/index.vue`, `src/views/ecommerce/orders/[id]/components/OrderTimeline.vue`, `src/layouts/partials/ActivityOffcanvas.vue` | Audit trails, order progress, activity feeds, chronological stories | There are page, card, and offcanvas variants. |
| Pricing cards | `src/views/pages/pricing/index.vue`, `src/views/pages/pricing/components/PricingCard.vue` | Plan comparison, subscription tiers | Uses reusable `PricingCard` and plan data. |
| Profiles | user profile, customer details, seller details | User/entity profile dashboards with identity card plus supporting analytics | Good references for candidate/customer/seller detail layouts. |
| Settings panels | `src/views/ecommerce/settings/index.vue` and its components | Multi-section admin configuration | Each settings domain is its own card component. |
| Invoice/receipt | `src/views/ecommerce/invoice/[id]/index.vue`, `src/views/ecommerce/invoice/create/index.vue`, `src/views/ecommerce/invoice/list/index.vue` | Printable billing details, invoice creation, invoice index | Uses tables, totals, issue-from/issue-for sections, dates, status select. |
| Cart/checkout | `src/views/ecommerce/orders/cart/index.vue`, `src/views/ecommerce/orders/checkout/index.vue` | Ecommerce purchase flow | Shows notification banners, product rows, promo code, summary, shipping, payment. |
| Permission matrix | `src/views/users/permissions/index.vue` | Role/capability administration | Dense table with module/action permission statuses. |
| Icon catalogues | `src/views/icons/boxicons.vue`, `src/views/icons/solar.vue` | Choosing or previewing icon sets | Boxicons via CSS classes; Solar via Iconify. |

## Stack And Styling Foundation

- `src/main.ts` installs Pinia, router, BootstrapVueNext, VueApexCharts, plugin CSS, and the app SCSS bundle.
- `src/assets/scss/app.scss` imports Bootstrap functions/variables, Larkon variables, structure styles, component overrides, plugin skins, page-specific styles, and custom Vue overrides.
- `src/assets/scss/icons.scss` imports Boxicons and Tabler icon font styles.
- `src/assets/scss/config/_variables.scss`, `_variables-dark.scss`, `_variables-custom.scss`, and `_theme-mode.scss` define theme tokens and dark-mode behavior.
- `src/assets/scss/structure/*` defines topbar, vertical/sidebar layout, page title, and footer.
- `src/assets/scss/components/*` includes overrides for accordion, alerts, avatars, badges, breadcrumbs, buttons, cards, dropdowns, forms, list groups, modals, nav, pagination, popovers, progress, switches, tables, tooltips, widgets, and helpers.
- `src/assets/scss/plugins/*` skins third-party plugins: ApexCharts, FullCalendar, Choices, Dragula, Dropzone, Quill, Flatpickr, Google Map, GridJS, Prism, range slider, Simplebar, SweetAlert, Swiper, Toastify, and vector map.
- `src/assets/scss/pages/*` adds app-specific styles for chat, ecommerce, email, authentication, icon demos, pricing, and timeline.

## Layout And Navigation Components

### `src/layouts/VerticalLayout.vue`

Pattern: authenticated admin shell.

Composition: `TopBar`, `LeftSideBar`, content slot, `Footer`, and `RightSideBar` inside `.wrapper` and `.page-content`.

Use when: building any standard authenticated view. This is the default wrapper for dashboards, ecommerce, users, apps, support, charts, forms, tables, icons, maps, widgets, and custom pages.

### `src/layouts/AuthLayout.vue`

Pattern: standalone/auth shell.

Composition: full-height flex layout, left form slot, right `b-card` image panel using `assets/images/small/img-10.jpg`.

Use when: sign-in/up/reset/lock screens, error pages, coming-soon, and maintenance pages where the global sidebar/topbar should be absent.

### `src/layouts/partials/TopBar.vue`

Patterns: top navigation, page title, sidebar toggle, theme toggle, notification dropdown, settings drawer trigger, activity drawer trigger, profile dropdown, search.

Use when: referencing global header behavior. Notifications use avatar/icon/initial variants. Profile menu shows icon + label dropdown items. Search uses `b-form-input` with an Iconify magnifier.

### `src/layouts/partials/LeftSideBar.vue`

Patterns: responsive sidebar, logo area, small-hover toggle, custom scrollbar, recursive menu.

Use when: modifying navigation structure or sidebar behavior. Menu items come from `src/assets/data/menu.ts` through `getMenuItems()`.

### `src/layouts/partials/RightSideBar.vue`

Pattern: theme settings offcanvas.

Controls: color scheme, topbar color, menu color, sidebar size, reset button.

Use when: referencing a persistent settings drawer with radio groups, Simplebar content, and footer action.

### `src/layouts/partials/ActivityOffcanvas.vue`

Pattern: right-side activity stream.

Examples included: file update activity, project completion status, new version card, image attachment thumbnails, new team member, achievement, and `View All` footer action.

Use when: building audit logs, activity feeds, notification streams, and timeline-like slideouts.

### `src/layouts/partials/Footer.vue`

Pattern: global footer.

Use when: footer text, year, attribution, and app constants need adjustment.

### `src/assets/data/menu.ts`

Pattern: complete sidebar navigation taxonomy.

Major groups: General, Products, Category, Inventory, Orders, Purchases, Attributes, Invoices, Settings, Users, Other, Apps, Support, Custom, Components, Advanced UI, Charts, Forms, Tables, Icons, Maps, badge menu, nested menu item, disabled item.

Use when: adding routes to the left navigation or finding a route's user-facing label.

## Shared Component Reference

### `src/components/UIComponentCard.vue`

Pattern: demo card container with anchored title.

Props: `id`, `title`, `caption`, `titleClass`.

Use when: building component/demo library pages. It renders a `b-card`, a title anchor link, optional caption, and slot content.

### `src/components/AnchorNavigation.vue`

Pattern: in-page anchor navigation.

Props: `elements` array with `{ id, title }`.

Use when: a long demo page needs a right-column table of contents, as in `src/views/ui/Avatars.vue`.

### `src/components/ApexChart.vue`

Pattern: ApexCharts wrapper.

Props: `chart` object with `height`, `type`, `series`, and `options`.

Use when: rendering any chart option object from `src/views/charts/*/data.ts`, dashboard data, widget data, or profile analytics.

### `src/components/ChoicesSelect.vue`

Pattern: Choices.js select wrapper.

Props: `id`, `label`, `modelValue`, `options`, `choiceOptions`.

Use when: you need searchable select, grouped options, multiple select, removable tags, or configured option behavior. It emits `update:modelValue`.

### `src/components/ChoicesInput.vue`

Pattern: Choices.js text input/token input wrapper.

Props: `id`, `type`, `label`, `choiceOptions`.

Use when: you need text tokenization, unique values, configured choices, or tag-like free input.

### `src/components/FlatPicker.vue`

Pattern: Flatpickr input wrapper.

Props: `id`, `type`, `placeholder`, `modelValue`, `options`.

Use when: adding date, datetime, date range, inline calendar, or time picker controls. It emits `update:modelValue`.

### `src/components/InputMask.vue`

Pattern: Inputmask wrapper.

Props: `id`, `mask`, `options`.

Use when: formatting user input with a stable pattern such as date, phone, time, currency, card, or custom serial.

### `src/components/GridJsTable.vue`

Pattern: GridJS wrapper.

Props: `id`, `options`, optional rendered element tag via `is`.

Use when: a table needs GridJS search, sorting, pagination, loading state, fixed header, or hidden columns.

### `src/components/JsVectorMap.vue`

Pattern: jsVectorMap wrapper.

Props: `id`, `height`, `options`.

Use when: rendering world/country vector maps and marker maps. The dashboard uses it for sessions by country.

### `src/components/DropDown.vue`

Pattern: Bootstrap dropdown initializer wrapper.

Props: `is`, `id`, `customClass`.

Use when: using raw Bootstrap dropdown markup inside Vue and needing the Bootstrap JS instance initialized.

### `src/components/LogoBox.vue`

Pattern: light/dark responsive logo container.

Props: `customClass`, `logoHeight`.

Use when: rendering logo sets for sidebar or auth pages. It switches between `logo-sm`, `logo-dark`, and `logo-light`.

### `src/components/AppMenu/*`

Pattern: recursive sidebar menu renderer.

Files: `AppMenu/index.vue`, `MenuItem.vue`, `MenuItemLink.vue`, `MenuItemWithChildren.vue`.

Use when: adding nested navigation, badges, disabled states, and active route highlighting. The child menu uses Bootstrap collapse through `v-b-toggle` and `b-collapse`.

## Local View Component Index

These are feature-level components under `src/views/**/components`. Use this index when you know the pattern but need the exact local component file.

### Dashboard Components

- `src/views/dashboards/components/StatisticsCard.vue`: KPI card with icon, statistic, growth, prefix/suffix.
- `src/views/dashboards/components/ConversionsChart.vue`: ApexCharts conversion card with chart plus summary numbers.
- `src/views/dashboards/components/SessionsByCountry.vue`: jsVectorMap country/session card.
- `src/views/dashboards/components/TopPages.vue`: ranked top pages table/list card.
- `src/views/dashboards/components/RecentOrders.vue`: recent orders table card.

### App Components

- `src/views/apps/chat/components/ContactOffcanvas.vue`: chat contact/group/contact panel, settings offcanvas, accordion settings, online contact Swiper.
- `src/views/apps/chat/components/ProfileOffcanvas.vue`: chat user profile slideout with media preview.
- `src/views/apps/email/components/EmailSidebar.vue`: email folders/labels sidebar and compose modal with Quill editor.
- `src/views/apps/email/components/MailCard.vue`: single email list row/card.
- `src/views/apps/email/components/TabPane.vue`: reusable email tab pane.
- `src/views/apps/email/components/EmailRead.vue`: email read offcanvas with rich text editor/content.
- `src/views/auth/components/SignWithOptions.vue`: reusable social sign-in/sign-up option buttons.

### Ecommerce Components

- Category create/edit: `AddThumbnail.vue`, `GeneralInfo.vue`, `MetaOptions.vue` under both `category/create/components` and `category/[id]/edit/components`.
- Category list: `category/list/components/WidgetCard.vue`.
- Inventory: `inventory/warehouse/components/StatisticsCard.vue`, `inventory/orders/components/StatisticsCard.vue`.
- Invoice list: `invoice/list/components/StatisticsCard.vue`.
- Order detail: `orders/[id]/components/CustomerDetails.vue`, `DeliveryMap.vue`, `OrderDetails.vue`, `OrderOverview.vue`, `OrderSummary.vue`, `OrderTimeline.vue`, `PaymentInfo.vue`, `Product.vue`.
- Cart: `orders/cart/components/Notification.vue`, `Products.vue`, `PromoCode.vue`, `OrderSummary.vue`.
- Checkout: `orders/checkout/components/Notification.vue`, `PersonalDetails.vue`, `ShippingDetails.vue`, `PaymentMethod.vue`, `PromoCode.vue`, `OrderSummary.vue`.
- Orders list: `orders/list/components/StatisticsCard.vue`.
- Product details: `products/[id]/components/ProductSlider.vue`, `ProductInfo.vue`, `Widgets.vue`, `WidgetCard.vue`, `ItemsDetails.vue`, `TopReview.vue`.
- Product create/edit: `AddProductPhoto.vue`, `ProductDetails.vue`, `ProductInfo.vue`, `PricingDetails.vue` under both `products/create/components` and `products/[id]/edit/components`.
- Product grid: `products/grid/components/SettingCard.vue`, `SearchCard.vue`, `Filters.vue`, `ProductCard.vue`.
- Purchases: `purchases/order/components/StatisticsCard.vue`, `purchases/returns/components/StatisticsCard.vue`.
- Settings: `GeneralSettings.vue`, `StoreSettings.vue`, `LocalizationSettings.vue`, `CategoriesSettings.vue`, `ReviewsSettings.vue`, `VouchersSettings.vue`, `TaxSettings.vue`, `CustomersSettings.vue`.

### Forms, Other, Pages, Support Components

- `src/views/forms/validation/components/YupForm.vue`: Yup validation example.
- `src/views/forms/validation/components/VuelidateForm.vue`: Vuelidate validation example.
- `src/views/forms/validation/components/VBForm.vue`: BootstrapVue validation example.
- `src/views/other/coupons/add/components/CouponInfo.vue`: coupon fields and coupon type controls.
- `src/views/other/coupons/add/components/CouponStatus.vue`: coupon status card.
- `src/views/other/coupons/add/components/DateSchedule.vue`: coupon date scheduling with FlatPicker.
- `src/views/other/coupons/list/components/Widgets.vue`: coupon list widgets.
- `src/views/other/reviews/components/ReviewCard.vue`: review/testimonial card.
- `src/views/pages/pricing/components/PricingCard.vue`: pricing plan card.
- `src/views/pages/timeline/components/Timeline.vue`: centered timeline component.
- `src/views/pages/timeline/components/LeftTimeline.vue`: left-aligned timeline component.

### User Components

- Customer details: `customers/[id]/components/Profile.vue`, `CustomerDetails.vue`, `LatestInvoice.vue`, `StatisticsCard.vue`, `TransactionHistory.vue`, `PointsEarned.vue`, `PaymentArrived.vue`, `BalanceChart.vue`.
- Customer list: `customers/list/components/StatisticsCard.vue`.
- Permissions: `permissions/components/StatisticsCard.vue`.
- Profile page: `profile/components/Profile.vue`, `PersonalInfo.vue`, `About.vue`, `Achievements.vue`, `ShareProfile.vue`, `PopularFilters.vue`, `AskedQuestion.vue`.
- Seller details: `sellers/[id]/components/SellersDetails.vue`, `GainChart.vue`, `CompanyReviews.vue`, `LatestProduct.vue`, `AccountingRevenue.vue`, `Widgets.vue`, `WidgetCard.vue`.
- Seller create/edit: `AddLogo.vue`, `Profile.vue`, `SellerInfo.vue`, `ProductInfo.vue` under both `sellers/create/components` and `sellers/[id]/edit/components`.
- Seller list: `sellers/list/components/SellerCard.vue`.

### Widget Components

- `src/views/widgets/components/StatisticsCard1.vue`, `StatisticsCard2.vue`, `StatisticsCard3.vue`, `StatisticsCard4.vue`: four statistic card visual variants.
- `src/views/widgets/components/ProjectSummary.vue`: recent project summary table with progress.
- `src/views/widgets/components/Schedule.vue`: schedule list card.
- `src/views/widgets/components/Tasks.vue`: task list card.
- `src/views/widgets/components/FriendRequests.vue`: friend request list card with avatars/actions.
- `src/views/widgets/components/RecentTransactions.vue`: recent transaction list/table card.

## Route And Page Catalogue

### Dashboard

- Route `/`, name `dashboards.index`, file `src/views/dashboards/index.vue`.
- Pattern: analytics dashboard.
- Local components: `StatisticsCard`, `ConversionsChart`, `SessionsByCountry`, `TopPages`, `RecentOrders`, shared `ApexChart`.
- Includes: welcome header title, four KPI cards, performance chart card, conversion chart, sessions-by-country vector map, top pages table, recent orders table.
- Use when: building a landing dashboard that summarizes operational health, commerce performance, traffic sources, and recent activity.

### Ecommerce - Products

- Route `/product/list`, name `product.list`, file `src/views/ecommerce/products/list/index.vue`.
- Pattern: product management table.
- Includes: `All Product List` card, selectable rows, product image and name, created date, price, quantity, status badges, action dropdown, pagination.
- Use when: dense catalog management is more important than visual browsing.

- Route `/product/grid`, name `product.grid`, file `src/views/ecommerce/products/grid/index.vue`.
- Pattern: product card grid with filter/search/settings side controls.
- Local components: `SettingCard`, `SearchCard`, `ProductCard`, `Filters`.
- Includes: product cards from `components/data.ts`, faceted filter card, price slider, search card, settings/controls card, pagination.
- Use when: visual product browsing, merchandising, or candidate/card comparison is more useful than a table.

- Route `/product/:id`, name `product.details`, file `src/views/ecommerce/products/[id]/index.vue`.
- Pattern: product details page.
- Local components: `ProductSlider`, `ProductInfo`, `Widgets`, `ItemsDetails`, `TopReview`.
- Includes: Swiper product image gallery with thumbnails, product title/price/rating/status, color and size selectors, quantity control, action buttons, item detail table, metric widgets, and review cards.
- Use when: showing a single product/entity with image gallery, specs, purchase actions, and reviews.

- Route `/product/:id/edit`, name `product.edit`, file `src/views/ecommerce/products/[id]/edit/index.vue`.
- Pattern: product edit form.
- Local components: `ProductDetails`, `AddProductPhoto`, `ProductInfo`, `PricingDetails`.
- Includes: preview card, Dropzone image upload, product metadata fields, category/gender/tag Choices selects, size and color button-checkboxes, description, stock, and pricing fields.
- Use when: editing an existing catalog item with image upload and structured inventory/pricing metadata.

- Route `/product/create`, name `product.create`, file `src/views/ecommerce/products/create/index.vue`.
- Pattern: product creation form.
- Local components: `ProductDetails`, `AddProductPhoto`, `ProductInfo`, `PricingDetails`.
- Includes: same form sections as product edit, without prefilled edit-state details.
- Use when: onboarding a new catalog item and you want a multi-card layout rather than a wizard.

### Ecommerce - Category

- Route `/category/list`, name `category.list`, file `src/views/ecommerce/category/list/index.vue`.
- Pattern: category table plus summary widgets.
- Local components: `WidgetCard`.
- Includes: category widgets, `All Categories List` table, category image/icon, names, counts/status, action dropdown, pagination.
- Use when: managing category taxonomy and quickly seeing category-level totals.

- Route `/category/:id/edit`, name `category.edit`, file `src/views/ecommerce/category/[id]/edit/index.vue`.
- Pattern: category edit form.
- Local components: `AddThumbnail`, `GeneralInfo`, `MetaOptions`.
- Includes: thumbnail Dropzone, general information, Choices category inputs, rating example, SEO/meta title/description/keywords section.
- Use when: editing taxonomy entries with thumbnail and SEO metadata.

- Route `/category/create`, name `category.create`, file `src/views/ecommerce/category/create/index.vue`.
- Pattern: category creation form.
- Local components: `AddThumbnail`, `GeneralInfo`, `MetaOptions`.
- Use when: creating a taxonomy record with upload, metadata, and SEO fields.

### Ecommerce - Inventory

- Route `/inventory/warehouse`, name `inventory.warehouse`, file `src/views/ecommerce/inventory/warehouse/index.vue`.
- Pattern: warehouse list with KPI cards.
- Local components: `StatisticsCard`.
- Includes: inventory statistic cards, `All Warehouse List` table, warehouse metadata, manager/user avatar data, status, action dropdown, pagination.
- Use when: managing physical locations, storage pools, or operational sites.

- Route `/inventory/received-order`, name `inventory.received-order`, file `src/views/ecommerce/inventory/orders/index.vue`.
- Pattern: received-order inventory table with statistics.
- Local components: `StatisticsCard`.
- Includes: `All Received Order` table, order IDs, product/user fields, quantities, dates, status badges, action dropdowns.
- Use when: tracking inbound inventory, receipts, or fulfillment intake.

### Ecommerce - Orders

- Route `/orders/list`, name `orders.list`, file `src/views/ecommerce/orders/list/index.vue`.
- Pattern: order list table with KPI cards.
- Local components: `StatisticsCard`.
- Includes: order statistics, `All Order List` table, checkboxes, customer/order metadata, payment/status badges, action dropdown, pagination.
- Use when: managing all orders in a dense operations table.

- Route `/order/:id`, name `order.details`, file `src/views/ecommerce/orders/[id]/index.vue`.
- Pattern: order detail workspace.
- Local components: `OrderDetails`, `Product`, `OrderTimeline`, `OrderOverview`, `OrderSummary`, `PaymentInfo`, `CustomerDetails`, `DeliveryMap`.
- Includes: order overview widgets, ordered product table, status timeline, summary totals, payment card, customer card, and delivery map.
- Use when: support or operations needs a complete single-order view.

- Route `/orders/cart`, name `orders.cart`, file `src/views/ecommerce/orders/cart/index.vue`.
- Pattern: cart page.
- Local components: `Notification`, `Products`, `PromoCode`, `OrderSummary`.
- Includes: notification alert/banner, editable product rows, promo code card with Toastify feedback, and summary totals.
- Use when: showing a pre-checkout cart or basket.

- Route `/orders/checkout`, name `orders.checkout`, file `src/views/ecommerce/orders/checkout/index.vue`.
- Pattern: checkout page.
- Local components: `PersonalDetails`, `ShippingDetails`, `PaymentMethod`, `PromoCode`, `OrderSummary`, `Notification`.
- Includes: personal info card, shipping Choices selects, payment method cards, add-card modal, FlatPicker payment date, promo code, summary, and notification banner.
- Use when: building a multi-section checkout without hiding context behind steps.

### Ecommerce - Purchases

- Route `/purchases/list`, name `purchases.list`, file `src/views/ecommerce/purchases/list/index.vue`.
- Pattern: purchase item table.
- Includes: `All Purchase Items` table, selectable rows, supplier/product metadata, status, actions, pagination.
- Use when: viewing purchase-side catalog or procurement line items.

- Route `/purchases/order`, name `purchases.order`, file `src/views/ecommerce/purchases/order/index.vue`.
- Pattern: purchase order table with statistics.
- Local components: `StatisticsCard`.
- Includes: purchase order statistic cards and `All Order Items` table.
- Use when: tracking procurement orders and their operational status.

- Route `/purchases/returns`, name `purchases.returns`, file `src/views/ecommerce/purchases/returns/index.vue`.
- Pattern: returns management table with statistics.
- Local components: `StatisticsCard`.
- Includes: return statistic cards, `All Return Items` table, growth badges, status/action controls.
- Use when: managing returns, reverse logistics, or refund queue tables.

### Ecommerce - Attributes

- Route `/attributes/list`, name `attributes.list`, file `src/views/ecommerce/attributes/list/index.vue`.
- Pattern: attribute table.
- Includes: `All Attribute List` table, attribute names, values, dates/status, action dropdowns.
- Use when: managing product attribute definitions such as size, color, material, or custom facets.

- Route `/attribute/:id/edit`, name `attribute.edit`, file `src/views/ecommerce/attributes/[id]/edit/index.vue`.
- Pattern: attribute edit card.
- Includes: `Add Attribute` card, Choices select fields, attribute value inputs, status controls.
- Use when: editing an attribute definition or values.

- Route `/attributes/create`, name `attributes.create`, file `src/views/ecommerce/attributes/create/index.vue`.
- Pattern: attribute creation card.
- Includes: same `Add Attribute` card structure as edit.
- Use when: creating new taxonomy/facet metadata.

### Ecommerce - Invoices

- Route `/invoice/list`, name `invoice.list`, file `src/views/ecommerce/invoice/list/index.vue`.
- Pattern: invoice list with statistics.
- Local components: `StatisticsCard`.
- Includes: invoice KPI cards, `All Invoices List` table, customer/invoice metadata, status, action dropdown, pagination.
- Use when: managing billing records.

- Route `/invoice/:id`, name `invoice.details`, file `src/views/ecommerce/invoice/[id]/index.vue`.
- Pattern: invoice details/printable receipt.
- Includes: invoice header, issued date/status, `Issue From`, `Issue For`, invoice line-item table, totals, contact fields, and action buttons.
- Use when: viewing, printing, or exporting billing details.

- Route `/invoice/create`, name `invoice.create`, file `src/views/ecommerce/invoice/create/index.vue`.
- Pattern: invoice creation form.
- Includes: logo upload, sender details, invoice number, FlatPicker issue/due date fields, status Choices select, buyer/issuer sections, product line table, discount/tax/grand total inputs.
- Use when: building a document/invoice editor with line items.

### Ecommerce - Settings

- Route `/settings`, name `settings`, file `src/views/ecommerce/settings/index.vue`.
- Pattern: multi-card admin settings page.
- Local components: `GeneralSettings`, `StoreSettings`, `LocalizationSettings`, `CategoriesSettings`, `ReviewsSettings`, `VouchersSettings`, `TaxSettings`, `CustomersSettings`.
- Includes: domain-specific configuration cards using radio groups, toggles, Choices selects, inputs, and action buttons.
- Use when: a settings surface needs scannable independent sections rather than one long unstructured form.

Settings components:

- `GeneralSettings.vue`: store identity/general controls; use for name, contact, and general store profile fields.
- `StoreSettings.vue`: store behavior and metadata; use for operational store config.
- `LocalizationSettings.vue`: locale/time/currency controls; use for market/regional settings.
- `CategoriesSettings.vue`: category behavior switches; use for taxonomy policy.
- `ReviewsSettings.vue`: review moderation and display settings.
- `VouchersSettings.vue`: voucher/coupon rules.
- `TaxSettings.vue`: tax behavior and calculation settings.
- `CustomersSettings.vue`: account/customer policy settings.

### Users - Profile

- Route `/user/profile`, name `user.profile`, file `src/views/users/profile/index.vue`.
- Pattern: user profile dashboard.
- Local components: `Profile`, `PersonalInfo`, `About`, `Achievements`, `ShareProfile`, `PopularFilters`, `AskedQuestion`.
- Includes: profile header card, personal info, about/approach/skills, achievements, share profile card, popular filters, and asked questions.
- Use when: showing personal/candidate/customer profile detail with both identity and supporting content.

### Users - Roles

- Route `/role/list`, name `role.list`, file `src/views/users/roles/list/index.vue`.
- Pattern: role cards/list.
- Includes: role data, workspace/user information, action controls.
- Use when: showing role definitions and associated users/workspaces.

- Route `/role/:id/edit`, name `role.edit`, file `src/views/users/roles/[id]/edit/index.vue`.
- Pattern: role edit form.
- Includes: `Roles Information` card with Choices selects and permission-like inputs.
- Use when: editing user role metadata.

- Route `/role/create`, name `role.create`, file `src/views/users/roles/create/index.vue`.
- Pattern: role add form.
- Includes: `Roles Information` card.
- Use when: creating a new role or access group.

### Users - Permissions

- Route `/user/permissions`, name `user.permissions`, file `src/views/users/permissions/index.vue`.
- Pattern: permissions matrix/table with statistics.
- Local components: `StatisticsCard`.
- Includes: permission statistic cards, `All Permissions List` table, module/action columns, status indicators, action controls.
- Use when: managing capability grants or module access.

### Users - Customers

- Route `/customer/list`, name `customer.list`, file `src/views/users/customers/list/index.vue`.
- Pattern: customer table with KPI cards.
- Local components: `StatisticsCard`.
- Includes: `All Customers List` table, avatars, contact/customer metadata, statuses, dropdown actions, pagination.
- Use when: managing customer/person records.

- Route `/customer/:id`, name `customer.details`, file `src/views/users/customers/[id]/index.vue`.
- Pattern: customer detail profile with analytics.
- Local components: `Profile`, `CustomerDetails`, `LatestInvoice`, `StatisticsCard`, `TransactionHistory`, `PointsEarned`, `PaymentArrived`, `BalanceChart`.
- Includes: profile card, details card, latest invoice, statistic widgets, transaction table, reward/payment mini cards, and balance chart.
- Use when: displaying a single customer account with billing and transaction context.

### Users - Sellers

- Route `/seller/list`, name `seller.list`, file `src/views/users/sellers/list/index.vue`.
- Pattern: seller card grid/list.
- Local components: `SellerCard`.
- Includes: seller brand/logo cards, ratings, metrics, progress, dropdown actions.
- Use when: visually browsing vendors, organizations, or partner entities.

- Route `/seller/:id`, name `seller.details`, file `src/views/users/sellers/[id]/index.vue`.
- Pattern: seller detail dashboard.
- Local components: `SellersDetails`, `GainChart`, `CompanyReviews`, `LatestProduct`, `AccountingRevenue`, `Widgets`.
- Includes: seller narrative and social details, gain chart, reviews/progress, latest products table, accounting/revenue card, and widgets.
- Use when: giving account managers a rich vendor overview.

- Route `/seller/:id/edit`, name `seller.edit`, file `src/views/users/sellers/[id]/edit/index.vue`.
- Pattern: seller edit form.
- Local components: `Profile`, `AddLogo`, `SellerInfo`, `ProductInfo`.
- Includes: brand profile preview, logo Dropzone, Choices selects, range slider, product/category fields.
- Use when: editing vendor/brand account details.

- Route `/seller/create`, name `seller.create`, file `src/views/users/sellers/create/index.vue`.
- Pattern: seller add form.
- Local components: `Profile`, `AddLogo`, `SellerInfo`, `ProductInfo`.
- Use when: creating a vendor/brand profile.

### Other - Coupons And Reviews

- Route `/coupons/list`, name `coupons.list`, file `src/views/other/coupons/list/index.vue`.
- Pattern: coupon/product list page.
- Local components: `Widgets`.
- Includes: coupon widgets and `All Product List` table.
- Use when: managing coupon-applicable products or discount inventory.

- Route `/coupons/add`, name `coupons.add`, file `src/views/other/coupons/add/index.vue`.
- Pattern: coupon creation form.
- Local components: `CouponInfo`, `CouponStatus`, `DateSchedule`.
- Includes: coupon information, coupon type controls, status card, date schedule FlatPicker fields.
- Use when: creating discount, voucher, promotion, or scheduled offer records.

- Route `/coupons/review`, name `coupons.review`, file `src/views/other/reviews/index.vue`.
- Pattern: review card list.
- Local component: `ReviewCard`.
- Includes: review cards with avatars/images, ratings, user content, and metadata from `components/data.ts`.
- Use when: displaying user reviews/testimonials in an admin context.

### Apps

- Route `/apps/chat`, name `apps.chat`, file `src/views/apps/chat/index.vue`.
- Pattern: chat/messenger app.
- Local components: `ContactOffcanvas`, `ProfileOffcanvas`, shared `DropDown`.
- Includes: message thread, attachment-like message content, action dropdowns, contact offcanvas, profile offcanvas, chat settings offcanvas, contact/group/contact tabs, online contact Swiper, Simplebar panels.
- Use when: building a real-time messaging, support chat, or conversation review interface.

- Route `/apps/email`, name `apps.email`, file `src/views/apps/email/index.vue`.
- Pattern: inbox/email client.
- Local components: `EmailSidebar`, `MailCard`, `TabPane`, `EmailRead`.
- Includes: sidebar navigation/labels, compose modal with Quill editor, inbox cards, tab panes, bulk controls, read offcanvas, rich text email detail.
- Use when: building master/detail communication management.

- Route `/apps/todo`, name `apps.todo`, file `src/views/apps/todo/index.vue`.
- Pattern: task list/table app.
- Includes: task table with checkbox selection, assignee avatars, priority/status badges, tabs/filter buttons, and pagination.
- Use when: managing compact work items in a table.

- Route `/apps/calendar`, name `apps.calendar`, file `src/views/apps/calendar/index.vue`.
- Pattern: calendar scheduler.
- Includes: FullCalendar, external events, event creation/edit modal, draggable categories/options from `components/data.ts`.
- Use when: showing schedules, interviews, appointments, campaigns, or deadlines.

### Support

- Route `/support/help-center`, name `support.help-center`, file `src/views/support/help-center.vue`.
- Pattern: help center landing page.
- Includes: hero/search band, help topic cards from `components/data.ts`, video modal with embedded video tabs/content.
- Use when: building help content entry points.

- Route `/support/faqs`, name `support.faqs`, file `src/views/support/faqs.vue`.
- Pattern: FAQ page.
- Includes: grouped FAQ accordions for general, payments, refunds, and support categories.
- Use when: presenting collapsed question/answer content.

- Route `/support/privacy-policy`, name `support.privacy-policy`, file `src/views/support/privacy-policy.vue`.
- Pattern: policy/document page.
- Includes: hero/search band and structured content sections for introduction, information collected, and privacy role.
- Use when: presenting long-form policy or documentation pages inside the admin shell.

### Custom Pages, Auth, And Error States

- Route `/pages/welcome`, name `pages.welcome`, file `src/views/pages/welcome.vue`.
- Pattern: welcome/blank starter page.
- Use when: starting a new custom page with `VerticalLayout`.

- Route `/pages/coming-soon`, name `pages.coming-soon`, file `src/views/pages/coming-soon.vue`.
- Pattern: coming soon standalone page using `AuthLayout`.
- Use when: previewing unavailable features or launch pages.

- Route `/pages/timeline`, name `pages.timeline`, file `src/views/pages/timeline/index.vue`.
- Pattern: timeline page.
- Local components: `Timeline`, `LeftTimeline`.
- Includes: centered timeline and left-aligned timeline variants.
- Use when: showing event history, lifecycle, roadmap, or audit trail.

- Route `/pages/pricing`, name `pages.pricing`, file `src/views/pages/pricing/index.vue`.
- Pattern: pricing comparison.
- Local component: `PricingCard`.
- Includes: pricing plan cards from `components/data.ts`.
- Use when: showing plan tiers or package comparisons.

- Route `/pages/maintenance`, name `pages.maintenance`, file `src/views/pages/maintenance.vue`.
- Pattern: maintenance standalone page using `AuthLayout`.
- Use when: system is unavailable or undergoing work.

- Route `/404`, name `error.404`, file `src/views/pages/error-404.vue`.
- Pattern: standalone 404 using `AuthLayout`.
- Use when: showing a branded not-found state outside the admin chrome.

- Route `/404-alt`, name `error.404-alt`, file `src/views/pages/error-404-alt.vue`.
- Pattern: alternate 404 inside `VerticalLayout`.
- Use when: keeping not-found state within the admin shell.

- Catchall route redirects unknown paths to `404`.

- Route `/auth/sign-in`, name `auth.sign-in`, file `src/views/auth/sign-in.vue`.
- Pattern: sign-in form.
- Local component: `SignWithOptions`.
- Includes: email/password form, remember checkbox, forgot password link, social sign-in options.
- Use when: building login.

- Route `/auth/sign-up`, name `auth.sign-up`, file `src/views/auth/sign-up.vue`.
- Pattern: sign-up form.
- Local component: `SignWithOptions`.
- Includes: account fields and social sign-up options.
- Use when: building registration.

- Route `/auth/reset-password`, name `auth.reset-password`, file `src/views/auth/reset-password.vue`.
- Pattern: password reset form.
- Use when: user enters email or reset identifier.

- Route `/auth/lock-screen`, name `auth.lock-screen`, file `src/views/auth/lock-screen.vue`.
- Pattern: locked session form with user avatar.
- Use when: requiring password re-entry for an existing session.

### Widgets

- Route `/widgets`, name `widgets`, file `src/views/widgets/index.vue`.
- Pattern: widget gallery/dashboard fragments.
- Local components: `StatisticsCard1`, `StatisticsCard2`, `StatisticsCard3`, `StatisticsCard4`, `ProjectSummary`, `Schedule`, `Tasks`, `FriendRequests`, `RecentTransactions`, shared `ApexChart`.
- Includes: multiple KPI card visual treatments, project summary table, schedule list, task list, friend request list, recent transactions, conversions chart, and performance chart.
- Use when: finding small dashboard/card/table/list modules to reuse.

## Base UI Demo Catalogue

These pages are isolated Bootstrap/BootstrapVueNext references. They are best for finding exact variants and markup patterns.

### Accordions

- Route `/ui/accordions`, file `src/views/ui/Accordions.vue`.
- Demos: Basic Example, Flush Accordion, Always Open Accordion.
- Use when: grouping collapsible content, FAQs, settings subsections, or dense explanatory UI.

### Alerts

- Route `/ui/alerts`, file `src/views/ui/Alerts.vue`.
- Demos: Basic Example, Dismissible Alerts Example, Alert Link Example, Icons Alerts Example, Additional Content Alert Example.
- Use when: showing contextual messages, dismissible banners, linked alert copy, icon-led status notices, or rich alert body content.

### Avatars

- Route `/ui/avatars`, file `src/views/ui/Avatars.vue`.
- Demos: Basic Example with `.avatar-xs`, `.avatar-sm`, `.avatar-md`, `.avatar-lg`, `.avatar-xl`; Rounded Circle; Images Shapes with rounded, circle, thumbnail, and circle-thumbnail variants.
- Use when: rendering people, users, customers, sellers, reviewers, and entity images in cards or tables.

### Badges

- Route `/ui/badges`, file `src/views/ui/Badges.vue`.
- Demos: Heading, Default & Pill Badges, Outline & Outline Pill Badges, Soft & Soft Pill Badges, Buttons & Position.
- Use when: showing statuses, counts, labels, tags, notification counts, and positioned button badges.

### Breadcrumb

- Route `/ui/breadcrumb`, file `src/views/ui/Breadcrumb.vue`.
- Demos: Default Example, Dividers Breadcrumb.
- Use when: nested routes need hierarchy or page context.

### Buttons

- Route `/ui/buttons`, file `src/views/ui/Buttons.vue`.
- Demos: Default Buttons, Rounded Buttons, Outline Buttons, Outline Rounded Buttons, Soft Buttons, Soft Rounded Buttons, Button Width, Button Sizes, Disabled Button, Icon Button, Button Group, Block Button.
- Use when: choosing button treatment for primary/secondary actions, icon-only actions, grouped controls, and full-width commands.

### Cards

- Route `/ui/cards`, file `src/views/ui/Cards.vue`.
- Demos: image card with top image and button, image card with list group and links, image-only body card, title above image card, simple body card, header card, quote card, footer card, colored cards, bordered cards, horizontal image/text cards, stretched-link cards, card group, card decks.
- Use when: designing content cards, image cards, marketing cards, feature cards, quote cards, equal-height card sets, or horizontal media cards.

### Carousel

- Route `/ui/carousel`, file `src/views/ui/Carousel.vue`.
- Demos: Slides Only, With Controls, With Indicators, With Captions, Crossfade, Individual interval, Disable touch swiping interval, Dark Variant interval.
- Use when: a simple Bootstrap carousel is enough and you do not need Swiper's advanced gallery/navigation features.

### Collapse

- Route `/ui/collapse`, file `src/views/ui/Collapse.vue`.
- Demos: Default Example, Horizontal, Multiple Targets.
- Use when: toggling small pieces of content without the visual weight of a full accordion.

### Dropdowns

- Route `/ui/dropdowns`, file `src/views/ui/Dropdowns.vue`.
- Demos: Single Button Dropdowns, Single Button Variant Dropdowns, Split Button Dropdowns, Dark Dropdowns, Dropdown Direction, Dropdown Menu Items, Dropdown options, Auto close behavior, Menu Content.
- Use when: row actions, page actions, filters, profile menus, and contextual menus require compact disclosure.

### List Group

- Route `/ui/list-group`, file `src/views/ui/ListGroup.vue`.
- Demos: Basic, Active items, Disabled items, Links and buttons, Flush, Numbered, Horizontal, Contextual classes, Custom content, Checkboxes and radios.
- Use when: showing compact collections, navigation lists, selectable lists, or rich repeated content without a full table.

### Modals

- Route `/ui/modals`, file `src/views/ui/Modals.vue`.
- Demos: Default Modals, Static Backdrop, Scrolling Long Content, Modal Position, Toggle Between Modals, Optional Sizes, Fullscreen Modal, Modal Based Alerts.
- Use when: user must complete or confirm a focused task. Prefer static backdrop when dismissing would be risky.

### Offcanvas

- Route `/ui/offcanvas`, file `src/views/ui/Offcanvas.vue`.
- Demos: Default Buttons, Static Backdrop, Offcanvas Position.
- Includes examples for start/end/top/bottom placement, body scrolling, backdrop combinations, and static backdrop.
- Use when: showing side panels, filters, detail views, contact/profile panels, activity streams, and settings.

### Pagination

- Route `/ui/pagination`, file `src/views/ui/Pagination.vue`.
- Demos: Default Buttons, Rounded Pagination, Alignment, Sizing.
- Use when: a table, grid, or card list needs page navigation.

### Placeholders

- Route `/ui/placeholders`, file `src/views/ui/Placeholders.vue`.
- Demos: Default, How it works, Width, Color, placeholder card title example.
- Use when: showing loading skeletons before content arrives.

### Popovers

- Route `/ui/popovers`, file `src/views/ui/Popovers.vue`.
- Demos: Live demo, Popover Directions, Dismiss on Next Click, Hover, Custom Popovers, Disabled Elements.
- Use when: short contextual help or extra metadata should appear near a control without opening a full modal.

### Progress

- Route `/ui/progress`, file `src/views/ui/Progress.vue`.
- Demos: How it works, Backgrounds Color, Striped Progress Bar, Height.
- Use when: showing completion, loading, usage, review ratings distribution, seller health, or project progress.

### Scrollspy

- Route `/ui/scrollspy`, file `src/views/ui/Scrollspy.vue`.
- Demo: navbar/pills plus dropdown targeting scroll sections `First` through `Fifth`.
- Use when: long in-page content should update active navigation while scrolling.

### Spinners

- Route `/ui/spinners`, file `src/views/ui/Spinners.vue`.
- Demos: Border Spinners, Color Spinners, Growing Spinners, Color Growing Spinners, Alignment, Size, Placement, Buttons Spinner.
- Use when: indicating asynchronous loading, inline processing, or button-level pending states.

### Tabs

- Route `/ui/tabs`, file `src/views/ui/Tabs.vue`.
- Demos: Nav Tabs, Tabs Justified, Nav Pills, Pills Justified, Tabs Vertical Left, Tabs Vertical Right.
- Use when: sibling content panels share the same page context and should not trigger route navigation.

### Toasts

- Route `/ui/toasts`, file `src/views/ui/Toasts.vue`.
- Demos: Basic Examples, Live example, Default Buttons, Custom Content, Transcluent, Placement.
- Use when: showing transient feedback, background task completion, or non-blocking messages.

### Tooltips

- Route `/ui/tooltips`, file `src/views/ui/Tooltips.vue`.
- Demos: Tooltip Direction, Color Tooltip.
- Use when: labeling icon-only controls or adding short hover explanations.

## Advanced UI Plugin Catalogue

### Sweet Alert

- Route `/advanced/alert`, file `src/views/advanced/alert/index.vue`.
- Demos: Basic, A Title with a Text Under, Message, Long content Images Message, Parameter.
- Use when: a confirmation, destructive action, image-rich message, or parameterized alert needs more attention than a toast.

### Ratings

- Route `/advanced/ratings`, file `src/views/advanced/ratings/index.vue`.
- Demos: Basic Rater Example, Rater with Step Example, Custom Messages Example, ReadOnly Example, On Hover Event Example, Clear/Reset Rater Example.
- Use when: rating input or display is needed. Use readonly for reviews and hover/reset examples for editable reviews.

### Swiper Slider

- Route `/advanced/swiper`, file `src/views/advanced/swiper/index.vue`.
- Demos: Default Swiper, Navigation & Pagination Swiper, Pagination Dynamic Swiper, Effect Fade Swiper, Effect Creative Swiper, Effect Flip Swiper, Scrollbar Swiper, Vertical Swiper, Mousewheel Control Swiper, Responsive Breakpoints Swiper.
- Use when: galleries need advanced effects, responsive breakpoints, mousewheel, scrollbar, or custom navigation.

### Scrollbar

- Route `/advanced/scrollbar`, file `src/views/advanced/scrollbar/index.vue`.
- Demos: Default Scroll Example, RTL Position, Scroll Size, Scroll Color.
- Use when: a panel needs controlled height, custom scroll styling, RTL scroll support, or color-adjusted scrollbars.

### Toastify

- Route `/advanced/toastify`, file `src/views/advanced/toastify/index.vue`.
- Demos: Basic Toastify JS Example, Display Position Example, RTL, Close Button & Duration Example.
- Use when: plugin-based toast placement/duration/RTL behavior is needed instead of Bootstrap toast markup.

## Chart Demo Catalogue

All chart pages use `src/components/ApexChart.vue` plus a sibling `data.ts` file with chart option objects.

### Area Charts

- Route `/charts/area`, file `src/views/charts/area/index.vue`.
- Demos: Basic Area Chart, Spline Area, Area Chart - Datetime X-axis, Area with Negative Values, Stacked Area, Irregular TimeSeries, Area Chart with Null values.
- Use when: showing trends, cumulative values, time-series ranges, negative/positive values, stacked contributions, irregular measurement intervals, or missing-data behavior.

### Bar Charts

- Route `/charts/bar`, file `src/views/charts/bar/index.vue`.
- Demos: Basic Bar Chart, Grouped Bar Chart, Stacked Bar Chart, 100% Stacked Bar Chart, Bar with Negative Values, Reversed Bar Chart, Bar with Image Fill, Custom DataLabels Bar, Patterned Bar Chart, Bar with Markers.
- Use when: comparing categories horizontally, showing grouped comparisons, stack composition, negative values, label-heavy data, or custom marker annotations.

### Boxplot Charts

- Route `/charts/boxplot`, file `src/views/charts/boxplot/index.vue`.
- Demos: Basic Boxplot, Scatter Boxplot.
- Use when: showing distributions, ranges, medians, outliers, or combining distribution with scatter points.

### Bubble Charts

- Route `/charts/bubble`, file `src/views/charts/bubble/index.vue`.
- Demos: Simple Bubble Chart, 3D Bubble Chart.
- Use when: comparing three dimensions: x, y, and size.

### Candlestick Charts

- Route `/charts/candlestick`, file `src/views/charts/candlestick/index.vue`.
- Demos: Simple Candlestick Chart, Category X-Axis, Candlestick with Line.
- Use when: showing financial/open-high-low-close data, category-axis price movement, or price movement with an overlaid line trend.

### Column Charts

- Route `/charts/column`, file `src/views/charts/column/index.vue`.
- Demos: Basic Column Chart, Column Chart with Datalabels, Stacked Column Chart, 100% Stacked Column Chart, Column with Markers, Column with Group Label, Column Chart with rotated labels & Annotations, Column Chart with negative values, Distributed Column Chart, Range Column Chart, Dynamic Loaded Chart.
- Use when: comparing vertical categories, adding annotations, handling long labels, showing ranges, or loading drill-down data dynamically.

### Heatmap Charts

- Route `/charts/heatmap`, file `src/views/charts/heatmap/index.vue`.
- Demos: Basic Heatmap - Single Series, Heatmap - Multiple Series, Heatmap - Color Range, Heatmap - Range without Shades.
- Use when: matrix data, intensity, calendar-like distributions, or correlation-style values need compact visualization.

### Line Charts

- Route `/charts/line`, file `src/views/charts/line/index.vue`.
- Demos: Simple line chart, Line with Data Labels, Zoomable Timeseries, Line Chart with Annotations, Syncing charts, Gradient Line Chart, Missing / Null values, Dashed Line Chart, Stepline Chart, Brush Chart.
- Use when: showing trends, zoomable time series, annotated events, synced comparisons, missing data, stepped state changes, or focus+context brush charts.

### Mixed Charts

- Route `/charts/mixed`, file `src/views/charts/mixed/index.vue`.
- Demos: Line & Column Chart, Multiple Y-Axis Chart, Line & Area Chart, Line, Column & Area Chart.
- Use when: metrics with different units or display needs must share one chart space.

### Pie/Donut Charts

- Route `/charts/pie`, file `src/views/charts/pie/index.vue`.
- Demos: Simple Pie Chart, Simple Donut Chart, Monochrome Pie Chart, Gradient Donut Chart, Patterned Donut Chart, Pie Chart with Image fill, Donut Update.
- Use when: showing proportions, category share, interactive donut data updates, or compact composition summaries.

### Polar Area Charts

- Route `/charts/polar`, file `src/views/charts/polar/index.vue`.
- Demos: Basic Polar Area Chart, Monochrome Polar Area.
- Use when: circular category magnitude comparison is useful and the data set is small.

### Radar Charts

- Route `/charts/radar`, file `src/views/charts/radar/index.vue`.
- Demos: Basic Radar Chart, Radar with Polygon-fill, Radar - Multiple Series.
- Use when: comparing profiles, skills, capabilities, or multi-axis scores.

### Radial Bar Charts

- Route `/charts/radial-bar`, file `src/views/charts/radial-bar/index.vue`.
- Demos: Basic RadialBar Chart, Multiple RadialBars, Circle Chart - Custom Angle, Circle Chart with Image, Stroked Circular Gauge, Gradient Circular Chart, Semi Circle Gauge.
- Use when: showing completion, gauges, scores, progress rings, or compact KPI progress.

### Scatter Charts

- Route `/charts/scatter`, file `src/views/charts/scatter/index.vue`.
- Demos: Scatter (XY) Chart, Scatter Chart - Datetime, Scatter - Images.
- Use when: showing correlation, clusters, time-positioned points, or annotated/image-enhanced points.

### Timeline Charts

- Route `/charts/timeline`, file `src/views/charts/timeline/index.vue`.
- Demos: Basic Timeline, Distributed Timeline, Multi Series Timeline, Advanced Timeline, Multiple Series - Group Rows.
- Use when: visualizing task ranges, schedule spans, phases, and grouped timelines.

### Treemap Charts

- Route `/charts/treemap`, file `src/views/charts/treemap/index.vue`.
- Demos: Basic Treemap, Treemap Multiple Series, Distributed Treemap, Color Range Treemap.
- Use when: hierarchical or proportion data needs space-efficient comparison.

## Form Demo Catalogue

### Basic Elements

- Route `/forms/basic`, file `src/views/forms/basic.vue`.
- Demos: Basic Example, Input Sizing, Disabled Input, Readonly Input, Datalists Input, Select.
- Use when: choosing default field treatments and basic Bootstrap form states.

### Checkbox And Radio

- Route `/forms/checkbox`, file `src/views/forms/checkbox.vue`.
- Demos: Checkbox, Inline Checkbox, Disabled Checkbox, Colors Checkbox, Radio, Inline Radio, Disabled Radio, Colors Radio, Switch.
- Use when: binary or single-choice controls are needed in standard, inline, disabled, colored, or switch form.

### Choice Select

- Route `/forms/select`, file `src/views/forms/select.vue`.
- Demos: Basic Example, Option Groups Example, Options added via config with no search, Options added via config with no sorting, Multiple select input, Multiple select input with remove button, Multiple select With Option groups, Text inputs, Text inputs in Unique values only no pasting.
- Use when: select controls need search, grouping, multi-select, removable tags, or constrained token entry.

### Clipboard

- Route `/forms/clipboard`, file `src/views/forms/clipboard.vue`.
- Demos: Copy text from another element, Copy text from another textarea, Copy text from attribute.
- Use when: creating copy-to-clipboard affordances for tokens, URLs, codes, or generated text.

### Flatpickr

- Route `/forms/flat-picker`, file `src/views/forms/flat-picker.vue`.
- Demos: Basic, DateTime, Human-friendly Dates, MinDate and MaxDate, Disabling dates, Selecting multiple dates, Selecting multiple dates - Conjunction, Range Calendar, Inline Calendar, Basic Timepicker, 24-hour Time Picker, Time Picker w/ Limits, Preloading Time.
- Use when: date/time field behavior must be more controlled than a native input.

### Validation

- Route `/forms/validation`, file `src/views/forms/validation/index.vue`.
- Demos: Yup, Vuelidate, Vue Bootstrap, Supported elements, Server-side/supported element examples.
- Local components: `YupForm.vue`, `VuelidateForm.vue`, `VBForm.vue`.
- Use when: choosing validation strategy or showing validation state markup.

### Wizard

- Route `/forms/wizard`, file `src/views/forms/wizard.vue`.
- Demos: Simple, Custom Title.
- Use when: long data entry needs step-by-step progress and validation checkpoints.

### File Uploads

- Route `/forms/file-uploads`, file `src/views/forms/file-uploads.vue`.
- Demo: Dropzone File Upload.
- Use when: drag-and-drop upload with previews is needed.

### Editors

- Route `/forms/editors`, file `src/views/forms/editors.vue`.
- Demos: Snow Editor, Bubble Editor.
- Use when: users need rich text content creation.

### Input Mask

- Route `/forms/input-mask`, file `src/views/forms/input-mask.vue`.
- Demo: Input Masks.
- Use when: input must follow fixed formatting.

### Slider

- Route `/forms/slider`, file `src/views/forms/slider.vue`.
- Demos: Basic Range Slider, Vertical Range Slider, Multi Elements Range, Colorpicker, Value Range Slider, Locking Sliders Together, Tooltip, Soft Limits.
- Use when: range, price, color, or bounded numeric selection is better than a typed field.

## Table Demo Catalogue

### Basic Tables

- Route `/tables/basic`, file `src/views/tables/basic.vue`.
- Demos: Basic Example, Variants, Striped Rows Table, Striped Rows Table Dark, Striped Rows Table Success, Striped columns, Striped columns Dark, Striped columns Success, Hoverable rows, Active Tables, Active Tables Dark, Bordered Table, Bordered color Table, Tables without borders, Tables without borders Dark, Small tables, Small Tables Dark, Table group dividers, Vertical alignment, Nesting Table, Table head, Table head Dark, Table foot, Captions, Always responsive, With avatars, With checkboxes, Nesting Table.
- Use when: choosing table visual treatment, density, responsive wrapping, table header/footer, captions, selectable rows, nested rows, or user/avatar rows.

### GridJS Tables

- Route `/tables/gridjs`, file `src/views/tables/gridjs/index.vue`.
- Demos: Basic, Pagination, Search, Sorting, Loading State, Fixed Header, Hidden Columns.
- Use when: plugin-powered table features are needed without hand-building sort/search/pagination.

## Map Demo Catalogue

### Google Maps

- Route `/maps/google`, file `src/views/maps/google.vue`.
- Demos: Basic Example, Markers Google Map, Polygon Editing, Info Window, Heatmap Layer.
- Use when: maps need Google map primitives, markers, shapes, info windows, or heatmap overlays.

### Vector Maps

- Route `/maps/vector`, file `src/views/maps/vector.vue`.
- Demos: World Vector Map, Canada Vector Map, Russia Vector Map, Iraq Vector Map, Spain Vector Map.
- Use when: lightweight non-Google region maps or marker maps are enough.

## Icon Demo Catalogue

### Boxicons

- Route `/icons/boxicons`, file `src/views/icons/boxicons.vue`.
- Pattern: card grid of Boxicons CSS class examples, including outline, solid, and brand icons.
- Use when: picking icons from the bundled Boxicons font classes.

### Solar Icons

- Route `/icons/solar`, file `src/views/icons/solar.vue`.
- Pattern: card/list grid of Iconify Solar icon names and rendered examples.
- Use when: selecting Iconify Solar icons for the sidebar, topbar, statistics cards, settings, and action labels.

## Documentation Bundle

The separate documentation folder is not part of the Vue app runtime, but it documents setup and customization.

- `templates/larkon/Documetation/index.html`: Introduction, what Larkon is, folder structure, plugins list. It states the template is built on Vue 3 and Bootstrap 5.3.7.
- `templates/larkon/Documetation/introduction.html`: prerequisites and installation guidance.
- `templates/larkon/Documetation/customization.html`: customizing color palette, sidebar color, topbar color, and layout settings.
- `templates/larkon/Documetation/change-log.html`: change log, including initial version dated 07 August 2025.

## Assets And Data Files

- Product assets: `src/assets/images/product/*` and `src/assets/images/products/*`.
- User/avatar assets: `src/assets/images/users/*`.
- Social app assets: `src/assets/images/app-social/*`.
- Calendar/integration assets: `src/assets/images/app-calendar/*`.
- Brand/card/seller assets: `src/assets/images/brands/*`, `src/assets/images/card/*`, `src/assets/images/seller/*`.
- Misc page assets: `404-error.png`, `coming-soon.png`, `maintenance-2.png`, `check-2.png`, `party.png`, `qr-code.png`, logos, flags, small images.
- Feature data lives beside its feature under `components/data.ts` and often has local `types.ts`.
- Shared constants live in `src/helpers/constants.ts`, including currency, current year, attribution, contact email, and base path.

## Practical Reuse Guidance

- For a new admin page, start from an existing `VerticalLayout` view that matches the data shape: dashboard for metrics, list pages for CRUD, settings for forms, details pages for entity profiles.
- For tables, prefer feature list pages over `tables/basic.vue` when you need realistic actions, badges, images, pagination, and checkboxes.
- For isolated visual variants, use `src/views/ui/*` and `src/views/forms/*`.
- For chart selection, pick the chart page whose demo title matches the data behavior, then copy the option object from that page's `data.ts`.
- For side details, prefer offcanvas patterns from chat/email/activity/settings when the user should keep current-page context.
- For destructive confirmation, use SweetAlert rather than toast or modal alert.
- For long forms, use card sections when users need to scan the whole form; use wizard when they should complete steps sequentially.
- For profiles and detail pages, use the customer/seller/product/order detail pages as richer references than generic card demos.
- For image-heavy grids, use product grid or seller list cards rather than generic cards.
- For theme or layout changes, inspect both `src/stores/layout.ts` and `src/layouts/partials/RightSideBar.vue`, because UI controls and persisted state are coupled.
