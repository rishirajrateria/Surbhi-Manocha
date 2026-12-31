export type SeedPost = {
  slug: string;
  type: "blog" | "news";
  title: string;
  seo_title: string;
  description: string;
  tags: string;
  cover: string;
  cover_alt: string;
  date: string;
  /** Articles written after launch. Each batch is added to a running site once. */
  batch?: number;
  body: string;
};

/** Published on first run. After that, edit them at /admin/posts. */
export const SEED_POSTS: SeedPost[] = [
  {
    slug: "how-to-choose-a-psychologist-in-meerut",
    type: "blog",
    title: "How to choose a psychologist in Meerut",
    seo_title: "How to Choose a Psychologist in Meerut: 7 Questions to Ask",
    description: "Psychologist, counsellor or psychiatrist? What to check, what to ask on the first call, and the warning signs to avoid when looking for help in Meerut.",
    tags: "Meerut, Getting started",
    cover: "individual",
    cover_alt: "Quiet seating area used to illustrate a counselling room",
    date: "2026-12-24",
    body: `Most people in Meerut choose a psychologist the way they choose a tailor: someone's cousin went, and it was fine. That can work. A few direct questions work better.

## Psychologist, counsellor or psychiatrist?

| | What they do | Prescribe medicine? |
|---|---|---|
| **Psychiatrist** | A medical doctor (MBBS with MD, DPM or DNB) who diagnoses and treats mental illness | Yes |
| **Clinical psychologist** | Assessment, diagnosis and therapy. In India this title is tied to registration with the Rehabilitation Council of India (RCI) | No |
| **Counselling psychologist or counsellor** | Talking therapy for emotional, relationship, school and life concerns. Training varies, so ask | No |

If someone has stopped eating or sleeping for days, hears voices, or is thinking of suicide, begin with a psychiatrist or a hospital. For stress, anxiety, relationships, grief, parenting or exam pressure, a psychologist or counsellor is a good first stop.

## Seven questions to ask on the first call

1. **What did you study, and where?** A clear answer should take ten seconds.
2. **Are you registered with any professional body?** If the person uses the title "clinical psychologist", ask for the RCI number.
3. **Have you worked with my kind of concern before?**
4. **How long is a session, and what does it cost?**
5. **How will we know if it is working?**
6. **What stays confidential, and what does not?**
7. **What will you do if I need a doctor?** The right answer includes the word "refer".

## Signs to walk away

- A guaranteed cure, or a fixed number of sessions promised before hearing you out.
- Pressure to buy a large package on day one.
- Being told to stop psychiatric medicine by someone who did not prescribe it.
- Your story being discussed with a relative without your permission.
- Feeling judged. Challenge is useful in therapy, and contempt is not.

## Clinic or online?

In a city where half of Shastri Nagar knows the other half, privacy matters. Online sessions remove the waiting room. In-person sessions are better for young children and are necessary for IQ and developmental testing. Many people mix the two.

## Give it two or three sessions

Fit is the best predictor you can feel for yourself. After the second or third session, ask: do I feel understood? Do I leave with something to try? If not, say so. A good psychologist will adjust, or suggest someone else.

*To talk to Surbhi Manocha in Meerut, [book a session](/book) or read about [individual counselling](/services/individual-counselling).*`,
  },
  {
    slug: "first-counselling-session-what-happens",
    type: "blog",
    title: "What happens in your first counselling session",
    seo_title: "First Counselling Session: What Happens, Step by Step",
    description: "Nervous about your first counselling session? What you will be asked, what you can refuse to answer, how long it takes and what to do afterwards.",
    tags: "Getting started, Therapy",
    cover: "personality",
    cover_alt: "Open notebook and pen",
    date: "2026-12-24",
    body: `The first session is a conversation. There is no couch, no hypnosis and nobody writes "mad" on a file.

## Before you come

You need not prepare. If your mind goes blank under pressure, write three lines on your phone: what is troubling you, since when, and what you wish were different. If you take any medicines, note the names.

## The first ten minutes

You will hear how confidentiality works, including its limits. What you say stays private unless someone's safety is at serious risk or the law requires otherwise. If the client is under 18, we also agree on what parents will and will not be told.

## The middle

Expect questions like these:

- What made you decide to come now?
- How are you sleeping and eating?
- Who is at home? Who do you talk to?
- Have you felt this way before? What helped?
- Have you had thoughts of harming yourself?

The last one is asked of everybody. You can answer it honestly without anyone panicking.

You may say "I would rather not talk about that yet" to any question. You may cry, or not. Both are ordinary.

## The last ten minutes

You will get a first impression in plain words and a suggestion of what to do: more sessions, an assessment, a visit to a doctor or, at times, nothing more than two or three changes at home. Ask how many sessions are likely and what they will cost.

## Afterwards

People often feel lighter and rather tired. Keep the next hour free if you can. If you feel worse for a day because something was stirred up, mention it next time. It is useful information.

## Common worries

**"My problem is too small."** If it takes up space in your head each day, it is big enough.

**"What if I meet someone I know?"** Sessions are by appointment, and you can choose [online counselling](/blog/online-counselling-in-uttar-pradesh).

**"Will it be in English?"** In Hindi, English or both.

*Ready? [Pick a time](/book). You can choose "I don't know yet" under service, and we will work it out together.*`,
  },
  {
    slug: "free-low-cost-mental-health-help-uttar-pradesh",
    type: "blog",
    title: "Free and low-cost mental health help in Uttar Pradesh",
    seo_title: "Free Mental Health Help in Uttar Pradesh: Helplines & Hospitals",
    description: "Tele MANAS 14416, district hospital services, medical colleges and other free or low-cost mental health support in Meerut and across Uttar Pradesh.",
    tags: "Uttar Pradesh, Helplines",
    cover: "health",
    cover_alt: "Calm scene suggesting support and rest",
    date: "2026-12-24",
    body: `Private counselling is not possible for everyone. These are services anyone in Uttar Pradesh can use. Please save the numbers, even if you do not need them today.

## In an emergency

If someone may harm themselves or another person right now, call **112** or go to the nearest hospital emergency. Stay with them, and move medicines, pesticides, blades and ropes out of reach.

## Phone support

| Service | Number | Notes |
|---|---|---|
| **Tele MANAS** (Government of India) | **14416** or 1800-89-14416 | Free, day and night, in Hindi and many other languages |
| **Emergency** | **112** | Police, ambulance, fire |
| **Women's helpline** | **181** | Violence, harassment, shelter |
| **Childline** | **1098** | Children in danger or distress |
| **National tobacco quitline** | 1800-11-2356 | Help to stop tobacco |

Tele MANAS is the best single number to remember. A trained counsellor answers, and can connect you to a specialist when needed.

## Government hospitals

Under the **District Mental Health Programme**, district hospitals are meant to provide mental health services, commonly through an outpatient clinic on fixed days. Ask at the registration counter for "mansik rog vibhag" or "mental health OPD", and check the days before you travel.

Government medical colleges have psychiatry departments. In Meerut, that is **LLRM Medical College**. Further away, the mental hospitals at **Bareilly** and **Varanasi** and the **Institute of Mental Health and Hospital, Agra** are long-established centres.

## Children with developmental concerns

- Ask your ASHA, anganwadi or school about **RBSK** screening, the government's child health check.
- For a disability certificate and benefits, apply on the **UDID (Swavlamban)** portal and attend the medical board at the hospital named there.

## When is private counselling worth paying for?

When you want the same person every week, a longer conversation, a specific time or more privacy. Ask any private professional about fees openly. It is a normal question.

*Numbers and services can change. We checked these in December 2026. If you find one that no longer works, please [tell us](/contact) so that we can correct this page.*`,
  },
  {
    slug: "board-exam-stress-meerut-parents-guide",
    type: "blog",
    title: "Board exam stress: a guide for Meerut's parents and students",
    seo_title: "Board Exam Stress: A Guide for Parents & Students in Meerut",
    description: "How to handle UP Board, CBSE and entrance exam stress at home: what to say, what to stop saying, a realistic timetable, and when to get help.",
    tags: "Meerut, Students, Parents",
    cover: "teen",
    cover_alt: "Student working at a desk",
    date: "2026-12-24",
    body: `From January to March, a good part of Meerut goes quiet. Weddings are attended in shifts and the television is on mute. Behind the closed door there is a seventeen-year-old who may or may not be studying.

## Useful stress and harmful stress

Some pressure sharpens attention. It turns harmful when you see several of these for more than two weeks:

- sleeping under five hours, or sleeping all day
- headaches, vomiting or stomach pain before tests
- blanking out on things they knew yesterday
- crying, rage or complete silence
- "It would be better if I were not here"

Take that last sentence seriously every time. Ask directly, stay close, and call **14416** or a professional the same day.

## For parents: five sentences to retire

1. "Sharma ji's son got 96."
2. "We are spending so much on you."
3. "Just these two months, then rest all your life."
4. "What will people say?"
5. "Is this how toppers study?"

Try these instead: "Have you eaten?" "Do you want company or quiet?" "Whatever the marks, we will plan the next step together."

## For students: a timetable you can keep

- **Three or four blocks a day**, each of 60 to 90 minutes, with a real break in between.
- **Recall, not rereading.** Close the book and write what you remember.
- **One past paper every two or three days**, timed, with mistakes noted in one place.
- **Phone in another room** during blocks. Not face-down. Another room.
- **Seven hours of sleep.** Memory is filed at night.

## The night before

Stop new topics by evening. Pack the admit card and pens. Eat something familiar. If you cannot sleep, rest with your eyes closed, as that still helps.

## In the hall, if you panic

Put both feet flat on the floor. Breathe in for four counts and out for six, five times. Start with the question you know best.

## After a bad paper

Do not discuss answers at the gate. One paper is one paper. And if a result does go badly, supplementary and compartment exams, other courses and other years exist. We have a page on [career counselling](/services/career-counselling) for just that stage.

*If stress is running the house, [adolescent counselling](/services/adolescent-counselling) is available in Meerut and online.*`,
  },
  {
    slug: "stream-selection-after-class-10",
    type: "blog",
    title: "Science, commerce or humanities? Choosing a stream after class 10",
    seo_title: "Stream Selection After Class 10: How to Decide | Meerut",
    description: "A calm method for choosing science, commerce or humanities after class 10, with questions to ask, myths to ignore and when an aptitude test helps.",
    tags: "Career, Students",
    cover: "career",
    cover_alt: "Pencils and notebook on a table",
    date: "2026-12-24",
    body: `In most homes the decision goes like this: above 85, science; above 70, commerce; otherwise "arts". It is quick, and it is wrong surprisingly often.

## Four questions that matter more than the percentage

1. **Which homework do you do first, without being told?** Interest shows in behaviour.
2. **What do you do well with little effort?** Numbers, words, drawings, people, machines?
3. **How do you like to work?** Alone or in groups, with steady routine or variety, with hands or ideas?
4. **What can you live with not doing?** If dropping biology hurts, listen to that.

## What each stream really asks for

**Science (PCM/PCB)** needs comfort with abstraction and hours of practice. It leads to engineering, medicine, pure science, architecture, data, defence, aviation and allied health, which is a large and under-discussed field.

**Commerce** needs accuracy, patience and interest in how money and organisations work. It leads to CA, CS, finance, business, economics, analytics and law.

**Humanities** needs reading, writing and argument. It leads to law, civil services, psychology, journalism, design, teaching, social work, policy and languages.

## Three myths

- **"Science keeps all doors open."** Two unhappy years with low marks close more doors than they open.
- **"Humanities is for weak students."** Look at how many civil servants and lawyers studied it.
- **"You cannot change later."** Some switches are hard and many are possible. Check the rules before assuming.

## When parents and child disagree

Put the discussion on paper. Each person writes their top two options, with one reason and one worry. Compare. Families often find that they agree more than they thought, and that the real issue is fear about money or safety.

## When does an assessment help?

When interest and marks point in different directions, when a child says "I don't know" to everything, or when the family is stuck. A [career assessment](/services/career-counselling) combines aptitude, IQ, personality and interest, followed by a discussion with parents present. It does not choose for you. It gives you better evidence.

*Class 9 or 10 is the best time. Students in Meerut can visit the clinic; families elsewhere in Uttar Pradesh can [start online](/services/career-counselling/uttar-pradesh).*`,
  },
  {
    slug: "adhd-or-just-active-child",
    type: "blog",
    title: "Is it ADHD, or is my child just active?",
    seo_title: "ADHD or Just an Active Child? Signs Parents Can Check",
    description: "How to tell ordinary energy from ADHD in children: signs at home and school, what else can look like ADHD, and how assessment works in Meerut.",
    tags: "Children, ADHD, Assessment",
    cover: "child",
    cover_alt: "Child absorbed in an activity",
    date: "2026-12-24",
    body: `Children are supposed to run about. A five-year-old who sits still for an hour would worry us more. So how do you know when it is something else?

## Three tests

**Is it everywhere?** ADHD shows up in more than one place: home, school, tuition, a wedding. If it happens only in maths class, look at maths class.

**Is it lasting?** It has been there for at least six months, and signs were there before the age of twelve.

**Is it costing something?** Friendships, learning, safety or self-respect.

If the answer is yes to all three, an assessment is reasonable.

## What it can look like

**Inattention:** loses bottles and pencils weekly, starts five things and finishes none, seems not to hear, makes careless mistakes in sums they can do.

**Hyperactivity and impulsiveness:** climbs, fidgets, interrupts, cannot wait for a turn, acts first and is sorry afterwards.

Many girls, and some boys, have only the first kind. They are called dreamy or careless, and are missed for years.

"But he can watch cartoons for two hours" does not rule it out. Fast, rewarding screens hold attention that homework cannot.

## What else can look the same

- too little sleep
- poor eyesight or hearing
- worry, bullying or tension at home
- a [learning disability](/services/neurodevelopmental-assessment) that makes work painfully hard
- a school that expects too much too early

This is why a five-minute opinion is not a diagnosis.

## How assessment works

There is no blood test or scan for ADHD. It involves a detailed history, information from school, rating scales, observation and sometimes [IQ](/services/iq-testing) or learning tests. If medicine might help, a psychiatrist or paediatrician decides on that.

## Start tonight

- Give one instruction at a time, close to the child, with eye contact.
- Break homework into ten-minute pieces with movement in between.
- Notice what went right, out loud, five times a day.
- Keep sleep and wake times fixed, Sundays included.

These help every child, with or without ADHD.

*In Meerut, you can book a [neurodevelopmental assessment](/services/neurodevelopmental-assessment). Living elsewhere? [Begin online](/services/neurodevelopmental-assessment/uttar-pradesh).*`,
  },
  {
    slug: "early-signs-of-autism-what-to-do-uttar-pradesh",
    type: "blog",
    title: "Early signs of autism, and what to do next in Uttar Pradesh",
    seo_title: "Early Signs of Autism & What to Do Next in Uttar Pradesh",
    description: "Early signs of autism by age, why not to wait, who to see first, and how families in Meerut and across Uttar Pradesh can get assessment and support.",
    tags: "Children, Autism, Uttar Pradesh",
    cover: "neuro",
    cover_alt: "Colourful toys arranged on a surface",
    date: "2026-12-24",
    body: `"Boys speak late." "His father was the same." Sometimes it is true. The trouble is that waiting costs time you cannot get back, while checking costs an afternoon.

## Signs worth checking

**By 12 months:** does not respond to their name, little babbling, does not follow where you point, rarely shares a smile.

**By 18 months:** does not point to show you things, no single words, little interest in pretend play.

**By 2 years:** no two-word phrases of their own, repeats words without using them to communicate.

**At any age:** loses words or social skills they once had. See a paediatrician promptly if this happens.

**Also common:** lining up objects, spinning wheels, great distress at small changes, unusual reactions to sound, texture or food, walking on toes, limited eye contact.

One sign alone does not mean autism. Several together mean it is worth an assessment.

## Whom to see first

1. **Paediatrician:** general development, and referral.
2. **Hearing test:** a child who cannot hear well will not speak well. Do this even if you are sure.
3. **Developmental or psychological assessment:** structured observation, history and standard tools.

## What not to spend on

Be wary of anyone who offers to cure autism with a special diet, injections, stem cells or a machine. Autism is a different way of developing. Good support builds communication, daily skills and comfort.

## What helps from day one

- Get down to the child's level and join in what they are doing.
- Use short phrases, and pause for a reply.
- Offer choices with real objects: "Banana or biscuit?"
- Keep a picture routine on the wall.
- Cut down background television.

## Where to go in UP

In Meerut, you can book an [assessment for autism, ADHD and learning concerns](/services/neurodevelopmental-assessment). From other districts, [start with an online consultation](/services/neurodevelopmental-assessment/uttar-pradesh) and travel once. Government medical colleges and district hospitals are the route to a disability certificate through the UDID portal.

## A word to parents

You did not cause this, by working, by scolding or by anything you ate. Get the help, and keep enjoying your child. Both are treatment.`,
  },
  {
    slug: "when-to-see-a-marriage-counsellor",
    type: "blog",
    title: "When should a couple see a marriage counsellor?",
    seo_title: "When to See a Marriage Counsellor: 8 Signs | Meerut",
    description: "Eight signs a couple could use counselling, what it can and cannot do, living with in-laws, and how to ask a reluctant partner. From Meerut.",
    tags: "Couples, Relationships",
    cover: "couple",
    cover_alt: "Two people holding hands",
    date: "2026-12-24",
    body: `Couples usually arrive late: after years of the same fight, or on the week a lawyer has been called. Earlier is easier.

## Eight signs

1. You can predict the fight word for word.
2. You have stopped fighting because there seems no point.
3. Good news goes to someone else first.
4. Every talk turns into bills, children or parents.
5. One of you is always the critic, the other always the defendant.
6. Physical closeness has gone, and nobody mentions it.
7. Trust has been broken and is brought up weekly.
8. The children have become messengers.

## "The problem is his mother"

In many Indian marriages there are more than two people in the room. Counselling does not ask you to give up your parents. It asks a practical question: when there is a clash, do the two of you face it from the same side? Couples who decide things privately first, then speak as one, have far fewer battles with either family.

## What counselling can do

- slow a quarrel down enough for each to be heard
- show the pattern you are both caught in
- teach repair: how to apologise and come back
- help you decide clearly, even if the decision is to part

## What it cannot do

It cannot make someone love you, and it is no referee. **If there is violence or you are afraid, joint counselling is not the first step.** Call 181 or 112, or speak to someone alone.

## Asking a reluctant partner

Avoid "You need help". Try: "I miss us. I want to learn how to do this better. Will you come with me twice, and then we decide?" Choose a calm time and not the middle of a fight. If the answer is no, come alone. A pattern needs two people, and one can start changing it.

## Before the wedding

Three or four [premarital sessions](/services/couple-counselling) on money, work, children, religion and living arrangements can save a great deal. No one says it in the wedding rush, but it is a very good gift.

*[Couple counselling](/services/couple-counselling) is available at the Meerut clinic and online. You can join from two different cities.*`,
  },
  {
    slug: "postpartum-depression-signs-family-help",
    type: "blog",
    title: "Postpartum depression: signs families miss, and how to help",
    seo_title: "Postpartum Depression: Signs Families Miss & How to Help",
    description: "Baby blues or postpartum depression? Signs to look for in new mothers, when it is an emergency, and what husbands and mothers-in-law can do.",
    tags: "Pregnancy, Mothers",
    cover: "pregnancy",
    cover_alt: "Tiny feet of a newborn baby",
    date: "2026-12-24",
    body: `There are sweets, visitors and forty days of rest, and in the middle of all this a woman who cannot feel anything, or cannot stop crying. Families often notice and say she is tired. Sometimes it is more.

## Baby blues or depression?

**Baby blues** begin within days of birth: tears, irritability, mood swings. They are very common, and pass within about two weeks.

**Postpartum depression** lasts longer or feels heavier. It can begin at any time in the first year.

## Signs families miss

- She cannot sleep even when the baby is asleep.
- She says "I am a bad mother", or "He would be better off with someone else".
- She does everything for the baby correctly and seems absent.
- She is angry instead of sad.
- She checks over and over that the baby is breathing.
- She has stopped eating, bathing or replying to friends.

Fathers can become depressed too. It may look like staying late at work, or irritability.

## When it is an emergency

Go to a hospital **the same day** if she is confused, sees or hears things, has strange beliefs about the baby, hardly sleeps for days yet is full of energy, or talks of harming herself or the baby. This may be postpartum psychosis, which is rare and treatable, and it needs urgent care. Call **112**. For support by phone at any hour, call **14416**.

## What a husband can do this week

- Take one night feed, or the burping after it.
- Say "You are not alone in this" and prove it with the dishes.
- Limit visitors. Be the one to refuse.
- Book the appointment. Go with her.

## What a mother-in-law can do

Your approval has great power at this time. Try "You are doing well. Go and sleep, I have him." Leave out the comparisons with your own days.

## Does it get better?

Yes. With counselling, practical support and medicine if a doctor advises it, most women recover. Ask the doctor about breastfeeding when medicines are discussed, as there are options.

*[Pregnancy and postpartum counselling](/services/pregnancy-postpartum-counselling) is available in Meerut, and [online across Uttar Pradesh](/services/pregnancy-postpartum-counselling/uttar-pradesh). Hold the baby during the session if you like.*`,
  },
  {
    slug: "teenager-phone-addiction-what-parents-can-do",
    type: "blog",
    title: "Your teenager and the phone: what parents can actually do",
    seo_title: "Teenage Phone Addiction: What Parents Can Actually Do",
    description: "When phone use becomes a problem for teenagers, why snatching the phone backfires, and a four-week plan that families can follow.",
    tags: "Teenagers, Parents",
    cover: "teen",
    cover_alt: "Teenager sitting alone",
    date: "2026-12-24",
    body: `Snatching the phone feels good for about an hour. Then come the shouting, the second-hand handset and the locked door. Here is something that works better, more slowly.

## Is it a problem?

Count what is lost, not hours. Worry if two or more of these are true for a month:

- sleep is regularly under seven hours because of the phone
- marks, sport or friendships have dropped
- they lie about use, or take money for games
- cutting down brings on rage, panic or despair
- the phone is the only thing that improves their mood

## Ask what the phone is doing for them

It may be curing boredom, loneliness, exam fear or tension at home. Take it away without replacing that job, and something else will fill the space.

## A four-week plan

**Week 1: watch, do not act.** Look at screen-time reports together. Parents show theirs too. This one step changes the tone.

**Week 2: protect sleep.** All phones in the household charge outside bedrooms from a fixed time. Buy a cheap alarm clock.

**Week 3: protect one meal and one hour.** No phones at dinner. One hour a day for something with the body: cricket, cycling, a walk, cooking.

**Week 4: agree on rules in writing.** What, when, and what happens if it is broken. Let the teenager propose half the rules. They tend to be stricter than you expect.

## Things that backfire

- searching through chats in secret, unless safety is at stake
- "When I was your age"
- taking the phone as punishment for something unrelated
- scrolling while telling them not to scroll

## Real-money games and private photos

If a teenager has lost money or is being blackmailed over photos, the first sentence must be "I am glad you told me." Do not pay, keep the evidence, and report it at **1930** or cybercrime.gov.in.

## When to get help

When the plan fails twice, when there is self-harm, or when you suspect depression beneath the scrolling. [Adolescent counselling](/services/adolescent-counselling) includes separate time for parents, and that is frequently where things begin to shift.`,
  },
  {
    slug: "online-counselling-in-uttar-pradesh",
    type: "blog",
    title: "Online counselling in Uttar Pradesh: how it works",
    seo_title: "Online Counselling in Uttar Pradesh: How It Works",
    description: "How online counselling works from any district in UP: what you need, how to get privacy at home, what can and cannot be done online, and safety.",
    tags: "Online, Uttar Pradesh",
    cover: "career",
    cover_alt: "Table with writing materials",
    date: "2026-12-24",
    body: `Uttar Pradesh is about as large as the United Kingdom, and most of its trained therapists live in a handful of cities. Online counselling closes some of that gap.

## What you need

- a phone with WhatsApp or a browser, or simply a voice call
- earphones
- fifty to sixty minutes
- a place where nobody is listening

## Privacy in a full house

People have used the roof, a parked car, a field, an empty classroom, a temple garden and the bathroom with the tap running. Tell the family you have "a call for work" or "a class". You do not owe anyone details.

Agree on a code word with your counsellor. If someone walks in, say it, and the conversation turns to something ordinary.

## What works well online

[Individual therapy](/services/individual-counselling/uttar-pradesh), [couple](/services/couple-counselling/uttar-pradesh) and [family](/services/family-counselling/uttar-pradesh) sessions, support for teenagers, parent guidance, [chronic illness](/services/chronic-health-counselling/uttar-pradesh) and [pregnancy](/services/pregnancy-postpartum-counselling/uttar-pradesh) support, career discussions and questionnaire-based personality tests.

## What does not

- **IQ and full developmental assessments** need the child in the room. We do the interview and feedback online, and the test in Meerut.
- **Emergencies.** If there is danger, call 112 or 14416.
- **Severe illness** where someone has lost touch with reality needs a psychiatrist in person.

## If the network drops

Switch to a normal phone call. Decide beforehand who will call whom. A session is a conversation, and a voice will do.

## Is it as good as meeting face to face?

Research on common problems such as anxiety and depression generally finds similar results for video and in-person therapy. The bigger factor is whether you trust the person and keep attending.

## Find your district

We have a page for [every district of Uttar Pradesh](/uttar-pradesh), with details about local concerns and distance from Meerut. When you are ready, [choose a time](/book).`,
  },
  {
    slug: "pcos-anxiety-low-mood",
    type: "blog",
    title: "PCOS, anxiety and low mood: the part no one mentions",
    seo_title: "PCOS, Anxiety & Low Mood: The Part No One Mentions",
    description: "Why PCOS and PCOD are linked with anxiety and depression, how to deal with comments about weight and marriage, and small steps that last.",
    tags: "Women, PCOS, Chronic health",
    cover: "health",
    cover_alt: "Peaceful scene of rest and nature",
    date: "2026-12-24",
    body: `You go in with irregular periods and come out with a prescription and "reduce weight". Nobody asks how you are.

## The link is real

Women with PCOS (also called PCOD) are more likely to have anxiety and depression than women without it. Hormones, disturbed sleep, body changes, fertility worries and other people's remarks all play a part. International guidelines on PCOS now recommend checking emotional health as part of care. If your doctor has not asked, you can bring it up.

## The remark problem

"So much hair on your face." "Who will marry you?" "Still no good news?" You cannot control the aunties. You can prepare a sentence:

- "I am being treated for it, thank you."
- "I would rather not discuss my health."
- "How is your knee?"

Practise aloud. It feels silly, and it works.

## Why plans fail

Strict diets fail because they need willpower on your worst day. Try building for your worst day instead:

1. **Fix sleep first.** Hunger, mood and energy all follow it.
2. **Add before you remove.** Protein at breakfast is easier than giving up roti.
3. **Ten minutes of movement after one meal.** Every day beats an hour on Monday only.
4. **One change per fortnight.**
5. **Stop weighing yourself daily.** Track sleep, energy and cycles.

## When low mood needs its own care

If you have lost interest in things, feel hopeless, eat in a way that frightens you, or avoid leaving home for more than two weeks, treat that as a health concern in its own right.

## What counselling adds

It will not cure PCOS, and anyone who says so is selling something. It helps with body image, anxiety, food guilt, relationships and keeping habits. Your gynaecologist or endocrinologist handles the rest.

*Read more about [counselling for PCOS, IBS and chronic conditions](/services/chronic-health-counselling) in Meerut and online.*`,
  },
  {
    slug: "online-booking-now-open",
    type: "news",
    title: "Online booking is now open",
    seo_title: "Online Booking Now Open | Surbhi Manocha, Meerut",
    description: "You can now choose a counselling slot with Surbhi Manocha online, for the Meerut clinic or a video session anywhere in Uttar Pradesh.",
    tags: "Announcement",
    cover: "clinic",
    cover_alt: "Seating area",
    date: "2026-12-24",
    body: `You can now pick your own time with Surbhi Manocha on this website.

Choose a service, a day and a free slot, and leave your name and number. If you are not sure which service you need, select **"I don't know yet"**. Many people do, and we will work it out in the first conversation.

Sessions can be held at the Meerut clinic or online from any district in Uttar Pradesh. IQ and developmental assessments take place in Meerut.

If you would rather speak to a person, the call and WhatsApp buttons are on every page.

[Choose a time](/book)`,
  },
  {
    slug: "how-to-stop-a-panic-attack",
    type: "blog",
    batch: 2,
    title: "How to get through a panic attack: the next ten minutes",
    seo_title: "How to Stop a Panic Attack: What to Do in 10 Minutes",
    description: "A plain, minute-by-minute guide to a panic attack, for the person having it and the person beside them, and the signs that mean you should call 112.",
    tags: "Anxiety, Getting started",
    cover: "clinic",
    cover_alt: "A green armchair and a plant in the Meerut clinic",
    date: "2026-12-31",
    body: `If you are reading this during an attack: you are not alone in this, and it will pass. Put one hand on something solid. Read slowly.

**First, safety.** Call **112** if there is crushing chest pain, pain spreading to the arm or jaw, fainting, blue lips, or if this has never happened before and you are unsure. Panic can copy a heart problem. A doctor should tell them apart, and not a web page.

## Minutes 0 to 2: name it

Say it, aloud if you can: "This is a panic attack. It feels dangerous. It will peak and come down."

You are not trying to win an argument with fear. You are putting a label on the noise.

## Minutes 2 to 5: slow the out-breath

Panic makes people gulp air, and that causes the dizziness and tingling.

1. Breathe in gently through the nose for a count of four.
2. Breathe out through the mouth, as if cooling tea, for a count of six.
3. Repeat ten times. If counting annoys you, only make the out-breath longer.

Please do not breathe into a paper bag. It is old advice, and it can be unsafe.

## Minutes 5 to 10: come back to the room

Look for five things you can see, four you can touch, three you can hear. Press your heels into the floor. Hold a cold glass.

Stay where you are if the place is safe. When you run out of the shop, your brain learns that the shop was the danger.

## If you are the one helping

| Say or do | Avoid |
|---|---|
| "I am here. I am not going anywhere." | "Calm down." |
| Speak slowly and use few words | Five people giving advice at once |
| Ask, "Shall I stay close or give you space?" | Fanning, slapping or splashing water |
| Breathe slowly yourself | Taking over for them every time |

## Afterwards

You may feel tired, shaky or embarrassed. Drink some water and eat something. Write down the time, the place, and what you were thinking just before. Three or four such notes often show a pattern.

## When to get help

One attack is common and may never return. Get help if the attacks repeat, if you live in fear of the next one, or if you have begun to avoid places. [Therapy for panic attacks](/concerns/panic-attacks) works on that fear directly, and CBT has good evidence behind it.

*For free support at any hour, in Hindi and other languages, call Tele MANAS on **14416**.*`,
  },
  {
    slug: "how-to-help-someone-with-depression",
    type: "blog",
    batch: 2,
    title: "How to help someone at home who has depression",
    seo_title: "How to Help a Family Member With Depression at Home",
    description: "What to say and what to stop saying when someone in your family is depressed, how to help them see a professional, and how to keep them safe.",
    tags: "Depression, Family",
    cover: "individual",
    cover_alt: "Two green chairs facing each other in the Meerut clinic",
    date: "2026-12-31",
    body: `You have noticed that your brother no longer laughs at anything. Your mother says he needs a job, a wife or a trip to the temple. You suspect it is something else. Here is how to be useful.

## First, say what you see

Choose a quiet moment. A drive or a walk is easier than sitting face to face.

> "You have not been yourself since Diwali. You are hardly eating. I am worried about you, and I would like to understand."

Describe what you saw. Do not diagnose. Then stop talking, even if the silence is long.

## Replace these sentences

| Instead of | Try |
|---|---|
| "Think positive." | "That sounds exhausting." |
| "Others have it much worse." | "It is hard, and I believe you." |
| "What do you even have to be sad about?" | "You do not need a reason." |
| "Just get up and do something." | "I am going for a short walk. Will you come for five minutes?" |
| "What will people say?" | "This stays between us." |

## Do small things, without being asked

"Tell me if you need anything" gives a tired person one more task. Do something specific: sit with them while they eat, pay the electricity bill, take the children out on Sunday morning. Keep inviting them, and let them refuse.

## Help them reach a professional

- Offer to find the number, make the call and wait outside.
- Suggest one conversation, and not "treatment".
- Offer choice: a man or a woman, clinic or [online](/blog/online-counselling-in-uttar-pradesh).
- If they refuse, ask again in a week. Do not trick them into going.

A [psychologist](/concerns/depression) offers talking therapy. A psychiatrist can prescribe medicine. Many people need both for a while. If medicine has been started, please do not stop it on the advice of a relative.

## Ask about suicide, directly

Asking does not put the idea into someone's head. Say: "Sometimes when people feel this low, they think about ending their life. Are you having thoughts like that?"

If the answer is yes:

1. Stay with them. Do not promise to keep it secret.
2. Move medicines, pesticides, ropes and blades out of reach.
3. Call **Tele MANAS on 14416**, or **112** if the danger is immediate, or go to a hospital emergency.

## Look after yourself

You can support a person. You cannot be their only treatment. Share the load with one more family member, keep sleeping, and [talk to someone](/services/family-counselling) yourself if it is becoming too much.

Recovery is rarely a straight line. A bad day after two good weeks is a bad day. It is not a failure.`,
  },
  {
    slug: "what-does-an-iq-score-mean",
    type: "blog",
    batch: 2,
    title: "What does an IQ score really mean?",
    seo_title: "What Does an IQ Score Mean? A Simple Guide for Parents",
    description: "What 85, 100 or 130 means on an IQ test, why online tests mislead, what a score cannot tell you, and how to talk to your child about the result.",
    tags: "Assessment, Children",
    cover: "iq",
    cover_alt: "Spectacles resting on printed test papers",
    date: "2026-12-31",
    body: `A mother once summed up the confusion well: "It says 104. Is that out of 200?" It is a fair question. No, it is not.

## The short answer

An IQ score compares a person with others of the **same age**. On most modern tests the average is set at 100. About two out of three people score between 85 and 115. So 104 is right in the middle.

| Score (approximate) | Usual description | About how many people |
|---|---|---|
| 130 and above | Very high | 2 in 100 |
| 116 to 129 | Above average | 14 in 100 |
| 85 to 115 | Average range | 68 in 100 |
| 70 to 84 | Below average | 14 in 100 |
| Below 70 | Needs a fuller assessment | 2 in 100 |

The exact labels differ from test to test. Your report should say which test was used.

## A score is a range, not a point

No test is perfectly exact. A good report gives a range, such as "between 99 and 109". Two children who score 104 and 108 have not really scored differently.

## The pattern matters more than the total

Most tests measure several abilities: reasoning with words, solving visual puzzles, holding things in memory, and working at speed. A child may be strong in the first two and slow in the last. The total hides this. The pattern explains why homework takes three hours.

## What an IQ score cannot tell you

- how hard your child works, or how kind they are
- creativity, music, sport or leadership
- whether they will clear JEE or NEET
- whether they have ADHD or a learning disability, on its own

A diagnosis of intellectual disability never rests on IQ alone. It also looks at everyday skills such as dressing, speaking and handling money.

## Why free online tests mislead

A proper test is given one to one, by a trained person, with standard instructions and fair comparison groups. Online quizzes have none of this, and many flatter you so that you share them.

Sleep, fever, fear, hunger and an unfamiliar language can also pull a real score down. Tell the psychologist if it was a bad day.

## Telling your child

Avoid the number. Say what you learned: "Your mind is very good with pictures. It likes a little extra time with writing. So we are going to do things differently."

## Should you get one done?

It is worth it when there is a question to answer, such as falling marks despite effort, a school's request, or a child who is far ahead. If you only want to know the number, save the money. Read how [IQ testing in Meerut](/services/iq-testing) works, or see [assessment for learning disabilities](/concerns/learning-disability-assessment).`,
  },
  {
    slug: "how-to-tell-your-family-you-want-counselling",
    type: "blog",
    batch: 2,
    title: "How to tell your family you want to see a counsellor",
    seo_title: "How to Tell Your Parents You Want Counselling",
    description: "Words you can use with parents, a husband or in-laws, answers to 'log kya kahenge', and what to do if they still say no. For adults and students in UP.",
    tags: "Getting started, Family",
    cover: "teen",
    cover_alt: "A young woman with a backpack, seen from behind",
    date: "2026-12-31",
    body: `For many people in Uttar Pradesh, the hardest part of counselling is not the counselling. It is the sentence that comes before it, at home.

## Do you need to tell them?

If you are 18 or older, no. You can book, pay and come on your own, and it stays confidential. Telling someone still helps many people, because hiding is tiring.

If you are under 18, a parent or guardian needs to be involved. What you say in the session is still treated with care, and the counsellor will explain what is shared and what is not.

## Pick one person and one moment

Do not announce it at dinner. Choose the person most likely to listen. That may be an aunt, an elder cousin or a teacher. Ask for ten minutes when no one is rushing.

## Start with something they can see

Families understand sleep, food, marks and headaches sooner than they understand "mental health".

> "I have not slept properly for a month and I cannot concentrate. I want to talk to someone who is trained in this. Will you come with me the first time?"

An invitation is harder to refuse than a complaint.

## Answers to what you may hear

**"Are we not enough? Talk to us."**
"You are my family, and I do talk to you. This is like seeing a teacher for maths. It is a skill."

**"Log kya kahenge?"**
"No one will know. It is by appointment, and it can be on video from my room."

**"These things are for mad people."**
"People go for exams, marriage, work and grief. I am going so that it does not become bigger."

**"Pray, and it will pass."**
"I will pray too. We also take medicine and pray when there is fever."

**"It is a waste of money."**
"Let me go once. Then we will decide together."

## If they still say no

- Call **Tele MANAS on 14416**. It is free and private, and open at all hours.
- Students can ask whether the school or college has a counsellor.
- Read about other [free and low-cost help in UP](/blog/free-low-cost-mental-health-help-uttar-pradesh).
- Ask again. The first no is often fear.

If you are not safe at home, that is a different matter. Call **112**, the women's helpline **181**, or Childline **1098**.

## If someone has just told you

Say thank you. They probably practised that sentence for weeks. Do not ask "Why did you not tell me before?" Ask "How can I help?"

Then read [what happens in a first session](/blog/first-counselling-session-what-happens) together.`,
  },
];
