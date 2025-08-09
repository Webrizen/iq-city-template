"use client"

import { motion, useScroll, useTransform, useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import Image from "next/image"
import { X, Phone, MessageCircle, ChevronDown, ChevronUp } from "lucide-react"

export default function MedicalCollegeLanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showPopup, setShowPopup] = useState(false)
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null)
  const { scrollYProgress } = useScroll()
  const heroRef = useRef(null)
  const aboutRef = useRef(null)
  const programsRef = useRef(null)
  const processRef = useRef(null)
  const feesRef = useRef(null)
  const placementRef = useRef(null)
  const docsRequiredRef = useRef(null)
  const faqRef = useRef(null)

  const heroInView = useInView(heroRef, { once: true })
  const aboutInView = useInView(aboutRef, { once: true })
  const programsInView = useInView(programsRef, { once: true })
  const processInView = useInView(processRef, { once: true })
  const feesInView = useInView(feesRef, { once: true })
  const placementInView = useInView(placementRef, { once: true })
  const docsRequiredInView = useInView(docsRequiredRef, { once: true })
  const faqInView = useInView(faqRef, { once: true })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])

  // Show popup after 7 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true)
    }, 7000)

    return () => clearTimeout(timer)
  }, [])

  const toggleFAQ = (index: number) => {
    setExpandedFAQ(expandedFAQ === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-white text-black overflow-x-hidden">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <img src="/logo.svg" alt="logo" className="h-14 w-auto mr-4 pr-4 border-r" />
            <motion.div whileHover={{ scale: 1.05 }} className="text-xl pl-2 font-bold w-full">
              Just 2 Admit
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {["About", "Programs", "Admissions", "Fees", "Placements", "Docs Required", "Contact"].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  whileHover={{ y: -2 }}
                  className="text-sm font-medium hover:text-gray-600 transition-colors whitespace-nowrap"
                >
                  {item}
                </motion.a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2">
              <div className="w-6 h-6 flex flex-col justify-center items-center">
                <span
                  className={`bg-black block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? "rotate-45 translate-y-1" : "-translate-y-0.5"}`}
                ></span>
                <span
                  className={`bg-black block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${isMenuOpen ? "opacity-0" : "opacity-100"}`}
                ></span>
                <span
                  className={`bg-black block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? "-rotate-45 -translate-y-1" : "translate-y-0.5"}`}
                ></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{ height: isMenuOpen ? "auto" : 0 }}
          className="md:hidden overflow-hidden bg-white border-t border-gray-100"
        >
          <div className="px-4 py-4 space-y-4">
            {["About", "Programs", "Admissions", "Fees", "Placements", "Docs Required", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="block text-sm font-medium hover:text-gray-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        </motion.div>
      </motion.nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <motion.div style={{ y, opacity }} className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start lg:items-center min-h-[calc(100vh-4rem)]">
            {/* Left Content */}
            <div className="lg:col-span-3 space-y-6 lg:space-y-8 pt-8 lg:pt-0">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, ease: "easeOut" }}
                className="space-y-6"
              >
                <motion.h1
                  className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight"
                  initial={{ opacity: 0, y: 30 }}
                  animate={heroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 1, delay: 0.2 }}
                >
                  Secure Your Medical Seat{"  "}
                  <span className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                    through management quota Today.
                  </span>
                </motion.h1>

                <motion.p
                  className="text-lg sm:text-xl text-gray-600 max-w-2xl"
                  initial={{ opacity: 0, y: 30 }}
                  animate={heroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 1, delay: 0.4 }}
                >
                  IQ City Medical College is a private medical institution situated in Burdwan, West Bengal, known for
                  its commitment to medical education and healthcare services. Established in 2013, the college is
                  affiliated with the West Bengal University of Health Sciences (WBUHS) and is recognized by the
                  National Medical Commission (NMC) (formerly MCI).
                  <span className="font-semibold text-black"> Limited seats available!</span>
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={heroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 1, delay: 0.6 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <motion.a
                    href="tel:+918002800219"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-colors text-center"
                  >
                    Call Now - Get Instant Help
                  </motion.a>
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 border border-black rounded-full font-medium hover:bg-black hover:text-white transition-colors"
                  >
                    Download Brochure
                  </motion.button>
                </motion.div>

                {/* Trust Indicators */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={heroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 1, delay: 0.8 }}
                  className="flex flex-wrap items-center gap-4 text-sm text-gray-600"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>✓ MCI/NMC Approved</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>✓ 25+ Years Experience</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* Right Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 0.4 }}
              className="lg:col-span-2 w-full"
            >
              <div className="bg-white/90 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-xl border border-gray-100 sticky top-24">
                <div className="text-center mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">Apply now for management quota admission!</h3>
                </div>

                <form className="space-y-4" action="https://formsubmit.co/just2admit@gmail.com" method="POST">
                  <input type="hidden" name="_subject" value="Medical College Admission Inquiry" />
                  <input type="hidden" name="_captcha" value="false" />
                  <input
                    type="hidden"
                    name="_next"
                    value="https://wa.me/918002800219?text=Thank you for your inquiry! Our counselor will contact you shortly."
                  />
                  <div>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:outline-none transition-colors text-sm sm:text-base"
                      placeholder="Full Name *"
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      name="phone"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:outline-none transition-colors text-sm sm:text-base"
                      placeholder="WhatsApp Number *"
                    />
                  </div>

                  <div>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:outline-none transition-colors text-sm sm:text-base"
                      placeholder="Email Address *"
                    />
                  </div>
                  <div>
                    <input
                      type="number"
                      name="neetScore"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:outline-none transition-colors text-sm sm:text-base"
                      placeholder="NEET Score (out of 720)"
                      min="0"
                      max="720"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      name="allIndiaRank"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:outline-none transition-colors text-sm sm:text-base"
                      placeholder="All India Rank (if known)"
                    />
                  </div>

                  <div>
                    <select
                      name="course"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:outline-none transition-colors text-sm sm:text-base bg-white"
                    >
                      <option value="">Select Your Dream Course *</option>
                      <option value="MBBS">MBBS - Bachelor of Medicine</option>
                      <option value="BDS">BDS - Bachelor of Dental Surgery</option>
                      <option value="BAMS">BAMS - Ayurvedic Medicine</option>
                      <option value="BHMS">BHMS - Homeopathic Medicine</option>
                      <option value="B.Pharma">B.Pharma - Pharmacy</option>
                      <option value="Nursing">B.Sc Nursing</option>
                    </select>
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-6 py-3 bg-gradient-to-r from-black to-gray-800 text-white rounded-lg font-medium hover:from-gray-800 hover:to-black transition-all text-sm sm:text-base"
                  >
                    🎯 Apply Now
                  </motion.button>

                  <div className="text-center">
                    <p className="text-xs text-gray-500 leading-relaxed">
                      By submitting, you agree to receive calls/SMS from our counselors.
                      <br />
                      <span className="font-medium text-green-600">✓ 100% Free Consultation</span> •
                      <span className="font-medium text-blue-600"> ✓ No Hidden Charges</span>
                    </p>
                  </div>
                </form>

                {/* Social Proof */}
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-1">
                        <div className="w-6 h-6 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full border-2 border-white"></div>
                        <div className="w-6 h-6 bg-gradient-to-br from-gray-300 to-gray-400 rounded-full border-2 border-white"></div>
                        <div className="w-6 h-6 bg-gradient-to-br from-gray-400 to-gray-500 rounded-full border-2 border-white"></div>
                      </div>
                      <span className="ml-2">1,247+ students got admission this year</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 2, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="absolute -top-4 -right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg"
              >
                🔥 Hurry Up!
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Floating Elements */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute top-20 right-10 w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full opacity-50 hidden xl:block"
        />
        <motion.div
          animate={{
            y: [0, 15, 0],
            rotate: [0, -3, 0],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute bottom-32 left-10 w-16 h-16 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full opacity-30 hidden xl:block"
        />
      </section>

      {/* About Section */}
      <section id="about" ref={aboutRef} className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={aboutInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8">Why Choose IQ City Medical College?</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                IQ-City Medical College Burdwan is one of the renowned universities in India for the Medical program. It
                is also known for its strong medical connections, IQ-City Medical College mainly focuses on
                experiential, blending academic theory, and learning, with real-world applications. IQ-City Medical
                College is famous for its finest placement in various national and multinational hospitals.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h3 className="text-3xl font-bold mb-2 text-green-600">100%</h3>
                  <p className="text-gray-600">Admission Success Rate</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold mb-2 text-blue-600">15,000+</h3>
                  <p className="text-gray-600">Students Placed</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold mb-2 text-purple-600">200+</h3>
                  <p className="text-gray-600"> Colleges</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold mb-2 text-orange-600">25+</h3>
                  <p className="text-gray-600">Years Experience</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={aboutInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden">
                <Image
                  src="/iq-city-medical-college.jpg"
                  alt="Medical College Campus"
                  width={600}
                  height={600}
                  className="w-full h-full object-contain"
                />
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="absolute -top-4 -right-4 w-16 h-16 bg-black rounded-full flex items-center justify-center text-white text-xs font-bold"
              >
                NAAC A+
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" ref={programsRef} className="py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={programsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">Available Medical Courses</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from our wide range of medical programs with supportd admission through management quota. All
              courses are MCI/NMC approved with excellent placement records.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "MBBS",
                duration: "5.5 Years + 1 Year Internship",
                description:
                  "Most sought-after medical degree with comprehensive clinical training and hospital exposure.",
                seats: "Only 23 Seats Left",
                fees: "₹15-25 Lakhs/Year",
                highlight: "Most Popular",
              },
              {
                title: "BDS",
                duration: "5 Years + 1 Year Internship",
                description: "Bachelor of Dental Surgery with modern dental technology and advanced clinical practice.",
                seats: "31 Seats Available",
                fees: "₹8-15 Lakhs/Year",
                highlight: "High Demand",
              },
              {
                title: "BAMS",
                duration: "5.5 Years + 1 Year Internship",
                description: "Ayurvedic Medicine combining traditional healing with modern medical practices.",
                seats: "45 Seats Available",
                fees: "₹5-12 Lakhs/Year",
                highlight: "Growing Field",
              },
              {
                title: "BHMS",
                duration: "5.5 Years + 1 Year Internship",
                description: "Homeopathic Medicine focusing on holistic healthcare and natural healing methods.",
                seats: "38 Seats Available",
                fees: "₹4-10 Lakhs/Year",
                highlight: "Affordable",
              },
              {
                title: "B.Pharma",
                duration: "4 Years",
                description: "Pharmaceutical sciences with focus on drug development and healthcare industry.",
                seats: "67 Seats Available",
                fees: "₹3-8 Lakhs/Year",
                highlight: "Industry Ready",
              },
              {
                title: "B.Sc Nursing",
                duration: "4 Years",
                description: "Professional nursing program with extensive clinical training and patient care skills.",
                seats: "52 Seats Available",
                fees: "₹2-6 Lakhs/Year",
                highlight: "High Placement",
              },
            ].map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 30 }}
                animate={programsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 relative"
              >
                <div className="absolute top-4 right-4 bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                  {program.highlight}
                </div>
                <h3 className="text-xl font-bold mb-2">{program.title}</h3>
                <p className="text-sm text-gray-500 mb-2">{program.duration}</p>
                <p className="text-gray-600 mb-4 leading-relaxed text-sm">{program.description}</p>
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-blue-600">{program.seats}</span>
                    <span className="text-sm font-bold text-green-600">{program.fees}</span>
                  </div>
                </div>
                <motion.a
                  href="/#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full px-4 py-2 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-colors text-center block"
                >
                  Get Admission Details
                </motion.a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fee Structure Section */}
      <section id="fees" ref={feesRef} className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={feesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">Transparent Fee Structure</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              No hidden charges, no surprises. Our fee structure is completely transparent with flexible payment
              options.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                course: "MBBS",
                totalFees: "₹75 Lakhs - ₹1.25 Crores",
                yearlyFees: "₹15-25 Lakhs",
                includes: ["Tuition Fees", "Hostel & Mess", "Lab Fees", "Library Access", "Clinical Training"],
                popular: true,
              },
              {
                course: "BDS",
                totalFees: "₹40 Lakhs - ₹75 Lakhs",
                yearlyFees: "₹8-15 Lakhs",
                includes: [
                  "Tuition Fees",
                  "Dental Lab Access",
                  "Clinical Practice",
                  "Equipment Usage",
                  "Hostel Facility",
                ],
                popular: false,
              },
              {
                course: "BAMS",
                totalFees: "₹25 Lakhs - ₹60 Lakhs",
                yearlyFees: "₹5-12 Lakhs",
                includes: [
                  "Tuition Fees",
                  "Ayurvedic Lab",
                  "Herbal Garden Access",
                  "Clinical Training",
                  "Accommodation",
                ],
                popular: false,
              },
              {
                course: "BHMS",
                totalFees: "₹20 Lakhs - ₹50 Lakhs",
                yearlyFees: "₹4-10 Lakhs",
                includes: ["Tuition Fees", "Homeopathy Lab", "Clinical Practice", "Research Facilities", "Hostel"],
                popular: false,
              },
              {
                course: "B.Pharma",
                totalFees: "₹12 Lakhs - ₹32 Lakhs",
                yearlyFees: "₹3-8 Lakhs",
                includes: [
                  "Tuition Fees",
                  "Pharmacy Lab",
                  "Industrial Training",
                  "Research Projects",
                  "Placement Support",
                ],
                popular: false,
              },
              {
                course: "B.Sc Nursing",
                totalFees: "₹8 Lakhs - ₹24 Lakhs",
                yearlyFees: "₹2-6 Lakhs",
                includes: [
                  "Tuition Fees",
                  "Nursing Lab",
                  "Hospital Training",
                  "Uniform & Equipment",
                  "Hostel Facility",
                ],
                popular: false,
              },
            ].map((fee, index) => (
              <motion.div
                key={fee.course}
                initial={{ opacity: 0, y: 30 }}
                animate={feesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, delay: index * 0.1 }}
                className={`bg-white p-8 rounded-2xl shadow-sm border-2 hover:shadow-lg transition-all duration-300 relative ${fee.popular ? "border-blue-200 bg-blue-50/30" : "border-gray-100"
                  }`}
              >
                {fee.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-4">{fee.course}</h3>
                <div className="mb-6">
                  <div className="text-3xl font-bold text-green-600 mb-2">{fee.yearlyFees}</div>
                  <div className="text-sm text-gray-500">Per Year</div>
                  <div className="text-lg font-semibold text-gray-700 mt-2">{fee.totalFees}</div>
                  <div className="text-sm text-gray-500">Total Course Fee</div>
                </div>
                <div className="space-y-2 mb-6">
                  <h4 className="font-semibold text-gray-800">Fee Includes:</h4>
                  {fee.includes.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      {item}
                    </div>
                  ))}
                </div>
                <motion.a
                  href="/#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full px-4 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-colors text-center block"
                >
                  Get Detailed Fee Structure
                </motion.a>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={feesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-16 bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-2xl text-center"
          >
            <h3 className="text-2xl font-bold mb-4">💰 Flexible Payment Options Available</h3>
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold mb-2">📅 Installment Plans</h4>
                <p className="text-gray-600">Pay fees in easy monthly/quarterly installments</p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold mb-2">🏦 Education Loans</h4>
                <p className="text-gray-600">Assistance with education loan processing</p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold mb-2">🎓 Scholarships</h4>
                <p className="text-gray-600">Merit-based scholarships for deserving students</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Placement Statistics */}
      <section id="placements" ref={placementRef} className="py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={placementInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">Outstanding Placement Record</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The graduates from this college are successfully placed in top hospitals, clinics, and healthcare organizations across India
              and abroad.
            </p>
          </motion.div>

          {/* Statistics */}
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            {[
              { number: "98.7%", label: "Overall Placement Rate", color: "text-green-600" },
              { number: "₹8.5 LPA", label: "Average Package", color: "text-blue-600" },
              { number: "₹25 LPA", label: "Highest Package", color: "text-purple-600" },
              { number: "500+", label: "Recruiting s", color: "text-orange-600" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={placementInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, delay: index * 0.1 }}
                className="text-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
              >
                <div className={`text-4xl font-bold mb-2 ${stat.color}`}>{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Top Recruiters */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={placementInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
          >
            <h3 className="text-2xl font-bold text-center mb-8">Top Recruiting Organizations</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {[
                "AIIMS",
                "Apollo Hospitals",
                "Fortis Healthcare",
                "Max Healthcare",
                "Manipal Hospitals",
                "Narayana Health",
                "Medanta",
                "Columbia Asia",
                "Cloudnine Hospitals",
                "Aster DM Healthcare",
                "Kokilaben Hospital",
                "Global Hospitals",
              ].map((hospital, index) => (
                <div key={hospital} className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="w-16 h-16 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg mx-auto mb-2"></div>
                  <div className="text-sm font-medium text-gray-700">{hospital}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Career Opportunities */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={placementInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-16 grid md:grid-cols-3 gap-8"
          >
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h4 className="text-xl font-bold mb-4">🏥 Hospital Placements</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Junior Resident Doctor</li>
                <li>• Medical Officer</li>
                <li>• Specialist Consultant</li>
                <li>• Emergency Medicine</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h4 className="text-xl font-bold mb-4">🌍 International Opportunities</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• USMLE Preparation</li>
                <li>• UK Medical Practice</li>
                <li>• Canada Healthcare</li>
                <li>• Australia Medical Jobs</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h4 className="text-xl font-bold mb-4">💼 Other Career Paths</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Medical Research</li>
                <li>• Pharmaceutical Industry</li>
                <li>• Healthcare Startups</li>
                <li>• Medical Writing</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Admission Process */}
      <section id="admissions" ref={processRef} className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={processInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">Simple 4-Step Admission Process</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get supportd admission in just 4 simple steps. Our expert counselors will guide you through the entire
              process.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "NEET-UG Qualification",
                description:
                  "Candidates must qualify for the NEET-UG examination.Online Application: After qualifying NEET-UG, candidates should apply online through the WBMCC website.",
                icon: "📞",
              },
              {
                step: "02",
                title: "Counseling Participation",
                description: "Eligible applicants must participate in the counseling sessions organized by WBMCC. Seat allotment is based on NEET-UG scores, preferences, and availability.",
                icon: "📄",
              },
              {
                step: "03",
                title: "Document Verification",
                description: "eat allotment is based on NEET-UG scores, preferences, and availability.Document Verification: Upon seat allotment, candidates must present required documents for verification, including academic certificates, NEET-UG scorecard, and other relevant credentials.",
                icon: "🏥",
              },
              {
                step: "04",
                title: "Admission Confirmation",
                description: "Complete the admission formalities and secure your seat. We handle all the paperwork.",
                icon: "✅",
              },
            ].map((process, index) => (
              <motion.div
                key={process.step}
                initial={{ opacity: 0, y: 30 }}
                animate={processInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, delay: index * 0.2 }}
                className="text-center relative"
              >
                <div className="text-4xl mb-4">{process.icon}</div>
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6"
                >
                  {process.step}
                </motion.div>
                <h3 className="text-xl font-bold mb-4">{process.title}</h3>
                <p className="text-gray-600 leading-relaxed">{process.description}</p>

                {/* Connecting Line */}
                {index < 3 && (
                  <div className="hidden md:block absolute top-20 left-full w-full h-0.5 bg-gray-200 transform -translate-y-1/2 z-0">
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-gray-400 rounded-full"></div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={processInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-16 text-center"
          >
            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">🎯 100% Admission support</h3>
              <p className="text-gray-600 mb-6">
                We support admission to our  medical colleges. If we can't secure your admission, we'll refund
                100% of your counseling fees.
              </p>
              <motion.a
                href="https://wa.me/918002800219?text=Hi, I want to start my admission process"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-colors"
              >
                Start Your Admission Process Now
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Docs Required Section */}
      <section
        id="docs-required"
        ref={docsRequiredRef}
        className="py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={docsRequiredInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">Documents Required for Admission</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              To ensure a smooth admission process, please prepare the following documents. Our team will assist you
              with verification and submission.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "NEET UG Scorecard",
                description: "Original NEET UG Scorecard issued by NTA.",
                icon: "📄",
              },
              {
                title: "Class 10th & 12th Marksheets",
                description: "Original marksheets and passing certificates of 10th and 12th standard.",
                icon: "🎓",
              },
              {
                title: "Transfer Certificate (TC)",
                description: "Transfer Certificate from the last attended school/college.",
                icon: "📜",
              },
              {
                title: "Migration Certificate",
                description: "Migration Certificate from the respective board/university.",
                icon: "✈️",
              },
              {
                title: "Identity Proof",
                description: "Aadhar Card, PAN Card, Passport (any government-issued ID).",
                icon: "🆔",
              },
              {
                title: "Passport Size Photographs",
                description: "Recent passport size photographs (minimum 10 copies).",
                icon: "📸",
              },
              {
                title: "Caste Certificate (if applicable)",
                description: "For reserved category students (SC/ST/OBC).",
                icon: "🔖",
              },
              {
                title: "Domicile Certificate (if applicable)",
                description: "Proof of residence for state quota admissions.",
                icon: "🏡",
              },
              {
                title: "Medical Fitness Certificate",
                description: "A certificate from a registered medical practitioner.",
                icon: "🩺",
              },
            ].map((doc, index) => (
              <motion.div
                key={doc.title}
                initial={{ opacity: 0, y: 30 }}
                animate={docsRequiredInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 relative"
              >
                <div className="text-4xl mb-4">{doc.icon}</div>
                <h3 className="text-xl font-bold mb-2">{doc.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{doc.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={docsRequiredInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-16 bg-gradient-to-r from-green-50 to-blue-50 p-8 rounded-2xl text-center"
          >
            <h3 className="text-2xl font-bold mb-4">Need Help with Documentation?</h3>
            <p className="text-gray-600 mb-6">
              Our counselors provide end-to-end support for document preparation and submission.
            </p>
            <motion.a
              href="https://wa.me/918002800219?text=Hi, I need help with documents for medical admission"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-colors"
            >
              Get Document Assistance
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" ref={faqRef} className="py-20 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={faqInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get answers to the most common questions about medical admissions through management quota.
            </p>
          </motion.div>

          <div className="space-y-4">
            {[
              {
                question: "What is management quota admission?",
                answer:
                  "Management quota is a reserved category of seats in private medical colleges that can be filled directly by the college management. These seats are available for students who may not have qualified through NEET counseling but meet the minimum eligibility criteria.",
              },
              {
                question: "Is management quota admission legal?",
                answer:
                  "Yes, management quota admissions are completely legal and recognized by MCI/NMC. These seats are officially allocated to private medical colleges and the degrees obtained are valid for practice in India and abroad.",
              },
              {
                question: "What are the eligibility criteria for management quota?",
                answer:
                  "Students must have passed 12th with Physics, Chemistry, Biology with minimum 50% marks (40% for reserved categories) and must have appeared for NEET exam. The minimum NEET score requirement varies by college.",
              },
              {
                question: "How much does management quota admission cost?",
                answer:
                  "The fees vary depending on the college and course. For MBBS, it typically ranges from ₹15-25 lakhs per year. We provide detailed fee structure for each college and help you choose based on your budget.",
              },
              {
                question: "Are management quota seats available in government colleges?",
                answer:
                  "No, management quota seats are only available in private medical colleges. Government colleges fill all seats through NEET counseling conducted by respective authorities.",
              },
              {
                question: "Can I get education loan for management quota admission?",
                answer:
                  "Yes, most banks provide education loans for management quota admissions. We assist students in loan processing and documentation to ensure smooth approval.",
              },
              {
                question: "What is the admission process timeline?",
                answer:
                  "The admission process typically takes 7-15 days after document submission. We ensure quick processing and seat confirmation to avoid any delays.",
              },
              {
                question: "Do you provide admission support?",
                answer:
                  "Yes, we provide 100% admission support to our  colleges. If we cannot secure admission, we refund the counseling fees completely.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={faqInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-800">{faq.question}</span>
                  {expandedFAQ === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </button>
                <motion.div
                  initial={false}
                  animate={{
                    height: expandedFAQ === index ? "auto" : 0,
                    opacity: expandedFAQ === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-4 text-gray-600 leading-relaxed">{faq.answer}</div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">Check your admission eligibility.</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Don't wait! Seats are filling up fast. Contact our expert counselors now and secure your medical college
              admission today.
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            action="https://formsubmit.co/just2admit@gmail.com"
            method="POST"
            className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
          >
            <input type="hidden" name="_subject" value="Medical College Admission Inquiry" />
            <input type="hidden" name="_captcha" value="false" />
            <input
              type="hidden"
              name="_next"
              value="https://wa.me/918002800219?text=Thank you for your inquiry! Our counselor will contact you shortly."
            />
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:outline-none transition-colors"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:outline-none transition-colors"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="contact-phone" className="block text-sm font-medium mb-2">
                  WhatsApp Number *
                </label>
                <input
                  type="tel"
                  id="contact-phone"
                  name="phone"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:outline-none transition-colors"
                  placeholder="Enter your WhatsApp number"
                />
              </div>
              <div>
                <label htmlFor="contact-course" className="block text-sm font-medium mb-2">
                  Preferred Course *
                </label>
                <select
                  id="contact-course"
                  name="course"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:outline-none transition-colors"
                >
                  <option value="">Select your dream course</option>
                  <option value="MBBS">MBBS</option>
                  <option value="BDS">BDS</option>
                  <option value="BAMS">BAMS</option>
                  <option value="BHMS">BHMS</option>
                  <option value="B.Pharma">B.Pharma</option>
                  <option value="Nursing">B.Sc Nursing</option>
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="contact-neet-score" className="block text-sm font-medium mb-2">
                NEET Score (out of 720)
              </label>
              <input
                type="number"
                id="contact-neet-score"
                name="neetScore"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:outline-none transition-colors"
                placeholder="Enter your NEET score"
                min="0"
                max="720"
              />
            </div>
            <div>
              <label htmlFor="contact-all-india-rank" className="block text-sm font-medium mb-2">
                All India Rank
              </label>
              <input
                type="text"
                id="contact-all-india-rank"
                name="allIndiaRank"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:outline-none transition-colors"
                placeholder="Enter your All India Rank (if known)"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="contact-message" className="block text-sm font-medium mb-2">
                Tell us about your requirements
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:outline-none transition-colors resize-none"
                placeholder="Share your NEET score, preferred location, budget, and any specific requirements..."
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-8 py-4 bg-gradient-to-r from-black to-gray-800 text-white rounded-lg font-medium hover:from-gray-800 hover:to-black transition-all"
            >
              🚀 Get FREE Counseling & Secure Your Seat
            </motion.button>

            <p className="text-xs text-gray-500 text-center mt-4">
              By submitting this form, you agree to receive calls/SMS from our counselors.
              <span className="font-medium text-green-600"> ✓ 100% Free Consultation</span> •
              <span className="font-medium text-blue-600"> ✓ Expert Guidance</span>
            </p>
          </motion.form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <h3 className="text-xl font-bold mb-6">Just 2 Admit</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                India's most trusted medical admission consultancy with 25+ years of experienced professional.
              </p>
              <div className="flex space-x-4">
                <a
                  href="https://wa.me/918002800219"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-700 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href="tel:+918002800219"
                  className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                </a>
                <a
                  href="mailto:just2admit@gmail.com"
                  className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors"
                >
                  <span className="text-xs">just2admit@gmail.com</span>
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#programs" className="hover:text-white transition-colors">
                    Medical Programs
                  </a>
                </li>
                <li>
                  <a href="#fees" className="hover:text-white transition-colors">
                    Fee Structure
                  </a>
                </li>
                <li>
                  <a href="#placements" className="hover:text-white transition-colors">
                    Placements
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/918002800219?text=Hi, I want to know about admission process"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Admission Process
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Medical Courses</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a
                    href="https://wa.me/918002800219?text=Hi, I want to know about MBBS admission"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    MBBS Admission
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/918002800219?text=Hi, I want to know about BDS admission"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    BDS Admission
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/918002800219?text=Hi, I want to know about BAMS admission"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    BAMS Admission
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/918002800219?text=Hi, I want to know about BHMS admission"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    BHMS Admission
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/918002800219?text=Hi, I want to know about B.Pharma admission"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    B.Pharma Admission
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <div className="space-y-3 text-gray-400">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <a href="tel:+918002800219" className="hover:text-white transition-colors">
                    +91 8002800219
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  <a
                    href="https://wa.me/918002800219"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp: +91 8002800219
                  </a>
                </div>
                <div className="text-sm">
                  <p>📍 Patna, Bihar</p>
                  <p>
                    ✉️{" "}
                    <a href="mailto:just2admit@gmail.com" className="hover:text-white transition-colors">
                      just2admit@gmail.com
                    </a>
                  </p>
                  <p>🕒 24/7 Counseling Available</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2025 Just 2 Admit. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="/privacy-policy" className="text-gray-400 hover:text-white transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="/terms-of-service" className="text-gray-400 hover:text-white transition-colors text-sm">
                Terms of Service
              </a>
              <a href="/docs-required" className="text-gray-400 hover:text-white transition-colors text-sm">
                Docs Required
              </a>
              <a href="/why-choose-us" className="text-gray-400 hover:text-white transition-colors text-sm">
                Why Choose Us
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Fixed Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
        <motion.a
          href="https://wa.me/918002800219?text=Hi, I want to know about medical admission through management quota"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width={24}
            height={24}
            fill="#25D366"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </motion.a>

      </div>
      <div className="fixed bottom-6 left-6 flex flex-col gap-3 z-50">
        <motion.a
          href="tel:+918002800219"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 bg-blue-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-600 transition-colors"
        >
          <Phone className="w-6 h-6" />
        </motion.a>
      </div>

      {/* Popup Form */}
      {showPopup && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-2xl p-8 max-w-md w-full relative"
          >
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold mb-2">Check your admission eligibility.</h3>
            </div>

            <form className="space-y-4" action="https://formsubmit.co/just2admit@gmail.com" method="POST">
              <input type="hidden" name="_subject" value="Medical College Admission Inquiry" />
              <input type="hidden" name="_captcha" value="false" />
              <input
                type="hidden"
                name="_next"
                value="https://wa.me/918002800219?text=Thank you for your inquiry! Our counselor will contact you shortly."
              />
              <input
                type="text"
                name="name"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:outline-none transition-colors"
                placeholder="Your Full Name *"
              />
              <input
                type="tel"
                name="phone"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:outline-none transition-colors"
                placeholder="WhatsApp Number *"
              />
              <input
                type="number"
                name="neetScore"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:outline-none transition-colors"
                placeholder="NEET Score (out of 720)"
                min="0"
                max="720"
              />
              <input
                type="text"
                name="allIndiaRank"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:outline-none transition-colors"
                placeholder="All India Rank (if known)"
              />
              <select
                name="course"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:outline-none transition-colors bg-white"
              >
                <option value="">Select Course *</option>
                <option value="MBBS">MBBS</option>
                <option value="BDS">BDS</option>
                <option value="BAMS">BAMS</option>
                <option value="BHMS">BHMS</option>
                <option value="B.Pharma">B.Pharma</option>
                <option value="Nursing">B.Sc Nursing</option>
              </select>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg font-medium hover:from-red-600 hover:to-red-700 transition-all"
              >
                View Details
              </motion.button>
            </form>

            <p className="text-xs text-gray-500 text-center mt-4">
              ✓ 100% Free Consultation • ✓ Expert Guidance • ✓ Supported Admission
            </p>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
