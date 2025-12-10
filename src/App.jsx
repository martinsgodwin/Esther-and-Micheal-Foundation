import React, { useState, useEffect } from 'react';
import { Menu, X, Home, Users, Zap, Heart, Mail, Phone, MapPin, Globe, CookingPotIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Data structure for easy content management
const NAV_LINKS = [
  { id: 'home', name: 'Home', icon: Home },
  { id: 'about', name: 'About Us', icon: Users },
  { id: 'impact', name: 'Our Impact', icon: Zap },
  { id: 'donate', name: 'Donate', icon: Heart },
  { id: 'contact', name: 'Contact', icon: Mail },
];

const IMPACT_ITEMS = [
  {
    title: 'Pharmacy Business Sponsorship',
    description: 'We successfully sponsored an individual with ₦200,000 to restart a pharmacy business in Kaduna. This vital support provided a fresh start and a sustainable livelihood, making a profound difference in their life and enabling them to support their family and community.',
    icon: Globe
  },
  {
    title: "Paul and Grace Children's Ministry",
    description: 'We are committed to supporting Paul and Grace Children\'s Ministry in Lokoja with a monthly contribution of ₦10,000 for the next two years, helping to provide essential care and opportunities for children in need.',
    icon: Users
  },
  {
    title: 'Future Initiatives',
    description: 'With your generous support, we aim to expand our efforts, sponsoring more small businesses, providing educational grants, and delivering essential humanitarian aid to even more vulnerable individuals and families.',
    icon: Heart
  },
  {
    title: 'Charcoal Business Sponsorship',
    description: 'We sponsored an individual with ₦69,000 to restart a charcoal business in Kaduna. This support has empowered them to rebuild their livelihood, fostering economic independence and improving their quality of life.',
    icon: CookingPotIcon
  },
];

// Reusable Section Component
const Section = ({ id, className = '', children }) => (
  <motion.section 
    id={id} 
    className={`py-16 lg:py-24 ${className}`}
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.5 }}
  >
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  </motion.section>
);

// Header/Navigation Component (Sticky)
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-blue-900 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <motion.a 
            href="#home" 
            className="text-2xl font-extrabold text-sky-400 tracking-wider"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            E & M Foundation
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8">
            {NAV_LINKS.map((link, index) => (
              <motion.a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleScrollTo(e, link.id)}
                className="text-white hover:text-sky-400 transition duration-300 flex items-center text-sm font-semibold uppercase tracking-wider"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ y: -2 }}
              >
                <link.icon className="w-4 h-4 mr-1" />
                {link.name}
              </motion.a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <motion.button
            className="lg:hidden text-white focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            whileTap={{ scale: 0.9 }}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
<AnimatePresence>
  {isOpen && (
    <motion.div
      className="lg:hidden absolute top-20 left-0 w-full bg-blue-900 z-50 shadow-lg border-t border-sky-700"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <nav className="px-6 py-4 space-y-3">
        {NAV_LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={(e) => handleScrollTo(e, link.id)}
            className="block py-2 px-3 rounded-md text-base font-semibold text-white hover:bg-blue-800 transition flex items-center"
          >
            <link.icon className="w-5 h-5 mr-3 text-sky-400" />
            {link.name}
          </a>
        ))}
      </nav>
    </motion.div>
  )}
</AnimatePresence>

    </header>
  );
};

// Main App Component
const App = () => {
  useEffect(() => {
    // Set Inter font for a modern look
    document.body.style.fontFamily = "'Inter', sans-serif";
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 antialiased">
      <Header />

      {/* Hero Section */}
      <Section
        id="home"
        className="bg-gray-800 bg-opacity-70 bg-cover bg-center text-white relative overflow-hidden"
        style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://placehold.co/1200x600/1e3a8a/ffffff?text=Empowering+Lives')" }}
      >
        <motion.div 
          className="text-center py-20 lg:py-36"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 text-sky-400"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Empowering Lives, Building Communities
          </motion.h2>
          <motion.p 
            className="text-lg sm:text-xl max-w-3xl mx-auto mb-8 text-gray-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            The Esther & Michael Foundation is a registered charitable organization dedicated to supporting the needy, empowering communities, and creating a better quality of life for vulnerable individuals and families.
          </motion.p>
          <motion.a
            href="#donate"
            className="inline-block px-8 py-3 bg-sky-500 text-blue-900 text-lg font-bold rounded-full shadow-lg hover:bg-sky-400 transition transform hover:scale-105 duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Support Our Cause
          </motion.a>
        </motion.div>
      </Section>

      {/* About Us Section */}
      <Section id="about" className="bg-white">
        <motion.h2 
          className="text-3xl font-extrabold text-blue-900 mb-6 text-center border-b-2 border-sky-400 pb-2 inline-block"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          About Us
        </motion.h2>
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 mt-8 text-gray-700 text-left">
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-lg leading-relaxed">
              The Esther & Michael Foundation is committed to making a tangible difference in the lives of those facing hardship. We operate with transparency and dedication, ensuring that every contribution genuinely transforms lives. Our core values revolve around integrity, compassion, and sustainable change.
            </p>
            <p className="text-lg leading-relaxed font-semibold text-blue-800">
              Our mission is to expand our reach, offering aid, empowerment, education, and critical services to individuals and families who need it most. We believe in fostering self-sufficiency and lasting positive change within communities.
            </p>
          </motion.div>
          <motion.div 
            className="hidden lg:block"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="https://placehold.co/600x350/06b6d4/1f2937?text=Our+Mission"
              alt="Foundation work in the community"
              className="rounded-xl shadow-2xl w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </Section>

      {/* Our Impact Section */}
      <Section id="impact" className="bg-gray-100">
        <motion.h2 
          className="text-3xl font-extrabold text-blue-900 mb-12 text-center border-b-2 border-sky-400 pb-2 inline-block"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Our Impact
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {IMPACT_ITEMS.map((item, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 border-t-4 border-sky-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <item.icon className="w-10 h-10 text-sky-600 mb-4 mx-auto" />
              <h3 className="text-xl font-bold text-blue-800 mb-3">{item.title}</h3>
              <p className="text-gray-600 text-left">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Donate Section (Primary Call to Action) */}
      <Section id="donate" className="bg-blue-700 text-white">
        <motion.h2 
          className="text-3xl sm:text-4xl font-extrabold text-sky-300 mb-6 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Partner With Us
        </motion.h2>
        <motion.p 
          className="text-lg max-w-3xl mx-auto mb-10 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Your generous support is crucial in helping us expand our efforts and touch more lives. Every contribution, no matter the size, makes a profound difference.
        </motion.p>
        <motion.div 
          className="flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="bg-blue-800 p-8 rounded-xl shadow-2xl max-w-md w-full border-b-4 border-sky-500">
            <h3 className="text-2xl font-bold mb-4 text-sky-300 text-center">Make a Direct Contribution:</h3>
            <div className="space-y-3 text-left text-lg">
              <p className="flex justify-between items-center border-b border-blue-700 pb-2">
                <strong className="font-semibold">Account Name:</strong>
                <span className="text-sky-300">Esther and Michael Foundation</span>
              </p>
              <p className="flex justify-between items-center border-b border-blue-700 pb-2">
                <strong className="font-semibold">Account Number:</strong>
                <span className="text-sky-300">1229987374</span>
              </p>
              <p className="flex justify-between items-center">
                <strong className="font-semibold">Bank:</strong>
                <span className="text-sky-300">Zenith Bank Plc</span>
              </p>
            </div>
          </div>
        </motion.div>
        <motion.p 
          className="text-xl font-semibold mt-10 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          To contribute, simply make a deposit to the account details listed above or contact us for further information.
        </motion.p>
        <motion.p 
          className="text-base mt-4 text-center opacity-80"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          Thank you for your consideration and anticipated support. Your donation will be deeply appreciated and faithfully used to transform the lives of those we serve.
        </motion.p>
      </Section>

      {/* Contact Section */}
      <Section id="contact" className="bg-white">
        <motion.h2 
          className="text-3xl font-extrabold text-blue-900 mb-12 text-center border-b-2 border-sky-400 pb-2 inline-block"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Contact Us
        </motion.h2>
        <motion.p 
          className="text-center text-lg text-gray-700 mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          We are here to answer your questions and provide more information about our work.
        </motion.p>
        <div className="grid md:grid-cols-2 gap-8 text-left max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <ContactDetail Icon={Phone} label="Phone" value="08055559389, 08060991179" link="tel:08055559389" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <ContactDetail Icon={Mail} label="Email" value="mumndad1954@gmail.com" link="mailto:mumndad1954@gmail.com" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <ContactDetail Icon={MapPin} label="Address" value="No. 3 Maijama’a Close, Trikania, Kaduna" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <ContactDetail Icon={Globe} label="CAC Reg. No." value="RC8427363" />
          </motion.div>
        </div>
      </Section>

      {/* Footer */}
      <motion.footer 
        className="bg-blue-900 text-gray-300 py-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm mb-2">&copy; 2025 Esther & Michael Foundation. All rights reserved.</p>
          <p className="text-xs text-sky-400">Yours faithfully, Elizabeth Idowu Odusanya.</p>
        </div>
      </motion.footer>
    </div>
  );
};

// Sub-component for contact details
const ContactDetail = ({ Icon, label, value, link }) => (
  <motion.div 
    className="flex items-start p-4 bg-gray-50 rounded-lg shadow-sm"
    whileHover={{ y: -5 }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    <Icon className="w-6 h-6 text-sky-500 flex-shrink-0 mt-1 mr-4" />
    <div>
      <strong className="block text-blue-900 font-bold">{label}:</strong>
      {link ? (
        <a href={link} className="text-gray-700 hover:text-sky-500 transition duration-150 break-words">
          {value}
        </a>
      ) : (
        <span className="text-gray-700 break-words">{value}</span>
      )}
    </div>
  </motion.div>
);

export default App;