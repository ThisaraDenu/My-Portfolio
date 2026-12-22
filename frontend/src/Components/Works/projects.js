import sliitizenImage from '../../assets/SLIITIZEN.webp'
import campusFlowImage from '../../assets/Canpusflow.webp'
import police360Image from '../../assets/police360.webp'

const projects = [
  {
    title: 'Sliitizen',
    category: 'Campus community',
    description: 'Students and lecturers at SLIIT can share resources, follow campus notices and collaborate in study groups.',
    highlights: [
      ['group', 'Group discussions', 'Members can publish posts and exchange course materials with their study groups.'],
      ['bell', 'Campus updates', 'Reusable React components display notices and notifications from the Express API.'],
      ['lock', 'Account protection', 'JWT checks protect pages and API routes. The server hashes passwords with bcryptjs.'],
    ],
    stack: [
      ['Frontend', 'React 19, Vite, React Router 7, Tailwind CSS'],
      ['State & data', 'Context API, Axios'],
      ['REST API', 'Node.js, Express'],
      ['Database', 'MongoDB, Mongoose'],
      ['Hosting', 'Vercel'],
    ],
    tags: ['React', 'Tailwind CSS', 'Vercel'],
    link: 'https://sliitizen.vercel.app/',
    image: sliitizenImage,
  },
  {
    title: 'Campus Flow',
    category: 'Campus operations',
    description: 'Students and staff can book campus facilities, report maintenance issues and track each request through to resolution.',
    highlights: [
      ['calendar', 'Resource bookings', 'The system checks for scheduling conflicts and routes booking requests for approval.'],
      ['ticket', 'Incident tracking', 'Staff can comment on tickets and escalate cases that miss their service deadlines.'],
      ['chart', 'Campus administration', 'Admins manage users and review campus activity. Each user can track unread notifications.'],
    ],
    stack: [
      ['Frontend', 'React, Tailwind CSS'],
      ['Backend', 'Spring Boot'],
      ['Database', 'MongoDB'],
      ['Sign-in', 'JWT, Google OAuth 2.0'],
      ['Access', 'Student, staff and admin roles'],
    ],
    tags: ['React', 'Spring Boot', 'MongoDB'],
    link: 'https://campus-flow-opal.vercel.app/',
    image: campusFlowImage,
  },
  {
    title: 'Police360',
    category: 'Incident management',
    description: 'Police teams can map incidents, manage case records and coordinate officer schedules in one workspace.',
    highlights: [
      ['files', 'Case records and reports', 'Officers can attach files to reports, manage suspect and vehicle records, and export PDF or Excel files.'],
      ['pin', 'Incident mapping', 'Interactive maps and charts show incident locations and trends across cases.'],
      ['lock', 'Role-based access', 'JWT checks control which reports and records admins, officers and IT officers can manage.'],
    ],
    stack: [
      ['Frontend', 'React, Vite, Tailwind CSS'],
      ['Backend', 'Node.js, Express, JWT'],
      ['Database', 'MongoDB'],
      ['Maps & charts', 'Leaflet, Recharts'],
      ['Files & export', 'Multer, jsPDF, exceljs, xlsx'],
    ],
    tags: ['React', 'Node.js', 'MongoDB'],
    link: 'https://police360-frontend.vercel.app/',
    image: police360Image,
  },
]

export default projects
