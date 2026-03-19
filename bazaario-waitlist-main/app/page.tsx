import { Button } from "@/components/ui/button"
import { AppShowcase } from "@/components/app-showcase"
import { Navbar } from "@/components/navbar"
import { WhyBazaario } from "@/components/why-bazaario"
import { Footer } from "@/components/footer"

const APK_DRIVE_URL =
  "https://drive.google.com/drive/folders/1ukZjvDrj9nmFSn5Uw4ojESXQ-qhEPBNX?usp=drive_link"

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section id="home" className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance leading-tight">
              Download Bazaario APK — <span className="text-[#DA0350]">latest version</span>
            </h1>

            {/* Sub-headline */}
            <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground text-balance leading-relaxed">
              Get the Bazaario Android app from Google Drive and start shopping via live video calls.
            </p>

            {/* CTA Button - Download APK */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center py-4">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto text-base md:text-lg px-8 py-6 bg-[#DA0350] hover:bg-[#DA0350]/90 text-white font-semibold shadow-lg"
              >
                <a href={APK_DRIVE_URL} target="_blank" rel="noopener noreferrer">
                  DOWNLOAD APK
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section id="about">
          <WhyBazaario />
        </section>

        <section id="features">
          <AppShowcase />
        </section>
      </main>

      <Footer />
    </>
  )
}
