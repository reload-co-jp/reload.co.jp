import type { Metadata, Viewport } from "next"
import { Sawarabi_Gothic } from "next/font/google"
import Script from "next/script"
import type { ReactNode } from "react"

import GlobalStyles from "@/components/GlobalStyles"
import StyledComponentsRegistry from "@/lib/registry"

const sawarabiGothic = Sawarabi_Gothic({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sawarabi-gothic",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://reload.co.jp"),
  title: "株式会社リロード - Reload, Inc. | Web・モバイルアプリ開発",
  description:
    "株式会社リロードは東京・神田のシステム会社です。Webアプリ・モバイルアプリ開発、メディア運営、コンサルティングを通じて新しい選択肢と可能性を提供します。",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    siteName: "株式会社リロード",
    type: "website",
    url: "https://reload.co.jp",
    title: "株式会社リロード",
    description: "株式会社リロードは新しい可能性を提供するシステム会社です。",
    locale: "ja_JP",
    images: ["/images/header.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    site: "@reload_co_jp",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja" className={sawarabiGothic.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "株式会社リロード",
              alternateName: "Reload, Inc.",
              url: "https://reload.co.jp",
              logo: "https://reload.co.jp/favicon.ico",
              foundingDate: "2014-08-22",
              founder: { "@type": "Person", name: "山本翔平" },
              address: {
                "@type": "PostalAddress",
                postalCode: "101-0046",
                addressRegion: "東京都",
                addressLocality: "千代田区",
                streetAddress: "神田佐久間町3-37-1 山茂登ビル3F",
                addressCountry: "JP",
              },
              sameAs: ["https://x.com/reload_co_jp"],
            }),
          }}
        />
        <StyledComponentsRegistry>
          <GlobalStyles />
          {children}
        </StyledComponentsRegistry>
        <Script strategy="afterInteractive" src="https://www.googletagmanager.com/gtag/js?id=G-NGM16ZWHTR" />
        <Script id="ga-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-NGM16ZWHTR');
          `}
        </Script>
      </body>
    </html>
  )
}
