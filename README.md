# User Management App

A modern Next.js application built with TypeScript and Tailwind CSS for managing users with search, add, and delete functionality.

## Features

- **User List Display**: Shows users with name, company name, role, and country
- **Real-time Search**: Filter users by name, company, role, or country
- **Add Users**: Add new users locally with a beautiful modal form
- **Delete Users**: Remove users from the list (local state only)
- **Refresh Data**: Refresh user list from the API
- **Responsive Design**: Mobile-friendly interface
- **Loading States**: Smooth loading indicators
- **Error Handling**: Graceful error handling with user feedback

## Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Material-UI Icons
- **HTTP Client**: Axios
- **Data Source**: NODE Backend App

## Prerequisites

- Node.js 18.0 or later
- npm

## Installation & Setup


2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

user-management-app/
├── src/
│   ├── app/
|   |   ├── api.ts    #api call function
│   │   ├── globals.css          # Global styles
│   │   ├── layout.tsx           # Root layout
│   │   └── page.tsx             # Main page
│   ├── components/
│   │   ├── AddUserModal.tsx     # Modal for adding users
│   │   ├── SearchBar.tsx        # Search functionality
│   │   └── UserCard.tsx         # User display component
│   
│