import Image from "next/image";
import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full flex bg-background">
      {/* Left side - Visual/Brand */}
      <div className="hidden lg:flex w-1/2 relative bg-background flex-col justify-between p-12 overflow-hidden border-r border-glass-border">
        {/* Abstract Image Background */}
        <div className="absolute inset-0 pointer-events-none">
          <Image 
            src="/images/hero-banner.png" 
            alt="VORA Universe" 
            fill 
            sizes="50vw"
            className="object-cover opacity-20 dark:opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/90" />
        </div>
        
        <Link href="/home" className="relative z-10 flex items-center gap-3 w-fit">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gold to-ember flex items-center justify-center shadow-[0_0_20px_rgba(245,166,35,0.4)]">
            <span className="font-display font-bold text-white text-xl">V</span>
          </div>
          <span className="font-display font-bold text-2xl tracking-wider text-foreground">VORA</span>
        </Link>
        
        <div className="relative z-10 max-w-lg">
          <h1 className="font-display text-4xl font-bold text-foreground mb-4">
            Enter the <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-ember">Bazaar</span>
          </h1>
          <p className="text-muted text-lg">Join the most exclusive digital ecosystem. Mine crypto, access premium services, and connect globally.</p>
        </div>
      </div>

      {/* Right side - Forms */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 relative">
        <div className="absolute top-6 left-6 lg:hidden">
          <Link href="/home" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gold to-ember flex items-center justify-center shadow-[0_0_20px_rgba(245,166,35,0.4)]">
              <span className="font-display font-bold text-white text-xl">V</span>
            </div>
          </Link>
        </div>
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  );
}
