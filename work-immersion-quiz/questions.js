const questions = [
    // LESSON 1: SAFETY IN THE WORKPLACE (10 questions)
    {
        lesson: 1,
        question: "What is one of the best decisions a company can make for both workers and its bottom line?",
        options: [
            "Increasing salaries",
            "Implementing an effective safety program",
            "Reducing work hours",
            "Hiring more employees"
        ],
        correct: 1
    },
    {
        lesson: 1,
        question: "What happens to absenteeism when effective safety programs are introduced?",
        options: [
            "It increases",
            "It stays the same",
            "It drops",
            "It becomes unpredictable"
        ],
        correct: 2
    },
    {
        lesson: 1,
        question: "According to the top 10 workplace safety tips, what do properly managed safety programs create?",
        options: [
            "Higher profits only",
            "A great safety culture where everyone 'wants' to be safe",
            "More paperwork",
            "Stricter rules"
        ],
        correct: 1
    },
    {
        lesson: 1,
        question: "What is considered a company's most valuable asset according to workplace safety principles?",
        options: [
            "Equipment",
            "Money",
            "Its people",
            "Technology"
        ],
        correct: 2
    },
    {
        lesson: 1,
        question: "What happens to Worker Compensation insurance claims in safe work environments?",
        options: [
            "They increase",
            "They decrease",
            "They remain constant",
            "They are eliminated"
        ],
        correct: 1
    },
    {
        lesson: 1,
        question: "How does a safe work environment affect employees?",
        options: [
            "Makes them more stressed",
            "Produces happier employees",
            "Makes them work longer hours",
            "Has no effect on their mood"
        ],
        correct: 1
    },
    {
        lesson: 1,
        question: "What standard are work premises kept to when safety programs are implemented?",
        options: [
            "Lower standards",
            "Minimum standards",
            "Higher standards for safety, cleanliness, and housekeeping",
            "No specific standards"
        ],
        correct: 2
    },
    {
        lesson: 1,
        question: "How do safety programs affect a company's ability to win and retain business?",
        options: [
            "They have no effect",
            "They enable a company to win and retain business customers",
            "They make it harder to get customers",
            "They only affect internal operations"
        ],
        correct: 1
    },
    {
        lesson: 1,
        question: "What do safety programs create in terms of safety improvements?",
        options: [
            "An environment where improvements are ignored",
            "An environment where only management makes decisions",
            "An environment where safety improvements are considered, encouraged and implemented",
            "An environment of strict rules only"
        ],
        correct: 2
    },
    {
        lesson: 1,
        question: "How does safety affect business costs and disruption?",
        options: [
            "Increases costs and disruption",
            "Has no effect on costs",
            "Reduces business costs and disruption",
            "Only affects disruption, not costs"
        ],
        correct: 2
    },

    // LESSON 2: WORKPLACE RIGHTS AND RESPONSIBILITIES (15 questions)
    {
        lesson: 2,
        question: "What governs employment practices and labor relations in the Philippines?",
        options: [
            "The Constitution only",
            "The Labor Code of the Philippines",
            "Company policies",
            "International law"
        ],
        correct: 1
    },
    {
        lesson: 2,
        question: "When was the Labor Code of the Philippines promulgated?",
        options: [
            "May 1, 1974",
            "November 1, 1974",
            "January 1, 1975",
            "December 1, 1973"
        ],
        correct: 0
    },
    {
        lesson: 2,
        question: "What is the minimum employable age in the Philippines?",
        options: [
            "15 years old",
            "16 years old",
            "18 years old",
            "21 years old"
        ],
        correct: 2
    },
    {
        lesson: 2,
        question: "Persons aged 15 to 18 can be employed under what condition?",
        options: [
            "Only with parental consent",
            "Only part-time",
            "Given that they work in non-hazardous environments",
            "They cannot be employed at all"
        ],
        correct: 2
    },
    {
        lesson: 2,
        question: "What is the minimum wage rate for Non-Agriculture employees in Manila under Wage Order No. NCR 15 (with COLA)?",
        options: [
            "P404 per day",
            "P426 per day",
            "P367 per day",
            "P389 per day"
        ],
        correct: 1
    },
    {
        lesson: 2,
        question: "What are the normal hours of work for any employee per day?",
        options: [
            "6 hours",
            "7 hours",
            "8 hours",
            "10 hours"
        ],
        correct: 2
    },
    {
        lesson: 2,
        question: "How many consecutive hours of rest day must employees have after every 6 days of work?",
        options: [
            "12 hours",
            "24 hours",
            "36 hours",
            "48 hours"
        ],
        correct: 1
    },
    {
        lesson: 2,
        question: "What is the minimum meal period that employers must give employees?",
        options: [
            "30 minutes",
            "45 minutes",
            "60 minutes",
            "90 minutes"
        ],
        correct: 2
    },
    {
        lesson: 2,
        question: "When does the night shift start and end?",
        options: [
            "8 PM to 4 AM",
            "9 PM to 5 AM",
            "10 PM to 6 AM",
            "11 PM to 7 AM"
        ],
        correct: 2
    },
    {
        lesson: 2,
        question: "What percentage additional wage do employees receive for night shift work?",
        options: [
            "5%",
            "10%",
            "15%",
            "25%"
        ],
        correct: 1
    },
    {
        lesson: 2,
        question: "What additional percentage of regular wage is paid for overtime work on regular days?",
        options: [
            "10%",
            "25%",
            "30%",
            "50%"
        ],
        correct: 1
    },
    {
        lesson: 2,
        question: "What is the minimum wage for household helpers per month in some cities in Metro Manila?",
        options: [
            "P500",
            "P800",
            "P1,000",
            "P2,500"
        ],
        correct: 1
    },
    {
        lesson: 2,
        question: "What must employers provide to household helpers besides wages?",
        options: [
            "Transportation only",
            "Food and lodging only",
            "Food, sanitary lodging, and just treatment",
            "Medical insurance only"
        ],
        correct: 2
    },
    {
        lesson: 2,
        question: "At what age can an employee retire if there is no existing retirement plan?",
        options: [
            "55 years old",
            "60 years old",
            "65 years old",
            "70 years old"
        ],
        correct: 1
    },
    {
        lesson: 2,
        question: "How many years of service are required for retirement if there is no existing retirement plan?",
        options: [
            "3 years",
            "5 years",
            "10 years",
            "15 years"
        ],
        correct: 1
    },

    // LESSON 3: CONFIDENTIALITY IN THE WORKPLACE (10 questions)
    {
        lesson: 3,
        question: "What is confidentiality in the workplace?",
        options: [
            "Sharing all information freely",
            "The protection of personal information",
            "Only protecting financial data",
            "Keeping secrets from management"
        ],
        correct: 1
    },
    {
        lesson: 3,
        question: "Which of the following is NOT considered confidential information?",
        options: [
            "Name and date of birth",
            "Bank details",
            "Medical history",
            "Public company announcements"
        ],
        correct: 3
    },
    {
        lesson: 3,
        question: "How should confidential documents be stored?",
        options: [
            "On open desks",
            "In locked file cabinets or rooms accessible only to those with a business need-to-know",
            "In any filing cabinet",
            "In shared folders"
        ],
        correct: 1
    },
    {
        lesson: 3,
        question: "What should employees do with confidential information before going home?",
        options: [
            "Leave it on their desk",
            "Email it to themselves",
            "Clear their desks of any confidential information",
            "Share it with colleagues"
        ],
        correct: 2
    },
    {
        lesson: 3,
        question: "How should confidential information be protected electronically?",
        options: [
            "No protection needed",
            "Via firewalls, encryption and passwords",
            "Only with passwords",
            "By hiding files"
        ],
        correct: 1
    },
    {
        lesson: 3,
        question: "What are the three categories of confidential workplace information?",
        options: [
            "Personal, Business, Financial",
            "Employee, Management, Business",
            "Internal, External, Public",
            "Private, Secret, Classified"
        ],
        correct: 1
    },
    {
        lesson: 3,
        question: "Which is an example of confidential employee information?",
        options: [
            "Job title",
            "Office location",
            "Social Security number",
            "Work schedule"
        ],
        correct: 2
    },
    {
        lesson: 3,
        question: "What is another term for confidential business information?",
        options: [
            "Public records",
            "Proprietary information or trade secrets",
            "General knowledge",
            "Common data"
        ],
        correct: 1
    },
    {
        lesson: 3,
        question: "Why is confidentiality important for professionalism?",
        options: [
            "It makes work harder",
            "Personal details should remain personal to maintain professionalism",
            "It's not important for professionalism",
            "It only matters for managers"
        ],
        correct: 1
    },
    {
        lesson: 3,
        question: "What should be done before disposing of an old computer?",
        options: [
            "Just throw it away",
            "Give it to anyone",
            "Use software to wipe out data or have the hard drive destroyed",
            "Remove the monitor only"
        ],
        correct: 2
    },

    // LESSON 4: EFFECTIVE CONFLICT RESOLUTION AND TEAMWORK SKILLS (5 questions)
    {
        lesson: 4,
        question: "According to the lesson, can conflict be both good and bad?",
        options: [
            "No, conflict is always bad",
            "No, conflict is always good",
            "Yes, conflict can be both good and bad",
            "Conflict has no impact"
        ],
        correct: 2
    },
    {
        lesson: 4,
        question: "What is the first step in effective conflict resolution?",
        options: [
            "Brainstorm solutions",
            "Get everyone to agree that a problem exists",
            "Sign an agreement",
            "Follow through"
        ],
        correct: 1
    },
    {
        lesson: 4,
        question: "What is the second step in the conflict resolution process?",
        options: [
            "Discuss solutions",
            "Sign agreements",
            "Brainstorm potential solutions",
            "Expect cooperation"
        ],
        correct: 2
    },
    {
        lesson: 4,
        question: "Why is it important to have everyone sign the agreement in conflict resolution?",
        options: [
            "It's a legal requirement",
            "The buy-in gets deeper when all parties sign",
            "It looks professional",
            "It's not important"
        ],
        correct: 1
    },
    {
        lesson: 4,
        question: "What is compared to a GPS in the conflict resolution process?",
        options: [
            "The problem itself",
            "The team members",
            "The six steps of conflict resolution",
            "The final agreement"
        ],
        correct: 2
    }
];
