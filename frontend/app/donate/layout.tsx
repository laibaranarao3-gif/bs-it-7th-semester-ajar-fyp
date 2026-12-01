'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DonationProvider } from './DonationContext';

export default function DonateLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const linkStyle = (path: string) => pathname === path ? "bg-white text-[#1e2d24] p-2.5 rounded-lg font-bold block" : "p-2.5 text-white/70 block hover:bg-white/10 rounded-lg";

  return (
    <DonationProvider>
      <div className="flex min-h-screen bg-[#f5f7f5]">
        <div className="w-52 bg-[#1e2d24] text-white p-5">
          <h1 className="font-bold text-xl mb-8">Ajar</h1>
          <ul className="space-y-2 text-sm">
            <li><Link href="/donate" className={linkStyle("/donate")}>Dashboard</Link></li>
            <li><Link href="/donate/all-donations" className={linkStyle("/donate/all-donations")}>All Donations</Link></li>
            <li><Link href="/donate/need-help" className={linkStyle("/donate/need-help")}>Need Help</Link></li>
            <li><Link href="/donate/all-users" className={linkStyle("/donate/all-users")}>All Users</Link></li>
          </ul>
        </div>
        <main className="flex-1 p-6"><div className="mx-auto max-w-2xl">{children}</div></main>
      </div>
    </DonationProvider>
  );
}