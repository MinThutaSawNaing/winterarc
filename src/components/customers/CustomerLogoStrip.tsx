'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Reveal, StaggerItem, StaggerReveal } from '@/components/Reveal'
import type { Locale } from '@/lib/i18n'
import { fetchPublicSiteMedia } from '@/lib/site-media'
import './customer-showcase.css'

const clients = [
  {
    name: 'My Dentist',
    src: '/images/clients/1777363222508040.png',
    width: 800,
    height: 400,
  },
  {
    name: 'Partner brand',
    src: '/images/clients/1777363339466601.png',
    width: 1500,
    height: 1500,
  },
  {
    name: 'Flex',
    src: '/images/clients/Flex.png',
    width: 225,
    height: 225,
  },
  {
    name: 'NCC',
    src: '/images/clients/NCC.jpg',
    width: 1024,
    height: 1024,
  },
  {
    name: 'Unity Fitness',
    src: '/images/clients/Unity.jpg',
    width: 1600,
    height: 1600,
  },
  {
    name: 'Leox Group',
    src: '/images/clients/leox-group.png',
    width: 341,
    height: 325,
  },
  {
    name: 'K&K Dental Care',
    src: '/images/clients/kk-dental-care.png',
    width: 442,
    height: 574,
  },
] as const

export default function CustomerLogoStrip({ locale = 'en' }: { locale?: Locale }) {
  const [logoList, setLogoList] = useState<
    Array<{ id: string; name: string; src: string; width: number; height: number }>
  >(() =>
    clients.map((c) => ({
      id: c.src,
      name: c.name,
      src: c.src,
      width: c.width,
      height: c.height,
    }))
  )

  useEffect(() => {
    let active = true
    fetchPublicSiteMedia().then((data) => {
      if (!active || !data || !Array.isArray(data.customerLogos)) return
      if (data.customerLogos.length > 0) {
        setLogoList(
          data.customerLogos.map((item) => ({
            id: item.id,
            name: locale === 'my' ? item.titleMy || item.title : item.title,
            src: item.imageUrl,
            width: 400,
            height: 400,
          }))
        )
      }
    })
    return () => {
      active = false
    }
  }, [locale])

  return (
    <div className="customer-logo-strip">
      <Reveal>
        <p className="customer-logo-strip__label">{locale === 'my' ? 'ကျွန်တော်တို့ကို ယုံကြည်လက်တွဲထားတဲ့ လုပ်ငန်းများ' : 'Trusted by'}</p>
      </Reveal>

      <StaggerReveal
        className="customer-logo-strip__grid"
        stagger={0.04}
        delayChildren={0.04}
      >
        {logoList.map((client) => (
          <StaggerItem key={client.id}>
            <div className="customer-logo-strip__item customer-logo-strip__tile">
              <Image
                src={client.src}
                alt={locale === 'my' ? `${client.name === 'Partner brand' ? 'Partner Brand' : client.name} Logo` : `${client.name} logo`}
                width={client.width}
                height={client.height}
                unoptimized={client.src.startsWith('/api/')}
                className="customer-logo-strip__image"
                sizes="(max-width: 640px) 48vw, (max-width: 1280px) 25vw, 152px"
              />
            </div>
          </StaggerItem>
        ))}

        <StaggerItem>
          <div className="customer-logo-strip__more customer-logo-strip__tile">
            <span className="customer-logo-strip__more-count">50+</span>
            <span className="customer-logo-strip__more-label">{locale === 'my' ? 'အခြား Client များ' : 'more clients'}</span>
          </div>
        </StaggerItem>
      </StaggerReveal>
    </div>
  )
}
