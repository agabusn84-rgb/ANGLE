import Link from 'next/link';
export default function Header(){ return (
  <header className="bg-black/40 backdrop-blur sticky top-0 z-40">
    <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
      <Link href="/"><a className="text-2xl font-bold text-white">ANGLE</a></Link>
      <nav className="flex items-center gap-4"><Link href="/feed"><a className="text-sm text-gray-200">Feed</a></Link><Link href="/wallet"><a className="text-sm text-gray-200">Wallet</a></Link></nav>
    </div>
  </header>
); }
