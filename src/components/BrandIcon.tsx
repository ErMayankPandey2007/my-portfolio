import Image from "next/image";
import { Code2, Network } from "lucide-react";

const logos: Record<string, string> = {
  HTML5: "html5", HTML: "html5", CSS3: "css3", CSS: "css3",
  JavaScript: "javascript", TypeScript: "typescript", "React.js": "react",
  "Tailwind CSS": "tailwindcss-icon", Bootstrap: "bootstrap", "Next.js": "nextjs-icon",
  "Node.js": "nodejs-icon", "Express.js": "express", JWT: "jwt-icon",
  "JWT Authentication": "jwt-icon", Python: "python", Django: "django-icon",
  MongoDB: "mongodb-icon", Mongoose: "mongoose", "MongoDB Atlas": "mongodb-icon",
  Flutter: "flutter", Dart: "dart", Firebase: "firebase-icon",
  "Firebase Cloud Messaging": "firebase-icon", FCM: "firebase-icon",
  Git: "git", GitHub: "github-icon", "VS Code": "visual-studio-code",
  Postman: "postman-icon", Vercel: "vercel-icon", Render: "render",
  Netlify: "netlify-icon", Cloudinary: "cloudinary-icon", "Chart.js": "chartjs",
  "Framer Motion": "framermotion", LinkedIn: "linkedin-icon",
  Instagram: "instagram", WhatsApp: "whatsapp-icon", Email: "google-gmail",
};

export default function BrandIcon({ name, eager = false, className = "size-4" }: {
  name: string;
  eager?: boolean;
  className?: string;
}) {
  if (name === "MERN Stack") {
    return (
      <span className="inline-flex gap-0.5">
        {["MongoDB", "Express.js", "React.js", "Node.js"].map((item) => (
          <BrandIcon name={item} key={item} className="size-3" />
        ))}
      </span>
    );
  }
  if (name === "REST API" || name === "REST APIs") {
    return <Network aria-hidden className={className} />;
  }
  const logo = logos[name];
  if (!logo) return <Code2 aria-hidden className={className} />;
  return (
    <Image src={`/brands/${logo}.svg`} alt="" width={48} height={48} unoptimized loading={eager ? "eager" : "lazy"}
      className={`brand-icon shrink-0 object-contain ${className}`} />
  );
}
