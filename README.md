# Afrisource - Agricultural Commodities Export Platform

A modern, high-performance web application for sourcing and exporting premium African agricultural commodities. This platform connects international buyers with verified suppliers of Cocoa Beans, Shea Butter, Cashew Nuts, Ginger, Hibiscus, and Sesame Seeds.

## 🚀 Features

- **Dynamic Commodity Catalog**: Detailed product pages with specifications, logistics info, and image galleries.
- **Quote Request System**: Streamlined form for buyers to request quotes (FOB/CIF) with specific requirements.
- **Appointment Scheduling**: Integrated Calendly widget for booking discovery calls directly with the sourcing team.
- **Responsive Design**: Fully responsive UI built with Tailwind CSS for a premium experience on all devices.
- **SEO Optimized**: Built with Next.js App Router for optimal performance and search engine visibility.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Forms**: React Hook Form
- **Scheduling**: React Calendly
- **Language**: TypeScript

## 🏁 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd web
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory based on `.env.example`:

   ```bash
   cp .env.example .env.local
   ```

   Update the variables in `.env.local`:
   - `NEXT_PUBLIC_CALENDLY_URL`: Your Calendly scheduling link (e.g., `https://calendly.com/your-username/event-type`)
   - `GOOGLE_SHEET_ID`: Your Google Sheet ID
   - `GOOGLE_PRIVATE_KEY`: Your Google Private Key
   - `GOOGLE_SERVICE_ACCOUNT_EMAIL`: Your Google Service Account Email

4. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📄 License

This project is proprietary and confidential.
