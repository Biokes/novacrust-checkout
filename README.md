# Novacrust Payment Integration

This project is a modern web application for blockchain-based payment integrations, built with Next.js and TypeScript. It provides a user-friendly interface for making and receiving payments using various cryptocurrencies and wallets.

## Features
- Multi-chain and multi-currency support
- Wallet selection for payment source and destination
- Responsive UI with custom components
- Built with Next.js, React, and TypeScript

## Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [pnpm](https://pnpm.io/) (preferred package manager)

## Setup Instructions

1. **Clone the repository**
	```bash
	git clone https://github.com/Biokes/novacrust-checkout.git
	cd novacrust
	```

2. **Install dependencies**
	```bash
	pnpm install
	```

3. **Run the development server**
	```bash
	pnpm run dev
	```
	The app will be available at [http://localhost:3000](http://localhost:3000).

4. **Build for production**
	```bash
	pnpm run build
	pnpm start
	```

## Project Structure
- `app/` — Next.js app directory (pages, layouts, global styles)
- `components/` — UI components, screens, and utility libraries
- `public/` — Static assets (images, icons)
- `package.json` — Project metadata and scripts
- `tsconfig.json` — TypeScript configuration

## Customization
- Update supported chains, currencies, and wallets in `components/libs/utils.ts`.
- UI components can be customized in `components/ui/` and `components/screens/`.

## Linting & Formatting
- Run lint checks:
  ```bash
  pnpm run lint
  ```
- ESLint and Prettier are configured for code quality and consistency.

