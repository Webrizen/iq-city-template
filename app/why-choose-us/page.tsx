import Link from "next/link"
import Image from "next/image"

export default function WhyChooseUs() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-black text-white py-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="text-xl font-bold hover:text-gray-300 transition-colors">
            ← Back to Just 2 Admit
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-gray-50 to-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">Why Choose Just 2 Admit?</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover what makes us India's most trusted medical admission consultancy with 25+ years of excellence.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Reasons */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="text-3xl font-bold mb-8">Our Promise to You</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-green-600 font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">100% Admission support</h3>
                  <p className="text-gray-600">
                    We support admission to our  medical colleges. If we can't secure your seat, we refund your
                    counseling fees completely.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-blue-600 font-bold">⚡</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Quick Processing</h3>
                  <p className="text-gray-600">
                    Get your admission confirmed within 7-15 days. Our streamlined process ensures you don't miss any
                    deadlines.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-purple-600 font-bold">🎯</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Personalized Counseling</h3>
                  <p className="text-gray-600">
                    Every student gets individual attention. Our counselors understand your unique needs and
                    preferences.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <Image
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=500&fit=crop&crop=center"
              alt="Medical Counseling"
              width={600}
              height={500}
              className="rounded-2xl shadow-lg"
            />
            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg">
              <div className="text-2xl font-bold text-green-600">25+</div>
              <div className="text-sm text-gray-600">Years Experience</div>
            </div>
          </div>
        </div>

        {/* What Sets Us Apart */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">What Sets Us Apart</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🏥</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Direct College ships</h3>
              <p className="text-gray-700">
                We have direct tie-ups with 200+ medical colleges across India, ensuring authentic and reliable
                admissions.
              </p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Transparent Pricing</h3>
              <p className="text-gray-700">
                No hidden charges, no surprises. We provide complete fee breakdown upfront with flexible payment
                options.
              </p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">📞</span>
              </div>
              <h3 className="text-xl font-bold mb-4">24/7 Support</h3>
              <p className="text-gray-700">
                Our support team is available round the clock to answer your queries and provide guidance throughout the
                process.
              </p>
            </div>
          </div>
        </div>

        {/* Our Process */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Our Proven Process</h2>
          <div className="relative">
            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  step: "1",
                  title: "Free Consultation",
                  description: "Understand your needs, preferences, and budget through detailed counseling session.",
                  icon: "🗣️",
                },
                {
                  step: "2",
                  title: "College Matching",
                  description: "Match you with the best colleges based on your profile and preferences.",
                  icon: "🎯",
                },
                {
                  step: "3",
                  title: "Application Processing",
                  description: "Handle all paperwork, documentation, and application submissions.",
                  icon: "📋",
                },
                {
                  step: "4",
                  title: "Admission Confirmation",
                  description: "Secure your seat and guide you through the final admission process.",
                  icon: "✅",
                },
              ].map((process, index) => (
                <div key={index} className="text-center relative">
                  <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    {process.step}
                  </div>
                  <div className="text-3xl mb-4">{process.icon}</div>
                  <h3 className="text-lg font-bold mb-3">{process.title}</h3>
                  <p className="text-gray-600 text-sm">{process.description}</p>

                  {/* Connecting Arrow */}
                  {index < 3 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gray-200 transform -translate-y-1/2">
                      <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-gray-400 rounded-full"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Trusted by Thousands</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="text-4xl font-bold text-green-600 mb-2">15,000+</div>
              <div className="text-gray-600">Students Placed</div>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="text-4xl font-bold text-blue-600 mb-2">200+</div>
              <div className="text-gray-600"> Colleges</div>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="text-4xl font-bold text-purple-600 mb-2">98.7%</div>
              <div className="text-gray-600">Success Rate</div>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="text-4xl font-bold text-orange-600 mb-2">25+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
          </div>
        </div>

        {/* Why Students Choose Us */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Why Students Choose Us</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-xs">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">No NEET Score Barriers</h4>
                  <p className="text-gray-600 text-sm">
                    We help students with any NEET score find suitable medical colleges.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-xs">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">All India Quota Available</h4>
                  <p className="text-gray-600 text-sm">
                    Access to colleges across all states, not limited by domicile requirements.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-xs">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Education Loan Assistance</h4>
                  <p className="text-gray-600 text-sm">
                    Complete support for education loan processing and documentation.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-xs">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Post-Admission Support</h4>
                  <p className="text-gray-600 text-sm">
                    Continued guidance even after admission for academic and career planning.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=500&h=400&fit=crop&crop=center"
                alt="Happy Students"
                width={500}
                height={400}
                className="rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="bg-gradient-to-r from-black to-gray-800 text-white rounded-2xl p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Medical Journey?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of successful medical professionals who trusted us with their dreams.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/918002800219?text=Hi, I want to know why I should choose Just 2 Admit"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-green-600 text-white rounded-full font-medium hover:bg-green-700 transition-colors"
            >
              Get Free Consultation
            </a>
            <a
              href="tel:+918002800219"
              className="px-8 py-3 border border-white text-white rounded-full font-medium hover:bg-white hover:text-black transition-colors"
            >
              Call: +91 8002800219
            </a>
          </div>
          <p className="text-sm text-gray-400 mt-4">✓ 100% Free Consultation • ✓ No Obligation • ✓ Expert Guidance</p>
        </div>
      </div>
    </div>
  )
}
