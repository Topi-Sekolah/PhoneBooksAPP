# Phonebooks Mobile App

Aplikasi mobile React Native untuk mengelola kontak phonebook dengan fitur CRUD (Create, Read, Update, Delete). Terintegrasi dengan backend Spring Boot.

## 📱 Features

- **List Screen**: 
  - Menampilkan daftar kontak dengan nomor urut
  - Badge status berwarna (Orange untuk Married, Hijau untuk Single)
  - Pull to refresh untuk reload data
  - Loading indicator
  - Empty state
  - Tombol "+ New" untuk menambah kontak baru

- **Detail Screen**: 
  - Form input untuk semua field kontak
  - Mode Create: Tombol "+ Add Data"
  - Mode Edit: Tombol "Update" dan "Delete"
  - Loading state saat proses API
  - Validasi input

## 🛠 Tech Stack

- **Framework**: React Native (Expo)
- **Navigation**: React Navigation v7
- **State Management**: React Hooks (useState, useEffect)
- **API Client**: Fetch API
- **Backend**: Spring Boot REST API

## 📋 Prerequisites

- Node.js (v14 atau lebih baru)
- npm atau yarn
- Expo CLI
- Backend Spring Boot harus running di `http://localhost:8080`

## 🚀 Installation

1. **Clone repository:**
```bash
git clone <repository-url>
cd PhoneBooksAPP
```

2. **Install dependencies:**
```bash
npm install
```

3. **Konfigurasi API URL:**
   - Buka file `config.js`
   - Sesuaikan `BASE_URL` berdasarkan environment:
     ```javascript
     // Untuk Android Emulator
     BASE_URL: 'http://10.0.2.2:8080'
     
     // Untuk iOS Simulator
     BASE_URL: 'http://localhost:8080'
     
     // Untuk Device Fisik (ganti dengan IP komputer Anda)
     BASE_URL: 'http://192.168.1.100:8080'
     ```

4. **Jalankan aplikasi:**
```bash
npm start
```

5. **Pilih platform:**
   - Tekan `a` untuk Android
   - Tekan `i` untuk iOS
   - Tekan `w` untuk Web

## 🗄 Data Structure

Setiap kontak memiliki field:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| idContact | Integer | Auto | ID auto-generated |
| firstName | String | Yes | Nama depan |
| lastName | String | No | Nama belakang |
| birthDate | Date | No | Format: YYYY-MM-DD |
| phoneNumber | String | Yes | Nomor telepon (hanya angka) |
| status | String | No | "1" = Married, "2" = Single |
| address | String | No | Alamat lengkap |

## 🔌 API Endpoints

Backend API endpoints yang digunakan:

- `GET /api/phonebooks` - Get all phonebooks
- `GET /api/phonebooks/{id}` - Get phonebook by ID
- `POST /api/phonebooks` - Create new phonebook
- `PUT /api/phonebooks/{id}` - Update phonebook
- `DELETE /api/phonebooks/{id}` - Delete phonebook

## 📁 Project Structure

```
PhoneBooksAPP/
├── api/
│   └── phonebookService.js    # API service layer
├── components/
│   └── ConfirmModal.js        # Custom confirmation modal
├── assets/                     # Images and assets
├── App.js                      # Main app with navigation
├── ListScreen.js              # List of contacts screen
├── DetailScreen.js            # Create/Edit contact screen
├── config.js                  # API configuration
├── package.json               # Dependencies
└── README.md                  # This file
```

## 🐛 Troubleshooting

### Tidak bisa connect ke backend:
1. Pastikan backend sudah running di port 8080
2. Cek firewall tidak memblokir port 8080
3. Untuk device fisik, pastikan komputer dan device di network yang sama
4. Test backend dengan browser: `http://localhost:8080/api/phonebooks`

### Error saat fetch data:
1. Cek console log untuk error detail
2. Pastikan CORS sudah enabled di backend
3. Pastikan database connection di backend berjalan
4. Cek API URL di `config.js` sudah benar

### App tidak bisa build:
1. Hapus `node_modules` dan `package-lock.json`
2. Jalankan `npm install` lagi
3. Clear Expo cache: `expo start -c`

## 📸 Screenshots

### List Screen
- Daftar kontak dengan nomor urut
- Badge status berwarna
- Pull to refresh

### Detail Screen
- Form input lengkap
- Mode create dan edit
- Tombol update dan delete

## 🔧 Development

### Running Backend
```bash
cd Latihan_Quiz
./gradlew bootRun
# atau
./mvnw spring-boot:run
```

### Running Frontend
```bash
cd PhoneBooksAPP
npm start
```

## 📝 Notes

- Status "1" = Married (M) - Badge Orange
- Status "2" = Single (S) - Badge Hijau
- Delete tidak ada konfirmasi (langsung hapus)
- Auto refresh list setelah create/update/delete

## 👨‍💻 Author

Developed for PRG7 Course Project

## 📄 License

This project is for educational purposes.
