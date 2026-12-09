export type Experience = {
  role: string;
  company: string;
  type?: string;
  period: string;
  duration?: string;
  location?: {
    en: string;
    id: string;
  };
  workMode?: string;
  responsibilities: {
    en: string[];
    id: string[];
  };
};

export const experiences: Experience[] = [
  {
    role: "Software Engineer",
    company: "Integrasi Logistik Cipta Solusi",
    type: "Full-time",
    period: "Jul 2024 - Present",
    location: {
      en: "Surabaya, East Java, Indonesia",
      id: "Surabaya, Jawa Timur, Indonesia"
    },
    workMode: "On-site",
    responsibilities: {
      en: [
        "Developed and maintained P-Fuel, the application Integrasi Logistik Cipta Solusi relies on for its daily operations.",
        "Connected P-Fuel to SAP so financial and inventory data stay accurate and in sync.",
        "Connected P-Fuel to Pelindo E-Office, which simplified internal processes and made administration more efficient.",
        "Worked on the APBS and IHUB Pelindo projects, keeping data flowing smoothly between systems."
      ],
      id: [
        "Mengembangkan dan merawat aplikasi P-Fuel yang menjadi bagian penting dalam operasional harian Integrasi Logistik Cipta Solusi.",
        "Mengintegrasikan P-Fuel dengan SAP untuk memastikan sinkronisasi data keuangan dan inventori berjalan akurat.",
        "Menyederhanakan proses internal melalui integrasi P-Fuel dengan Pelindo E-Office untuk meningkatkan efisiensi administrasi.",
        "Berpartisipasi aktif dalam proyek APBS dan IHUB Pelindo untuk memastikan aliran data antar sistem berjalan lancar."
      ]
    }
  },
  {
    role: "Senior Programmer",
    company: "CV Prima Cipta Teknologi",
    period: "Jan 2018 - Jul 2024",
    duration: "6 yrs 7 mos",
    location: {
      en: "Malang, East Java, Indonesia",
      id: "Malang, Jawa Timur, Indonesia"
    },
    responsibilities: {
      en: [
        "Managed the SIAKAD project, which made the system more efficient for universities across Indonesia.",
        "Analyzed each institution's needs so the development team could build solutions that fit them.",
        "Reviewed existing systems to find what could be improved.",
        "Researched new technologies to keep the system in line with what users needed."
      ],
      id: [
        "Mengelola proyek SIAKAD untuk meningkatkan efisiensi sistem bagi perguruan tinggi di Indonesia.",
        "Menganalisis kebutuhan institusi sebagai acuan tim pengembang dalam membuat solusi yang sesuai.",
        "Melakukan evaluasi menyeluruh terhadap sistem yang sudah berjalan untuk menemukan area perbaikan.",
        "Melakukan riset dan inovasi teknologi agar sistem tetap selaras dengan kebutuhan pengguna."
      ]
    }
  },
  {
    role: "Junior Programmer",
    company: "CV Prima Cipta Teknologi",
    period: "Jul 2015 - Jan 2018",
    duration: "2 yrs 7 mos",
    location: {
      en: "Malang, East Java, Indonesia",
      id: "Malang, Jawa Timur, Indonesia"
    },
    responsibilities: {
      en: [
        "Developed and maintained SIAKAD, improving the system's performance and the user experience.",
        "Managed databases and analyzed issues in depth, then turned the findings into better system designs.",
        "Rolled out regular updates and bug fixes to keep the system running smoothly for its users."
      ],
      id: [
        "Mengembangkan dan merawat proyek SIAKAD untuk meningkatkan performa sistem dan pengalaman pengguna.",
        "Mengelola database serta melakukan analisis isu secara menyeluruh untuk diterjemahkan menjadi rancangan sistem yang efektif.",
        "Melakukan pembaruan sistem dan perbaikan bug secara berkala agar operasional tetap berjalan lancar dan pengguna puas."
      ]
    }
  }
];
