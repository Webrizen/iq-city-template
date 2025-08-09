import Link from "next/link"

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-black text-white py-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="text-xl font-bold hover:text-gray-300 transition-colors">
            ← Back to IQ Medical College
          </Link>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        <p className="text-gray-600 mb-8">Last updated: January 2024</p>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-700 leading-relaxed">
              By accessing and using IQ Medical College's services, you accept and agree to be bound by the terms and
              provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">2. Services Provided</h2>
            <p className="text-gray-700 leading-relaxed mb-4">IQ Medical College provides the following services:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Medical college admission counseling</li>
              <li>Management quota admission assistance</li>
              <li>Document verification and processing</li>
              <li>College selection guidance</li>
              <li>Fee structure consultation</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">3. Admission Guarantee</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We provide 100% admission guarantee to our partner medical colleges, subject to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Meeting minimum eligibility criteria</li>
              <li>Availability of seats in preferred colleges</li>
              <li>Completion of all required documentation</li>
              <li>Payment of applicable fees</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">4. Fees and Payments</h2>
            <p className="text-gray-700 leading-relaxed mb-4">Our fee structure includes:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Counseling fees (non-refundable after service delivery)</li>
              <li>College fees (as per college requirements)</li>
              <li>Processing charges (if applicable)</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              All fees must be paid as per the agreed schedule. Failure to pay may result in cancellation of services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">5. Refund Policy</h2>
            <p className="text-gray-700 leading-relaxed mb-4">Refunds are applicable in the following cases:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>If we cannot secure admission as guaranteed</li>
              <li>If services are cancelled before commencement</li>
              <li>As per specific refund terms agreed upon</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              Refund processing may take 7-15 business days after approval.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">6. Student Responsibilities</h2>
            <p className="text-gray-700 leading-relaxed mb-4">Students are responsible for:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Providing accurate and complete information</li>
              <li>Submitting all required documents on time</li>
              <li>Meeting college-specific requirements</li>
              <li>Following college rules and regulations</li>
              <li>Making payments as per schedule</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">7. Limitation of Liability</h2>
            <p className="text-gray-700 leading-relaxed">
              IQ Medical College shall not be liable for any indirect, incidental, special, consequential, or punitive
              damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">8. Contact Information</h2>
            <p className="text-gray-700 leading-relaxed">
              For any questions regarding these Terms of Service, please contact us:
            </p>
            <div className="bg-gray-50 p-4 rounded-lg mt-4">
              <p className="text-gray-700">Email: rahulsingh080694@gmail.com</p>
              <p className="text-gray-700">Phone: +91 77610 07474</p>
              <p className="text-gray-700">Address: Bangalore, Karnataka, India</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
