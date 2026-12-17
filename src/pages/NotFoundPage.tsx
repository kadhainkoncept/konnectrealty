import { Button } from '../components/ui/Button'
import { Seo } from '../components/ui/Seo'

export default function NotFoundPage() {
  return (
    <section className="grid min-h-svh place-items-center bg-mist px-5 text-center">
      <Seo title="Page not found | Konnect Realty" description="The page you’re looking for doesn’t exist." />
      <div>
        <p className="text-[clamp(6rem,20vw,14rem)] leading-none font-normal tracking-[-0.05em] text-blue">404</p>
        <h1 className="mt-4 text-3xl font-medium tracking-tight">This address isn’t on our books.</h1>
        <p className="mt-3 text-ink/60">The page may have moved. Let’s get you back home.</p>
        <Button to="/" className="mt-10">Back to Home</Button>
      </div>
    </section>
  )
}
