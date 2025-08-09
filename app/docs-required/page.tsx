import Link from "next/link"
import Image from "next/image"

export default function DocsRequiredPage() {
  const detailedDocs = [
    {
      category: "Academic Documents",
      icon: "🎓",
      items: [
        "Class 10th Marksheet & Passing Certificate",
        "Class 12th Marksheet & Passing Certificate",
        "Migration Certificate (from last board/university)",
        "Transfer Certificate (TC) from last attended institution",
        "Character Certificate from last attended institution",
      ],
    },
    {
      category: "NEET Documents",
      icon: "📝",
      items: ["NEET UG Admit Card", "NEET UG Scorecard", "NEET All India Rank Letter (if applicable)"],
    },
    {
      category: "Identity & Residence Proof",
      icon: "🆔",
      items: [
        "Aadhar Card (mandatory)",
        "PAN Card (optional, for financial transactions)",
        "Passport (if available, for international students or future plans)",
        "Domicile Certificate (for state quota admissions)",
        "Caste Certificate (if applicable, for SC/ST/OBC)",
        "Income Certificate (if applicable, for EWS/scholarships)",
      ],
    },
    {
      category: "Photographs",
      icon: "📸",
      items: [
        "Passport Size Photographs (10-15 copies, recent, white background)",
        "Postcard Size Photograph (2-3 copies, recent, white background)",
      ],
    },
    {
      category: "Other Essential Documents",
      icon: "📋",
      items: [
        "Medical Fitness Certificate (from a registered medical practitioner)",
        "Provisional Allotment Letter (if received from counseling authority)",
        "Proof of Payment (for counseling fees, college fees, etc.)",
        "Affidavit (if required by the specific college or state)",
        "Gap Certificate (if there is a gap in studies)",
      ],
    },
  ]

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
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">Documents Required for Medical Admission</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A comprehensive list of all necessary documents to ensure a smooth and successful admission process.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="relative">
            <Image
              src="https://images.unsplash.com/photo-1584467735871-8e12317a47df?w=600&h=500&fit=crop&crop=center"
              alt="Documents and paperwork"
              width={600}
              height={500}
              className="rounded-2xl shadow-lg"
            />
            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg">
              <div className="text-2xl font-bold text-blue-600">Organized</div>
              <div className="text-sm text-gray-600">Hassle-Free Process</div>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-8">Prepare Your Documents for a Seamless Admission</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Having all your documents ready is crucial for a quick and successful medical college admission. Our
              counselors will guide you through each step, ensuring all paperwork is correctly prepared and submitted.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Below is a detailed list of documents typically required. Please gather these to expedite your
              application.
            </p>
          </div>
        </div>

        {/* Document Categories */}
        <div className="space-y-12 mb-16">
          {detailedDocs.map((category, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-2xl">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold">{category.category}</h3>
              </div>
              <ul className="list-disc pl-8 space-y-3 text-gray-700">
                {category.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Important Notes */}
        <div className="bg-yellow-50 p-8 rounded-2xl mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-yellow-800">Important Notes</h2>
          <ul className="list-disc pl-8 space-y-4 text-gray-700">
            <li>
              **Originals and Photocopies:** Always carry original documents along with multiple sets of self-attested
              photocopies.
            </li>
            <li>
              **Digital Copies:** Keep scanned digital copies of all documents for online applications and backup.
            </li>
            <li>
              **Verification:** All documents will undergo a thorough verification process by the college and
              university.
            </li>
            <li>
              **Missing Documents:** Any missing or incorrect documents can lead to delays or rejection of admission.
            </li>
            <li>
              **Counseling Support:** Our team provides dedicated support for document preparation, attestation, and
              submission.
            </li>
          </ul>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-gray-900 to-black text-white rounded-2xl p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Assistance with Your Documents?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Don't let paperwork be a barrier to your medical dreams. Contact us for expert guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/918002800219?text=Hi, I need help with my medical admission documents"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-green-600 text-white rounded-full font-medium hover:bg-green-700 transition-colors"
            >
              Get Document Support
            </a>
            <a
              href="tel:+918002800219"
              className="px-8 py-3 border border-white text-white rounded-full font-medium hover:bg-white hover:text-black transition-colors"
            >
              Call Now: +91 8002800219
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
