# Luxe-Screen

Luxe-Screen is a full-stack web application built with **Next.js** and **PostgreSQL**, featuring secure authentication, AI integration, and online payments.

🔗 **Live demo:** [luxe-screen.vercel.app](https://luxe-screen.vercel.app)

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (React 19)
- **Database / ORM:** [Prisma 7](https://www.prisma.io/) with PostgreSQL (`pg`, `@prisma/adapter-pg`)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Authentication:** JWT (`jsonwebtoken`) with password hashing via `bcryptjs`
- **Payments:** [Razorpay](https://razorpay.com/)
- **AI:** [Groq SDK](https://groq.com/) for LLM-powered features

## Getting Started

### Prerequisites

- Node.js 18+
- A PostgreSQL database
- API keys/credentials for Razorpay and Groq (if using those features)

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/Rohitverma-creator/Luxe-Screen.git
   cd Luxe-Screen
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Configure environment variables

   Create a `.env` file in the project root with the values your setup needs, for example:
   ```env
   DATABASE_URL="postgresql://user:password@host:port/dbname"
   JWT_SECRET="your-jwt-secret"
   RAZORPAY_KEY_ID="your-razorpay-key-id"
   RAZORPAY_KEY_SECRET="your-razorpay-key-secret"
   GROQ_API_KEY="your-groq-api-key"
   ```

4. Set up the database
   ```bash
   npx prisma generate
   npx prisma migrate dev
   ```

5. Run the development server
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the app for production |
| `npm run start` | Start the production server |

## Project Structure

```
Luxe-Screen/
├── prisma/          # Prisma schema and migrations
├── generated/prisma/ # Generated Prisma client
├── src/              # Application source code
├── package.json
└── prisma.config.ts
```

## Deployment

This project is deployed on [Vercel](https://luxe-screen.vercel.app/).


## Contributing

Contributions, issues, and feature requests are welcome. Feel free to open an issue or submit a pull request.
