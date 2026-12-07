import '../styles/globals.css'
import config from '../config/branch.config'

export const metadata = {
  title: config.seo.title,
  description: config.seo.description,
  keywords: ['틴트라이프', '틴트라이프 수원광교 본점', '수원광교', '광교 염색', '새치염색', '흰머리 염색', '허브염색', '새치커버', '헤어살롱', '케롭브라운'],
  openGraph: {
    title: config.seo.title,
    description: config.seo.description,
    siteName: config.branch.fullName,
    locale: 'ko_KR',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
