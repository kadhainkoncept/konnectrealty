import type { Faq } from '../../data/faqs'
import { Accordion } from '../ui/Accordion'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { TwoTone } from '../ui/TwoTone'

type Props = { faqs: Faq[]; strong?: string; soft?: string; showAllLink?: boolean; schemaFaqs?: Faq[] | false }

/** `schemaFaqs`: which FAQs go into the FAQPage JSON-LD (default: these). Pass false on all but one section per page. */
export function FaqSection({ faqs, strong = 'Do You Have', soft = 'Any Questions?', showAllLink = true, schemaFaqs = faqs }: Props) {
  const schema = schemaFaqs && {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: schemaFaqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  return (
    <section className="bg-white py-28 sm:py-36">
      {schema && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-32">
            <TwoTone strong={strong} soft={soft} className="display-lg" />
            {showAllLink && (
              <div className="mt-10">
                <Button to="/faqs/" variant="outline">All FAQs</Button>
              </div>
            )}
          </Reveal>
        </div>
        <Reveal delay={100} className="lg:col-span-8">
          <Accordion items={faqs} />
        </Reveal>
      </div>
    </section>
  )
}
