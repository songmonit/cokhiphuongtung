import { Inter, Playfair_Display } from "next/font/google";
import "@styles/styles.css";
import "@styles/CKGlobal.css";
import Header from "@components/layout/Header";
import Footer from "@components/layout/Footer";
import { find } from "@config/lib/api";
import { SEOProps } from "@assets/props/PropsConfig";
import { LocalFindById } from "@components/items/Handle";
import { Metadata } from "next";
import { PostProps } from "@assets/props/PropsPost";
import { CollectionProps } from "@assets/props/Props";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export async function generateMetadata(): Promise<Metadata> {
  const Config = await find("Config");
  const SEOmetaTag: SEOProps = LocalFindById(Config, "SEOconfig");
  return {
    description: SEOmetaTag?.Description,
    keywords: SEOmetaTag?.Keyword,
    title: SEOmetaTag?.Title,
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const Config = await find("Config");
  const Posts: PostProps[] = await find("Posts");
  const Collections: CollectionProps[] = await find("Collections");

  return (
    <html lang="vi">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans bg-gray-50 text-dark scroll-smooth`}
      >
        <Header Config={Config} Posts={Posts} />
        <main className="">{children}</main>
        <Footer Config={Config} Collections={Collections} />
      </body>
    </html>
  );
}
