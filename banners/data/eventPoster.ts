export interface PosterMetric {
  value: string
  label: string
  detail: string
}

export interface PosterScheduleEntry {
  day: string
  weekdayDate: string
  time: string
  items: string[]
  food?: string
}

export interface PosterData {
  eventName: string
  eventYear: string
  eyebrow: string
  description: string
  datesHighlight: string
  venue: string
  metrics: PosterMetric[]
  schedule: PosterScheduleEntry[]
  tracks: string[]
  organizedBy: string
  inCollaborationWith: string
  initiatingDepartment: string
  eligibilityHeading: string
  eligibilityPoints: string[]
  registrationUrl: string
}

export const devconPosterData: PosterData = {
  eventName: 'DEVCON',
  eventYear: '2027',
  eyebrow: 'A NATIONAL LEVEL HACKATHON',
  description: '',
  datesHighlight: 'MARCH 11–13, 2027',
  venue:
    'KG Reddy College of Engineering & Technology, Chilkur (V), Moinabad (M), Hyderabad',
  metrics: [
    {
      value: '700+',
      label: 'Student Builders',
      detail: 'National Participants',
    },
    {
      value: '₹549',
      label: 'Registration Fee',
      detail: 'Per Participant',
    },
    {
      value: '3 Days',
      label: 'Event Duration',
      detail: 'Day 1–2 till 6 PM · Day 3 till 4 PM',
    },
  ],
  schedule: [
    {
      day: 'Day 01',
      weekdayDate: 'Thu · 11 March 2027',
      time: '9:00 AM – 6:00 PM',
      items: [
        'Orientation & Induction',
        'Build Sprint Kickoff',
        'Phase 1 Evaluation',
      ],
      food: 'Lunch & Evening Snacks',
    },
    {
      day: 'Day 02',
      weekdayDate: 'Fri · 12 March 2027',
      time: '9:00 AM – 6:00 PM',
      items: [
        'Phase 2 Evaluation',
        'Final Evaluation & Code Freeze',
        'Technical Sprint Concludes',
      ],
      food: 'Lunch & Refreshments',
    },
    {
      day: 'Day 03',
      weekdayDate: 'Sat · 13 March 2027',
      time: '9:00 AM – 4:00 PM',
      items: [
        'Fun Activities & Networking',
        'Awards & Recognition Ceremony',
        'Valedictory & Closing Celebration',
      ],
    },
  ],
  tracks: [
    'Generative AI & LLM Applications',
    'Cybersecurity & Digital Forensics',
    'FinTech & Blockchain',
    'HealthTech & Mental Well-being',
    'Open Innovation',
  ],
  organizedBy: 'Cybersecurity & Ethical Hacking Club (CSEH)',
  inCollaborationWith: 'Blockchain Club & CSI Student Chapter',
  initiatingDepartment: 'Department of Computer Science & Engineering',
  eligibilityHeading: 'Open to All Engineering & Tech Students',
  eligibilityPoints: [
    'Teams of 2–5 builders from any recognized institution',
    'Valid college ID mandatory for on-campus verification',
  ],
  registrationUrl: 'hackathon.cybersec-kgrcet.com',
}
