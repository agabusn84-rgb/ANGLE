import Link from 'next/link';
import Layout from '../components/Layout';
export default function Home(){ return (
  <Layout>
    <div className="text-center py-32">
      <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4">ANGLE</h1>
      <p className="text-gray-300 max-w-2xl mx-auto mb-8">Capture your angle. Share your perspective.</p>
      <div className="flex items-center justify-center gap-4">
        <Link href="/signup"><a className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-white font-semibold">Get Started</a></Link>
        <Link href="/feed"><a className="px-6 py-3 border rounded-lg text-white">See Feed</a></Link>
      </div>
    </div>
  </Layout>
); }
