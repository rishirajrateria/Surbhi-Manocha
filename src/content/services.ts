export type Service = {
  slug: string;
  name: string;
  tile: string;
  group: "Counselling" | "Specialised support" | "Assessments";
  /** full: works entirely online. partial: testing happens in person in Meerut. */
  remote: "full" | "partial";
  title: string;
  description: string;
  lede: string;
  helps: { t: string; d: string }[];
  process: string[];
  meerut: string;
  faqs: { q: string; a: string }[];
  state: { description: string; lede: string; body: string[]; faqs: { q: string; a: string }[] };
  image: string;
  related: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "individual-counselling",
    name: "Individual Counselling & Therapy",
    tile: "Individual Therapy",
    group: "Counselling",
    remote: "full",
    title: "Individual Counselling & Therapy in Meerut",
    description: "One-to-one therapy and CBT in Meerut for anxiety, depression, OCD, trauma and burnout. Meet psychologist Surbhi Manocha at the clinic or online.",
    lede: "One hour that belongs only to you. Talk through what has been weighing on you with someone trained to listen, and leave with something you can use before the next session.",
    helps: [
      { t: "Anxiety, panic and overthinking", d: "Constant worry, a racing mind at night, physical symptoms that keep coming back with normal test reports." },
      { t: "Low mood and depression", d: "Losing interest, energy or hope, or getting through the day on autopilot." },
      { t: "OCD and phobias", d: "Repeated checking, washing or intrusive thoughts, and fears that shrink your life." },
      { t: "Trauma and abuse recovery", d: "Working through what happened at a pace you control." },
      { t: "Work stress and burnout", d: "Conflict, job change, perfectionism, imposter feelings, no time left for yourself." },
      { t: "Grief and life changes", d: "Loss, relocation, a new marriage, retirement, illness, or a drop in confidence." },
    ],
    process: ["A first conversation about what is happening and what you want to change.", "A plan you agree on together, with a rough idea of how many sessions it may take.", "Regular sessions with small, practical steps in between.", "Reviews along the way, so you stop when you are ready and not before."],
    meerut: "The Western Kutchery Road clinic is within easy reach of Shastri Nagar, Ganga Nagar, Saket, Civil Lines, the Cantonment and Modipuram. Meerut is a city where people know each other, so privacy is a fair concern. Sessions are by appointment, and you can choose online sessions if you would rather not be seen visiting.",
    faqs: [
      { q: "Do you offer CBT in Meerut?", a: "Yes. Cognitive Behavioural Therapy (CBT) looks at how thoughts, feelings and actions feed each other, and gives you exercises to change the pattern. It is often used for anxiety, low mood, OCD and phobias." },
      { q: "How many therapy sessions will I need?", a: "It depends on the concern. Some people feel clearer in a handful of sessions, while long-standing difficulties take longer. You will talk about this after the first session, and it is reviewed as you go." },
      { q: "Is what I say kept confidential?", a: "Yes. What you share stays private. The exception, as with any responsible professional, is a serious risk of harm to you or someone else, or a legal requirement. This is explained at the start." },
      { q: "Will I be given medicines?", a: "No. Psychologists do not prescribe. If medication might help, you will be told so and advised to see a psychiatrist, and therapy can continue alongside." },
    ],
    state: {
      description: "Online individual therapy across Uttar Pradesh with psychologist Surbhi Manocha. Private one-to-one sessions for anxiety, depression, stress and grief, in Hindi or English.",
      lede: "Trained therapists are concentrated in a few large cities of Uttar Pradesh. One-to-one sessions by video mean your pin code no longer decides whether you get help.",
      body: [
        "Most adults who write in from outside Meerut describe the same bind: they have a job, a family and a reputation in a town where news travels. A video session needs only a door that closes, earphones and a steady connection. Some people sit in a parked car. That is fine.",
        "Talking therapy carries over well to video because the work happens in the conversation. You keep the same therapist, the same weekly slot and the same privacy, even if you move from Bareilly to Bengaluru halfway through.",
      ],
      faqs: [
        { q: "Can I do therapy online from a small town in UP?", a: "Yes. If a normal WhatsApp video call works where you are, a session will too. If the connection drops, the session continues by voice call." },
        { q: "Can sessions be in Hindi?", a: "Yes. You can speak in Hindi, English or the mix most of us use every day." },
      ],
    },
    image: "individual",
    related: ["couple-counselling", "chronic-health-counselling", "personality-testing"],
  },
  {
    slug: "couple-counselling",
    name: "Couple Counselling",
    tile: "Couple Counselling",
    group: "Counselling",
    remote: "full",
    title: "Couple & Marriage Counselling in Meerut",
    description: "Marriage and couple counselling in Meerut for conflict, distance, trust and premarital questions. A calm, neutral space with psychologist Surbhi Manocha.",
    lede: "Most couples do not run out of love. They run out of ways to talk without it turning into the same fight. A neutral third person helps you find a new way in.",
    helps: [
      { t: "The same argument on repeat", d: "Finding what the fight is really about, and how to step out of the pattern." },
      { t: "Silence and distance", d: "Living like flatmates, or speaking only about bills and children." },
      { t: "Trust after a breach", d: "Deciding, honestly, whether and how to rebuild." },
      { t: "Families and boundaries", d: "In-laws, shared homes, and whose side anyone is on." },
      { t: "Before the wedding", d: "Premarital sessions on money, work, children, families and expectations." },
      { t: "Parenting disagreements", d: "Two different upbringings, one child." },
    ],
    process: ["A joint first session to hear both sides.", "A short individual conversation with each partner where it helps.", "Joint sessions that practise new ways of speaking and listening.", "A clear review: what has shifted, and what you both want next."],
    meerut: "Many couples in Meerut live with parents or close to them, and never get an uninterrupted hour to talk. Others have one partner commuting to Noida or Delhi on the Rapid Rail or the expressway and coming home with nothing left to give. Sessions can be timed around that, or one of you can join online.",
    faqs: [
      { q: "What if my partner refuses to come?", a: "Come alone to begin with. One person changing how they respond often changes the pattern, and partners sometimes join later once they see it is not about blame." },
      { q: "Will the counsellor decide who is right?", a: "No. The counsellor works for the relationship, not for either person. The aim is for both of you to feel understood and to decide things clearly." },
      { q: "Is couple counselling only for married people?", a: "No. Engaged, dating and separated couples are all welcome." },
    ],
    state: {
      description: "Online couple and marriage counselling across Uttar Pradesh. Join together or from two different cities with psychologist Surbhi Manocha.",
      lede: "One of you in Kanpur, the other posted in Noida. Or both of you in one house with eight other people. Online couple sessions are built for exactly these marriages.",
      body: [
        "Uttar Pradesh has a great many marriages stretched across cities by postings, coaching, construction work and corporate jobs. In a three-way video call, partners in two different places can sit in the same session, which a local clinic cannot offer.",
        "For couples in joint families, the first practical task is often finding fifty private minutes. We help you plan that: a walk, a parked car, a friend's spare room. Protecting that hour each week is usually the first change a couple makes together.",
      ],
      faqs: [
        { q: "Can we join a couple session from two different cities?", a: "Yes. Both of you join the same video call from wherever you are." },
        { q: "Can counselling help if we are already discussing separation?", a: "It can. Sometimes the work is repair, and sometimes it is separating with less damage, especially where children are involved." },
      ],
    },
    image: "couple",
    related: ["family-counselling", "individual-counselling", "pregnancy-postpartum-counselling"],
  },
  {
    slug: "family-counselling",
    name: "Family Counselling",
    tile: "Family Counselling",
    group: "Counselling",
    remote: "full",
    title: "Family Counselling in Meerut",
    description: "Family counselling in Meerut for conflict between generations, separation, grief and parenting strain. Sessions with psychologist Surbhi Manocha.",
    lede: "When one person in a family struggles, everyone rearranges themselves around it. Family sessions look at the whole pattern, so no one has to be the problem.",
    helps: [
      { t: "Parents and grown-up children", d: "Marriage, career and money decisions that turn into standoffs." },
      { t: "Joint family strain", d: "Roles, fairness, privacy and the unspoken rules everyone resents." },
      { t: "Separation and divorce", d: "Helping children feel secure while the adults sort things out." },
      { t: "Bereavement", d: "Grieving the same person in very different ways." },
      { t: "Illness or addiction at home", d: "Supporting one member without losing the others." },
      { t: "Older parents", d: "Retirement, loneliness, dependence, and the guilt of living far away." },
    ],
    process: ["One or two members get in touch and explain what is going on.", "We decide who should be in the room first. It need not be everyone.", "Sessions with ground rules, so quieter members get heard.", "Agreements small enough to actually keep at home."],
    meerut: "Family businesses are part of Meerut life, from sports goods to scissors to jewellery, and a disagreement at the shop tends to come home for dinner. Family counselling here often means separating three conversations that have become one: work, money and hurt.",
    faqs: [
      { q: "Does the whole family have to attend?", a: "No. It often starts with two people. Others can be invited when it would help." },
      { q: "My father thinks counselling is for mad people. What do I do?", a: "This is very common. Ask him to come once to help you, not to be treated. Most reluctant elders relax when they find they are asked for their view and not lectured." },
      { q: "Can children sit in?", a: "Sometimes. It depends on their age and on what will be discussed. This is decided with you beforehand." },
    ],
    state: {
      description: "Online family counselling for households across Uttar Pradesh, including families spread over several cities. With psychologist Surbhi Manocha.",
      lede: "Parents in the village, one child in Lucknow, another in Gurugram. Families now live across a map, and so can family counselling.",
      body: [
        "Distance changes family arguments. They move to phone calls and WhatsApp groups, where tone goes missing and silences last for months. A video session puts everyone on one screen with someone in charge of the turn-taking.",
        "Common requests from across the state include caring for ageing parents fairly between siblings, land and business decisions that have split brothers, and a son's or daughter's choice of partner that the family cannot accept yet.",
      ],
      faqs: [
        { q: "Can family members in different cities join one session?", a: "Yes. Each person can join from their own phone. For more than four people, we usually suggest starting with a smaller group." },
        { q: "What if elders are not comfortable with video calls?", a: "Someone at home can set the call up and then leave the room, or an elder can join by ordinary phone call." },
      ],
    },
    image: "family",
    related: ["couple-counselling", "child-counselling", "adolescent-counselling"],
  },
  {
    slug: "child-counselling",
    name: "Child Counselling",
    tile: "Child Counselling",
    group: "Counselling",
    remote: "full",
    title: "Child Counselling & Child Psychologist in Meerut",
    description: "Child psychologist in Meerut for tantrums, anxiety, school refusal and attention concerns. Play therapy and PCIT with Surbhi Manocha.",
    lede: "Children rarely say \"I am anxious\". They get stomach aches on school mornings, throw things, or go quiet. We work out what the behaviour is saying, using play, art and activity.",
    helps: [
      { t: "Big feelings", d: "Anger, tantrums, sadness, frustration and separation anxiety." },
      { t: "Settling at school", d: "Refusing school, trouble with friends, early study habits." },
      { t: "Learning and attention", d: "Spotting early signs that a child needs an assessment, not a scolding." },
      { t: "Changes at home", d: "A new sibling, separation or divorce, a death, a move." },
      { t: "Confidence and social skills", d: "Speaking up, sharing, empathy, making a friend." },
    ],
    process: ["A detailed conversation with parents about history, routine and what worries you.", "Sessions with your child through play, drawing and activity.", "Clear guidance for you to use at home, because you are there every day.", "With your consent, coordination with the school."],
    meerut: "Surbhi trained in child guidance and counselling at NIPCCD, an institute under the Ministry of Women and Child Development. Often the first nudge is a class teacher's remark at a parent-teacher meeting. If a school has flagged something, bring the notebooks and report card along. They tell us a lot.",
    faqs: [
      { q: "What are play therapy and PCIT?", a: "In play therapy, a child shows through toys, drawing and stories what they cannot yet say. Parent-Child Interaction Therapy (PCIT) works with you and your child together: you are coached, live, in ways to respond that calm behaviour and build closeness." },
      { q: "At what age can a child see a counsellor?", a: "From about three years. With very young children most of the work happens through play and through the parents." },
      { q: "Should I tell my child where we are going?", a: "Yes, simply and honestly. Something like: \"We are meeting someone who helps children with big feelings. You can play and talk there.\" Avoid calling it a doctor's visit or a punishment." },
      { q: "How do I know if it is a phase?", a: "Look at how long it has lasted, how strong it is, and whether it gets in the way at home, school or with friends. If two of those worry you for more than a few weeks, a consultation is sensible." },
    ],
    state: {
      description: "Online child counselling and parent guidance across Uttar Pradesh for tantrums, fears, school refusal and family change. With psychologist Surbhi Manocha.",
      lede: "For younger children, the most effective person in the room is usually you. Online sessions for families across Uttar Pradesh lean on parent guidance, with short, playful sessions for the child.",
      body: [
        "A child under eight will not sit through an hour on a screen, and should not have to. Sessions are split: time with the parents, then twenty or thirty minutes with the child using drawing, stories or toys from your own home.",
        "If we suspect a developmental or learning difficulty, we will say so early. Standardised testing is done in person, so we plan a single, well-prepared visit to Meerut or point you to a nearer option.",
      ],
      faqs: [
        { q: "Does online counselling work for young children?", a: "With parents closely involved, yes. For under-eights we work mainly through you. Children above eight or nine usually manage a direct session well." },
        { q: "What should we keep ready for a child's online session?", a: "Paper, colours, two or three favourite toys, and a phone or laptop propped up so the child's hands are free." },
      ],
    },
    image: "child",
    related: ["neurodevelopmental-assessment", "adolescent-counselling", "iq-testing"],
  },
  {
    slug: "adolescent-counselling",
    name: "Adolescent Counselling",
    tile: "Teen Counselling",
    group: "Counselling",
    remote: "full",
    title: "Adolescent & Teen Counselling in Meerut",
    description: "Teen counselling in Meerut for exam stress, low mood, phone addiction, body image, bullying and arguments at home. With psychologist Surbhi Manocha.",
    lede: "Teenagers talk when they are sure it will not be reported back word for word. We give them that space, and give parents a way to stay close without interrogating.",
    helps: [
      { t: "Exam and career pressure", d: "Boards, entrance tests, parental expectations, procrastination." },
      { t: "Mood and anxiety", d: "Withdrawal, irritability, low mood, unhealthy ways of coping." },
      { t: "Phone and substance use", d: "Gaming, scrolling, nicotine, alcohol and other substances." },
      { t: "Identity and self-esteem", d: "Body image, self-doubt, values, wanting independence." },
      { t: "Friends and relationships", d: "Bullying, break-ups, social media pressure." },
      { t: "Parent and teen conflict", d: "Doors slammed, one-word answers, trust worn thin." },
    ],
    process: ["A joint start, so everyone agrees what stays private and what must be shared for safety.", "One-to-one sessions with the teenager.", "Separate check-ins with parents on how to respond at home.", "Practical routines for sleep, study and screens."],
    meerut: "Between school, coaching on Garh Road or in Shastri Nagar, and self-study till midnight, many Meerut teenagers have no unscheduled hour in the day. We often begin by looking at the timetable itself, before calling anything a disorder.",
    faqs: [
      { q: "Will you tell me what my teenager says?", a: "You will hear about themes and how to help, not a transcript. If there is a risk to safety, you will be told immediately. Your teenager is told this too." },
      { q: "My child says they do not need counselling. Should I force it?", a: "Offer one session with no commitment, and let them choose online or in person. Meanwhile you can come alone. Parent sessions often help even before the teenager agrees." },
      { q: "How do I know if phone use is an addiction?", a: "Hours matter less than what is lost: sleep, friends, meals, marks, honesty. If attempts to cut down lead to rage or lying, it is time to talk to someone." },
    ],
    state: {
      description: "Online counselling for teenagers across Uttar Pradesh: board exam stress, NEET and JEE pressure, mood, phone use and hostel loneliness.",
      lede: "From UP Board students in small towns to hostellers in coaching hubs, teenagers across the state carry adult-sized pressure. They are also the group most at ease with a video call.",
      body: [
        "Students living away from home for coaching face a particular mix: loneliness, comparison and the fear of wasting their parents' money. A weekly session with someone outside the race can keep a bad test from turning into a bad month.",
        "For those under eighteen, a parent gives consent and joins the beginning of the first session. After that, the teenager's time is their own, with clear safety limits everyone knows about.",
      ],
      faqs: [
        { q: "Can my child take sessions from a hostel or PG?", a: "Yes, with earphones and a private corner. Many choose a terrace, a park bench or an empty classroom." },
        { q: "What if a student talks about ending their life?", a: "Treat it as urgent. Stay with them and call Tele MANAS on 14416, which is free and open all day and night, or 112 if there is immediate danger. Counselling is a support, not an emergency service." },
      ],
    },
    image: "teen",
    related: ["career-counselling", "family-counselling", "individual-counselling"],
  },
  {
    slug: "career-counselling",
    name: "Career Assessment & Counselling",
    tile: "Career Guidance",
    group: "Assessments",
    remote: "partial",
    title: "Career Counselling & Assessment in Meerut",
    description: "Career counselling in Meerut for class 9 to 12 stream selection, college planning and young adults. Aptitude, IQ, interest and personality tests with a clear report.",
    lede: "Science because your cousin took it is not a plan. A structured set of tests shows what you are good at, what you enjoy and how you learn, and then we talk about real options.",
    helps: [
      { t: "Class 9 and 10: choosing a stream", d: "Science, commerce or humanities, and which subject combination." },
      { t: "Class 11 and 12: college planning", d: "Courses, entrance exams and a realistic plan B." },
      { t: "Young adults seeking direction", d: "Dropping a course, changing field, or deciding between job and further study." },
      { t: "Parents and children who disagree", d: "Evidence in place of opinion, with everyone at the table." },
    ],
    process: ["A conversation about marks, interests, pressures and hopes.", "A battery of tests: IQ, aptitude, personality, and questionnaires on interest, learning style and self-awareness.", "A feedback session that explains the results in plain language.", "A shortlist of paths with the next steps for each."],
    meerut: "Meerut students are surrounded by coaching centres for a handful of careers, and hear far less about the rest: design, law, allied health, sports science, data, defence, hospitality. The best time for an assessment is class 9 or 10, before subjects are locked, though it is rarely too late.",
    faqs: [
      { q: "Which class is best for career assessment?", a: "Class 9 or 10 is ideal for stream selection. Class 11 and 12 students use it for course and college decisions, and graduates use it to change direction." },
      { q: "Will the test tell me exactly which career to choose?", a: "No honest test can. It narrows the field using your abilities, interests and personality, and the counselling session turns that into a decision." },
      { q: "Should parents attend the feedback session?", a: "Yes, for school students. It helps to hear the same findings together." },
    ],
    state: {
      description: "Career assessment and guidance for students across Uttar Pradesh: stream selection after class 10, college choices after class 12, and career change.",
      lede: "Two questions decide a lot of lives in Uttar Pradesh: which stream after class 10, and what after class 12. Both deserve more than a relative's opinion.",
      body: [
        "Guidance conversations and interest questionnaires work well online. Supervised ability tests such as IQ are more reliable in person, so families outside Meerut usually do the interviews by video and plan one testing visit.",
        "We take local reality seriously. What a family can spend, whether a daughter may move cities, which university is within reach, and whether a government exam is the family's dream or the student's: all of it belongs in the discussion.",
      ],
      faqs: [
        { q: "Can career counselling be done fully online?", a: "The interview, questionnaires and feedback can. If an IQ or supervised aptitude test is needed, we recommend one in-person visit." },
        { q: "Do you guide UP Board students as well as CBSE and ICSE?", a: "Yes. The assessment looks at the student, not the board, and the planning takes your board's subjects and dates into account." },
      ],
    },
    image: "career",
    related: ["iq-testing", "personality-testing", "adolescent-counselling"],
  },
  {
    slug: "iq-testing",
    name: "IQ Testing",
    tile: "IQ Testing",
    group: "Assessments",
    remote: "partial",
    title: "IQ Testing in Meerut",
    description: "Standardised IQ testing in Meerut for children, teenagers and adults. One-to-one cognitive assessment and a clear explanation of the results.",
    lede: "A proper IQ test is not an online quiz. It is a one-to-one, standardised assessment that shows how someone reasons, remembers and solves problems, and what kind of support or challenge would suit them.",
    helps: [
      { t: "A child who works hard but scores low", d: "Separating ability from learning difficulty, attention or anxiety." },
      { t: "A child who seems far ahead", d: "Understanding strengths and planning for them." },
      { t: "School or clinical referral", d: "When a teacher or doctor has asked for a cognitive assessment." },
      { t: "Part of career planning", d: "Used alongside aptitude and interest tests." },
    ],
    process: ["We ask why the test is needed, and tell you if it is not.", "A quiet, unhurried testing session in person.", "Scoring and interpretation against standard norms.", "A feedback meeting where a number becomes an explanation."],
    meerut: "Testing takes place at the Meerut clinic in a quiet room, in the morning where possible, when children are freshest. A good night's sleep and a proper breakfast do more for an accurate result than any preparation. Please do not practise test questions.",
    faqs: [
      { q: "Which IQ tests do you use?", a: "Standardised tools such as MISIC (Malin's Intelligence Scale for Indian Children), WISC-IV (Wechsler Intelligence Scale for Children) and SFBT (Seguin Form Board Test). The choice depends on age, language and the reason for testing." },
      { q: "How should my child prepare for an IQ test?", a: "By sleeping and eating well. Practising spoils the result. Tell your child they will do puzzles and answer questions, and that no one is expected to get everything right." },
      { q: "Can an IQ score change?", a: "Scores can shift, especially in young children, and can be affected by illness, anxiety or language. That is why the report describes strengths and needs, not only a number." },
      { q: "Are free online IQ tests reliable?", a: "No. They are not standardised or supervised, and should never be used for school or medical decisions." },
    ],
    state: {
      description: "Planning IQ testing for your child from anywhere in Uttar Pradesh: what can be done online, what needs a visit to Meerut, and when a test is not needed.",
      lede: "Reliable IQ testing needs a trained person across the table, so this is the one service we will not pretend to deliver by video.",
      body: [
        "What we can do from a distance is make the trip count. A video consultation first establishes the question: is it learning, attention, language or ability? Sometimes the answer is that no IQ test is needed, and you have saved yourself a journey.",
        "If testing is right, we schedule it in a single visit and give feedback by video afterwards, so both parents and even the class teacher can join. If a government certificate is what you need, that is issued through the authorised hospital route in your district, and we will tell you so.",
      ],
      faqs: [
        { q: "Can my child's IQ be tested online?", a: "Not reliably. The test itself is in person. The consultation before and the feedback after can both be online." },
        { q: "Does a private IQ report count as a disability certificate?", a: "No. Disability certificates are issued by notified medical authorities, usually through the district hospital and the government's UDID process. A private report can support your understanding and your application." },
      ],
    },
    image: "iq",
    related: ["neurodevelopmental-assessment", "career-counselling", "personality-testing"],
  },
  {
    slug: "personality-testing",
    name: "Personality Testing",
    tile: "Personality Test",
    group: "Assessments",
    remote: "partial",
    title: "Personality Test in Meerut",
    description: "Personality testing in Meerut using structured and projective tools, including MBTI for ages 14+. Understand how you think, relate and cope.",
    lede: "Why do you go quiet in a fight while your partner gets louder? Why does one kind of work drain you? A personality assessment puts words to patterns you have lived with for years.",
    helps: [
      { t: "Self-awareness", d: "Seeing your default settings clearly, strengths and blind spots both." },
      { t: "Career fit", d: "Matching the way you work to the kind of work you choose." },
      { t: "Relationships", d: "Understanding differences in communication without calling them faults." },
      { t: "Clinical understanding", d: "Projective and structured tools that support therapy." },
    ],
    process: ["A short interview to choose the right tool for your question.", "The assessment itself: a questionnaire, a projective test, or both.", "Interpretation by a psychologist, not a computer printout.", "A conversation about what to do with what you have learned."],
    meerut: "It suits students as part of a career assessment, engaged couples who are curious about each other, and people already in therapy who feel stuck. MBTI is offered from age 14. Clinical tools are chosen only when they answer a real question.",
    faqs: [
      { q: "Is there a good or bad result?", a: "No. Personality tests describe preferences and patterns. There is nothing to pass." },
      { q: "Can a personality test diagnose a mental illness?", a: "Not by itself. Some clinical tools add useful information, but a diagnosis always rests on a full assessment." },
      { q: "What is the minimum age for MBTI?", a: "We offer it from 14 years, when preferences are settled enough to be meaningful." },
    ],
    state: {
      description: "Personality assessment for students, professionals and couples across Uttar Pradesh, with questionnaire tools and feedback available online.",
      lede: "Of all our assessments, this one travels best. Questionnaire-based tools such as MBTI can be completed from home, and the discussion that follows works well on video.",
      body: [
        "The value lies in the conversation after the questionnaire. A type code on its own is trivia. Linked to the job you dread, the friend you keep losing or the interview you froze in, it becomes useful.",
        "Projective tests are different. They need trained observation in the room, so if your situation calls for one we will suggest a visit to Meerut, or manage without it.",
      ],
      faqs: [
        { q: "Can I take a personality test online with you?", a: "Questionnaire-based tools, yes, followed by a video feedback session. Projective tests are done in person." },
        { q: "How is this different from free personality quizzes?", a: "The tool is standardised, and a psychologist interprets it in the light of your life. You also get to ask questions." },
      ],
    },
    image: "personality",
    related: ["career-counselling", "individual-counselling", "iq-testing"],
  },
  {
    slug: "neurodevelopmental-assessment",
    name: "Neurodevelopmental Assessment",
    tile: "Autism, ADHD & Learning",
    group: "Assessments",
    remote: "partial",
    title: "Autism, ADHD & Learning Disability Assessment in Meerut",
    description: "Assessment for autism, ADHD, specific learning disability and intellectual disability in Meerut, for children and adolescents. Clear findings and next steps.",
    lede: "Not lazy, not stubborn, not badly brought up. If your child learns, moves or connects differently, a careful assessment replaces guesswork and blame with a plan.",
    helps: [
      { t: "Autism Spectrum Disorder (ASD)", d: "Differences in communication, play, eye contact, routine or sensory response." },
      { t: "ADHD / ADD", d: "Restlessness, impulsiveness, losing things, drifting off, unfinished work." },
      { t: "Specific Learning Disability (SLD)", d: "Reading, writing or maths far behind what the child can clearly understand." },
      { t: "Intellectual Disability (ID)", d: "Slower development across learning and daily skills." },
    ],
    process: ["A detailed developmental history with parents.", "Observation and standardised tools suited to your child's age.", "Inputs from school: notebooks, reports, a teacher's view.", "A feedback session with findings, strengths and practical next steps for home and school."],
    meerut: "Early childhood is a good time to ask questions, and so is class 3, when reading demands jump, and so is class 9. If your child is not speaking as expected or has lost words they once had, please also see a paediatrician soon. In Meerut we can work alongside your doctor, therapist and school.",
    faqs: [
      { q: "How is ADHD diagnosed in children?", a: "There is no blood test or scan. It takes history from parents, information from school, observation and rating scales, and ruling out other causes such as poor sleep, anxiety or hearing problems." },
      { q: "What are early signs of autism?", a: "Little eye contact, not responding to their name, not pointing to share interest, delayed or unusual speech, repetitive play, and distress at small changes. One sign alone does not mean autism." },
      { q: "What happens after the assessment?", a: "You get a clear explanation and a plan: strategies for home, suggestions for school, and referrals for speech, occupational or special education support where needed." },
    ],
    state: {
      description: "Worried about autism, ADHD or a learning disability? How families across Uttar Pradesh can start online and plan one assessment visit to Meerut.",
      lede: "Waiting is the costliest part. Many parents across Uttar Pradesh hear \"he will grow out of it\" for years before anyone looks properly.",
      body: [
        "Start with a video consultation. Send short phone clips of your child playing, eating and doing homework, along with a few notebook pages. That is often enough to tell you whether an assessment is worth travelling for.",
        "The assessment itself is in person. Afterwards, feedback and parent guidance can continue online, and a written plan goes to the therapist or special educator nearest to you. For certificates and government benefits, the route is your district hospital and the UDID portal, and we will explain what to carry.",
      ],
      faqs: [
        { q: "Can autism or ADHD be assessed over video?", a: "A screening conversation can happen online. A full assessment needs in-person observation and standardised tools." },
        { q: "Where do I get a disability certificate in UP?", a: "Through the government: apply on the UDID (Swavlamban) portal and attend the medical board at the designated hospital, usually in your district." },
      ],
    },
    image: "neuro",
    related: ["child-counselling", "iq-testing", "adolescent-counselling"],
  },
  {
    slug: "chronic-health-counselling",
    name: "Lifestyle & Chronic Health Counselling",
    tile: "PCOS, IBS & Chronic Health",
    group: "Specialised support",
    remote: "full",
    title: "Counselling for PCOS, IBS & Chronic Illness in Meerut",
    description: "Emotional support for PCOD/PCOS, IBS, autoimmune and other long-term conditions in Meerut. Manage stress, mood and lifestyle change with Surbhi Manocha.",
    lede: "A long-term condition does not stop at the body. It changes how you eat, sleep, plan and feel about yourself. Counselling looks after that half, alongside your doctor.",
    helps: [
      { t: "PCOD / PCOS", d: "Stress, anxiety, body image and lifestyle changes that feel impossible to keep up." },
      { t: "IBS (Irritable Bowel Syndrome)", d: "Coping strategies and emotional regulation for a gut that reacts to stress." },
      { t: "Autoimmune conditions", d: "Adjustment, resilience and self-care when energy is unpredictable." },
      { t: "Other lifestyle conditions", d: "Living with diabetes, thyroid problems, hypertension or chronic pain." },
    ],
    process: ["Understanding your condition, treatment and daily routine.", "Mapping how stress, sleep, food and symptoms affect one another.", "Skills for calming the body and handling flare-ups.", "Small habit changes, one at a time, that survive a bad week."],
    meerut: "Many women with PCOS have spent years being told to simply lose weight. We start somewhere kinder: what a normal day looks like, who cooks, who comments, and what has already been tried. Please keep seeing your gynaecologist or physician. Counselling adds to medical care and never replaces it.",
    faqs: [
      { q: "Can counselling cure PCOS or IBS?", a: "No. It can help you manage the stress, mood and habits that make living with them harder. Medical treatment stays with your doctor." },
      { q: "Is it all in my head, then?", a: "No. The symptoms are real. The brain and body affect each other in both directions, and that gives us one more place to help." },
      { q: "Do I need a doctor's referral?", a: "No. If you have recent reports, keep them handy, as they help us understand your situation." },
    ],
    state: {
      description: "Online counselling across Uttar Pradesh for people living with PCOS, IBS, autoimmune and other chronic conditions. Mind-body support beside medical care.",
      lede: "Specialist appointments are often in another city and rarely last ten minutes. The rest of the month, you are on your own with it. That is the gap this service fills.",
      body: [
        "Flare-ups do not wait for a good day to travel. Online sessions mean you can talk from your own bed with a hot water bottle if that is the kind of week it is.",
        "We work on the parts medicine has little time for: guilt about being ill, relatives' advice, fear of eating outside, the strain on a marriage, and telling an employer what you need.",
      ],
      faqs: [
        { q: "Can you work alongside my doctor in another city?", a: "Yes. With your permission, we can share a short note with your doctor so everyone pulls in the same direction." },
        { q: "How often are sessions for chronic conditions?", a: "Often weekly at first, then spaced out. We plan around treatment days and flare-ups." },
      ],
    },
    image: "health",
    related: ["individual-counselling", "pregnancy-postpartum-counselling", "couple-counselling"],
  },
  {
    slug: "pregnancy-postpartum-counselling",
    name: "Pregnancy & Postpartum Counselling",
    tile: "Pregnancy & Postpartum",
    group: "Specialised support",
    remote: "full",
    title: "Pregnancy & Postpartum Depression Counselling in Meerut",
    description: "Counselling in Meerut before, during and after pregnancy: fertility worries, antenatal anxiety, postpartum depression and bonding. Non-judgemental support.",
    lede: "Everyone asks about the baby. This is a place where someone asks about you: before conception, through nine months, and in the weeks after when the visitors have gone.",
    helps: [
      { t: "Planning and pre-conception", d: "Preparing emotionally for parenthood, and easing anxiety about fertility." },
      { t: "During pregnancy", d: "Mood shifts, health worries, changes in your marriage, fear of delivery." },
      { t: "After birth", d: "Postpartum depression and anxiety, guilt, overwhelm, trouble bonding, recovery." },
      { t: "Loss", d: "Miscarriage and stillbirth, which families often expect you to be silent about." },
      { t: "Partners", d: "Fathers struggle too, and usually no one asks." },
    ],
    process: ["A gentle first conversation. Feeding or holding the baby during it is fine.", "Checking how you are sleeping, eating and coping, and whether a doctor should be involved.", "Short, regular sessions that fit around the baby.", "Helping family members support you in ways that actually help."],
    meerut: "Many new mothers in Meerut spend the first forty days at home surrounded by people and still feel alone. If leaving the house is not possible, start online and come to the clinic later. If you are having thoughts of harming yourself or the baby, please do not wait for an appointment: call 112 or Tele MANAS on 14416 now.",
    faqs: [
      { q: "Is it baby blues or postpartum depression?", a: "Baby blues are common in the first two weeks and pass. If sadness, fear, numbness or guilt continue beyond that, or feel severe at any time, please get help." },
      { q: "Can I bring my baby to the session?", a: "Yes. Feed, rock or change the baby whenever you need to." },
      { q: "Will people think I am a bad mother?", a: "Postpartum depression is a health condition, not a verdict on your love or ability. Asking for help is good parenting." },
    ],
    state: {
      description: "Online support across Uttar Pradesh for pregnancy anxiety, postpartum depression, fertility stress and pregnancy loss, from your own home.",
      lede: "In the weeks when you can least leave the house, help should come to you. Online sessions reach new mothers anywhere in Uttar Pradesh, including those staying at their parents' home for the birth.",
      body: [
        "Many women move between two homes around a delivery, sasural and maika, often in different districts. Online counselling stays the same through the move, so you do not start again with someone new.",
        "ASHA workers and your nearest health centre remain important for physical care. If you mention feelings and are told it is normal, and it does not feel normal, trust that and talk to someone.",
      ],
      faqs: [
        { q: "Can I have sessions while the baby sleeps?", a: "Yes. Tell us the usual nap window. If the baby wakes, we pause or continue with the baby in your lap." },
        { q: "Can my husband or mother join?", a: "If you want them to. A short joint conversation often does more for support at home than weeks of hinting." },
      ],
    },
    image: "pregnancy",
    related: ["individual-counselling", "couple-counselling", "chronic-health-counselling"],
  },
];

/** Service names on the Hindi pages. */
export const HINDI_NAMES: Record<string, string> = {
  "individual-counselling": "व्यक्तिगत काउंसलिंग",
  "couple-counselling": "पति-पत्नी की काउंसलिंग",
  "family-counselling": "पारिवारिक काउंसलिंग",
  "child-counselling": "बच्चों की काउंसलिंग",
  "adolescent-counselling": "किशोरों की काउंसलिंग",
  "career-counselling": "करियर मार्गदर्शन",
  "iq-testing": "आईक्यू टेस्ट",
  "personality-testing": "व्यक्तित्व परीक्षण",
  "neurodevelopmental-assessment": "ऑटिज़्म, एडीएचडी और सीखने की कठिनाई की जाँच",
  "chronic-health-counselling": "पीसीओएस, आईबीएस और लंबी बीमारी",
  "pregnancy-postpartum-counselling": "गर्भावस्था और प्रसव के बाद",
};
/** Internship applications share the leads table and the calendar, under this service. */
export const INTERNSHIP = "internship";
export const serviceBySlug = (s: string) => SERVICES.find((x) => x.slug === s);
export const serviceName = (s: string) => (s === "not-sure" ? "I don't know yet" : s === INTERNSHIP ? "Internship" : serviceBySlug(s)?.name ?? s);
