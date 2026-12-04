# PE2 Helene Syre

Holidaze is a venue booking platform that allows users to find and book venues for various events, holidays, and special occasions. You can browse available venues, view details, and make bookings directly through the platform. You can also book venues if you have an account and are logged in. Or, if you are a venue manager, you can list your venue and manage bookings efficiently. This project is built with Next.js, React, TypeScript, Tailwind CSS and Noroff Holidaze API.

**Desktop:** ![Homepage Desktop](/public/images/holidaze-desktop.jpg)

## Links

- **Live site:** [https://pe2-helene-syre.vercel.app/](https://pe2-helene-syre.vercel.app/)
- **Kanban board:** [https://github.com/users/helenesyre/projects/11/views/1](https://github.com/users/helenesyre/projects/11/views/1)
- **Gantt chart:** [https://github.com/users/helenesyre/projects/11/views/4/](https://github.com/users/helenesyre/projects/11/views/4/)
- **Figma style guide:** [https://www.figma.com/design/KDCgko7ONj500ZfkM6o4Ae/PE2?node-id=2-835&t=M2cBs24hLJ3TtMSo-1](https://www.figma.com/design/KDCgko7ONj500ZfkM6o4Ae/PE2?node-id=2-835&t=M2cBs24hLJ3TtMSo-1)
- **Figma design:** [https://www.figma.com/design/KDCgko7ONj500ZfkM6o4Ae/PE2?node-id=0-1&p=f](https://www.figma.com/design/KDCgko7ONj500ZfkM6o4Ae/PE2?node-id=0-1&p=f)
- **GitHub repository:** [https://github.com/helenesyre/PE2-helene-syre](https://github.com/helenesyre/PE2-helene-syre)

## Features

**Auth**

- User registration and login
- Password visibility toggle

**Venue:**

**_For regular users_**

- Browse available venues
- View venue details
- Make bookings (_requires user to be logged in_)
- Cancel bookings (_requires user to be logged in_)

**_For managers_**

- List a new venue
- Edit venue details
- Delete a venue
- Manage bookings for the venue
- Form validation for venue details

**Profile:**

- Update profile picture and banner
- Edit bio with character limit
- Select account type (user or venue manager)
- Live preview of profile changes
- Form validation

## Tech Stack

- [Next.js](https://nextjs.org/)
- [React 19](https://reactjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [React Hook Form](https://react-hook-form.com/) (for form handling)
- [Zod](https://zod.dev/) (for form validation)
- [React DayPicker](https://daypicker.dev/start) and [date-fns](https://date-fns.org/) (for date handling)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Lucide](https://lucide.dev/) (for icons)
- [Noroff Holidaze API](https://docs.noroff.dev/docs/v2/holidaze/bookings)

## Getting Started

To get a local copy of the project up and running, follow these steps:

1. Clone the repository:

```bash
git clone https://github.com/helene-syre/PE2-helene-syre.git
```

2. Navigate to the project directory:

```bash
cd PE2-helene-syre
```

3. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

4. Create a `.env` file in the root of the project and add your environment variables as needed.

```bash
# Example environment variables
NEXT_PUBLIC_API_URL=your_api_url_here
```

5. Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Scripts

The following scripts are available in the project:

```bash
npm run dev      # Start the development server
npm run build    # Build the project for production
npm run start    # Start the production server
npm run lint     # Run linting
```

## Project Structure

```
app/
  ├─ _components/                     # Reusable UI components
  │   ├── cards/                      # Card related components
  │   ├── details/                    # Details related components
  │   ├── footer/                     # Footer related components
  │   ├── grids/                      # Grid related components
  │   ├── modal/                      # Modal related components
  │   ├── navigation/                 # Navigation related components
  │   ├── skeleton/                   # Skeleton loading related components
  │   ├── toast/                      # Toast notification related components
  │   └── ui/                         # General UI components
  ├─ _lib/                            # Utility functions and types
  ├─ bookings/
  │   ├── page.tsx                    # Bookings page
  │   ├── RecentBookings.tsx          # Recent bookings component
  │   └── UpcomingBookings.tsx        # Upcoming bookings component
  ├─ comming-soon/
  │   └── page.tsx                    # Coming soon page
  ├─ docs/                            # Documentation
  │   ├── AI_LOG.md                   # AI log documentation
  │   └── SOURCES.md                  # Sources documentation
  ├─ login/                           # Login page
  │   └── page.tsx
  ├─ profile/                         # Profile page
  │   ├── edit/
  │   │    ├── EditProfile.tsx
  │   │    └── page.tsx
  │   └── page.tsx
  ├─ register/                        # Register page
  │   └── page.tsx
  ├─ venues/                          # Venues pages and components
  │   ├── [venue_id]/
  │   │    ├── page.tsx               # Individual venue page
  │   ├── create/
  │   │    ├── CreateVenue.tsx
  │   │    └── page.tsx               # Create venue page
  │   ├── edit/
  │   │    └── [venue_id]/
  │   │        ├── EditVenue.tsx
  │   │        └── page.tsx           # Edit venue page
  │   ├── page.tsx                    # Venues page
  │   └── Venues.tsx
public/                               # Static assets
README.md                             # Project documentation
```

## AI Usage

You can find the AI usage documentation in the [AI log](/app/docs/AI_LOG.md).

## Validate with online tools

- [HTML Validator](https://validator.w3.org/)
- [WAVE](https://chromewebstore.google.com/detail/wave-evaluation-tool/jbbplnpkjmmeebjpijfedlgcdilocofh?hl=en-GB&utm_source=ext_sidebar)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)

### Tests

| Tests         | Description                                        |
| ------------- | -------------------------------------------------- |
| Manual tests  | User flows tested during and after development     |
| Responsive    | Chrome DevTools                                    |
| Browsers      | Chrome                                             |
| Code          | ESLint and Prettier                                |
| Accessibility | Validator and WAVE errors fixed, Lighthouse 90–100 |

### Lighthouse results

The Lighthouse results for the homepage on the deployed website (04 December 2026):

| Page | Device  | Performance | Accessibility | Best Practices | SEO |
| ---- | ------- | ----------: | ------------: | -------------: | --: |
| Home | Desktop |         100 |           100 |            100 | 100 |
| Home | Mobile  |          97 |           100 |            100 | 100 |

The target of 90+ in Performance, Accessibility and SEO is met on desktop and mobile. All results are documented in the [Lighthouse audit](/app/docs/LIGHTHOUSE-RESULTS.md).

## Deploy

The app is deployed on Vercel. You can find the deployment instructions and more details in the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

---

## Contact

Helene Syre - [@syre_design](https://www.instagram.com/syre_design/) - syrehelene@gmail.com - [Linkedin](https://www.linkedin.com/in/helene-syre/) - [Portfolio](https://helenesyre.github.io/portfolio/#/)
