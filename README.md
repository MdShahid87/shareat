# Shareat – Donation & Reuse Platform

Shareat is a responsive donation and reuse platform frontend designed to connect donors with NGOs and charitable organizations. It provides an easy-to-use interface for donating unused clothes, books, and household essentials to people who need them.

The platform aims to encourage reuse, reduce waste, and make the donation process more organized and accessible.

## 🌟 Project Overview

Shareat provides dedicated interfaces for donors, NGOs, and administrators to manage donation-related activities.

The goal is to make donating unused items easier while helping NGOs coordinate and manage donation requests.

## ✨ Features

### 👤 Donor

- Donor dashboard
- Create and manage donation requests
- Select donation categories and item conditions
- Upload item images
- Choose an NGO for donation
- Add pickup address and preferred pickup date
- Track donation status
- View donation history

### 🏢 NGO

- NGO dashboard
- View incoming donation requests
- Review donation details
- Accept or reject donation requests
- Manage pickup and collection information
- Update donation status

### 🛡️ Admin

- Admin dashboard interface
- View donor and NGO information
- Review NGO verification status
- Monitor donation records
- Manage platform information

_Note: These are frontend interfaces and demo workflows. Backend integration and real data persistence are planned for a future phase._

## 🛠️ Technologies Used

| Technology       | Purpose                           |
| ---------------- | --------------------------------- |
| React.js         | Building reusable UI components   |
| Vite             | Development server and build tool |
| JavaScript       | Application logic                 |
| Tailwind CSS     | Responsive styling                |
| React Router DOM | Client-side navigation            |
| Lucide React     | Icons                             |

## 📁 Project Structure

```text
shareat/
├── public/
│   ├── images/
│   └── favicon.svg
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   ├── navbar/
│   │   ├── donation/
│   │   ├── ngo/
│   │   ├── dashboard/
│   │   └── forms/
│   │
│   ├── layouts/
│   ├── pages/
│   │   ├── public/
│   │   ├── auth/
│   │   ├── donor/
│   │   ├── ngo/
│   │   └── admin/
│   │
│   ├── routes/
│   ├── context/
│   ├── hooks/
│   ├── services/
│   ├── data/
│   ├── utils/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## 🚀 Getting Started

Follow these steps to run Shareat locally.

### 1. Clone the Repository

```bash
git clone https://github.com/MdShahid87/shareat.git
```

### 2. Navigate to the Project

```bash
cd shareat
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

Visit the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 📱 Responsive Design

Shareat is designed to provide a consistent user experience across:

- Desktop computers
- Laptops
- Tablets
- Mobile devices

## 📌 Project Status

<escape>\*\*</escape>Current Phase: Frontend Development

The project currently focuses on the user interface, reusable React components, navigation, dashboards, donation forms, and demo workflows.

### Planned Future Improvements

- Backend integration
- Database connectivity
- Secure user authentication
- Real NGO verification
- Persistent donation records
- Image storage
- Real-time donation status updates
- Pickup scheduling integration

## 🎯 Project Objective

The main objective of Shareat is to build a simple and accessible digital platform that encourages people to donate reusable items instead of throwing them away.

By connecting donors with NGOs, Shareat aims to support communities, promote responsible consumption, and reduce unnecessary waste.

## 👨‍💻 Author

**Md Shahid**

GitHub: https://github.com/MdShahid87

LinkedIn: https://www.linkedin.com/in/mdshahid28/

---

⭐ If you find this project useful, consider giving it a star on GitHub.

**Shareat – Share More, Waste Less.**
