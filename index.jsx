import React, { useState } from 'react';
import { Home, Building2, GraduationCap, MapPin, DollarSign, Bed, Bath, Square, Phone, Mail, Menu, X, ChevronRight, Star, Search, Filter } from 'lucide-react';

const MyHome4U = () => {
  const [activeService, setActiveService] = useState('real-estate');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    priceRange: 'all',
    location: 'all',
    propertyType: 'all'
  });

  const partnerHostels = [
    "MY HOME BY RISHABH",
    "THE DESTINATION HOSTEL",
    "HOMIES HOSTEL",
    "THE NESTIN HOSTEL",
    "ZOD LIVING HOSTEL",
    "THE EXCOTICA HOSTEL",
    "SANKUTLAM BOYS AND GIRLS HOSTEL",
    "MAGADHIN HOSTEL",
    "SHREE SHYAM HOSTEL",
    "RAKSHA HOSTEL"
  ];

  const realEstateListings = [
    {
      id: 1,
      title: "Modern 2BHK Apartment",
      location: "Sector 62, Noida",
      price: "₹15,000/month",
      bedrooms: 2,
      bathrooms: 2,
      area: "1200 sq ft",
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
      rating: 4.5,
      amenities: ["Parking", "Gym", "Security"]
    },
    {
      id: 2,
      title: "Spacious 3BHK Villa",
      location: "Greater Kailash, Delhi",
      price: "₹35,000/month",
      bedrooms: 3,
      bathrooms: 3,
      area: "2000 sq ft",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
      rating: 4.8,
      amenities: ["Garden", "Parking", "Security"]
    },
    {
      id: 3,
      title: "Cozy 1BHK Studio",
      location: "Indirapuram, Ghaziabad",
      price: "₹10,000/month",
      bedrooms: 1,
      bathrooms: 1,
      area: "600 sq ft",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
      rating: 4.2,
      amenities: ["Furnished", "WiFi"]
    }
  ];

  const pgHostels = [
    {
      id: 1,
      name: "Green Valley PG",
      location: "Near DU North Campus",
      price: "₹8,000/month",
      type: "Boys",
      meals: "3 meals included",
      image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=600&fit=crop",
      rating: 4.3,
      amenities: ["WiFi", "Laundry", "AC Rooms"]
    },
    {
      id: 2,
      name: "Student Comfort Hostel",
      location: "Sector 18, Noida",
      price: "₹7,500/month",
      type: "Girls",
      meals: "Breakfast & Dinner",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=600&fit=crop",
      rating: 4.6,
      amenities: ["24/7 Security", "Study Room", "WiFi"]
    },
    {
      id: 3,
      name: "Elite PG Accommodation",
      location: "Dwarka, Delhi",
      price: "₹9,500/month",
      type: "Boys & Girls",
      meals: "All meals included",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
      rating: 4.7,
      amenities: ["Gym", "WiFi", "Housekeeping"]
    }
  ];

  const admissionServices = [
    {
      id: 1,
      title: "Engineering Colleges",
      description: "Get admission in top engineering colleges across India",
      icon: "🎓",
      institutions: "500+ Colleges"
    },
    {
      id: 2,
      title: "Medical Colleges",
      description: "MBBS, BDS, and other medical courses guidance",
      icon: "🏥",
      institutions: "200+ Colleges"
    },
    {
      id: 3,
      title: "Management Courses",
      description: "MBA, BBA, and management program admissions",
      icon: "💼",
      institutions: "300+ Institutes"
    },
    {
      id: 4,
      title: "Arts & Science",
      description: "BA, BSc, MA, MSc course admissions",
      icon: "📚",
      institutions: "400+ Universities"
    }
  ];

  const PropertyCard = ({ property }) => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative">
        <img src={property.image} alt={property.title} className="w-full h-48 object-cover" />
        <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
          <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
          <span className="text-sm font-semibold">{property.rating}</span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{property.title}</h3>
        <div className="flex items-center text-gray-600 mb-3">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{property.location}</span>
        </div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-yellow-500">{property.price}</span>
        </div>
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="flex items-center gap-1 text-gray-600">
            <Bed className="w-4 h-4" />
            <span className="text-sm">{property.bedrooms} Beds</span>
          </div>
          <div className="flex items-center gap-1 text-gray-600">
            <Bath className="w-4 h-4" />
            <span className="text-sm">{property.bathrooms} Baths</span>
          </div>
          <div className="flex items-center gap-1 text-gray-600">
            <Square className="w-4 h-4" />
            <span className="text-sm">{property.area}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {property.amenities.map((amenity, idx) => (
            <span key={idx} className="bg-yellow-50 text-yellow-600 text-xs px-3 py-1 rounded-full border border-yellow-500">
              {amenity}
            </span>
          ))}
        </div>
        <button className="w-full bg-yellow-500 text-black py-2 rounded-lg hover:bg-yellow-600 transition-colors font-semibold">
          View Details
        </button>
      </div>
    </div>
  );

  const PGCard = ({ pg }) => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative">
        <img src={pg.image} alt={pg.name} className="w-full h-48 object-cover" />
        <div className="absolute top-4 left-4 bg-black text-yellow-500 px-3 py-1 rounded-full text-sm font-semibold">
          {pg.type}
        </div>
        <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
          <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
          <span className="text-sm font-semibold">{pg.rating}</span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{pg.name}</h3>
        <div className="flex items-center text-gray-600 mb-3">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{pg.location}</span>
        </div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-yellow-500">{pg.price}</span>
        </div>
        <div className="mb-4">
          <span className="text-gray-600 text-sm">🍽️ {pg.meals}</span>
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {pg.amenities.map((amenity, idx) => (
            <span key={idx} className="bg-yellow-50 text-gray-800 text-xs px-3 py-1 rounded-full border border-yellow-500">
              {amenity}
            </span>
          ))}
        </div>
        <button className="w-full bg-black text-yellow-500 py-2 rounded-lg hover:bg-gray-900 transition-colors font-semibold">
          Book Now
        </button>
      </div>
    </div>
  );

  const AdmissionCard = ({ service }) => (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="text-5xl mb-4">{service.icon}</div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
      <p className="text-gray-600 mb-4">{service.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-sm text-yellow-500 font-semibold">{service.institutions}</span>
        <button className="bg-yellow-500 text-black px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors font-semibold flex items-center gap-2">
          Apply Now <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src="https://i.postimg.cc/XvXp7PQm/myhome4u-logo.png" alt="MyHome4U Logo" className="h-12" />
            </div>
            
            {/* Desktop Menu */}
            <nav className="hidden md:flex items-center gap-6">
              <a href="#real-estate" className="text-gray-700 hover:text-yellow-500 transition-colors font-medium">Real Estate</a>
              <a href="#pg-hostels" className="text-gray-700 hover:text-yellow-500 transition-colors font-medium">PG/Hostels</a>
              <a href="#admissions" className="text-gray-700 hover:text-yellow-500 transition-colors font-medium">Admissions</a>
              <a href="#contact" className="text-gray-700 hover:text-yellow-500 transition-colors font-medium">Contact</a>
              <button className="bg-yellow-500 text-black px-6 py-2 rounded-lg hover:bg-yellow-600 transition-colors font-semibold">
                Get Started
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 flex flex-col gap-3">
              <a href="#real-estate" className="text-gray-700 hover:text-yellow-500 transition-colors font-medium py-2">Real Estate</a>
              <a href="#pg-hostels" className="text-gray-700 hover:text-yellow-500 transition-colors font-medium py-2">PG/Hostels</a>
              <a href="#admissions" className="text-gray-700 hover:text-yellow-500 transition-colors font-medium py-2">Admissions</a>
              <a href="#contact" className="text-gray-700 hover:text-yellow-500 transition-colors font-medium py-2">Contact</a>
              <button className="bg-yellow-500 text-black px-6 py-2 rounded-lg hover:bg-yellow-600 transition-colors font-semibold">
                Get Started
              </button>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
                  <div className="text-center max-w-4xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <Home className="w-8 h-8 text-yellow-500" />
              <h1 className="text-xl font-bold text-gray-800">MyHome<span className="text-yellow-500">4U</span></h1>
            </div>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Your Perfect Home & <span className="text-yellow-500">Education Partner</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Find your dream property, comfortable PG accommodation, or get expert admission guidance - all in one place
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-yellow-500 text-black px-8 py-4 rounded-lg hover:bg-yellow-600 transition-colors font-semibold text-lg flex items-center justify-center gap-2">
              <Search className="w-5 h-5" />
              Search Properties
            </button>
            <button className="bg-black text-yellow-500 px-8 py-4 rounded-lg hover:bg-gray-900 transition-colors font-semibold text-lg border-2 border-yellow-500">
              Learn More
            </button>
          </div>
        </div>

        {/* Partner Hostels Section */}
        <div className="mt-20 bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">Our Partner Hostels</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {partnerHostels.map((hostel, idx) => (
              <div key={idx} className="bg-gradient-to-br from-yellow-50 to-white border-2 border-yellow-500 rounded-lg p-4 text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                <p className="text-sm font-semibold text-gray-800">{hostel}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border-2 border-transparent hover:border-yellow-500">
            <Building2 className="w-12 h-12 text-yellow-500 mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Real Estate</h3>
            <p className="text-gray-600">Browse apartments, flats, and rental properties with detailed filters</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border-2 border-transparent hover:border-black">
            <Bed className="w-12 h-12 text-black mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">PG & Hostels</h3>
            <p className="text-gray-600">Find comfortable student accommodations near colleges and universities</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border-2 border-transparent hover:border-yellow-500">
            <GraduationCap className="w-12 h-12 text-yellow-500 mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Admission Partner</h3>
            <p className="text-gray-600">Expert guidance for college and university admissions</p>
          </div>
        </div>
      </section>

      {/* Real Estate Section */}
      <section id="real-estate" className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Properties</h2>
            <p className="text-xl text-gray-600">Discover your perfect home from our curated listings</p>
          </div>
          
          {/* Filter Bar */}
          <div className="bg-gray-50 rounded-xl p-6 mb-8 flex flex-wrap gap-4">
            <select className="flex-1 min-w-[200px] px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600">
              <option>All Locations</option>
              <option>Delhi</option>
              <option>Noida</option>
              <option>Ghaziabad</option>
            </select>
            <select className="flex-1 min-w-[200px] px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600">
              <option>Price Range</option>
              <option>₹5,000 - ₹15,000</option>
              <option>₹15,000 - ₹30,000</option>
              <option>₹30,000+</option>
            </select>
            <select className="flex-1 min-w-[200px] px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600">
              <option>Property Type</option>
              <option>1 BHK</option>
              <option>2 BHK</option>
              <option>3 BHK</option>
            </select>
            <button className="bg-yellow-500 text-black px-6 py-3 rounded-lg hover:bg-yellow-600 transition-colors font-semibold flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Apply Filters
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {realEstateListings.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* PG/Hostels Section */}
      <section id="pg-hostels" className="bg-gradient-to-br from-purple-50 to-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Student Accommodations</h2>
            <p className="text-xl text-gray-600">Safe, comfortable PGs and hostels for students</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pgHostels.map(pg => (
              <PGCard key={pg.id} pg={pg} />
            ))}
          </div>
        </div>
      </section>

      {/* Admission Services Section */}
      <section id="admissions" className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Admission Services</h2>
            <p className="text-xl text-gray-600">Your trusted partner for college admissions</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {admissionServices.map(service => (
              <AdmissionCard key={service.id} service={service} />
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-r from-yellow-500 to-yellow-400 rounded-2xl p-12 text-center text-black">
            <h3 className="text-3xl font-bold mb-4">Need Admission Guidance?</h3>
            <p className="text-xl mb-8 opacity-90">Our experts will help you find the perfect course and institution</p>
            <button className="bg-black text-yellow-500 px-8 py-4 rounded-lg hover:bg-gray-900 transition-colors font-semibold text-lg">
              Schedule Free Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
              <p className="text-xl text-gray-600">We're here to help you find your perfect match</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="bg-yellow-100 p-3 rounded-lg">
                      <Phone className="w-6 h-6 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Phone</p>
                      <p className="font-semibold text-gray-800">+91 98765 43210</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-yellow-100 p-3 rounded-lg">
                      <Mail className="w-6 h-6 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Email</p>
                      <p className="font-semibold text-gray-800">info@myhome4u.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-yellow-100 p-3 rounded-lg">
                      <MapPin className="w-6 h-6 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Address</p>
                      <p className="font-semibold text-gray-800">Delhi NCR, India</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Send Us a Message</h3>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  />
                  <textarea
                    placeholder="Your Message"
                    rows="4"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  ></textarea>
                  <button 
                    onClick={() => alert('Message sent! We will get back to you soon.')}
                    className="w-full bg-yellow-500 text-black py-3 rounded-lg hover:bg-yellow-600 transition-colors font-semibold"
                  >
                    Send Message
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <img src="https://i.postimg.cc/XvXp7PQm/myhome4u-logo.png" alt="MyHome4U Logo" className="h-12 mb-4" />
              <p className="text-gray-400">Your trusted partner for real estate, student accommodation, and education guidance.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#real-estate" className="hover:text-white transition-colors">Real Estate</a></li>
                <li><a href="#pg-hostels" className="hover:text-white transition-colors">PG/Hostels</a></li>
                <li><a href="#admissions" className="hover:text-white transition-colors">Admissions</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Property Rentals</li>
                <li>Student Housing</li>
                <li>Admission Guidance</li>
                <li>Consultation</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Connect With Us</h4>
              <p className="text-gray-400 mb-4">Follow us on social media for latest updates</p>
              <div className="flex gap-4">
                <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700 transition-colors">FB</a>
                <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700 transition-colors">TW</a>
                <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700 transition-colors">IG</a>
                <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700 transition-colors">LI</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 MyHome4U. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MyHome4U;
