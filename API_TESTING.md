# API Testing Guide

## Base URL
```
http://localhost:8080/api/phonebooks
```

## 1. CREATE (POST) - Add New Phonebook

### Endpoint
```
POST /api/phonebooks
```

### Headers
```
Content-Type: application/json
```

### Request Body
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "birthDate": "1990-05-15",
  "phoneNumber": "081234567890",
  "status": "1",
  "address": "Jl. Contoh No. 123, Jakarta"
}
```

### Test dengan curl (Windows PowerShell)
```powershell
curl -X POST http://localhost:8080/api/phonebooks `
  -H "Content-Type: application/json" `
  -d '{\"firstName\":\"John\",\"lastName\":\"Doe\",\"birthDate\":\"1990-05-15\",\"phoneNumber\":\"081234567890\",\"status\":\"1\",\"address\":\"Jl. Contoh No. 123, Jakarta\"}'
```

### Test dengan curl (Windows CMD)
```cmd
curl -X POST http://localhost:8080/api/phonebooks -H "Content-Type: application/json" -d "{\"firstName\":\"John\",\"lastName\":\"Doe\",\"birthDate\":\"1990-05-15\",\"phoneNumber\":\"081234567890\",\"status\":\"1\",\"address\":\"Jl. Contoh No. 123, Jakarta\"}"
```

### Expected Response (201 Created)
```json
{
  "idContact": 1,
  "firstName": "John",
  "lastName": "Doe",
  "birthDate": "1990-05-15",
  "phoneNumber": "081234567890",
  "status": "1",
  "address": "Jl. Contoh No. 123, Jakarta"
}
```

---

## 2. READ ALL (GET) - Get All Phonebooks

### Endpoint
```
GET /api/phonebooks
```

### Test dengan curl
```bash
curl http://localhost:8080/api/phonebooks
```

### Expected Response (200 OK)
```json
[
  {
    "idContact": 1,
    "firstName": "John",
    "lastName": "Doe",
    "birthDate": "1990-05-15",
    "phoneNumber": "081234567890",
    "status": "1",
    "address": "Jl. Contoh No. 123, Jakarta"
  }
]
```

---

## 3. READ BY ID (GET) - Get Phonebook by ID

### Endpoint
```
GET /api/phonebooks/{id}
```

### Test dengan curl
```bash
curl http://localhost:8080/api/phonebooks/1
```

### Expected Response (200 OK)
```json
{
  "idContact": 1,
  "firstName": "John",
  "lastName": "Doe",
  "birthDate": "1990-05-15",
  "phoneNumber": "081234567890",
  "status": "1",
  "address": "Jl. Contoh No. 123, Jakarta"
}
```

---

## 4. UPDATE (PUT) - Update Phonebook

### Endpoint
```
PUT /api/phonebooks/{id}
```

### Headers
```
Content-Type: application/json
```

### Request Body
```json
{
  "firstName": "John Updated",
  "lastName": "Doe Updated",
  "birthDate": "1990-05-15",
  "phoneNumber": "081234567899",
  "status": "2",
  "address": "Jl. Baru No. 456, Bandung"
}
```

### Test dengan curl (Windows PowerShell)
```powershell
curl -X PUT http://localhost:8080/api/phonebooks/1 `
  -H "Content-Type: application/json" `
  -d '{\"firstName\":\"John Updated\",\"lastName\":\"Doe Updated\",\"birthDate\":\"1990-05-15\",\"phoneNumber\":\"081234567899\",\"status\":\"2\",\"address\":\"Jl. Baru No. 456, Bandung\"}'
```

### Expected Response (200 OK)
```json
{
  "idContact": 1,
  "firstName": "John Updated",
  "lastName": "Doe Updated",
  "birthDate": "1990-05-15",
  "phoneNumber": "081234567899",
  "status": "2",
  "address": "Jl. Baru No. 456, Bandung"
}
```

---

## 5. DELETE - Delete Phonebook

### Endpoint
```
DELETE /api/phonebooks/{id}
```

### Test dengan curl
```bash
curl -X DELETE http://localhost:8080/api/phonebooks/1
```

### Expected Response (204 No Content)
```
(Empty response body)
```

---

## Field Descriptions

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| idContact | Integer | Auto | ID auto-generated |
| firstName | String | Yes | Nama depan |
| lastName | String | No | Nama belakang |
| birthDate | Date | No | Format: YYYY-MM-DD |
| phoneNumber | String | No | Hanya angka |
| status | String | No | "1" = Married, "2" = Single |
| address | String | No | Alamat lengkap |

---

## Testing dengan Postman

1. **Import Collection** (opsional)
2. **Create New Request**
3. **Set Method**: POST, GET, PUT, atau DELETE
4. **Set URL**: http://localhost:8080/api/phonebooks
5. **Set Headers**: Content-Type: application/json
6. **Set Body** (untuk POST/PUT): pilih "raw" dan "JSON"
7. **Click Send**

---

## Common Errors

### 404 Not Found
- Backend tidak running
- URL salah
- ID tidak ditemukan

### 400 Bad Request
- JSON format salah
- Validasi gagal (firstName kosong, phoneNumber bukan angka)

### 500 Internal Server Error
- Database connection error
- Backend error

---

## Quick Test Script

Buat file `test-api.ps1` (PowerShell):

```powershell
# Test CREATE
Write-Host "Testing CREATE..." -ForegroundColor Green
curl -X POST http://localhost:8080/api/phonebooks `
  -H "Content-Type: application/json" `
  -d '{\"firstName\":\"Test\",\"lastName\":\"User\",\"phoneNumber\":\"081234567890\",\"status\":\"1\"}'

# Test GET ALL
Write-Host "`nTesting GET ALL..." -ForegroundColor Green
curl http://localhost:8080/api/phonebooks

# Test GET BY ID
Write-Host "`nTesting GET BY ID..." -ForegroundColor Green
curl http://localhost:8080/api/phonebooks/1
```

Jalankan dengan:
```powershell
.\test-api.ps1
```
