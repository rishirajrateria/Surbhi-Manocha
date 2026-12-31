import { DISTRICTS, TOWN_LIST } from "./places/parse";

/*
 * Only what the practice's own certificates and photographs show is stated as fact here: an internship in
 * mental health, under Surbhi's guidance, at the Meerut clinic, with a certificate that records dates and hours.
 * Fees, stipend and length are left to the first conversation.
 */
export const TITLE = "Psychology Internship in Meerut";
export const DESCRIPTION = "Psychology internship in Meerut with Surbhi Manocha. See how a counselling practice works, learn under guidance and earn a certificate. Apply online.";
export const LEDE = "Books explain therapy. A clinic shows you what it is like to do it. Spend part of your course inside a working counselling practice, under the guidance of Surbhi Manocha, and leave with a certificate and a clearer idea of the psychologist you want to be.";

/** What the practice does, which is what an intern is close to. */
export const LEARN = [
  { t: "Listening well", d: "How a first conversation begins, what a good question sounds like, and when to stay quiet." },
  { t: "Children and play", d: "How games, art and puzzles in the children's room help a child say what words cannot." },
  { t: "Tests and assessment", d: "What IQ, personality and career assessments are for, and what a score can and cannot tell you." },
  { t: "Couples and families", d: "Why one problem looks different to each person in the room, and how a counsellor stays fair." },
  { t: "Ethics and privacy", d: "Consent, confidentiality and limits. These come first, before any technique." },
  { t: "Your own path", d: "What to study next, which qualifications the law asks for, and whether this work suits you." },
];
export const STEPS = [
  "Apply online. Tell us your course, your college and when you are free.",
  "Pick a time for a short interview with the clinic, by phone or in person.",
  "Agree on your dates, hours and any fee before you decide.",
  "Learn at the Meerut clinic, under Surbhi's guidance.",
  "Receive a certificate of internship that records your dates.",
];
export const FAQS = [
  { q: "Who can apply for the psychology internship?", a: "Students and recent graduates of psychology, counselling and related subjects such as social work or education. If you are not sure your course fits, apply and say so. We will tell you honestly." },
  { q: "How long is the internship?", a: "It depends on your college's requirement and the dates you have free. Choose a length in the form, and the final dates and hours are agreed with you in the interview." },
  { q: "Will I get a certificate?", a: "Yes, when you complete the internship. The certificate of internship is signed by Surbhi Manocha and records the period you worked." },
  { q: "Will I sit in on counselling sessions?", a: "A client's privacy comes first. Whether you can observe depends on the client's consent and your level of training. Much of the learning happens through discussion, practice and guided tasks." },
  { q: "Is there a fee or a stipend?", a: "Please ask in the interview. You will know the terms before you say yes to anything." },
  { q: "Does an internship make me a licensed psychologist?", a: "No. An internship gives you experience. In India, practising as a clinical or rehabilitation psychologist needs a recognised qualification and registration with the Rehabilitation Council of India." },
];

export const STATE = {
  title: "Psychology Internship in Uttar Pradesh",
  description: "For psychology students across Uttar Pradesh: an internship at a counselling clinic in Meerut. Interview by phone, find your district and apply online.",
  lede: "Good practical training in psychology is hard to find in many districts of Uttar Pradesh. Students from any of them can apply to intern at Surbhi Manocha's clinic in Meerut, and the interview can be by phone.",
  body: [
    "The internship itself takes place in Meerut, because this work is learned in a room with people. If you live within the Meerut region you can usually travel in for the day. From further away, a semester break or the summer is the practical time, and you will need somewhere to stay.",
    "Apply early if your university fixes the internship period, as many do. Bring your college's internship letter or format to the interview if you have one, so that the dates and hours on your certificate match what your department expects.",
  ],
  faqs: [
    { q: "I live far from Meerut. Can I still apply?", a: "Yes. The interview can be by phone, so you need not travel until your dates are agreed. Ask then which weeks suit the clinic, and arrange your stay before you book tickets." },
    { q: "Does the internship count for my university credits?", a: "Your department decides that. Ask them what they need, for example a set number of hours or a report, and tell us in the interview so we can say whether it is possible." },
  ],
};

/** slug: text for that place. Every line is written for the place, and none is repeated. */
const RAW = `
ghaziabad: Psychology students in Ghaziabad can take up an internship in Meerut without moving house. The expressway and the rapid rail both lead here, so a day at the clinic can still end at your own dinner table. Tell us your college timetable and we will look at days that fit around it.
noida: Many Noida students look only towards Delhi for a psychology internship. A counselling practice in Meerut offers something calmer: one guide, a small clinic and time to ask the question you were too shy to ask in class. Plan for the travel, or stay in Meerut for those weeks.
hapur: From Hapur, a psychology internship in Meerut can be a daily trip rather than a move. If you already take this road for college, the clinic adds real experience without adding a new route. Send your class days with the application so we can plan around them.
baghpat: Practical mental health training is hard to find in Baghpat, even when the theory marks are good. The clinic in Meerut is a realistic journey from Baraut or Khekra. Begin with an interview by phone, and travel only after your dates are settled.
bulandshahr: If your psychology course in Bulandshahr asks for an internship, begin looking a semester early. Meerut is near enough for some students to travel in and for others to stay with relatives through the week. We can talk about either plan before you commit.
muzaffarnagar: Muzaffarnagar students know the highway to Meerut well, usually because of coaching. The same road leads to an internship in counselling and mental health, where nobody is ranked on a list. Curiosity, punctuality and respect for privacy matter more here than your percentage.
shamli: You may be the only person in your Shamli college who chose psychology, and that can feel lonely. An internship in Meerut puts you beside people who talk about the subject every day. Apply with whatever you have done so far. Nobody expects you to arrive as an expert.
saharanpur: Saharanpur students often weigh Dehradun, Chandigarh and Meerut against one another. For a psychology internship, Meerut means a working counselling clinic with children, couples and adults, and a direct rail line home at the weekend. An interview by phone will tell you if it fits.
bijnor: Medicine takes most of the attention in Bijnor, yet the district needs people trained to listen as much as people trained to prescribe. If that describes you, spend a few weeks learning at a counselling clinic in Meerut. A semester break is the easiest time to come across the Ganga.
moradabad: Moradabad now has several universities, and more psychology students than places to practise. An internship at a Meerut counselling clinic gives your classroom learning a real setting. Ask your department for its internship format first, then bring it to the interview.
amroha: A morning's travel separates Amroha from an internship in counselling. Students here who enjoy helping friends through a bad week often wonder if it could be a profession. A short time in the Meerut clinic is an honest way to find out.
rampur: For Rampur students, a psychology internship usually means looking beyond the district. Meerut lets you stay in western Uttar Pradesh and learn in a clinic where Hindi is spoken as easily as English. Choose the weeks after your exams, and apply before them.
sambhal: Commuting from Chandausi or Bahjoi to college teaches patience, which happens to be a counsellor's first skill. If you are studying psychology in Sambhal district, use one long break for an internship in Meerut and go back with experience your syllabus cannot supply.
bareilly: Bareilly's hospitals show psychology students the medical side of the mind. A counselling practice shows the other side: long conversations, slow change and very few prescriptions. An internship in Meerut lets you compare both before choosing your master's.
budaun: In Budaun, telling your family you want to study the mind may still raise eyebrows. A certificate from a working clinic and a clear account of what you learned can help that conversation. Plan a fixed block of weeks in Meerut, since the distance rules out daily travel.
pilibhit: Pilibhit is quiet, green and a long way from most psychology training. If you are in a degree course, one well-planned month in Meerut can teach you what counselling is in practice. Speak to us by phone first, with a parent on the line if they have questions.
shahjahanpur: Psychology students in Shahjahanpur usually look to Lucknow first. Meerut lies the other way on the railway map, and offers an internship inside a private counselling clinic instead of a crowded ward. Compare the two honestly, and choose the one that answers your questions.
agra: Agra has a respected university tradition and plenty of psychology students looking for the same few openings. If you can spend some weeks in Meerut, a counselling internship here offers close guidance in a small practice. Mention your thesis or project topic if you have one.
firozabad: Your interest in psychology may have started in a Firozabad classroom or at a furnace, watching how tired people speak to each other. Both are good reasons to apply. An internship in Meerut helps you turn that watching into listening, with someone to guide you.
mainpuri: Discipline is not in short supply in Mainpuri, where young people run before dawn for recruitment trials. Bring the same discipline to a counselling internship in Meerut and you will do well. Tell us which weeks are free after your university papers.
mathura: Universities on the Delhi highway have given Mathura its own crowd of psychology students. When the internship semester comes, consider a counselling clinic in Meerut, where you will meet a full range of ages and concerns. Vrindavan or Kosi Kalan, the interview by phone is the same.
aligarh: Psychology is taught seriously in Aligarh, and theory is rarely the problem. What students miss is time inside a practice. An internship in Meerut offers exactly that, close enough to go home on a free day and far enough to think for yourself.
etah: Good marks in psychology from an Etah college deserve something real to stand beside them. A few weeks at a counselling clinic in Meerut will give you examples to use in every interview that follows, and an honest sense of the work.
hathras: Hathras students often take a bus to Aligarh or Agra for college already. A counselling internship in Meerut is one step further, best done in a single block during the holidays. Ask us which weeks are free and then ask your department for its letter.
kasganj: With few colleges nearby, psychology students from Kasganj are used to travelling for what they want. Add Meerut to that list for one season. You will learn how a counselling practice is run, from the first phone call to the last session.
auraiya: If you grew up in one of Auraiya's plant townships, you have seen how moving house every few years affects a family. That is useful knowledge for a future counsellor. An internship in Meerut will show you how such experiences are talked about in a clinic.
etawah: Saifai has made health care a familiar career in Etawah, though psychology is still explained at every family function. Interning at a counselling clinic in Meerut helps you explain it better. Summer and winter breaks work best at this distance.
farrukhabad: Being the first in a Farrukhabad family to finish college is an achievement, and choosing psychology is a brave second one. If your course needs an internship, talk to us by phone. We will go through the dates, the hours and what to expect in Meerut.
kannauj: Kannauj's perfumers train for years to notice what others miss. Counselling asks for the same attention, given to people. Students of psychology from the district can apply for an internship in Meerut and start learning that patience under guidance.
kanpur-dehat: A psychology student in Kanpur Dehat already spends hours on trains and cycles just to attend class. We do not want to waste that effort. The interview for the Meerut internship is by phone, and you travel only once your place and your weeks are confirmed.
kanpur: Kanpur is full of students under pressure, and some of them become psychologists because of it. If Kakadeo taught you what exam stress looks like from the inside, an internship at a Meerut counselling clinic can teach you how to help with it.
jhansi: Students at Jhansi's university and colleges who want to practise, and not only to teach, need time with a practitioner. Meerut is a long rail journey, so plan for one continuous internship and bring your department's log sheet if it uses one.
jalaun: In Orai, psychology students may not have a private counselling clinic to walk into and ask questions. You can ask them here. Apply from Jalaun, speak to us by phone, and use your longest break for an internship in Meerut.
lalitpur: Lalitpur sits at the far southern tip of the state, about as far from Meerut as a student can be. That should not close the door on a psychology internship. It does mean choosing dates early, booking trains and arranging a safe place to stay.
banda: More young people in Banda are now choosing subjects their parents never had the option to study. Psychology is one of them. If you are ready to see it practised, apply for the counselling internship in Meerut and tell us what first drew you to it.
chitrakoot: Chitrakoot's university for persons with disabilities has put inclusion at the heart of learning here. Psychology and special education students who want to understand counselling as well can apply to intern in Meerut. Tell us about any access needs so that we can answer honestly.
hamirpur: Students in Rath and Hamirpur mostly hear about government recruitment, and little about careers in mental health. An internship in Meerut is a low-risk way to test the idea. Give it a few weeks of real attention before you decide on a master's degree.
mahoba: Finishing a psychology degree from Mahoba usually means living away in Jhansi or Kanpur. If you are used to a hostel, a few weeks in Meerut for a counselling internship will not feel strange. Send your college name and semester with the form.
hardoi: Hardoi's daily passengers know how to make use of a long journey. This one is longer, so treat a psychology internship in Meerut as a stay of some weeks. It is a chance to give the subject your full day instead of the tired end of it.
lakhimpur-kheri: Tharu, Sikh and Awadhi families live side by side in Lakhimpur Kheri, so a psychology student here grows up hearing that people see the same event differently. A counselling internship in Meerut builds on that. Apply well ahead, because the journey needs planning.
lucknow: Lucknow has hospitals, universities and a good number of psychology departments, and also long queues for every internship. If you would rather learn in a small private practice for a few weeks, apply to the clinic in Meerut. Bring your questions about counselling as a career.
raebareli: With national institutes on the doorstep, Raebareli students see what specialised training can do. Psychology deserves the same seriousness. An internship at a Meerut counselling clinic is a first professional step, with a certificate recording the period you completed.
sitapur: Daily travel to Lucknow for college leaves Sitapur's psychology students little time for anything else. An internship in Meerut works better as one clear block in the holidays. We will agree the hours beforehand, so you can plan your money and your trains.
unnao: Unnao looks to Lucknow and Kanpur for nearly everything, including psychology placements. When both are full, or when you want a counselling clinic and not a hospital, look at Meerut. The phone interview takes a few minutes and commits you to nothing.
ambedkar-nagar: Akbarpur and Tanda have new colleges but few places where a psychology student can watch the subject at work. Interning in Meerut fills that gap. You will need to stay for the period, so talk it over at home and call us with every question.
amethi: Technical training is easy to find in Amethi, and practical training in psychology is not. If you are studying the subject at a nearby university, consider a counselling internship in Meerut during your semester gap, when a longer stay is possible.
ayodhya: Ayodhya is changing faster than its people can absorb, and it will need counsellors who understand that. Psychology students from Faizabad and nearby towns can begin with an internship in Meerut, learning how a practice earns trust one conversation at a time.
barabanki: Barabanki's universities bring in students from many states, and psychology classes there are often lively. The next step is seeing real practice. A counselling internship in Meerut suits those who can give a few uninterrupted weeks between semesters.
sultanpur: Many students in Sultanpur plan to teach, and psychology serves a teacher well. An internship at a counselling clinic in Meerut lets you see children, parents and exam worries from the other side of the desk, whichever career you finally choose.
bahraich: Teachers in Bahraich work hard to keep girls in school. If you are one of those girls and now study psychology, we would be glad to read your application. The interview for the Meerut internship is by phone, and your family is welcome to join the call.
balrampur: From Balrampur, Meerut is most of the state away. A psychology student who still wants to come probably means it, and that counts. Tell us your exam dates, and we will discuss a single block of weeks for the internship.
gonda: Mankapur's township once taught Gonda that good training changes a place. Trained counsellors could do the same. If you are studying psychology, apply for the internship in Meerut and find out what the daily work involves before you invest in further study.
shravasti: Few students from Shravasti reach a psychology degree, and fewer are told what to do with it. Call us even if you only want to ask. If an internship in Meerut makes sense for you, we will explain the dates and terms in plain Hindi.
basti: Graduates in Basti often wait years on teaching-post exams. Psychology offers other routes too, in schools, clinics and organisations. A counselling internship in Meerut will show you one of them up close, and the interview costs you only a phone call.
sant-kabir-nagar: Maghar is where Kabir chose to spend his last days, and his couplets still say more about the mind than some textbooks. Psychology students from Sant Kabir Nagar can bring that ear for plain words to an internship at our counselling clinic in Meerut.
siddharthnagar: A university at Kapilvastu has brought degrees nearer to homes in Siddharthnagar. Practical psychology training is still far away. Our internship is in Meerut, so ask about dates early, settle where you will stay, and travel once everything is confirmed.
deoria: Government exams fill every conversation in Deoria, so a student who picks psychology has already gone against the current. An internship in Meerut gives you solid ground: time in a clinic, guidance, and a certificate for the period you complete.
gorakhpur: Gorakhpur's university and hospitals give psychology students a strong start in the east of the state. For a view of private counselling practice, spend a break interning in Meerut. It is a long rail journey, so the phone interview comes first and the ticket second.
kushinagar: People come to Kushinagar from across the world to sit quietly. Psychology asks what happens in that quiet. If you study the subject here, a counselling internship in Meerut will show you how silence is used with a person who is hurting.
maharajganj: Maharajganj students who finish school usually leave for Gorakhpur, and psychology students may need to go further still for practice. An internship at the Meerut clinic is one option. Share your semester plan and we will tell you frankly whether the timing works.
azamgarh: Families in Azamgarh with someone abroad know about worry carried over a phone line. If that made you curious about psychology, bring it with you. Our counselling internship is in Meerut, and works best as one planned stay between semesters.
ballia: Ballia is proud of plain speaking, and a counsellor needs it. Psychology students from the district can apply for an internship in Meerut, at the opposite end of the state. We will use the phone interview to check that the journey is worth it for you.
mau: In Mau, more young people are now finishing college instead of leaving for the loom. Those who choose psychology need somewhere to practise. Ask about interning at our Meerut clinic, and mention your medium of study. Hindi is perfectly fine.
varanasi: Varanasi has one of the country's great universities and a deep bench of psychology students. If your department encourages an outside placement, a counselling practice in Meerut offers a very different room to learn in. Bring your internship format and your research interests.
chandauli: Chandauli students cross the river to Varanasi for their psychology lectures. For practice, they may need a longer trip. An internship in Meerut means a night on the train from Mughalsarai, and it puts you inside a counselling clinic for the length of your stay.
ghazipur: Service runs deep in Ghazipur, usually in uniform. Helping people through grief, fear and family trouble is service as well. Psychology students who feel that way can apply for the counselling internship in Meerut and learn what it asks of a person.
jaunpur: A Jaunpur graduate is expected to clear a big exam, and the legend of Madhopatti does not help. Psychology is a slower and different road. Test it with an internship at a Meerut counselling clinic before anyone tells you it leads nowhere.
bhadohi: A carpet takes months, and so does a person's recovery. Students of psychology from Bhadohi may understand that better than most. Our internship in Meerut shows the slow, careful side of counselling that short courses and videos leave out.
mirzapur: Students at Mirzapur's Barkachha campus or in the town's colleges have few counselling clinics nearby to learn from. If psychology is your subject, plan an internship in Meerut for your next long break and talk to us by phone before booking tickets.
sonbhadra: Whether you come from a company township or a forest village in Sonbhadra, a psychology course will have raised questions about what a good childhood needs. Bring them to an internship in Meerut, where children and their parents are a large part of the work.
fatehpur: Fatehpur sits between two student cities, and its psychology students usually try both for placements. If you want time in a private counselling practice, consider Meerut as well. The internship dates are agreed with you first, then you plan the travel.
kaushambi: Many Kaushambi students travel to Prayagraj to study, and psychology is often picked there almost by accident. If the subject has since won you over, an internship at a Meerut counselling clinic is a good way to take it seriously.
pratapgarh: Some leave Pratapgarh for Mumbai and work, others for Prayagraj and a degree. If your bag is packed for psychology, add a counselling internship in Meerut to the plan. A certificate and firsthand knowledge travel well.
prayagraj: Life in Prayagraj runs on test series, so a psychology student there sees stress on every staircase. An internship in Meerut lets you step out of that world for a few weeks and learn how a counsellor helps the people who live in it.
gautam-buddha-nagar: Colleges across Gautam Buddha Nagar, from Dadri to the expressway, now send students out for internships each semester. For psychology, a counselling clinic in Meerut is an option within the same region. Ask your placement cell what paperwork it needs from us.
greater-noida: Knowledge Park has thousands of students and very few counselling clinics where one can learn. A psychology internship in Meerut gives Greater Noida students a proper setting and a named guide. You could travel on fixed days or take a room for the month.
indirapuram: Home for the holidays in Indirapuram, with an internship still to finish? The expressway to Meerut starts practically outside your gate. Psychology students can come in for the day, spend it at the counselling clinic and be back before the evening traffic.
modinagar: Modinagar is one of the easiest places from which to intern at our Meerut clinic. The rapid rail and the main road both bring you in. If you are a psychology student here, you can keep living at home for the whole internship.
loni: Loni's students usually travel into Delhi for college, and Delhi's internships fill up fast. Psychology students can look the other way. The clinic in Meerut is in reach for a planned block of days, and the interview can be done from home.
meerut-cantt: If you live in Meerut Cantt, this psychology internship is practically in the neighbourhood. The clinic at Begambagh is a short ride from Sadar or Lalkurti, so you can come in between classes. Children of service families who move often are welcome to ask about shorter dates.
modipuram: Modipuram has universities on both sides of the highway, and psychology students there are among the nearest to our clinic. A local bus or a shared auto brings you into the city. That makes it possible to intern during term and not only in the holidays.
mawana: From Mawana you can reach the Meerut clinic in the morning and be home by evening, which suits families who prefer that. If you study psychology, ask about an internship on the days your college does not hold classes.
sardhana: Sardhana's schools have sent generations of students on to college in Meerut. If you are now reading psychology, the counselling clinic is on a route you already know. Come and meet us in person for the interview if you prefer that to a phone call.
hastinapur: The Mahabharata makes Hastinapur the oldest family counselling case in India. Psychology students from the town can study some newer ones, in theory and with names withheld, during an internship at our Meerut clinic. It is a manageable trip by road.
khurja: Potters in Khurja know a piece cannot be hurried through the kiln. Learning to counsel is similar. Psychology students from here can plan an internship in Meerut for a few steady weeks, and use the phone interview to ask anything first.
khatauli: Khatauli is on the railway line and the highway to Meerut, so a psychology internship need not disturb life at home. Tell us which train or bus you would use. We will try to match your hours at the clinic to it.
pilkhuwa: A Pilkhuwa student who enjoys psychology has probably been told to be practical about careers. An internship is practical. The Meerut clinic is a short trip away, and you will see whether counselling is a job you could do every day.
garhmukteshwar: At Garhmukteshwar, families come to the ghats to let go of someone they loved. Growing up near so much grief can lead a person to psychology. If it led you there, an internship in Meerut will help you understand how people heal.
baraut: Baraut's colleges have a proud record, and psychology students there now want more than notes and guess papers. A counselling internship in Meerut offers it, across the Hindon and within reach of a day's travel. Fix your interview time online.
deoband: Study is a way of life in Deoband, and careful listening is part of it. Psychology students from the town, women and men, can apply for the internship in Meerut. Ask about timings that let you travel safely by daylight.
kairana: Kairana gave its name to a school of music built on patience and pure notes. A counselling internship asks for a similar ear. If you study psychology in or around Kairana, apply online and talk to us before you make the journey to Meerut.
najibabad: Najibabad stands where the plains meet the hills, and students leave from its station in every direction. If yours is psychology, let one journey be to Meerut. An internship here can be planned around a semester break and confirmed by phone.
dhampur: Dhampur's students are used to seeing friends leave for medical coaching. Psychology is another way into caring for people, with its own training. Start by interning at the Meerut clinic for a few weeks, and ask Surbhi what she would study first today.
gajraula: Factory shifts set the clock in Gajraula, and psychology students from the town may have seen what night work does to a family. The road to Meerut runs through Garhmukteshwar. Ask about an internship in days or in weeks, whichever your college accepts.
chandausi: Chandausi has educated the area for generations, yet psychology students still have to look outside for clinical exposure. A counselling internship in Meerut is one possibility. Send us your syllabus requirement, and we will tell you whether we can meet it.
vrindavan: In Vrindavan you meet people who came to leave a sorrow behind. A psychology student living there learns early that faith and therapy can sit side by side. Our internship in Meerut explores the second with full respect for the first.
tundla: Every train seems to stop at Tundla, which is handy for a student planning an internship. Psychology students from the junction town can reach Meerut with a change or two. Choose your weeks, have the phone interview, then book the ticket.
mughalsarai: Railway colonies teach you to make friends quickly and say goodbye often. If that turned you towards psychology in Mughalsarai, you already understand something about attachment. Learn the rest during an internship at our counselling clinic in Meerut.
renukoot: Renukoot is closer to three other states than it is to Meerut, so think carefully before applying. If your psychology department allows a full month away, the internship is possible. Speak with us about dates, lodging and costs before you decide.
`;

export const PLACE_TEXT: Record<string, string> = Object.fromEntries(
  RAW.trim().split("\n").map((l) => {
    const i = l.indexOf(": ");
    return [l.slice(0, i), l.slice(i + 2).trim()];
  }),
);
for (const p of [...DISTRICTS, ...TOWN_LIST]) if (!PLACE_TEXT[p.slug]) throw new Error(`No internship text for ${p.slug}`);

export const COURSES = ["BA or BSc Psychology", "MA or MSc Psychology", "Diploma in counselling or guidance", "Social work", "Education or special education", "Other"];
export const YEARS = ["1st year", "2nd year", "3rd year", "4th year", "Completed"];
export const LENGTHS = ["About 1 month", "About 2 months", "3 months or more", "Not sure yet"];
