import { Seo } from '../components/ui/Seo'
import { site } from '../data/site'

const sections = [
  ['Consent', 'By using our website, you hereby consent to our Privacy Policy and agree to its terms.'],
  ['Information We Collect', 'The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information. If you contact us directly, we may receive additional information about you such as your name, email address, phone number, the contents of the message and/or attachments you may send us, and any other information you may choose to provide.'],
  ['How We Use Your Information', 'We use the information we collect to provide, operate, and maintain our website; improve and personalize it; understand how you use it; communicate with you, including for customer service and updates; and to find and prevent fraud.'],
  ['Log Files', 'Like most websites, we follow a standard procedure of using log files. The information collected includes IP addresses, browser type, Internet Service Provider, date and time stamp, and referring/exit pages. These are not linked to any information that is personally identifiable.'],
  ['Cookies', 'Our website may use cookies to store information about visitors’ preferences and the pages they access, in order to optimize the user experience.'],
  ['Third-Party Privacy Policies', 'Our Privacy Policy does not apply to other advertisers or websites. We advise you to consult the respective privacy policies of these third-party services for more detailed information.'],
  ['Children’s Information', 'We do not knowingly collect any personally identifiable information from children under the age of 13. If you believe your child provided this kind of information on our website, please contact us and we will promptly remove it.'],
  ['Changes to This Privacy Policy', 'We may update our Privacy Policy from time to time. Changes are effective immediately after they are posted on this page.'],
]

/** TODO: paste the full legal text from the current /privacy-policy/ page (this is a condensed version). */
export default function PrivacyPage() {
  return (
    <>
      <Seo title="Privacy Policy - Konnect Realty" description="Privacy policy for konnectrealty.com." />
      <section className="bg-white pt-44 pb-32">
        <div className="container-x max-w-4xl">
          <h1 className="text-[clamp(2.6rem,6vw,5rem)] font-semibold tracking-[-0.035em]">Privacy Policy</h1>
          <div className="mt-16 space-y-12">
            {sections.map(([h, p]) => (
              <div key={h}>
                <h2 className="text-2xl font-medium tracking-tight">{h}</h2>
                <p className="mt-4 text-lg leading-relaxed text-ink/70">{p}</p>
              </div>
            ))}
            <div>
              <h2 className="text-2xl font-medium tracking-tight">Contact Us</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink/70">
                If you have questions about this policy, email us at <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
