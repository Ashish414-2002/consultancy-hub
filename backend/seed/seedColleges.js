const mongoose = require('mongoose');
const dotenv = require('dotenv');
const College = require('../models/College');
const Department = require('../models/Department');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected for seeding');
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

const departmentsData = [
  { name: 'CSE', fees: { admissionFee: 50000, semesterFee: 40000, hostelFee: 25000, examFee: 5000, totalYearly: 130000 } },
  { name: 'AI & ML', fees: { admissionFee: 55000, semesterFee: 45000, hostelFee: 25000, examFee: 5000, totalYearly: 145000 } },
  { name: 'IT', fees: { admissionFee: 48000, semesterFee: 38000, hostelFee: 25000, examFee: 5000, totalYearly: 121000 } },
  { name: 'ECE', fees: { admissionFee: 45000, semesterFee: 35000, hostelFee: 25000, examFee: 5000, totalYearly: 110000 } },
  { name: 'EE', fees: { admissionFee: 42000, semesterFee: 32000, hostelFee: 25000, examFee: 5000, totalYearly: 101000 } },
  { name: 'Civil', fees: { admissionFee: 40000, semesterFee: 30000, hostelFee: 25000, examFee: 5000, totalYearly: 95000 } },
  { name: 'Mechanical', fees: { admissionFee: 40000, semesterFee: 30000, hostelFee: 25000, examFee: 5000, totalYearly: 95000 } },
  { name: 'BCA', fees: { admissionFee: 35000, semesterFee: 25000, hostelFee: 25000, examFee: 5000, totalYearly: 80000 } },
  { name: 'MCA', fees: { admissionFee: 45000, semesterFee: 35000, hostelFee: 25000, examFee: 5000, totalYearly: 110000 } },
  { name: 'MBA', fees: { admissionFee: 100000, semesterFee: 80000, hostelFee: 25000, examFee: 5000, totalYearly: 210000 } }
];

const collegesData = [
  {
    name: 'Techno india University',
    logo: 'https://tse4.mm.bing.net/th/id/OIP.q0bbGjurePdOyEWu_XShGgAAAA?pid=Api&P=0&h=180',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800',
    district: 'Howrah',
    location: 'Shibpur, Howrah',
    rating: 4.7,
    shortDescription: 'One of the oldest engineering institutions in India, offering B.Tech, M.Tech, and PhD programs.',
    fullDescription: 'IIEST Shibpur is a premier engineering institute in India. It offers undergraduate, postgraduate, and doctoral programs in various engineering disciplines.',
    establishmentYear: 1856,
    affiliation: 'Autonomous',
    accreditation: 'NAAC A++',
    website: 'https://www.iiests.ac.in',
    facilities: {
      campus: ['Central Library', 'Computer Center', 'Sports Complex', 'Auditorium'],
      hostel: ['Boys Hostels', 'Girls Hostels', 'Mess Facilities'],
      library: ['Digital Library', 'Reference Section', 'Journal Section'],
      laboratories: ['Engineering Labs', 'Computer Labs', 'Science Labs'],
      sports: ['Cricket Ground', 'Football Ground', 'Basketball Court', 'Tennis Court'],
      scholarships: ['Merit Scholarships', 'Minority Scholarships', 'Fee Waivers'],
      transport: ['College Bus Service']
    },
    gallery: [
      'https://images.unsplash.com/photo-1523050854058-8df90110c9a1?w=400',
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400',
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400'
    ],
    videos: [
      { title: 'Campus Tour', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' }
    ],
    admissionTimeline: [
      { step: 'Registration', description: 'Online application process' },
      { step: 'Entrance Exam', description: 'JEE Main/JEE Advanced' },
      { step: 'Counseling', description: 'JoSAA counseling' },
      { step: 'Document Verification', description: 'Verify all documents' },
      { step: 'Fee Payment', description: 'Pay admission fees' },
      { step: 'Admission Confirmation', description: 'Final confirmation' }
    ],
    eligibility: {
      qualification: ['10+2 with PCM'],
      entranceExams: ['JEE Main', 'JEE Advanced'],
      percentage: '75% in 10+2',
      reservation: ['SC/ST', 'OBC', 'PWD'],
      age: '17-25 years'
    },
    placements: {
      highestPackage: '50 LPA',
      averagePackage: '12 LPA',
      placementPercentage: 95,
      topCompanies: ['Google', 'Microsoft', 'Amazon', 'TCS', 'Infosys'],
      statistics: [
        { year: 2023, placed: 850, highest: '50 LPA', average: '12 LPA' },
        { year: 2022, placed: 800, highest: '45 LPA', average: '10 LPA' }
      ],
      alumniStories: [
        { name: 'Rajesh Kumar', course: 'CSE', company: 'Google', package: '45 LPA', image: 'https://randomuser.me/api/portraits/men/1.jpg' }
      ]
    }
  },
  {
    name: 'Jadavpur University',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/2/28/Jadavpur_University_Logo.svg/1200px-Jadavpur_University_Logo.svg.png',
    image: 'https://lh5.googleusercontent.com/p/AF1QipMecoYUo3GPm8qM0t413C4D6kEHaQmLFW71_vmb=w1080-k-no',
    district: 'Kolkata',
    location: 'Jadavpur, Kolkata',
    rating: 4.8,
    shortDescription: 'A premier public state university in Kolkata, known for engineering and technology programs.',
    fullDescription: 'Jadavpur University is a public state university located in Kolkata, West Bengal, India. It was established in 1955.',
    establishmentYear: 1955,
    affiliation: 'UGC',
    accreditation: 'NAAC A++',
    website: 'https://www.jaduniv.edu.in',
    facilities: {
      campus: ['Central Library', 'Computer Center', 'Sports Complex'],
      hostel: ['Boys Hostels', 'Girls Hostels'],
      library: ['Digital Library', 'Research Journals'],
      laboratories: ['Advanced Research Labs', 'Engineering Labs'],
      sports: ['Cricket', 'Football', 'Badminton'],
      scholarships: ['Merit-cum-Means', 'Govt. Scholarships'],
      transport: ['Bus Service']
    },
    gallery: [
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400',
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400'
    ],
    videos: [],
    admissionTimeline: [
      { step: 'Registration', description: 'Online application' },
      { step: 'Entrance Exam', description: 'WBJEE/JEE Main' },
      { step: 'Counseling', description: 'WBJEEB counseling' },
      { step: 'Document Verification', description: 'Document check' },
      { step: 'Fee Payment', description: 'Pay fees' },
      { step: 'Admission Confirmation', description: 'Confirm admission' }
    ],
    eligibility: {
      qualification: ['10+2 with PCM'],
      entranceExams: ['WBJEE', 'JEE Main'],
      percentage: '60% in 10+2',
      reservation: ['SC/ST', 'OBC', 'PWD'],
      age: '17-25 years'
    },
    placements: {
      highestPackage: '48 LPA',
      averagePackage: '11 LPA',
      placementPercentage: 92,
      topCompanies: ['Microsoft', 'Amazon', 'TCS', 'Infosys'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Narula Institute of Technology',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/f/f7/Indian_Institute_of_Technology_Kharagpur_Logo.svg/1200px-Indian_Institute_of_Technology_Kharagpur_Logo.svg.png',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800',
    district: 'North 24 Parganas',
    location: 'Agorpara',
    rating: 4.9,
    shortDescription: 'The first IIT in India, offering world-class engineering and technology education.',
    fullDescription: 'IIT Kharagpur is the first Indian Institute of Technology established in India. It is known for its rigorous academic programs and research.',
    establishmentYear: 2014,
    affiliation: 'Autonomous',
    accreditation: 'NAAC A++',
    website: 'https://www.iitkgp.ac.in',
    facilities: {
      campus: ['Central Library', 'Computer Center', 'Sports Complex', 'Research Parks'],
      hostel: ['Boys Hostels', 'Girls Hostels', 'International Hostels'],
      library: ['Central Library', 'Departmental Libraries'],
      laboratories: ['Research Labs', 'Engineering Labs'],
      sports: ['Olympic-sized Swimming Pool', 'Cricket Stadium', 'Tennis Courts'],
      scholarships: ['Institute Scholarships', 'External Scholarships'],
      transport: ['Campus Buses']
    },
    gallery: [
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400'
    ],
    videos: [],
    admissionTimeline: [
      { step: 'Registration', description: 'Online application' },
      { step: 'Entrance Exam', description: 'JEE Advanced' },
      { step: 'Counseling', description: 'JoSAA' },
      { step: 'Document Verification', description: 'Verify documents' },
      { step: 'Fee Payment', description: 'Pay fees' },
      { step: 'Admission Confirmation', description: 'Confirm' }
    ],
    eligibility: {
      qualification: ['10+2 with PCM'],
      entranceExams: ['JEE Main', 'JEE Advanced'],
      percentage: '75% in 10+2',
      reservation: ['SC/ST', 'OBC', 'PWD'],
      age: '17-25 years'
    },
    placements: {
      highestPackage: '2.4 CPA',
      averagePackage: '18 LPA',
      placementPercentage: 98,
      topCompanies: ['Google', 'Microsoft', 'Amazon', 'Apple', 'Meta'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'National Institute of Technology Durgapur',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/8/8d/National_Institute_of_Technology_Durgapur_Logo.svg/1200px-National_Institute_of_Technology_Durgapur_Logo.svg.png',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800',
    district: 'Paschim Bardhaman',
    location: 'Durgapur',
    rating: 4.4,
    shortDescription: 'An NIT in West Bengal offering B.Tech, M.Tech, and other programs.',
    fullDescription: 'NIT Durgapur is one of the 31 National Institutes of Technology in India, established in 1960.',
    establishmentYear: 1960,
    affiliation: 'Autonomous',
    accreditation: 'NAAC A',
    website: 'https://www.nitdgp.ac.in',
    facilities: {
      campus: ['Central Library', 'Computer Center'],
      hostel: ['Boys Hostels', 'Girls Hostels'],
      library: ['Central Library'],
      laboratories: ['Engineering Labs'],
      sports: ['Sports Ground', 'Gymnasium'],
      scholarships: ['Merit Scholarships'],
      transport: []
    },
    gallery: [],
    videos: [],
    admissionTimeline: [
      { step: 'Registration', description: 'Online' },
      { step: 'Entrance Exam', description: 'JEE Main' },
      { step: 'Counseling', description: 'JoSAA' },
      { step: 'Document Verification', description: 'Verify' },
      { step: 'Fee Payment', description: 'Pay' },
      { step: 'Admission Confirmation', description: 'Confirm' }
    ],
    eligibility: {
      qualification: ['10+2 with PCM'],
      entranceExams: ['JEE Main'],
      percentage: '75%',
      reservation: ['SC/ST', 'OBC', 'PWD'],
      age: '17-25'
    },
    placements: {
      highestPackage: '40 LPA',
      averagePackage: '9 LPA',
      placementPercentage: 88,
      topCompanies: ['TCS', 'Infosys', 'Wipro', 'Cognizant'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Kalyani Government Engineering College',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/b/bd/Kalyani_Government_Engineering_College_Logo.svg/1200px-Kalyani_Government_Engineering_College_Logo.svg.png',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800',
    district: 'Nadia',
    location: 'Kalyani',
    rating: 4.3,
    shortDescription: 'A government engineering college in Kalyani, Nadia.',
    fullDescription: 'KGEC is a government engineering college affiliated to MAKAUT, offering B.Tech programs.',
    establishmentYear: 1995,
    affiliation: 'MAKAUT',
    accreditation: 'NAAC A',
    website: 'https://www.kgec.edu.in',
    facilities: {
      campus: ['Library', 'Computer Lab', 'Sports Ground'],
      hostel: ['Hostel Facilities'],
      library: ['Central Library'],
      laboratories: ['Engineering Labs'],
      sports: ['Cricket', 'Football'],
      scholarships: ['Government Scholarships'],
      transport: []
    },
    gallery: [],
    videos: [],
    admissionTimeline: [],
    eligibility: {
      qualification: ['10+2 PCM'],
      entranceExams: ['WBJEE'],
      percentage: '60%',
      reservation: ['SC/ST', 'OBC'],
      age: '17-25'
    },
    placements: {
      highestPackage: '20 LPA',
      averagePackage: '6 LPA',
      placementPercentage: 80,
      topCompanies: ['TCS', 'Infosys', 'Wipro'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Heritage Institute of Technology',
    logo: 'https://upload.wikimedia.org/wikipedia/en/8/83/Heritage_Institute_of_Technology_Logo.png',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9a1?w=800',
    district: 'Kolkata',
    location: 'Anandapur, Kolkata',
    rating: 4.2,
    shortDescription: 'A private engineering college in Kolkata.',
    fullDescription: 'Heritage Institute of Technology is a private engineering college in Kolkata, established in 2001.',
    establishmentYear: 2001,
    affiliation: 'MAKAUT',
    accreditation: 'NAAC A',
    website: 'https://www.heritageit.edu',
    facilities: {
      campus: ['Modern Campus', 'Library', 'Computer Labs'],
      hostel: ['Hostel Facilities'],
      library: ['Digital Library'],
      laboratories: ['Advanced Labs'],
      sports: ['Sports Complex'],
      scholarships: ['Merit Scholarships'],
      transport: ['Bus Service']
    },
    gallery: [],
    videos: [],
    admissionTimeline: [],
    eligibility: {
      qualification: ['10+2 PCM'],
      entranceExams: ['WBJEE', 'JEE Main'],
      percentage: '60%',
      reservation: [],
      age: '17-25'
    },
    placements: {
      highestPackage: '35 LPA',
      averagePackage: '8 LPA',
      placementPercentage: 85,
      topCompanies: ['TCS', 'Infosys', 'Cognizant', 'IBM'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Institute of Engineering & Management',
    logo: 'https://upload.wikimedia.org/wikipedia/en/7/7a/Institute_of_Engineering_and_Management_Logo.jpg',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800',
    district: 'Kolkata',
    location: 'Salt Lake, Kolkata',
    rating: 4.1,
    shortDescription: 'A private engineering and management institute in Kolkata.',
    fullDescription: 'IEM is a private institute offering engineering and management programs, established in 1989.',
    establishmentYear: 1989,
    affiliation: 'MAKAUT',
    accreditation: 'NAAC A',
    website: 'https://www.iem.edu.in',
    facilities: {
      campus: ['Library', 'Computer Labs', 'Auditorium'],
      hostel: ['Hostels'],
      library: ['Central Library'],
      laboratories: ['Computer Labs'],
      sports: ['Sports Facilities'],
      scholarships: ['Merit'],
      transport: []
    },
    gallery: [],
    videos: [],
    admissionTimeline: [],
    eligibility: {
      qualification: ['10+2 PCM'],
      entranceExams: ['WBJEE', 'JEE Main'],
      percentage: '60%',
      reservation: [],
      age: '17-25'
    },
    placements: {
      highestPackage: '32 LPA',
      averagePackage: '7 LPA',
      placementPercentage: 82,
      topCompanies: ['TCS', 'Infosys', 'Wipro', 'CTS'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Techno India University',
    logo: 'https://upload.wikimedia.org/wikipedia/en/4/41/Techno_India_University_Logo.jpg',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800',
    district: 'Kolkata',
    location: 'Salt Lake, Kolkata',
    rating: 4.0,
    shortDescription: 'A private university in Kolkata offering various programs.',
    fullDescription: 'Techno India University is a private university in Kolkata, West Bengal, India.',
    establishmentYear: 2012,
    affiliation: 'UGC',
    accreditation: 'NAAC',
    website: 'https://www.technoindiauniversity.ac.in',
    facilities: {
      campus: ['Modern Campus', 'Library', 'Labs'],
      hostel: ['Hostels'],
      library: ['Library'],
      laboratories: ['Engineering Labs'],
      sports: ['Sports Ground'],
      scholarships: [],
      transport: []
    },
    gallery: [],
    videos: [],
    admissionTimeline: [],
    eligibility: {
      qualification: ['10+2 PCM'],
      entranceExams: ['WBJEE', 'JEE Main', 'TNJEE'],
      percentage: '50%',
      reservation: [],
      age: '17-25'
    },
    placements: {
      highestPackage: '28 LPA',
      averagePackage: '6 LPA',
      placementPercentage: 78,
      topCompanies: ['TCS', 'Infosys', 'Wipro', 'Cognizant'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Government College of Engineering & Ceramic Technology',
    logo: 'https://upload.wikimedia.org/wikipedia/en/5/51/Government_College_of_Engineering_and_Ceramic_Technology_Logo.png',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9a1?w=800',
    district: 'Kolkata',
    location: 'Kolkata',
    rating: 4.2,
    shortDescription: 'A government engineering college specializing in ceramic technology.',
    fullDescription: 'GCECT is a government engineering college in Kolkata, known for ceramic technology.',
    establishmentYear: 1941,
    affiliation: 'MAKAUT',
    accreditation: 'NAAC A',
    website: 'https://www.gcect.ac.in',
    facilities: {
      campus: ['Library', 'Ceramic Labs'],
      hostel: ['Hostels'],
      library: ['Library'],
      laboratories: ['Ceramic Engineering Labs'],
      sports: ['Sports'],
      scholarships: [],
      transport: []
    },
    gallery: [],
    videos: [],
    admissionTimeline: [],
    eligibility: {
      qualification: ['10+2 PCM'],
      entranceExams: ['WBJEE'],
      percentage: '60%',
      reservation: ['SC/ST', 'OBC'],
      age: '17-25'
    },
    placements: {
      highestPackage: '25 LPA',
      averagePackage: '7 LPA',
      placementPercentage: 75,
      topCompanies: ['Ceramic Companies', 'TCS', 'Infosys'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Government College of Engineering & Textile Technology, Serampore',
    logo: 'https://upload.wikimedia.org/wikipedia/en/9/91/Government_College_of_Engineering_and_Textile_Technology_Serampore_Logo.png',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800',
    district: 'Hooghly',
    location: 'Serampore',
    rating: 4.1,
    shortDescription: 'A government engineering college specializing in textile technology.',
    fullDescription: 'GCETTS is a government engineering college in Serampore, Hooghly.',
    establishmentYear: 1927,
    affiliation: 'MAKAUT',
    accreditation: 'NAAC',
    website: 'https://www.gcettb.ac.in',
    facilities: {
      campus: ['Textile Labs', 'Library'],
      hostel: ['Hostels'],
      library: ['Library'],
      laboratories: ['Textile Engineering Labs'],
      sports: ['Sports'],
      scholarships: [],
      transport: []
    },
    gallery: [],
    videos: [],
    admissionTimeline: [],
    eligibility: {
      qualification: ['10+2 PCM'],
      entranceExams: ['WBJEE'],
      percentage: '60%',
      reservation: ['SC/ST', 'OBC'],
      age: '17-25'
    },
    placements: {
      highestPackage: '22 LPA',
      averagePackage: '6 LPA',
      placementPercentage: 72,
      topCompanies: ['Textile Companies', 'IT Companies'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Government College of Engineering & Textile Technology, Berhampore',
    logo: 'https://upload.wikimedia.org/wikipedia/en/6/6b/Government_College_of_Engineering_and_Textile_Technology_Berhampore_Logo.png',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800',
    district: 'Murshidabad',
    location: 'Berhampore',
    rating: 4.0,
    shortDescription: 'A government engineering college in Berhampore.',
    fullDescription: 'GCETTB is a government engineering college in Berhampore, Murshidabad.',
    establishmentYear: 1928,
    affiliation: 'MAKAUT',
    accreditation: 'NAAC',
    website: 'https://www.gcettb.ac.in',
    facilities: {
      campus: ['Library', 'Labs'],
      hostel: ['Hostels'],
      library: ['Library'],
      laboratories: ['Labs'],
      sports: ['Sports'],
      scholarships: [],
      transport: []
    },
    gallery: [],
    videos: [],
    admissionTimeline: [],
    eligibility: {
      qualification: ['10+2 PCM'],
      entranceExams: ['WBJEE'],
      percentage: '60%',
      reservation: ['SC/ST', 'OBC'],
      age: '17-25'
    },
    placements: {
      highestPackage: '20 LPA',
      averagePackage: '5 LPA',
      placementPercentage: 70,
      topCompanies: ['Textile', 'IT'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Government College of Engineering & Leather Technology',
    logo: 'https://upload.wikimedia.org/wikipedia/en/f/f5/Government_College_of_Engineering_and_Leather_Technology_Logo.png',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9a1?w=800',
    district: 'Kolkata',
    location: 'Kolkata',
    rating: 4.0,
    shortDescription: 'A government engineering college specializing in leather technology.',
    fullDescription: 'GCELT is a government engineering college in Kolkata, West Bengal.',
    establishmentYear: 1919,
    affiliation: 'MAKAUT',
    accreditation: 'NAAC',
    website: 'https://www.gcelt.gov.in',
    facilities: {
      campus: ['Leather Labs', 'Library'],
      hostel: ['Hostels'],
      library: ['Library'],
      laboratories: ['Leather Technology Labs'],
      sports: ['Sports'],
      scholarships: [],
      transport: []
    },
    gallery: [],
    videos: [],
    admissionTimeline: [],
    eligibility: {
      qualification: ['10+2 PCM'],
      entranceExams: ['WBJEE'],
      percentage: '60%',
      reservation: ['SC/ST', 'OBC'],
      age: '17-25'
    },
    placements: {
      highestPackage: '18 LPA',
      averagePackage: '5 LPA',
      placementPercentage: 68,
      topCompanies: ['Leather Industry', 'IT'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Jalpaiguri Government Engineering College',
    logo: 'https://upload.wikimedia.org/wikipedia/en/7/74/Jalpaiguri_Government_Engineering_College_Logo.png',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800',
    district: 'Jalpaiguri',
    location: 'Jalpaiguri',
    rating: 4.1,
    shortDescription: 'A government engineering college in North Bengal.',
    fullDescription: 'JGEC is a government engineering college in Jalpaiguri, West Bengal.',
    establishmentYear: 1961,
    affiliation: 'MAKAUT',
    accreditation: 'NAAC A',
    website: 'https://www.jgec.ac.in',
    facilities: {
      campus: ['Library', 'Labs', 'Hostels'],
      hostel: ['Boys and Girls Hostels'],
      library: ['Central Library'],
      laboratories: ['Engineering Labs'],
      sports: ['Sports Ground'],
      scholarships: ['Government Scholarships'],
      transport: []
    },
    gallery: [],
    videos: [],
    admissionTimeline: [],
    eligibility: {
      qualification: ['10+2 PCM'],
      entranceExams: ['WBJEE'],
      percentage: '60%',
      reservation: ['SC/ST', 'OBC'],
      age: '17-25'
    },
    placements: {
      highestPackage: '22 LPA',
      averagePackage: '6 LPA',
      placementPercentage: 75,
      topCompanies: ['TCS', 'Infosys', 'Wipro'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Purulia Government Engineering College',
    logo: 'https://upload.wikimedia.org/wikipedia/en/1/1d/Purulia_Government_Engineering_College_Logo.png',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800',
    district: 'Purulia',
    location: 'Purulia',
    rating: 3.9,
    shortDescription: 'A government engineering college in Purulia.',
    fullDescription: 'PGEC is a government engineering college in Purulia, West Bengal.',
    establishmentYear: 2016,
    affiliation: 'MAKAUT',
    accreditation: 'NAAC',
    website: 'https://www.pgec.ac.in',
    facilities: {
      campus: ['Library', 'Labs'],
      hostel: ['Hostels'],
      library: ['Library'],
      laboratories: ['Labs'],
      sports: ['Sports'],
      scholarships: [],
      transport: []
    },
    gallery: [],
    videos: [],
    admissionTimeline: [],
    eligibility: {
      qualification: ['10+2 PCM'],
      entranceExams: ['WBJEE'],
      percentage: '60%',
      reservation: ['SC/ST', 'OBC'],
      age: '17-25'
    },
    placements: {
      highestPackage: '15 LPA',
      averagePackage: '4 LPA',
      placementPercentage: 60,
      topCompanies: ['TCS', 'Infosys', 'Wipro'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Cooch Behar Government Engineering College',
    logo: 'https://upload.wikimedia.org/wikipedia/en/4/40/Cooch_Behar_Government_Engineering_College_Logo.png',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9a1?w=800',
    district: 'Cooch Behar',
    location: 'Cooch Behar',
    rating: 3.8,
    shortDescription: 'A government engineering college in Cooch Behar.',
    fullDescription: 'CBGEC is a government engineering college in Cooch Behar, West Bengal.',
    establishmentYear: 2016,
    affiliation: 'MAKAUT',
    accreditation: 'NAAC',
    website: 'https://www.cbgec.ac.in',
    facilities: {
      campus: ['Library', 'Labs'],
      hostel: ['Hostels'],
      library: ['Library'],
      laboratories: ['Labs'],
      sports: ['Sports'],
      scholarships: [],
      transport: []
    },
    gallery: [],
    videos: [],
    admissionTimeline: [],
    eligibility: {
      qualification: ['10+2 PCM'],
      entranceExams: ['WBJEE'],
      percentage: '60%',
      reservation: ['SC/ST', 'OBC'],
      age: '17-25'
    },
    placements: {
      highestPackage: '14 LPA',
      averagePackage: '4 LPA',
      placementPercentage: 58,
      topCompanies: ['TCS', 'Infosys'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Abacus Institute of Engineering & Management',
    logo: 'https://via.placeholder.com/100',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800',
    district: 'Hooghly',
    location: 'Chinsurah',
    rating: 3.7,
    shortDescription: 'A private engineering college in Hooghly.',
    fullDescription: 'AIEM is a private engineering college in Chinsurah, Hooghly.',
    establishmentYear: 2008,
    affiliation: 'MAKAUT',
    accreditation: 'NAAC',
    website: 'https://www.aiem.edu.in',
    facilities: {
      campus: ['Library', 'Labs'],
      hostel: ['Hostels'],
      library: ['Library'],
      laboratories: ['Labs'],
      sports: ['Sports'],
      scholarships: [],
      transport: []
    },
    gallery: [],
    videos: [],
    admissionTimeline: [],
    eligibility: {
      qualification: ['10+2 PCM'],
      entranceExams: ['WBJEE', 'JEE Main'],
      percentage: '50%',
      reservation: [],
      age: '17-25'
    },
    placements: {
      highestPackage: '12 LPA',
      averagePackage: '3.5 LPA',
      placementPercentage: 55,
      topCompanies: ['TCS', 'Infosys', 'Wipro'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Academy of Technology',
    logo: 'https://upload.wikimedia.org/wikipedia/en/3/35/Academy_of_Technology_Logo.png',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800',
    district: 'Hooghly',
    location: 'Adisaptagram',
    rating: 3.9,
    shortDescription: 'A private engineering college in Adisaptagram.',
    fullDescription: 'AOT is a private engineering college in Adisaptagram, Hooghly.',
    establishmentYear: 2003,
    affiliation: 'MAKAUT',
    accreditation: 'NAAC',
    website: 'https://www.aot.edu.in',
    facilities: {
      campus: ['Library', 'Computer Labs', 'Hostels'],
      hostel: ['Hostels'],
      library: ['Library'],
      laboratories: ['Computer Labs'],
      sports: ['Sports'],
      scholarships: [],
      transport: []
    },
    gallery: [],
    videos: [],
    admissionTimeline: [],
    eligibility: {
      qualification: ['10+2 PCM'],
      entranceExams: ['WBJEE', 'JEE Main'],
      percentage: '50%',
      reservation: [],
      age: '17-25'
    },
    placements: {
      highestPackage: '20 LPA',
      averagePackage: '5 LPA',
      placementPercentage: 70,
      topCompanies: ['TCS', 'Infosys', 'Cognizant'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Asansol Engineering College',
    logo: 'https://upload.wikimedia.org/wikipedia/en/9/96/Asansol_Engineering_College_Logo.png',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9a1?w=800',
    district: 'Paschim Bardhaman',
    location: 'Asansol',
    rating: 3.8,
    shortDescription: 'A private engineering college in Asansol.',
    fullDescription: 'AEC is a private engineering college in Asansol, West Bengal.',
    establishmentYear: 1998,
    affiliation: 'MAKAUT',
    accreditation: 'NAAC',
    website: 'https://www.aecwb.edu.in',
    facilities: {
      campus: ['Library', 'Labs', 'Hostels'],
      hostel: ['Hostels'],
      library: ['Library'],
      laboratories: ['Labs'],
      sports: ['Sports'],
      scholarships: [],
      transport: []
    },
    gallery: [],
    videos: [],
    admissionTimeline: [],
    eligibility: {
      qualification: ['10+2 PCM'],
      entranceExams: ['WBJEE', 'JEE Main'],
      percentage: '50%',
      reservation: [],
      age: '17-25'
    },
    placements: {
      highestPackage: '18 LPA',
      averagePackage: '4.5 LPA',
      placementPercentage: 65,
      topCompanies: ['TCS', 'Infosys', 'Wipro'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Bengal Institute of Technology',
    logo: 'https://upload.wikimedia.org/wikipedia/en/1/1d/Bengal_Institute_of_Technology_Logo.png',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800',
    district: 'Kolkata',
    location: 'Kolkata',
    rating: 3.9,
    shortDescription: 'A private engineering college in Kolkata.',
    fullDescription: 'BIT is a private engineering college in Kolkata.',
    establishmentYear: 2000,
    affiliation: 'MAKAUT',
    accreditation: 'NAAC',
    website: 'https://www.bitcollege.org',
    facilities: {
      campus: ['Library', 'Labs'],
      hostel: ['Hostels'],
      library: ['Library'],
      laboratories: ['Labs'],
      sports: ['Sports'],
      scholarships: [],
      transport: []
    },
    gallery: [],
    videos: [],
    admissionTimeline: [],
    eligibility: {
      qualification: ['10+2 PCM'],
      entranceExams: ['WBJEE', 'JEE Main'],
      percentage: '50%',
      reservation: [],
      age: '17-25'
    },
    placements: {
      highestPackage: '16 LPA',
      averagePackage: '4 LPA',
      placementPercentage: 62,
      topCompanies: ['TCS', 'Infosys', 'Wipro'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Birbhum Institute of Engineering & Technology',
    logo: 'https://via.placeholder.com/100',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800',
    district: 'Birbhum',
    location: 'Suri',
    rating: 3.7,
    shortDescription: 'A private engineering college in Birbhum.',
    fullDescription: 'BIET is a private engineering college in Suri, Birbhum.',
    establishmentYear: 1999,
    affiliation: 'MAKAUT',
    accreditation: 'NAAC',
    website: 'https://www.biet.org.in',
    facilities: {
      campus: ['Library', 'Labs'],
      hostel: ['Hostels'],
      library: ['Library'],
      laboratories: ['Labs'],
      sports: ['Sports'],
      scholarships: [],
      transport: []
    },
    gallery: [],
    videos: [],
    admissionTimeline: [],
    eligibility: {
      qualification: ['10+2 PCM'],
      entranceExams: ['WBJEE', 'JEE Main'],
      percentage: '50%',
      reservation: [],
      age: '17-25'
    },
    placements: {
      highestPackage: '12 LPA',
      averagePackage: '3.5 LPA',
      placementPercentage: 52,
      topCompanies: ['TCS', 'Infosys'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Budge Budge Institute of Technology',
    logo: 'https://upload.wikimedia.org/wikipedia/en/4/4c/Budge_Budge_Institute_of_Technology_Logo.png',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9a1?w=800',
    district: 'South 24 Parganas',
    location: 'Budge Budge',
    rating: 3.8,
    shortDescription: 'A private engineering college in Budge Budge.',
    fullDescription: 'BBIT is a private engineering college in Budge Budge.',
    establishmentYear: 2009,
    affiliation: 'MAKAUT',
    accreditation: 'NAAC',
    website: 'https://www.bbit.edu.in',
    facilities: {
      campus: ['Library', 'Labs'],
      hostel: ['Hostels'],
      library: ['Library'],
      laboratories: ['Labs'],
      sports: ['Sports'],
      scholarships: [],
      transport: []
    },
    gallery: [],
    videos: [],
    admissionTimeline: [],
    eligibility: {
      qualification: ['10+2 PCM'],
      entranceExams: ['WBJEE', 'JEE Main'],
      percentage: '50%',
      reservation: [],
      age: '17-25'
    },
    placements: {
      highestPackage: '15 LPA',
      averagePackage: '4 LPA',
      placementPercentage: 60,
      topCompanies: ['TCS', 'Infosys', 'Wipro'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Calcutta Institute of Engineering & Management',
    logo: 'https://upload.wikimedia.org/wikipedia/en/3/32/Calcutta_Institute_of_Engineering_and_Management_Logo.png',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800',
    district: 'Kolkata',
    location: 'Kolkata',
    rating: 3.8,
    shortDescription: 'A private engineering college in Kolkata.',
    fullDescription: 'CIEM is a private engineering college in Kolkata.',
    establishmentYear: 2003,
    affiliation: 'MAKAUT',
    accreditation: 'NAAC',
    website: 'https://www.ciem.edu.in',
    facilities: {
      campus: ['Library', 'Labs'],
      hostel: ['Hostels'],
      library: ['Library'],
      laboratories: ['Labs'],
      sports: ['Sports'],
      scholarships: [],
      transport: []
    },
    gallery: [],
    videos: [],
    admissionTimeline: [],
    eligibility: {
      qualification: ['10+2 PCM'],
      entranceExams: ['WBJEE', 'JEE Main'],
      percentage: '50%',
      reservation: [],
      age: '17-25'
    },
    placements: {
      highestPackage: '14 LPA',
      averagePackage: '4 LPA',
      placementPercentage: 58,
      topCompanies: ['TCS', 'Infosys', 'Wipro'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Camellia Institute of Technology',
    logo: 'https://upload.wikimedia.org/wikipedia/en/4/4a/Camellia_Institute_of_Technology_Logo.png',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800',
    district: 'North 24 Parganas',
    location: 'Madhyamgram',
    rating: 3.7,
    shortDescription: 'A private engineering college in Madhyamgram.',
    fullDescription: 'CIT is a private engineering college in Madhyamgram.',
    establishmentYear: 2007,
    affiliation: 'MAKAUT',
    accreditation: 'NAAC',
    website: 'https://www.camelliaedu.org',
    facilities: {
      campus: ['Library', 'Labs'],
      hostel: ['Hostels'],
      library: ['Library'],
      laboratories: ['Labs'],
      sports: ['Sports'],
      scholarships: [],
      transport: []
    },
    gallery: [],
    videos: [],
    admissionTimeline: [],
    eligibility: {
      qualification: ['10+2 PCM'],
      entranceExams: ['WBJEE', 'JEE Main'],
      percentage: '50%',
      reservation: [],
      age: '17-25'
    },
    placements: {
      highestPackage: '13 LPA',
      averagePackage: '3.5 LPA',
      placementPercentage: 55,
      topCompanies: ['TCS', 'Infosys', 'Wipro'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Future Institute of Engineering & Management',
    logo: 'https://upload.wikimedia.org/wikipedia/en/8/87/Future_Institute_of_Engineering_and_Management_Logo.png',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9a1?w=800',
    district: 'South 24 Parganas',
    location: 'Sonarpur',
    rating: 3.9,
    shortDescription: 'A private engineering college in Sonarpur.',
    fullDescription: 'FIEM is a private engineering college in Sonarpur.',
    establishmentYear: 2001,
    affiliation: 'MAKAUT',
    accreditation: 'NAAC',
    website: 'https://www.futureedu.org',
    facilities: {
      campus: ['Library', 'Labs', 'Hostels'],
      hostel: ['Hostels'],
      library: ['Library'],
      laboratories: ['Labs'],
      sports: ['Sports'],
      scholarships: [],
      transport: []
    },
    gallery: [],
    videos: [],
    admissionTimeline: [],
    eligibility: {
      qualification: ['10+2 PCM'],
      entranceExams: ['WBJEE', 'JEE Main'],
      percentage: '50%',
      reservation: [],
      age: '17-25'
    },
    placements: {
      highestPackage: '18 LPA',
      averagePackage: '5 LPA',
      placementPercentage: 68,
      topCompanies: ['TCS', 'Infosys', 'Cognizant'],
      statistics: [],
      alumniStories: []
    }
  },
  {
    name: 'Guru Nanak Institute of Technology',
    logo: 'https://upload.wikimedia.org/wikipedia/en/7/77/Guru_Nanak_Institute_of_Technology_Logo.png',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800',
    district: 'North 24 Parganas',
    location: 'Panihati',
    rating: 4.0,
    shortDescription: 'A private engineering college in Panihati.',
    fullDescription: 'GNIT is a private engineering college in Panihati.',
    establishmentYear: 2003,
    affiliation: 'MAKAUT',
    accreditation: 'NAAC',
    website: 'https://www.gnit.ac.in',
    facilities: {
      campus: ['Library', 'Labs', 'Hostels'],
      hostel: ['Hostels'],
      library: ['Library'],
      laboratories: ['Labs'],
      sports: ['Sports'],
      scholarships: [],
      transport: []
    },
    gallery: [],
    videos: [],
    admissionTimeline: [],
    eligibility: {
      qualification: ['10+2 PCM'],
      entranceExams: ['WBJEE', 'JEE Main'],
      percentage: '50%',
      reservation: [],
      age: '17-25'
    },
    placements: {
      highestPackage: '22 LPA',
      averagePackage: '6 LPA',
      placementPercentage: 72,
      topCompanies: ['TCS', 'Infosys', 'Cognizant', 'IBM'],
      statistics: [],
      alumniStories: []
    }
  }
];

const seedData = async () => {
  try {
    await College.deleteMany();
    await Department.deleteMany();
    console.log('Existing data deleted');

    for (const collegeData of collegesData) {
      const college = new College(collegeData);
      const savedCollege = await college.save();

      for (const deptData of departmentsData) {
        const department = new Department({
          ...deptData,
          college: savedCollege._id
        });
        const savedDept = await department.save();
        savedCollege.departments.push(savedDept._id);
      }

      await savedCollege.save();
      console.log(`College ${savedCollege.name} seeded`);
    }

    console.log('Seeding complete');
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

connectDB().then(seedData);
