import type { ReactNode } from 'react'
import { PageHero } from '../components/sections/PageHero'
import { Seo } from '../components/ui/Seo'
import { site } from '../data/site'

/** Full text of the privacy policy on konnectrealty.com/privacy-policy/. */
const sections: { title: string; body: ReactNode }[] = [
  {
    title: 'Introduction',
    body: (
      <>
        <p>At konnectrealty.com, accessible from konnectrealty.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document describes the types of information collected and recorded by konnectrealty.com and how we use it.</p>
        <p>If you have additional questions or require more information about our Privacy Policy, please do not hesitate to contact us.</p>
        <p>This Privacy Policy applies only to our online activities and is valid for visitors to our website with respect to the information they share and/or collect on konnectrealty.com. This policy does not apply to any information collected offline or through channels other than this website.</p>
      </>
    ),
  },
  { title: 'Consent', body: <p>By using our website, you consent to our Privacy Policy and agree to its terms.</p> },
  {
    title: 'Information We Collect',
    body: (
      <>
        <p>The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear at the point we request your personal information.</p>
        <p>If you contact us directly, we may receive additional information about you, such as your name, email address, phone number, the contents of your message and/or any attachments you send us, and any other information you choose to provide.</p>
        <p>When you register for an account, we may ask for your contact details, including your name, company name, address, email address, and telephone number.</p>
      </>
    ),
  },
  {
    title: 'How We Use Your Information',
    body: (
      <>
        <p>We use the information we collect in various ways, including to:</p>
        <ul>
          <li>Provide, operate, and maintain our website</li>
          <li>Improve, personalize, and expand our website</li>
          <li>Understand and analyze how you use our website</li>
          <li>Develop new products, services, features, and functionality</li>
          <li>Communicate with you, either directly or through one of our partners, including for customer service, updates, and marketing or promotional purposes</li>
          <li>Send you emails</li>
          <li>Detect and prevent fraud</li>
        </ul>
      </>
    ),
  },
  {
    title: 'Log Files',
    body: (
      <>
        <p>konnectrealty.com follows a standard procedure of using log files. These files log visitors when they visit websites, a practice common among hosting companies and a part of hosting services’ analytics.</p>
        <p>The information collected by log files includes Internet Protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamps, referring/exit pages, and possibly the number of clicks. This data is not linked to any personally identifiable information. The purpose of this information is to analyze trends, administer the site, track users’ movements on the website, and gather demographic information.</p>
      </>
    ),
  },
  {
    title: 'Cookies and Web Beacons',
    body: <p>Like many other websites, konnectrealty.com uses “cookies.” These cookies store information such as visitors’ preferences and the pages on the website that they accessed or visited. The information is used to optimize the user experience by customizing web page content based on visitors’ browser types and/or other information.</p>,
  },
  {
    title: 'Advertising Partners Privacy Policies',
    body: (
      <>
        <p>You may consult this list to find the Privacy Policy of each advertising partner of konnectrealty.com.</p>
        <p>Third-party ad servers or ad networks use technologies such as cookies, JavaScript, or web beacons in their advertisements and links that appear on konnectrealty.com, which are sent directly to users’ browsers. They automatically receive your IP address when this occurs. These technologies are used to measure the effectiveness of their advertising campaigns and/or to personalize the advertising content that you see on other websites you visit.</p>
        <p>Please note that konnectrealty.com has no access to or control over the cookies used by third-party advertisers.</p>
      </>
    ),
  },
  {
    title: 'Third-Party Privacy Policies',
    body: (
      <>
        <p>konnectrealty.com’s Privacy Policy does not apply to other advertisers or websites. We therefore advise you to consult the respective Privacy Policies of these third-party ad servers for more detailed information. It may include their practices and instructions on how to opt out of certain options.</p>
        <p>You can choose to disable cookies through your browser settings. More detailed information about cookie management with specific web browsers can be found on the browsers’ respective websites.</p>
      </>
    ),
  },
  {
    title: 'CCPA Privacy Rights (Do Not Sell My Personal Information)',
    body: (
      <>
        <p>Under the CCPA, California consumers have the right to:</p>
        <ul>
          <li>Request that a business that collects a consumer’s personal data disclose the categories and specific pieces of personal data it has collected about consumers.</li>
          <li>Request that a business delete any personal data about the consumer that the business has collected.</li>
          <li>Request that a business that sells a consumer’s personal data not sell the consumer’s personal data.</li>
        </ul>
        <p>If you make a request, we have one month to respond to you. If you would like to exercise any of these rights, please contact us.</p>
      </>
    ),
  },
  {
    title: 'GDPR Data Protection Rights',
    body: (
      <>
        <p>We want to make sure you are fully aware of all your data protection rights. Every user is entitled to the following:</p>
        <ul>
          <li>The right to access – You have the right to request copies of your personal data. We may charge a small fee for this service.</li>
          <li>The right to rectification – You have the right to request that we correct any information you believe is inaccurate, or complete information you believe is incomplete.</li>
          <li>The right to erasure – You have the right to request that we erase your personal data, under certain conditions.</li>
          <li>The right to restrict processing – You have the right to request that we restrict the processing of your personal data, under certain conditions.</li>
          <li>The right to object to processing – You have the right to object to our processing of your personal data, under certain conditions.</li>
          <li>The right to data portability – You have the right to request that we transfer the data we have collected to another organization, or directly to you, under certain conditions.</li>
        </ul>
        <p>If you make a request, we have one month to respond to you. If you would like to exercise any of these rights, please contact us.</p>
      </>
    ),
  },
  {
    title: 'Children’s Information',
    body: (
      <>
        <p>Protecting children online is another part of our priority. We encourage parents and guardians to observe, participate in, and/or monitor and guide their children’s online activity.</p>
        <p>konnectrealty.com does not knowingly collect any personally identifiable information from children under the age of 13. If you believe that your child has provided such information on our website, we strongly encourage you to contact us immediately, and we will make every effort to promptly remove such information from our records.</p>
      </>
    ),
  },
  {
    title: 'Changes to This Privacy Policy',
    body: <p>We may update our Privacy Policy from time to time. We therefore advise you to review this page periodically for any changes. We will notify you of any changes by posting the new Privacy Policy on this page. These changes are effective immediately upon posting.</p>,
  },
  {
    title: 'Contact Us',
    body: (
      <p>
        If you have any questions or suggestions about our Privacy Policy, please do not hesitate to contact us at{' '}
        <a className="underline underline-offset-4 hover:text-sand-dark" href={`mailto:${site.email}`}>{site.email}</a> or {site.phones[0].label}.
      </p>
    ),
  },
]

export default function PrivacyPage() {
  return (
    <>
      <Seo title="Privacy Policy - Konnect Realty" description="Privacy policy for konnectrealty.com: what we collect, how we use it, and your rights." />
      <PageHero variant="center" label="Legal" strong="Privacy" soft="Policy." />
      <section className="bg-white pt-20 pb-20 sm:pb-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          {/* Contents */}
          <nav aria-label="On this page" className="hidden lg:col-span-4 lg:block">
            <ol className="sticky top-32 space-y-3 border-l border-ink/15 pl-6 text-sm">
              {sections.map((s, i) => (
                <li key={s.title}>
                  <a href={`#p-${i}`} className="text-ink/55 transition-colors hover:text-ink">{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="space-y-14 lg:col-span-8">
            {sections.map((s, i) => (
              <section key={s.title} id={`p-${i}`} className="scroll-mt-28">
                <h2 className="text-2xl font-medium tracking-tight">{s.title}</h2>
                <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink/70 [&_li]:relative [&_li]:pl-6 [&_li]:before:absolute [&_li]:before:top-3 [&_li]:before:left-0 [&_li]:before:size-1.5 [&_li]:before:rounded-full [&_li]:before:bg-sand-dark [&_li]:before:content-[''] [&_ul]:space-y-2">
                  {s.body}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
