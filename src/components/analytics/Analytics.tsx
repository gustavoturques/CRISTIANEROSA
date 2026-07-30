'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'
import { siteConfig } from '@/data/site-config'

const STORAGE_KEY = 'cr-cookie-consent'

/**
 * Carrega GA4, GTM e Meta Pixel apenas após o consentimento explícito e
 * apenas quando os IDs estiverem configurados nas variáveis de ambiente.
 * Sem consentimento ou sem IDs, nenhum script de terceiro é baixado —
 * o que preserva a performance por padrão.
 */
export function Analytics() {
  const [consented, setConsented] = useState(false)
  const { gaMeasurementId, gtmId, metaPixelId } = siteConfig.analytics

  useEffect(() => {
    const read = () => setConsented(window.localStorage.getItem(STORAGE_KEY) === 'accepted')
    read()
    window.addEventListener('cr-consent-change', read)
    return () => window.removeEventListener('cr-consent-change', read)
  }, [])

  if (!consented) return null

  return (
    <>
      {gtmId && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      )}

      {gaMeasurementId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaMeasurementId}',{anonymize_ip:true});`}
          </Script>
        </>
      )}

      {metaPixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixelId}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  )
}
