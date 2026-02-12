const careersData = [
    {
        id: 'science',
        title: 'Science & Technology',
        icon: '🔬',
        description: 'For those who love logic, experiments, and understanding how the world works.',
        color: 'var(--color-blue)',
        options: [
            {
                title: 'Engineering',
                eligibility: 'Class 12 (PCM)',
                skills: 'Problem-solving, Math, Logic',
                pathway: 'B.Tech / B.E.',
                prospects: 'Software, Civil, Mechanical, Electronics',
                description: 'Build the future with technology and infrastructure.'
            },
            {
                title: 'Medicine',
                eligibility: 'Class 12 (PCB)',
                skills: 'Empathy, Biology, Patience',
                pathway: 'MBBS / BDS / BAMS',
                prospects: 'Doctor, Surgeon, Researcher',
                description: 'Save lives and improve health.'
            },
            {
                title: 'Research Scientist',
                eligibility: 'Class 12 (Science)',
                skills: 'Curiosity, Analytics, Writing',
                pathway: 'B.Sc -> M.Sc -> PhD',
                prospects: 'ISRO, DRDO, Universities',
                description: 'Discover new knowledge and innovations.'
            }
        ]
    },
    {
        id: 'commerce',
        title: 'Commerce & Business',
        icon: '💼',
        description: 'For those interested in money, markets, and management.',
        color: 'var(--color-orange)',
        options: [
            {
                title: 'Chartered Accountant (CA)',
                eligibility: 'Class 12 (Any stream)',
                skills: 'Numbers, Law, Focus',
                pathway: 'CA Foundation -> Intermediate -> Final',
                prospects: 'Auditing, Finance, Tax',
                description: 'Manage the financial health of businesses.'
            },
            {
                title: 'Business Management',
                eligibility: 'Class 12 (Any stream)',
                skills: 'Leadership, Communication',
                pathway: 'BBA / BMS -> MBA',
                prospects: 'HR, Marketing, Operations',
                description: 'Lead teams and grow companies.'
            }
        ]
    },
    {
        id: 'arts',
        title: 'Arts & Humanities',
        icon: '🎨',
        description: 'For creative minds, writers, and social thinkers.',
        color: 'var(--color-purple)',
        options: [
            {
                title: 'Journalism & Mass Comm',
                eligibility: 'Class 12 (Any stream)',
                skills: 'Writing, Speaking, Curiosity',
                pathway: 'BMM / BJMC',
                prospects: 'News Anchor, Editor, PR',
                description: 'Tell stories that matter to the world.'
            },
            {
                title: 'Psychology',
                eligibility: 'Class 12 (Any stream)',
                skills: 'Listening, Empathy, Analysis',
                pathway: 'BA Psychology -> MA',
                prospects: 'Counselor, Therapist, HR',
                description: 'Understand the human mind and behavior.'
            },
             {
                title: 'Design',
                eligibility: 'Class 12 (Any stream)',
                skills: 'Creativity, Visual Eye',
                pathway: 'B.Des (NID/NIFT)',
                prospects: 'Graphic, Fashion, UX/UI',
                description: 'Create visual solutions and products.'
            }
        ]
    },
    {
        id: 'vocational',
        title: 'Vocational & Skills',
        icon: '🛠️',
        description: 'Practical skills for immediate careers.',
        color: 'var(--color-green)',
        options: [
            {
                title: 'Hotel Management',
                eligibility: 'Class 12 (Any stream)',
                skills: 'Service, Communication',
                pathway: 'BHM / Diploma',
                prospects: 'Chef, Hotel Manager',
                description: 'Hospitality and culinary arts.'
            },
            {
                title: 'Digital Marketing',
                eligibility: 'Class 10/12',
                skills: 'Social Media, Creativity',
                pathway: 'Certification Courses',
                prospects: 'Social Media Manager, SEO',
                description: 'Market brands online.'
            }
        ]
    }
];

const quizQuestions = [
    {
        question: "What do you enjoy doing most in your free time?",
        options: [
            { text: "Solving puzzles or fixing things", type: "science" },
            { text: "Reading, writing, or drawing", type: "arts" },
            { text: "Organizing events or selling things", type: "commerce" },
            { text: "Helping people or cooking", type: "vocational" }
        ]
    },
    {
        question: "Which subject do you look forward to?",
        options: [
            { text: "Maths or Science", type: "science" },
            { text: "English or History", type: "arts" },
            { text: "Economics or Accounts (or just money math!)", type: "commerce" },
            { text: "Sports, Art, or Craft", type: "vocational" }
        ]
    },
    {
        question: "If you could solve one problem, what would it be?",
        options: [
            { text: "Inventing a new gadget", type: "science" },
            { text: "Fighting for social justice", type: "arts" },
            { text: "Starting a successful business", type: "commerce" },
            { text: "Making someone's day better directly", type: "vocational" }
        ]
    }
];

const storiesData = [
    {
        name: "Priya, 24",
        role: "Software Engineer",
        image: "👩‍💻",
        story: "I didn't score 95% in 12th. I loved coding, so I focused on projects. Now I work at a top tech startup."
    },
    {
        name: "Rahul, 28",
        role: "Chef",
        image: "👨‍🍳",
        story: "Everyone said 'Hotel Management is easy'. It's hard work, but feeding people makes me happy."
    },
    {
        name: "Anjali, 26",
        role: "Graphic Designer",
        image: "🎨",
        story: "I took Arts when my friends took Science. Today I design apps they use every day."
    }
];

const parentGuidanceData = [
    {
        title: "Marks aren't everything",
        content: "A student with 60% can still be highly successful in the right field. Look for skills, not just grades."
    },
    {
        title: "Listen, don't dictate",
        content: "Ask your child what they like. Forcing a career often leads to dropout or unhappiness."
    },
    {
        title: "Explore together",
        content: "Use this website to look at options together. It's okay not to know everything!"
    }
];
