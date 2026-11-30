# Taskly

Taskly is a task management application built with React, TypeScript, Vite, and Tailwind CSS.

---

## 1. Project Structure

```text
.
├── docs/
│   └── images/
├── src/
│   ├── features/
│   │   ├── auth/
│   │   ├── profile/
│   │   └── tasks/
│   ├── shared/
│   │   └── ui/
│   │       ├── atoms/
│   │       ├── molecules/
│   │       └── organisms/
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── pnpm-lock.yaml
└── vite.config.ts
```

- `features/`: Contains components and pages for each feature.
- `atoms/`: Basic components such as buttons and inputs.
- `molecules/`: Components made from smaller elements.
- `organisms/`: Larger components such as the sidebar.
- `docs/`: Project reference images.

## 2. Shared Components

| Component         | Description                                          | Used In                                                                                       |
| ----------------- | ---------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| SideNavBar        | Desktop navigation with an active item.              | Projects List, Project Members, Tasks Board, Epics List, Analytics, Add Project, Task Details |
| Mobile Navigation | Mobile menu with open and closed states.             | Mobile Layout                                                                                 |
| Profile Area      | Displays the user's name, role, and avatar.          | Main desktop screens                                                                          |
| Form Controls     | Text inputs, text areas, dropdowns, and date fields. | Sign Up, Accept Invitation, Add/Edit Project, Invite Member, Add Task                         |
| Action Buttons    | Primary and secondary buttons.                       | Forms, popups, and task details                                                               |
| Popup Dialog      | Popup layout for forms and actions.                  | Invite Member, Add Task                                                                       |

### Component States and Responsive Behavior

| Component     | States                          | Responsive Behavior                     |
| ------------- | ------------------------------- | --------------------------------------- |
| SideNavBar    | Active, inactive                | Desktop sidebar; mobile navigation menu |
| Buttons       | Default, hover, disabled        | Adjusts to available screen width       |
| Form Controls | Default, focused, filled, error | Full-width fields on smaller screens    |
| Profile Area  | Default                         | Adapts to desktop and mobile layouts    |
| Popup Dialog  | Open, closed                    | Adjusts to smaller screen sizes         |

## 3. Design Tokens — Colors

| Figma Style          | HEX Values                                 |
| -------------------- | ------------------------------------------ |
| `Primary/Default`    | `#003D9B`, `#0052CC`, `#0C56D0`, `#001848` |
| `Background/Default` | `#FFFFFF`, `#F9F9FF`, `#FAFAFA`            |
| `Background/Surface` | `#F0F1F5`                                  |
| `Text/Primary`       | `#222529`                                  |
| `Status/Error`       | `#BA1A1A`                                  |
| `Status/Success`     | `#82F9BE`                                  |
| `Palette/Color 001`  | `#434654`                                  |
| `Palette/Color 003`  | `#F1F3FF`                                  |
| `Palette/Color 004`  | `#94A3B8`                                  |
| `Palette/Color 009`  | `#64748B`                                  |

## 4. Typography

**Font Family:** Inter

| Text Style     | Weight    | Size | Line Height |
| -------------- | --------- | ---: | ----------: |
| Display Medium | Semi Bold | 36px |        40px |
| Heading H1     | Semi Bold | 30px |        36px |
| Heading H2     | Semi Bold | 24px |        32px |
| Heading H3     | Bold      | 20px |        28px |
| Body Large     | Regular   | 16px |        24px |
| Body Medium    | Medium    | 14px |        20px |
| Body Small     | Medium    | 12px |        18px |
| Label Large    | Bold      | 16px |        24px |
| Caption        | Bold      | 11px |        16px |
| Micro          | Bold      | 10px |        15px |

## 5. Additional Design Tokens

| Property        | Value                                      |
| --------------- | ------------------------------------------ |
| Border Radius   | 10px                                       |
| Border Width    | 1px                                        |
| Layout Gap      | 16px                                       |
| Palette Opacity | 5%, 10%, 20%, 30%, 40%, 50%, 60%, 70%, 80% |

## 6. Design Reference

[Taskly — Figma Design](https://www.figma.com/design/F6eVBdtAY3XQ4fSdNtGVVc/Rafiq-%7C-Taskly-%7C-Tasks-Management?node-id=1-1225)

## 7. User Registration

The registration page is available at `/sign-up` and sends sign-up requests to
Supabase Auth. Configure the following Vite environment variables before
running the app:

- `VITE_SUPABASE_URL` — the Supabase project URL.
- `VITE_SUPABASE_PUBLISHABLE_KEY` — the project's public publishable key
  (or `VITE_SUPABASE_ANON_KEY` for older projects). Never use a secret or
  service-role key in the frontend.

After a successful registration, the page redirects to `/login`.
