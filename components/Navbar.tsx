import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-primary">
              Live<span className="text-gray-800">Hindustan</span>
            </h1>
          </Link>
          <div className="hidden md:flex space-x-6">
            <Link href="/" className="text-gray-700 hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/" className="text-gray-700 hover:text-primary transition-colors">
              India
            </Link>
            <Link href="/" className="text-gray-700 hover:text-primary transition-colors">
              World
            </Link>
            <Link href="/" className="text-gray-700 hover:text-primary transition-colors">
              Sports
            </Link>
            <Link href="/" className="text-gray-700 hover:text-primary transition-colors">
              Technology
            </Link>
          </div>
          <button className="md:hidden text-gray-700">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  )
}

