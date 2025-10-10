# Appwrite Setup Documentation

## Overview

Proyek ini menggunakan Appwrite sebagai backend service dengan konfigurasi berikut:

### Database: `platform`
### Collections:
1. **`users`** - Data user umum
2. **`admins`** - Data admin dengan permissions khusus
3. **`audit_logs`** - Log aktivitas sistem
4. **`clusters`** - Management cluster

### Admin Credentials
- Email: `comdonate9@gmail.com`
- Password: `Samuelindrabastian12345678`

## Setup Instructions

### 1. Environment Setup

1. Copy environment file:
   ```bash
   copy .env.example .env
   ```

2. Edit `.env` dan isi nilai berikut:
   ```bash
   # Appwrite Configuration
   APPWRITE_ENDPOINT="https://cloud.appwrite.io/v1"
   APPWRITE_PROJECT_ID="your-project-id-here"
   APPWRITE_API_KEY="your-api-key-here"
   APPWRITE_DB_ID="platform"
   ```

### 2. Run Appwrite Setup

Jalankan setup script untuk membuat database, collections, dan admin user:

```bash
npm run setup:appwrite
```

Script ini akan:
- ✅ Membuat database `platform`
- ✅ Membuat collections: `users`, `admins`, `audit_logs`, `clusters`
- ✅ Membuat admin user dengan credentials yang ditentukan
- ✅ Menambahkan admin ke admin team
- ✅ Mencatat audit logs

### 3. User Management Commands

Setelah setup, Anda dapat mengelola users dengan commands berikut:

#### Membuat User Baru
```bash
# User biasa
npm run user:create john@example.com password123 "John Doe"

# Admin user
npm run user:create admin@example.com password123 "Admin User" true
```

#### List Semua Users
```bash
npm run user:list
```

#### Memberikan Admin Privileges
```bash
npm run user:make-admin <userId>
```

#### Mencabut Admin Privileges
```bash
npm run user:remove-admin <userId>
```

#### Menghapus User
```bash
npm run user:delete <userId>
```

## Database Schema

### Users Collection
```typescript
interface User {
  $id: string;
  email: string;
  name?: string;
  role: 'user' | 'admin';
  status: 'active' | 'inactive';
  created_at: string;
  updated_at?: string;
}
```

### Admins Collection
```typescript
interface Admin {
  $id: string;
  user_id: string;
  email: string;
  permissions: string[];
  created_at: string;
  last_login?: string;
}
```

### Audit Logs Collection
```typescript
interface AuditLog {
  $id: string;
  action: string;
  user_id: string;
  resource_type: string;
  resource_id?: string;
  details?: string;
  timestamp: string;
  ip_address?: string;
}
```

### Clusters Collection
```typescript
interface Cluster {
  $id: string;
  name: string;
  status: 'pending' | 'running' | 'stopped' | 'error';
  type: string;
  configuration?: string;
  owner_id: string;
  created_at: string;
  updated_at?: string;
}
```

## Admin Permissions

Admin users memiliki permissions berikut:
- `read` - Membaca data
- `write` - Menulis/edit data
- `delete` - Menghapus data
- `manage_users` - Mengelola users
- `manage_clusters` - Mengelola clusters

## Security Notes

1. **Admin Credentials**: Credential admin yang ditentukan hanya untuk setup awal. Disarankan untuk mengganti password setelah setup.

2. **API Keys**: Pastikan `APPWRITE_API_KEY` disimpan dengan aman dan tidak di-commit ke repository.

3. **Audit Logging**: Semua aktivitas penting dicatat di `audit_logs` collection untuk tracking.

## Troubleshooting

### Error: Missing environment variables
Pastikan semua required environment variables telah diset di file `.env`.

### Error: Collection already exists
Script akan skip jika collection sudah ada. Ini adalah behavior normal.

### Error: User already exists
Jika admin user sudah dibuat sebelumnya, script akan skip pembuatan user.

### Rate Limiting
Script menggunakan delay 1 detik antar operasi untuk menghindari rate limiting Appwrite.

## Next Steps

Setelah setup selesai:

1. Login ke Appwrite Console untuk verifikasi setup
2. Test login dengan admin credentials
3. Mulai development dengan collections yang sudah tersedia
4. Implement authentication di frontend menggunakan Appwrite SDK