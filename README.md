# Mini Docker Compose Lab — ชุดนักเรียน (Student)

โปรเจกต์นี้เป็น Source Code สำหรับฝึกพื้นฐาน **Docker** และ **Docker Compose**  
ครูจะพาเขียนไฟล์คอนฟิก 3 ไฟล์ด้วยตัวเองในคาบเรียน

> Repo นี้ **ไม่มีเฉลย** `Dockerfile` (production) และ `docker-compose.yml`  
> ให้นักเรียนสร้างไฟล์เองตามใบงานด้านล่าง

---

## สิ่งที่ได้มาแล้วใน repo นี้

```text
learn-Docker69-student/
├── backend/
│   ├── package.json
│   ├── server.js
│   ├── .dockerignore
│   └── Dockerfile.dev          ← โหมดพัฒนา (optional หลังคาบ)
├── frontend/
│   ├── index.html
│   └── nginx.conf
├── docker-compose.dev.yml      ← โหมดพัฒนา (optional หลังคาบ)
└── README.md
```

---

## ไฟล์ที่ต้องสร้างเองในคาบ (3 ไฟล์)

สร้างตามลำดับนี้:

### 1) `backend/Dockerfile`

เป้าหมาย:

- Base image: `node:20-alpine`
- ตั้ง `WORKDIR`
- คัดลอก `package*.json` แล้วรัน `npm install --production`
- คัดลอก source ที่เหลือ
- `EXPOSE 5000`
- รันด้วย `CMD ["node", "server.js"]`

### 2) `frontend/Dockerfile`

เป้าหมาย:

- Base image: `nginx:alpine`
- คัดลอก `index.html` ไปที่ `/usr/share/nginx/html/index.html`
- คัดลอก `nginx.conf` ไปที่ `/etc/nginx/conf.d/default.conf`
- `EXPOSE 80`

### 3) `docker-compose.yml`

เป้าหมาย:

- มี 2 services: `backend` และ `frontend`
- `backend`
  - build จาก `./backend`
  - `container_name: shop-backend`
  - ports `"5000:5000"`
  - `restart: always`
- `frontend`
  - build จาก `./frontend`
  - `container_name: shop-frontend`
  - ports `"8080:80"`
  - `depends_on: backend`
  - `restart: always`

---

## เริ่มต้นใช้งาน (คาบเรียน)

### 1) Clone โปรเจกต์

```bash
git clone https://github.com/phm-oh/learn-Docker69-student.git
cd learn-Docker69-student
```

### 2) ตรวจว่า Docker พร้อม

```bash
docker --version
docker compose version
```

### 3) หลังเขียนไฟล์ครบทั้ง 3 ไฟล์แล้ว ให้รัน

```bash
docker compose up -d --build
```

### 4) ตรวจผลลัพธ์

- Backend API: [http://localhost:5000/api/products](http://localhost:5000/api/products)
- Backend Info: [http://localhost:5000/api/info](http://localhost:5000/api/info)
- Frontend: [http://localhost:8080](http://localhost:8080)

คำสั่งตรวจสถานะ/log:

```bash
docker compose ps
docker compose logs
docker compose logs backend
docker compose logs frontend
```

### 5) หยุดโปรเจกต์เมื่อเรียนจบ

```bash
docker compose down
```

---

## โหมดพัฒนา (optional หลังคาบ)

ใช้เมื่ออยากแก้โค้ดใน VS Code แล้วให้ container อัปเดตเอง โดยไม่ต้อง `build` ใหม่ทุกครั้ง

```bash
docker compose -f docker-compose.dev.yml up --build
```

- แก้ `backend/server.js` → nodemon รีสตาร์ทให้เอง
- แก้ `frontend/index.html` → รีเฟรชเบราว์เซอร์ที่ `http://localhost:8080`

หยุด:

```bash
docker compose -f docker-compose.dev.yml down
```

หมายเหตุ:
- `Dockerfile.dev` และ `docker-compose.dev.yml` **ไม่ใช่เฉลยของงานในคาบ**
- งานในคาบยังต้องเขียน `backend/Dockerfile`, `frontend/Dockerfile`, `docker-compose.yml` เอง

---

## Checklist ส่งงาน

- [ ] สร้าง `backend/Dockerfile` แล้ว
- [ ] สร้าง `frontend/Dockerfile` แล้ว
- [ ] สร้าง `docker-compose.yml` แล้ว
- [ ] `docker compose up -d --build` สำเร็จ
- [ ] เปิด Frontend แล้วเห็นรายการสินค้า
- [ ] หน้าเว็บแสดง Backend Container Hostname

---

## หมายเหตุ

- อย่า copy เฉลยจากเพื่อนก่อนลองเขียนเอง
- ถ้าติดปัญหา ให้ดู error จาก `docker compose logs` แล้วถามครู
- Source แอป (`server.js`, `index.html`) พร้อมใช้แล้ว **ไม่ต้องแก้** ในคาบนี้
