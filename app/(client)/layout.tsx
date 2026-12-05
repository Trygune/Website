import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/Navbar'
import ScrollToTop from '@/components/layout/ScrollToTop'
import SectionNavigation from '@/components/layout/SectionNavigation'

type AppLayoutProps = {
  children: React.ReactNode
}

const AppLayout = ({ children }: AppLayoutProps) => {
  return (
    <div className="min-h-screen bg-muted/30">
      <ScrollToTop />
      <SectionNavigation />
      <Navbar />
      <main className="w-full px-4">
        {/* Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute -left-40 top-0 size-[500px] rounded-full bg-primary/[0.07] blur-[120px]" />
          <div className="absolute -bottom-40 right-0 size-[450px] rounded-full bg-primary/[0.06] blur-[120px]" />

          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
              backgroundSize: '64px 64px',
            }}
          />
        </div>
        <div className="mx-auto w-full max-w-7xl">{children}</div>
      </main>
      <Footer />
    </div>
  )
}

export default AppLayout
