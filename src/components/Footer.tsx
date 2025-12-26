import { Link } from "wouter";
import { Mail, Phone, MapPin } from "lucide-react";
import { SiWhatsapp, SiFacebook, SiInstagram, SiYoutube } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-muted border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2" data-testid="link-footer-logo">
              <div className="flex h-14 w-14 items-center justify-center">
                <img src="/fav.png" alt="404" />
                {/* <BookOpen className="h-6 w-6 text-primary-foreground" /> */}
              </div>
              <span className="text-xl font-semibold">Seekhoo Quran</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Providing quality Quranic education online with certified teachers from around the world.
            </p>
            <div className="flex gap-3">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-social-whatsapp">
                <SiWhatsapp className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-social-facebook">
                <SiFacebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-social-instagram">
                <SiInstagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-social-youtube">
                <SiYoutube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/courses" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-courses">Our Courses</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-about">About Us</Link></li>
              <li><Link href="/teachers" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-teachers">Our Teachers</Link></li>
              <li><Link href="/pricing" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-pricing">Pricing Plans</Link></li>
              <li><Link href="/faq" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-faq">FAQ</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Courses</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/courses" className="text-muted-foreground hover:text-foreground transition-colors">Noorani Qaida</Link></li>
              <li><Link href="/courses" className="text-muted-foreground hover:text-foreground transition-colors">Quran Reading</Link></li>
              <li><Link href="/courses" className="text-muted-foreground hover:text-foreground transition-colors">Hifz Program</Link></li>
              <li><Link href="/courses" className="text-muted-foreground hover:text-foreground transition-colors">Tajweed</Link></li>
              <li><Link href="/courses" className="text-muted-foreground hover:text-foreground transition-colors">Tafseer</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>info@quranacademy.com</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>Online Classes Worldwide</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Online Quran Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
