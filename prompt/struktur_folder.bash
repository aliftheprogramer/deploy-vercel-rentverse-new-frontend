src/
├── core/                   # Shared types, utilities, base config
│   ├── api/                # Axios instance / HTTP client
│   └── types/              # Tipe data umum (Response, Error)
├── features/
│   └── auth/               # Fitur Auth (Login, Register, OTP)
│       ├── domain/         # [LAYER 1] Aturan Bisnis & Tipe
│       │   ├── entities.ts # Interface User, AuthInfo
│       │   └── repos.ts    # Interface untuk Repository (kontrak)
│       ├── data/           # [LAYER 2] Implementasi Data
│       │   ├── api/        # Mock API atau Real API calls
│       │   └── repos/      # AuthRepository implementation
│       └── presentation/   # [LAYER 3] Tampilan React
│           ├── components/ # Komponen kecil (OtpInput, LoginForm)
│           ├── hooks/      # Custom hooks (Logic pemisah UI)
│           └── pages/      # Halaman utama (OtpPage, LoginPage)
├── components/             # Shared UI components (Modal, Button, etc)
└── App.tsx