export const NAME = 'Divya Hariharan'
export const EMAIL = 'divkasaad@gmail.com'
export const PHONE = '+968 7645 1530'
export const BASE = 'Muscat, Sultanate of Oman'

export const ROUTES = [
  { id: 'bio', label: 'Bio', hash: '#/' },
  { id: 'publications', label: 'Publications', hash: '#/publications' },
  { id: 'talks', label: 'Talks', hash: '#/talks' },
  { id: 'teaching', label: 'Teaching', hash: '#/teaching' },
  { id: 'contact', label: 'Contact', hash: '#/contact' },
] as const

export const INTERESTS = [
  'Disability studies', 'Autism representation', 'Eugenics', 'Trauma studies',
  'Literary studies', 'English language teaching', 'Inclusive education',
]

export const PROFILES = [
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=wswjTaEAAAAJ&hl=en' },
  { label: 'ORCID', href: 'https://orcid.org/0009-0007-8889-430X' },
  { label: 'Web of Science', href: 'https://www.webofscience.com/wos/author/record/KDP-1587-2024' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/divya-hariharan-b76bab134' },
  { label: 'Blog', href: 'https://divyaspen.wordpress.com' },
]

export const EDUCATION = [
  { what: 'PhD in English', where: 'Lincoln University College', when: '2020–2026', note: 'Doctoral project: Interrogating Eugenics: An Introspection of the Autistic Spectrum in Children, focusing on Kerala' },
  { what: 'Postgraduate Diploma in Special Education', where: 'ADHD, autism and learning disabilities', when: '2024–2025' },
  { what: 'CELTA', where: 'University of Cambridge', when: '2020', note: 'Pass grade B' },
  { what: 'B.Ed., Natural Science and English', where: 'Annamalai University', when: '2017–2019' },
  { what: 'MA, English Language and Literature', where: 'Sree Kerala Varma College, Calicut University', when: '2011–2013' },
  { what: 'BSc, Botany', where: 'Vimala College, Calicut University', when: '2008–2011' },
]

export const RECOGNITION = [
  { year: '2024–25', text: 'Research Integration Award, Al Bayan College, for integrating research into teaching' },
  { year: '2023', text: '10th place on pedagogy, International Teachers’ Olympiad, among participants from 90+ countries' },
  { year: '2021–22', text: 'Best Faculty Member Award, Al Bayan College' },
  { year: '2021', text: 'CLR Award, Best Romance Writer, for the poems in Livin’ the Dreams' },
  { year: '2021', text: 'World Books of Record London certificate for co-authoring Eternal Melodies (1,111 poems by 1,111 poets)' },
]

export const MEMBERSHIPS = [
  'Institute for Engineering Research & Publication (IFERP)',
  'English Language Teaching Professionals Network (ELTPN Oman)',
  'Honorary Ambassador, Pachyderm Tales Literary Consultancy (since June 2021)',
]

export type Pub = { title: string; venue: string; detail: string; date: string; href?: string; tag?: string }

export const CHAPTERS: Pub[] = [
  { title: 'Exploring Mental Health Disparities: School-Attending Children Versus Non-School Attending Children', venue: 'Strategic Decision-Making in Dynamic Business Environments', detail: 'Springer Nature, Scopus indexed, pp. 703–716', date: 'January 2026', href: 'https://doi.org/10.1007/978-3-032-07220-7_62' },
  { title: 'Under Pressure: The Rising Stress Levels Among College Students', venue: 'Tech Fusion in Business and Society', detail: 'Springer Nature, Scopus indexed, pp. 985–996', date: 'April 2025', href: 'https://doi.org/10.1007/978-3-031-84636-6_86' },
]

export const CONFERENCE_PAPERS: Pub[] = [
  { title: 'Awareness with Accuracy: A Study Representing the Acceptance of Autistic People in the Society', venue: '10th International Conference on Communication and Signal Processing (ICCSP)', detail: 'IEEE Xplore, Melmaruvathur, India, pp. 464–468', date: '2024', href: 'https://doi.org/10.1109/ICCSP60870.2024.10543574' },
  { title: 'A Comparative Study Revealing the Behavioural Difference Between Autistic and Healthy Adults', venue: '10th International Conference on Communication and Signal Processing (ICCSP)', detail: 'IEEE Xplore, Melmaruvathur, India, pp. 459–463', date: '2024', href: 'https://doi.org/10.1109/ICCSP60870.2024.10544183' },
]

export const ARTICLES: Pub[] = [
  { title: 'Representation of Children with Autism in Literature and Media: An In-Depth Analysis of Rain Reign by Ann M. Martin and the Series Atypical', venue: 'International Journal of Social Science Humanity & Management Research', detail: 'Vol. 4, Issue 10', date: 'October 2025', href: 'https://ijsshmr.com/v4i10/4.php' },
  { title: 'Investigating Problems Associated with English Literature Teaching and Learning', venue: 'Journal of Higher Education Theory and Practice', detail: 'Vol. 24, Issue 1', date: 'March 2024' },
  { title: 'Eugenics & Dysfunctional Family: A Study of Societal Perfection and Its Implication on Family', venue: 'The Seybold Report', detail: 'Scopus indexed, Vol. 18, Issue 12', date: 'December 2023', href: 'https://doi.org/10.5281/zenodo.10457787' },
  { title: 'Accentuating Emotions in Readers through Visual Storytelling Techniques in the Novel The Curious Incident of the Dog in the Night-Time', venue: 'Bayan College International Journal of Multi-Disciplinary Research', detail: 'Vol. 3, Issue 2', date: 'June 2023' },
  { title: 'Exploring the Impact of National Borders and Identity Trauma in Amitav Ghosh’s The Shadow Lines', venue: 'Bayan College International Journal of Multi-Disciplinary Research', detail: 'Vol. 3, Issue 2', date: 'June 2023', href: 'https://bayancollegeijmr.com/index.php/ijmr/article/view/135/67' },
  { title: 'Representation of Feminism in African American and Dalit Literature', venue: 'Smart Moves Journal IJELLH', detail: 'Vol. 10, Issue 2', date: 'February 2022', href: 'https://doi.org/10.24113/ijellh.v10i2.11258' },
  { title: 'Analysis of Human and Wild Idealizations through the Novels Call of the Wild and Catch-22', venue: 'Bayan College International Journal of Multi-Disciplinary Research', detail: 'Vol. 2, Issue 1', date: 'January 2022' },
  { title: 'Re-Reading The Night of the Scorpion to Identify the Male Interpretation of a Female Character in a Male-Dominated Society', venue: 'Bayan College International Journal of Multi-Disciplinary Research', detail: 'Vol. 1, Issue 1', date: 'November 2020', href: 'https://bayancollegeijmr.com/index.php/ijmr/article/view/17/1' },
  { title: 'Representation of Racist Elements in Children’s Literature, with a Brief Overview of Dragon Wings by Lawrence Yep', venue: 'Bayan College International Journal of Multi-Disciplinary Research', detail: 'Vol. 1, Issue 1', date: 'November 2020' },
  { title: 'A Transformation in the Feministic Poetry of the Past and the Present: A Comparative Study of the Poems of Anna Laetitia Barbauld and Warsan Shire', venue: 'Research Journal of English (RJOE)', detail: 'Vol. 5, Issue 3', date: 'October 2020', href: 'https://www.rjoe.org.in/Files/v5i3/46.RJOE-OMAN_327-333.pdf' },
  { title: 'Differences in Addressing Gender Discrimination in the Writings of Maya Angelou and Sylvia Plath: A Comparative Study of Still I Rise and Lady Lazarus', venue: 'Research Journal of English Language and Literature (RJELAL)', detail: 'Vol. 8, Issue 3', date: 'September 2020', href: 'https://doi.org/10.33329/rjelal.8.3.244' },
]

export const PATENTS: Pub[] = [
  { title: 'Computing System for Evaluation of Mental Health Interventions with Efficacy of Online Versus In-Person Therapy', venue: 'Intellectual Property Office, United Kingdom', detail: 'Design no. 6415887, Registered Designs Act 1949', date: '14 April 2025' },
  { title: 'Exploring the Effects of Machine Learning on English Cultural Teaching Outcomes and Strategies', venue: 'Intellectual Property India', detail: 'Patent no. 202331079453, Patents Act 1970', date: '22 November 2023' },
]

export const BOOKS = [
  { year: '2022', title: 'Una Lettera Al Mio Amore', detail: 'Contribution to the anthology My Feelings on Paper' },
  { year: '2021', title: 'Eternal Melodies', detail: 'Co-author; Guinness World Records London attempt, 1,111 poets' },
  { year: '2021', title: 'Behind Closed Doors', detail: 'Author' },
  { year: '2021', title: 'The Glories', detail: 'Contribution to the anthology Elemental Magic' },
  { year: '2021', title: 'Rain Connecting Souls Miles Apart', detail: 'Contribution to the anthology Petrichor' },
  { year: '2018', title: 'Livin’ the Dream', detail: 'Author' },
]

export const STUDENT_WORK = [
  { title: 'Psychoanalytic and Psychological Analysis of Marsha Norman’s ’Night, Mother’ (1982)', detail: 'Bayan College IJMR, Vol. 5, Issue 2, January 2026', href: 'https://bayancollegeijmr.com/index.php/ijmr/article/view/200' },
  { title: 'Tradition and Transformation of Marriage Practices in Oman', detail: 'Bayan College IJMR, Vol. 5, Issue 2, January 2026', href: 'https://www.bayancollegeijmr.com/index.php/ijmr/article/view/198' },
  { title: 'Literary Reverberations in the Anthropocene: Tracing Human–Environment Dynamics in Herman Melville’s Moby-Dick', detail: 'Bayan College IJMR, Vol. 4, Issue 1, January 2024', href: 'https://bayancollegeijmr.com/index.php/ijmr/article/view/149/77' },
]

export const MAGAZINES = [
  { year: '2024–25', title: 'The Palette of Wonders' },
  { year: '2023–24', title: 'Culture Crossroads' },
  { year: '2022–23', title: 'Thousand Spotlights' },
  { year: '2022–23', title: 'The World of Words' },
  { year: '2022–23', title: 'Class Memoirs' },
]

export type Talk = { date: string; year: string; title: string; event: string; where: string; role: 'Presented' | 'Resource person' | 'Attended' }
export const TALKS: Talk[] = [
  { year: '2025', date: 'Dec 2025', role: 'Presented', title: 'Inclusive Education and Digital Equity for Sustainable Education Growth', event: '3rd International Conference on Advancing Sustainable Futures (ICASF 2025)', where: 'Abu Dhabi University' },
  { year: '2025', date: 'May 2025', role: 'Presented', title: 'Exploring Mental Health Disparities: School Attending Children Versus Non-School Attending Children', event: '3rd RUW International Conference on Women and Society (WSRC 2025)', where: 'Royal University for Women' },
  { year: '2024', date: 'Oct 2024', role: 'Presented', title: 'Under Pressure: The Rising Stress Levels Among College Students', event: '5th International Conference on Business, Digital Transformation, Innovation and Sustainability (ICBDTIS 2024)', where: 'Manama, Bahrain' },
  { year: '2024', date: 'Apr 2024', role: 'Presented', title: 'Awareness with Accuracy: A Study Representing the Acceptance of Autistic People in the Society', event: '10th International Conference on Communication and Signal Processing (ICCSP 2024)', where: 'Adhiparasakthi Engineering College, Melmaruvathur' },
  { year: '2024', date: 'Apr 2024', role: 'Presented', title: 'A Comparative Study Revealing the Behavioural Difference Between Autistic and Healthy Adults', event: '10th International Conference on Communication and Signal Processing (ICCSP 2024)', where: 'Adhiparasakthi Engineering College, Melmaruvathur' },
  { year: '2024', date: 'Feb 2024', role: 'Presented', title: 'Creating Sustainable Packaging Solutions in Oman through the Utilization of Date Palm Leaves in Circular Economy Initiatives', event: 'Oman Conference for Environmental Sustainability (OCES 2024)', where: 'Environment Authority, Oman' },
  { year: '2024', date: 'Feb 2024', role: 'Presented', title: 'Abuse Masquerading as Love: Exploring the Depths of Portrayals of Abuse in Indian Cinema', event: 'Media Metamorphosis 2024: Navigating Changing Voices, Audiences and Practices', where: 'Shri Shankarlal Sundarbai Shasun Jain College for Women' },
  { year: '2024', date: 'Feb 2024', role: 'Presented', title: 'Constructing Poetic Expression through Digital Alchemy: From Conventional Poetry towards the Age of Technological Evolution', event: 'Media Metamorphosis 2024: Navigating Changing Voices, Audiences and Practices', where: 'Shri Shankarlal Sundarbai Shasun Jain College for Women' },
  { year: '2023', date: 'May 2023', role: 'Presented', title: 'Approaches to Integrate Autistic Children in Oman Society by Connecting Communities', event: '6th Sohar University Research Conference (SURC 2023)', where: 'Sohar University, Oman' },
  { year: '2023', date: 'May 2023', role: 'Attended', title: 'Special lecture: The Corporate War on Science: From Tobacco to Silicon Valley, by Noam Chomsky', event: 'Department of English', where: 'St Berchmans College, Changanacherry' },
  { year: '2023', date: 'May 2023', role: 'Attended', title: 'Innovations in English Language Assessment', event: 'Virtual Language Assessment Conference', where: 'British Council, Riyadh' },
  { year: '2023', date: 'Mar 2023', role: 'Attended', title: 'The 21st Century Language Classroom: Challenges and Opportunities', event: '22nd Oman International ELT Conference', where: 'Sultan Qaboos University' },
  { year: '2022', date: 'Nov 2022', role: 'Resource person', title: 'Trans-shaping Texts: Writing for Children', event: 'International Conference on Trans-Ending Polarities', where: 'Vellalar College for Women, Erode' },
  { year: '2022', date: 'Mar 2022', role: 'Resource person', title: 'The Secret Language of Women', event: 'International Conference on Creative Writing', where: 'Vellalar College for Women, Erode' },
  { year: '2022', date: 'Mar 2022', role: 'Resource person', title: 'Incorporating Task-Based Activities in an ELT Classroom', event: 'Professional development workshop', where: 'Bayan College, Muscat' },
  { year: '2021', date: 'Jun 2021', role: 'Attended', title: 'International Creative Writing Symposium', event: 'Christ College', where: 'Irinjalakuda, Kerala' },
  { year: '2020', date: 'Jul 2020', role: 'Attended', title: 'The Importance of Using Innovative Methods in ELT Classrooms', event: 'International Virtual ELT Web Conference', where: 'Ibri College of Technology, Oman' },
  { year: '2019', date: 'May 2019', role: 'Presented', title: 'Career Trends and Skills: 21st Century', event: 'Webinar', where: 'Bayan College, Muscat' },
]

export const TEACHING = {
  position: { title: 'English Literature Lecturer', where: 'Al Bayan College, Halban, Muscat', when: 'January 2019 to present' },
  coordinator: 'Coordinator, General Requirement Unit, September 2023 to September 2024',
  duties: [
    'Teaches English language and literature and mentors students through the Social Science Department.',
    'Provides academic guidance and writing support at the Writing Support Centre.',
    'Edits Bayan Post, the college newsletter.',
    'Works on curriculum development and academic coordination to the standards of the Oman Academic Accreditation Authority and Quality Assurance of Education (OAAAQA).',
    'Runs training sessions on communication, academic writing and soft skills.',
    'Serves on the Examination Committee, the College Development Council and the College Research and Innovation Office.',
  ],
  earlier: [
    { role: 'Editor', where: 'Listing Maniac, Kochi', when: '2017–2019' },
    { role: 'Communicative English Trainer', where: 'St Joseph’s C.G.G.H.S. School, Thrissur', when: 'April–August 2014' },
  ],
  training: [
    { what: 'CELTA, University of Cambridge', when: '2020' },
    { what: 'Teaching English Online, Cambridge Assessment English', when: '2020, 93%' },
    { what: 'Masterclass for IELTS Trainers, British Council, 18 hours', when: '2023' },
    { what: 'Certificate in Teaching SEN', when: '' },
    { what: 'Certificate in Counselling for Teachers', when: '' },
    { what: 'Postgraduate Diploma in Special Education', when: '2024–2025' },
  ],
  tools: 'Moodle and other learning management systems, Turnitin, smart boards and virtual platforms.',
}
