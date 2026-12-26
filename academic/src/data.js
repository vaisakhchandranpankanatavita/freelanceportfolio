const I='https://bayancollegeijmr.com',J='Bayan College International Journal of Multi-Disciplinary Research'
// Publication: year, theme index, title, venue, link, type
export const P=[
[2026,1,'Exploring Mental Health Disparities: School-Attending Children Versus Non-School Attending Children','With Ali Ateeq, Mohammed Abdulrazzaq Alaghbari, Shaik Balkhis Banu, Baligh Beshr, Raed Alnimer and Adnan Jawabri. <i>Strategic Decision-Making in Dynamic Business Environments</i>, Springer Nature, pp. 703–716.','https://doi.org/10.1007/978-3-032-07220-7_62','Book chapter'],
[2025,0,'Representation of Children with Autism in Literature and Media: An In-Depth Analysis of Rain Reign by Ann M. Martin and the Series Atypical','With Sri Krishna Banerjee and Abdul Mohammed Ali Jinnah. International Journal of Social Science Humanity & Management Research 4(10).','https://doi.org/10.58806/ijsshmr.2025.v4i10n04','Journal article'],
[2025,0,'Little Detectives: An Introspection into Young Adult Detective & Autistic Spectrum','With Sri Krishna Banerjee and Abdul Mohammed Ali Jinnah. International Journal of Research and Scientific Innovation 12(10), pp. 3935–3944.','https://doi.org/10.51244/IJRSI.2025.1210000339','Journal article'],
[2025,1,'Under Pressure: The Rising Stress Levels Among College Students','With Ali Ateeq and Shaik Balkhis Banu. <i>Tech Fusion in Business and Society</i>, Springer Nature, pp. 985–996.','https://doi.org/10.1007/978-3-031-84636-6_86','Book chapter'],
[2024,0,'Awareness with Accuracy: A Study Representing the Acceptance of Autistic People in the Society','With Sri Krishna Banerjee, Abdul Mohammed Ali Jinnah, Shaik Balkhis Banu and P. Ranju. ICCSP 2024, IEEE Xplore, pp. 464–468.','https://doi.org/10.1109/ICCSP60870.2024.10543574','Conference paper'],
[2024,0,'A Comparative Study Revealing the Behavioural Difference Between Autistic and Healthy Adults','With Sri Krishna Banerjee, Abdul Mohammed Ali Jinnah, Shaik Balkhis Banu and G. S. P. Ghantasala. ICCSP 2024, IEEE Xplore, pp. 459–463.','https://doi.org/10.1109/ICCSP60870.2024.10544183','Conference paper'],
[2024,1,'Investigating Problems Associated with English Literature Teaching and Learning','With N. Saravanan, S. Barathi, A. K. Begum, R. Padikkapparambil and others. Journal of Higher Education Theory and Practice 24(1).','https://johetap.com','Journal article'],
[2023,0,'Eugenics & Dysfunctional Family: A Study of Societal Perfection and Its Implication on Family','With Sri Krishna Banerjee and Abdul Mohammed Ali Jinnah. The Seybold Report 18(12), pp. 1653–1665.','https://doi.org/10.5281/zenodo.10457787','Journal article'],
[2023,0,'Accentuating Emotions in Readers through Visual Storytelling Techniques in The Curious Incident of the Dog in the Night-Time','With R. Padikkapparambil. '+J+' 3(2), pp. 8–14.',I,'Journal article'],
[2023,2,'Exploring the Impact of National Borders and Identity Trauma in Amitav Ghosh’s The Shadow Lines','With R. Padikkapparambil. '+J+' 3(2), pp. 49–54.',I+'/index.php/ijmr/article/view/135/67','Journal article'],
[2022,2,'Representation of Feminism in African American and Dalit Literature','Smart Moves Journal IJELLH 10(2), pp. 52–63.','https://doi.org/10.24113/ijellh.v10i2.11258','Journal article'],
[2022,3,'Analysis of Human and Wild Idealizations through the Novels Call of the Wild and Catch-22',J+' 2(1).',I+'/index.php/ijmr/issue/view/4','Journal article'],
[2020,2,'Re-Reading the Night of the Scorpion to Identify the Male Interpretation of a Female Character in a Male-Dominated Society','With G. A. Mathew. '+J+' 1(1).',I+'/index.php/ijmr/article/view/17/1','Journal article'],
[2020,2,'Representation of Racist Elements in Children’s Literature, with a Brief Overview of Dragonwings by Laurence Yep','With G. A. Mathew. '+J+' 1(1).',I,'Journal article'],
[2020,2,'A Transformation in the Feministic Poetry of the Past and the Present: Anna Laetitia Barbauld and Warsan Shire','Research Journal of English 5(3), pp. 327–333. SJIF 4.845.','https://www.rjoe.org.in/Files/v5i3/46.RJOE-OMAN_327-333.pdf','Journal article'],
[2020,2,'Differences in Addressing Gender Discrimination in the Writings of Maya Angelou and Sylvia Plath: Still I Rise and Lady Lazarus','With Geethu Anne Mathew. Research Journal of English Language and Literature 8(3), pp. 244–247.','https://doi.org/10.33329/rjelal.8.3.244','Journal article']];
// Drawn cover, used until the published one is supplied
const V=(g,k,art,l,by)=>`<svg viewBox="0 0 300 477" role="img" aria-label="Illustration for ${l.join(' ')}"><rect width="300" height="477" fill="${g}"/>${art}<g fill="${k}" font-family="Cormorant Garamond,Georgia,serif" font-weight="600" letter-spacing="-1">${l.map((t,i)=>`<text x="22" y="${54+i*38}" font-size="43">${t}</text>`).join('')}<text x="22" y="450" font-size="19" letter-spacing="0">${by}</text></g></svg>`;
// Book: title, details, description, cover, links
export const B=[
['Behind Closed Doors','Author, 2021. Ukiyoto Publishing, 172 pages. ISBN 978-93-5597-986-5','A collection of eight short stories portraying the resilience of women in difficult circumstances, based on real experiences.',
 '<img src="./cover-doors.jpg" width="744" height="1184" loading="lazy" alt="Cover of Behind Closed Doors">',
 [['Amazon','https://www.amazon.in/Behind-Closed-Doors-Divya-Hariharan/dp/935597986X'],['Goodreads','https://www.goodreads.com/book/show/134661345-behind-closed-doors'],['Google Books','https://books.google.com/books?id=9glHEAAAQBAJ']]],
['Livin’ the Dream','Author, published as Divya Kasi, 2018. Paperback, 50 pages. ISBN 978-93-87193-06-2','A collection of twenty-seven poems reflecting on a woman’s experience from girlhood to maturity. Recipient of the CLR Award for Best Romance Writer.',
 '<img src="./cover-dream.jpg" width="744" height="1184" loading="lazy" alt="Cover of Livin’ the Dream">',
 [['Amazon','https://www.amazon.in/Livin-Dream-Divya-Kasi/dp/9387193063'],['Goodreads','https://www.goodreads.com/book/show/68389290-livin-the-dream']]],
['Elemental Magic','Editor, 2021. Ukiyoto Publishing, 112 pages. ISBN 978-93-5697-001-4','An edited anthology of thirteen works on nature by nine writers, opening with her own piece, “The Glories”. Illustrated by Bibin Antony.',
 '<img src="./cover-elemental.jpg" width="744" height="1184" loading="lazy" alt="Cover of Elemental Magic">',
 [['Amazon','https://www.amazon.in/Elemental-Magic-Divya-Hariharan/dp/9356970017'],['Goodreads','https://www.goodreads.com/book/show/143129335-elemental-magic'],['Google Books','https://books.google.com/books?id=cu9EEAAAQBAJ']]],
['Petrichor','Contributor, 2021. Edited by Manali Desai. Ukiyoto Publishing, 112 pages. ISBN 978-93-5697-056-4','An anthology on the theme of rain and the monsoon, including her contribution, “Rain Connecting Souls Miles Apart”.',
 '<img src="./cover-petrichor.jpg" width="744" height="1184" loading="lazy" alt="Cover of Petrichor">',
 [['Amazon','https://www.amazon.in/Petrichor-Manali-Desai/dp/9356970564'],['Goodreads','https://www.goodreads.com/book/show/58836250-petrichor']]],
['My Feelings on the Paper','Contributor, 2022. Ukiyoto Publishing, 75 pages. ISBN 978-93-5597-211-8','An anthology by twelve writers, the first book of the series My Heart Goes On, including her contribution, “Una Lettera Al Mio Amore”.',
 '<img src="./cover-feelings.jpg" width="744" height="1184" loading="lazy" alt="Cover of My Feelings on the Paper">',
 [['Amazon','https://www.amazon.com/dp/9355972113'],['Goodreads','https://www.goodreads.com/book/show/92050924-my-feelings-on-the-paper']]],
['Eternal Melodies','Co-author, 2021. ESN Publications. ISBN 978-93-90781-84-3','An anthology of 1,111 poems by 1,111 poets, recognised with a World Book of Records London certificate of publication.',
 V('#f2a51f','#13242a','<g fill="none" stroke="#13242a" stroke-width="2.5">'+[0,1,2,3,4].map(i=>`<path d="M0 ${230+i*22}q75-50 150 0t150 0"/>`).join('')+'</g><g fill="#0e3b47">'+[[60,216],[118,248],[176,290],[232,300]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="14" ry="10" transform="rotate(-20 ${x} ${y})"/><rect x="${x+9}" y="${y-62}" width="4.5" height="60"/>`).join('')+'</g>',['Eternal','Melodies'],'1,111 poets'),[]]];
// Talk: date, title, event, role
export const TALKS=[
['Dec 2025','Inclusive Education and Digital Equity for Sustainable Education Growth','3rd International Conference on Advancing Sustainable Futures, Abu Dhabi University'],
['May 2025','Exploring Mental Health Disparities: School Attending Children Versus Non-School Attending Children','3rd RUW International Conference on Women and Society, Royal University for Women'],
['Oct 2024','Under Pressure: The Rising Stress Levels Among College Students','5th International Conference on Business, Digital Transformation, Innovation and Sustainability, Manama, Bahrain'],
['Apr 2024','Awareness with Accuracy: A Study Representing the Acceptance of Autistic People in the Society','10th International Conference on Communication and Signal Processing, Melmaruvathur, India'],
['Apr 2024','A Comparative Study Revealing the Behavioural Difference Between Autistic and Healthy Adults','10th International Conference on Communication and Signal Processing, Melmaruvathur, India'],
['Feb 2024','Creating Sustainable Packaging Solutions in Oman through Date Palm Leaves in Circular Economy Initiatives','Oman Conference for Environmental Sustainability, Environment Authority'],
['Feb 2024','Abuse Masquerading as Love: Portrayals of Abuse in Indian Cinema','Media Metamorphosis 2024, Shri Shankarlal Sundarbai Shasun Jain College for Women, India'],
['Feb 2024','Constructing Poetic Expression through Digital Alchemy','Media Metamorphosis 2024, Shri Shankarlal Sundarbai Shasun Jain College for Women, India'],
['May 2023','Approaches to Integrate Autistic Children in Oman Society by Connecting Communities','6th Sohar University Research Conference, Oman'],
['Nov 2022','Trans-shaping Texts: Writing for Children','International Conference on Trans-Ending Polarities, Vellalar College for Women, Erode','Resource person'],
['Mar 2022','The Secret Language of Women','International Conference on Creative Writing, Vellalar College for Women, Erode','Resource person'],
['Mar 2022','Incorporating Task-Based Activities in an ELT Classroom','Professional development workshop, Bayan College, Muscat','Resource person'],
['May 2019','Career Trends and Skills: 21st Century','Webinar, Bayan College, Muscat','Webinar']
]
