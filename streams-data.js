const FIRST_YEAR_SEM_1 = [
  { code: "BS-PH101", name: "Physics-I", credits: 4, type: "Theory" },
  { code: "BS-M101", name: "Mathematics-IA", credits: 4, type: "Theory" },
  { code: "ES-EE101", name: "Basic Electrical Engineering", credits: 4, type: "Theory" },
  { code: "BS-PH191", name: "Physics-I Laboratory", credits: 1.5, type: "Practical" },
  { code: "ES-EE191", name: "Basic Electrical Engineering Laboratory", credits: 1, type: "Practical" },
  { code: "ES-ME192", name: "Workshop / Manufacturing Practices", credits: 3, type: "Practical" }
];

const FIRST_YEAR_SEM_2 = [
  { code: "BS-CH201", name: "Chemistry-I", credits: 4, type: "Theory" },
  { code: "BS-M201", name: "Mathematics-IIA", credits: 4, type: "Theory" },
  { code: "ES-CS201", name: "Programming for Problem Solving", credits: 3, type: "Theory" },
  { code: "HM-HU201", name: "English", credits: 2, type: "Theory" },
  { code: "BS-CH291", name: "Chemistry-I Laboratory", credits: 1.5, type: "Practical" },
  { code: "ES-CS291", name: "Programming for Problem Solving Lab", credits: 2, type: "Practical" },
  { code: "ES-ME291", name: "Engineering Graphics & Design", credits: 3, type: "Practical" },
  { code: "HM-HU291", name: "Language Laboratory", credits: 1, type: "Practical" }
];

const STREAMS = {
  cse_aiml: {
    name: "CSE (AI & ML)",
    semesters: {
      "1": FIRST_YEAR_SEM_1,
      "2": FIRST_YEAR_SEM_2,
      "3": [
        { code: "ESC301", name: "Analog and Digital Electronics", credits: 3, type: "Theory" },
        { code: "PCC-CS301", name: "Data Structure & Algorithms", credits: 3, type: "Theory" },
        { code: "PCC-CS302", name: "Computer Organization", credits: 3, type: "Theory" },
        { code: "BSC-AIML301", name: "Linear Algebra", credits: 2, type: "Theory" },
        { code: "HSMC301", name: "Economics for Engineers", credits: 3, type: "Theory" },
        { code: "PCC-CS391", name: "Data Structure & Algorithms Lab", credits: 2, type: "Practical" },
        { code: "ESC391", name: "Analog and Digital Electronics Lab", credits: 2, type: "Practical" },
        { code: "PCC-CS392", name: "Computer Organization Lab", credits: 2, type: "Practical" },
        { code: "PCC-CS393", name: "IT Workshop (Python I)", credits: 2, type: "Practical" }
      ],
      "4": [
        { code: "PCCCS401", name: "Discrete Mathematics", credits: 3, type: "Theory" },
        { code: "PCCAIML401", name: "Artificial Intelligence", credits: 3, type: "Theory" },
        { code: "PCCAIML402", name: "Optimization Techniques", credits: 3, type: "Theory" },
        { code: "PCCCS404", name: "Design and Analysis of Algorithm", credits: 3, type: "Theory" },
        { code: "BSC401", name: "Biology", credits: 2, type: "Theory" },
        { code: "MC401", name: "Environmental Science", credits: 2, type: "Theory" },
        { code: "PCCAIML491", name: "Artificial Intelligence Lab", credits: 2, type: "Practical" },
        { code: "PCCCS494", name: "Design and Analysis of Algorithm Lab", credits: 2, type: "Practical" },
        { code: "PCCAIML492", name: "Python II / R Programming Lab", credits: 2, type: "Practical" }
      ],
      "5": [
        { code: "PCCAIML501", name: "Probability and Statistics", credits: 3, type: "Theory" },
        { code: "PCCCS502", name: "Operating System", credits: 3, type: "Theory" },
        { code: "PCCCS503", name: "Object Oriented Programming", credits: 3, type: "Theory" },
        { code: "PCCAIML502", name: "Introduction to Machine Learning", credits: 3, type: "Theory" },
        { code: "HSMC501", name: "Introduction to Industrial Management", credits: 2, type: "Theory" },
        { code: "PECAIML501", name: "Professional Elective (Cloud / Pattern Recognition / Graph Theory)", credits: 3, type: "Theory" },
        { code: "PCCCS592", name: "Operating System Lab", credits: 2, type: "Practical" },
        { code: "PCCCS593", name: "Object Oriented Programming & Java Lab", credits: 2, type: "Practical" },
        { code: "PCCAIML592", name: "Machine Learning Lab", credits: 2, type: "Practical" }
      ],
      "6": [
        { code: "PCCAIML601", name: "Machine Learning Applications", credits: 2, type: "Theory" },
        { code: "PCCAIML602", name: "Deep Learning", credits: 3, type: "Theory" },
        { code: "PCCAIML603", name: "Soft Computing", credits: 3, type: "Theory" },
        { code: "PCCCS602", name: "Computer Networks", credits: 3, type: "Theory" },
        { code: "PECAIML601", name: "Professional Elective (BDA / Data Mining / Distributed Systems / Game Theory)", credits: 3, type: "Theory" },
        { code: "OECAIML601", name: "Open Elective (DBMS / HCI / Neural Network / CNS)", credits: 3, type: "Theory" },
        { code: "PCCAIML691", name: "Machine Learning Applications Lab", credits: 2, type: "Practical" },
        { code: "PCCAIML693", name: "Soft Computing Lab", credits: 2, type: "Practical" },
        { code: "PCCCS692", name: "Computer Networks Lab", credits: 2, type: "Practical" }
      ],
      "7": [
        { code: "PECAIML701", name: "Professional Elective I", credits: 3, type: "Theory" },
        { code: "PECAIML702", name: "Professional Elective II", credits: 3, type: "Theory" },
        { code: "OECAIML701", name: "Open Elective", credits: 3, type: "Theory" },
        { code: "HSMC701", name: "Project Management and Entrepreneurship", credits: 2, type: "Theory" },
        { code: "PROJAIML781", name: "Project I", credits: 6, type: "Practical" }
      ],
      "8": [
        { code: "PECAIML801", name: "Professional Elective", credits: 3, type: "Theory" },
        { code: "OECAIML801", name: "Open Elective I", credits: 3, type: "Theory" },
        { code: "OECAIML802", name: "Open Elective II", credits: 3, type: "Theory" },
        { code: "PROJAIML881", name: "Project II", credits: 6, type: "Practical" }
      ]
    }
  },
  cse: {
    name: "CSE",
    semesters: {
      "1": FIRST_YEAR_SEM_1,
      "2": FIRST_YEAR_SEM_2,
      "3": [
        { code: "ESC301", name: "Analog and Digital Electronics", credits: 3, type: "Theory" },
        { code: "PCC-CS301", name: "Data Structure & Algorithms", credits: 3, type: "Theory" },
        { code: "PCC-CS302", name: "Computer Organisation", credits: 3, type: "Theory" },
        { code: "BSC301", name: "Mathematics-III (Differential Calculus)", credits: 2, type: "Theory" },
        { code: "HSMC301", name: "Economics for Engineers", credits: 3, type: "Theory" },
        { code: "PCC-CS393", name: "IT Workshop (SciLab/MATLAB/Python/R)", credits: 2, type: "Practical" },
        { code: "ESC391", name: "Analog and Digital Electronics Lab", credits: 2, type: "Practical" },
        { code: "PCC-CS391", name: "Data Structure & Algorithms Lab", credits: 2, type: "Practical" },
        { code: "PCC-CS392", name: "Computer Organisation Lab", credits: 2, type: "Practical" }
      ],
      "4": [
        { code: "PCC-CS401", name: "Discrete Mathematics", credits: 4, type: "Theory" },
        { code: "PCC-CS402", name: "Computer Architecture", credits: 3, type: "Theory" },
        { code: "PCC-CS403", name: "Formal Language & Automata Theory", credits: 3, type: "Theory" },
        { code: "PCC-CS404", name: "Design & Analysis of Algorithms", credits: 3, type: "Theory" },
        { code: "BSC401", name: "Biology", credits: 3, type: "Theory" },
        { code: "MC401", name: "Environmental Sciences", credits: 1, type: "Theory" },
        { code: "PCC-CS492", name: "Computer Architecture Lab", credits: 2, type: "Practical" },
        { code: "PCC-CS494", name: "Design & Analysis of Algorithms Lab", credits: 2, type: "Practical" }
      ],
      "5": [
        { code: "ESC501", name: "Software Engineering", credits: 3, type: "Theory" },
        { code: "PCC-CS501", name: "Compiler Design", credits: 3, type: "Theory" },
        { code: "PCC-CS502", name: "Operating Systems", credits: 3, type: "Theory" },
        { code: "PCC-CS503", name: "Object Oriented Programming", credits: 3, type: "Theory" },
        { code: "HSMC501", name: "Introduction to Industrial Management", credits: 3, type: "Theory" },
        { code: "PEC-IT501", name: "Elective-I", credits: 3, type: "Theory" },
        { code: "ESC591", name: "Software Engineering Lab", credits: 2, type: "Practical" },
        { code: "PCC-CS592", name: "Operating Systems Lab", credits: 2, type: "Practical" },
        { code: "PCC-CS593", name: "Object Oriented Programming Lab", credits: 2, type: "Practical" }
      ],
      "6": [
        { code: "PCC-CS601", name: "Database Management Systems", credits: 3, type: "Theory" },
        { code: "PCC-CS602", name: "Computer Networks", credits: 3, type: "Theory" },
        { code: "PEC-IT601", name: "Elective-II", credits: 3, type: "Theory" },
        { code: "PEC-IT602", name: "Elective-III", credits: 3, type: "Theory" },
        { code: "OEC-IT601", name: "Open Elective-I", credits: 3, type: "Theory" },
        { code: "PROJ-CS601", name: "Research Methodology", credits: 3, type: "Theory" },
        { code: "PCC-CS691", name: "Database Management Systems Lab", credits: 2, type: "Practical" },
        { code: "PCC-CS692", name: "Computer Networks Lab", credits: 2, type: "Practical" }
      ],
      "7": [
        { code: "PEC-CS701", name: "Elective-IV", credits: 3, type: "Theory" },
        { code: "PEC-CS702", name: "Elective-V", credits: 3, type: "Theory" },
        { code: "OEC-CS701", name: "Open Elective-II", credits: 3, type: "Theory" },
        { code: "HSMC701", name: "Project Management and Entrepreneurship", credits: 3, type: "Theory" },
        { code: "PROJ-CS781", name: "Project-II", credits: 6, type: "Practical" }
      ],
      "8": [
        { code: "PEC-CS801", name: "Elective-VI", credits: 3, type: "Theory" },
        { code: "OEC-CS801", name: "Open Elective-III", credits: 3, type: "Theory" },
        { code: "OEC-CS802", name: "Open Elective-IV", credits: 3, type: "Theory" },
        { code: "PROJ-CS881", name: "Project-III", credits: 6, type: "Practical" }
      ]
    }
  },
  it: {
    name: "IT",
    semesters: {
      "1": FIRST_YEAR_SEM_1,
      "2": FIRST_YEAR_SEM_2,
      "3": [
        { code: "ESC301", name: "Analog and Digital Electronics", credits: 3, type: "Theory" },
        { code: "PCC-CS301", name: "Data Structure & Algorithms", credits: 3, type: "Theory" },
        { code: "PCC-CS302", name: "Computer Organisation", credits: 3, type: "Theory" },
        { code: "BSC301", name: "Mathematics-III (Differential Calculus)", credits: 2, type: "Theory" },
        { code: "HSMC301", name: "Economics for Engineers", credits: 3, type: "Theory" },
        { code: "PCC-CS393", name: "IT Workshop (SciLab/MATLAB/Python/R)", credits: 2, type: "Practical" },
        { code: "ESC391", name: "Analog and Digital Electronics Lab", credits: 2, type: "Practical" },
        { code: "PCC-CS391", name: "Data Structure & Algorithms Lab", credits: 2, type: "Practical" },
        { code: "PCC-CS392", name: "Computer Organisation Lab", credits: 2, type: "Practical" }
      ],
      "4": [
        { code: "PCC-CS401", name: "Discrete Mathematics", credits: 4, type: "Theory" },
        { code: "PCC-CS402", name: "Computer Architecture", credits: 3, type: "Theory" },
        { code: "PCC-CS403", name: "Formal Language & Automata Theory", credits: 3, type: "Theory" },
        { code: "PCC-CS404", name: "Design & Analysis of Algorithms", credits: 3, type: "Theory" },
        { code: "BSC401", name: "Biology", credits: 3, type: "Theory" },
        { code: "MC401", name: "Environmental Sciences", credits: 1, type: "Theory" },
        { code: "PCC-CS492", name: "Computer Architecture Lab", credits: 2, type: "Practical" },
        { code: "PCC-CS494", name: "Design & Analysis of Algorithms Lab", credits: 2, type: "Practical" }
      ],
      "5": [
        { code: "ESC501", name: "Software Engineering", credits: 3, type: "Theory" },
        { code: "PCC-CS501", name: "Compiler Design", credits: 3, type: "Theory" },
        { code: "PCC-CS502", name: "Operating Systems", credits: 3, type: "Theory" },
        { code: "PCC-CS503", name: "Object Oriented Programming", credits: 3, type: "Theory" },
        { code: "HSMC501", name: "Introduction to Industrial Management", credits: 3, type: "Theory" },
        { code: "PEC-IT501", name: "Elective-I", credits: 3, type: "Theory" },
        { code: "ESC591", name: "Software Engineering Lab", credits: 2, type: "Practical" },
        { code: "PCC-CS592", name: "Operating Systems Lab", credits: 2, type: "Practical" },
        { code: "PCC-CS593", name: "Object Oriented Programming Lab", credits: 2, type: "Practical" }
      ],
      "6": [
        { code: "PCC-CS601", name: "Database Management Systems", credits: 3, type: "Theory" },
        { code: "PCC-CS602", name: "Computer Networks", credits: 3, type: "Theory" },
        { code: "PEC-IT601", name: "Elective-II", credits: 3, type: "Theory" },
        { code: "PEC-IT602", name: "Elective-III", credits: 3, type: "Theory" },
        { code: "OEC-IT601", name: "Open Elective-I", credits: 3, type: "Theory" },
        { code: "PROJ-CS601", name: "Research Methodology", credits: 3, type: "Theory" },
        { code: "PCC-CS691", name: "Database Management Systems Lab", credits: 2, type: "Practical" },
        { code: "PCC-CS692", name: "Computer Networks Lab", credits: 2, type: "Practical" }
      ],
      "7": [
        { code: "PEC-IT701", name: "Elective-IV", credits: 3, type: "Theory" },
        { code: "PEC-IT702", name: "Elective-V", credits: 3, type: "Theory" },
        { code: "OEC-IT701", name: "Open Elective-II", credits: 3, type: "Theory" },
        { code: "HSMC701", name: "Project Management and Entrepreneurship", credits: 3, type: "Theory" },
        { code: "PROJ-IT781", name: "Project-II", credits: 6, type: "Practical" }
      ],
      "8": [
        { code: "PEC-IT801", name: "Elective-VI", credits: 3, type: "Theory" },
        { code: "OEC-IT801", name: "Open Elective-III", credits: 3, type: "Theory" },
        { code: "OEC-IT802", name: "Open Elective-IV", credits: 3, type: "Theory" },
        { code: "PROJ-CS881", name: "Project-III", credits: 6, type: "Practical" }
      ]
    }
  },
  ece: {
    name: "ECE",
    semesters: {
      "1": FIRST_YEAR_SEM_1,
      "2": FIRST_YEAR_SEM_2,
      "3": [
        { code: "EC301", name: "Electronic Devices", credits: 3, type: "Theory" },
        { code: "EC302", name: "Digital System Design", credits: 3, type: "Theory" },
        { code: "EC303", name: "Signals and Systems", credits: 3, type: "Theory" },
        { code: "EC304", name: "Network Theory", credits: 3, type: "Theory" },
        { code: "ES-CS301", name: "Data Structure & Algorithm", credits: 3, type: "Theory" },
        { code: "BS-M301", name: "Probability & Statistics", credits: 3, type: "Theory" },
        { code: "EC391", name: "Electronic Devices Lab", credits: 1, type: "Practical" },
        { code: "EC392", name: "Digital System Design Lab", credits: 1, type: "Practical" },
        { code: "ES-CS391", name: "Data Structure Lab", credits: 1, type: "Practical" }
      ],
      "4": [
        { code: "EC401", name: "Analog Communication", credits: 3, type: "Theory" },
        { code: "EC402", name: "Analog Electronic Circuits", credits: 3, type: "Theory" },
        { code: "EC403", name: "Microprocessor & Microcontrollers", credits: 3, type: "Theory" },
        { code: "ES-CS401", name: "Design and Analysis of Algorithm", credits: 3, type: "Theory" },
        { code: "BS-M401", name: "Numerical Methods", credits: 2, type: "Theory" },
        { code: "BS-B401", name: "Biology for Engineers", credits: 3, type: "Theory" },
        { code: "EC491", name: "Analog Communication Lab", credits: 1, type: "Practical" },
        { code: "EC492", name: "Analog Electronic Circuits Lab", credits: 1, type: "Practical" },
        { code: "EC493", name: "Microprocessor & Microcontrollers Lab", credits: 1, type: "Practical" },
        { code: "BS-M(CS)491", name: "Numerical Methods Lab", credits: 1, type: "Practical" },
        { code: "HS-HU481", name: "Soft Skill Development Lab", credits: 1, type: "Practical" }
      ],
      "5": [
        { code: "EC501", name: "Electromagnetic Waves", credits: 3, type: "Theory" },
        { code: "EC502", name: "Computer Architecture", credits: 3, type: "Theory" },
        { code: "EC503", name: "Digital Communication & Stochastic Process", credits: 3.5, type: "Theory" },
        { code: "EC504", name: "Digital Signal Processing", credits: 3, type: "Theory" },
        { code: "PE-EC505", name: "Program Elective I", credits: 3, type: "Theory" },
        { code: "OE-EC506", name: "Open Elective I", credits: 3, type: "Theory" },
        { code: "EC591", name: "Electromagnetic Wave Lab", credits: 1, type: "Practical" },
        { code: "EC592", name: "Digital Communication Lab", credits: 1, type: "Practical" },
        { code: "EC593", name: "Digital Signal Processing Lab", credits: 1, type: "Practical" }
      ],
      "6": [
        { code: "EC601", name: "Control System & Instrumentation", credits: 3, type: "Theory" },
        { code: "EC602", name: "Computer Network", credits: 3, type: "Theory" },
        { code: "PE-EC603", name: "Program Elective II", credits: 3, type: "Theory" },
        { code: "OE-EC604", name: "Open Elective II", credits: 3, type: "Theory" },
        { code: "HS-HU601", name: "Economics for Engineers", credits: 3, type: "Theory" },
        { code: "EC692", name: "Computer Network Lab", credits: 1, type: "Practical" },
        { code: "EC691", name: "Control System and Instrumentation Lab", credits: 1, type: "Practical" },
        { code: "EC681", name: "Mini Project / Electronic Design Workshop", credits: 2, type: "Practical" }
      ],
      "7": [
        { code: "PE-EC701", name: "Program Elective - 3", credits: 3, type: "Theory" },
        { code: "PE-EC702", name: "Program Elective - 4", credits: 3, type: "Theory" },
        { code: "PE-EC703", name: "Program Elective - 5", credits: 3, type: "Theory" },
        { code: "OE-EC704", name: "Open Elective - 3", credits: 3, type: "Theory" },
        { code: "HS-HU701", name: "Principles of Management", credits: 2, type: "Theory" },
        { code: "EC781", name: "Industrial Training", credits: 1, type: "Practical" },
        { code: "EC782", name: "Project Stage - I", credits: 4, type: "Practical" }
      ],
      "8": [
        { code: "PE-EC801", name: "Program Elective - 6", credits: 3, type: "Theory" },
        { code: "PE-EC802", name: "Program Elective - 7", credits: 3, type: "Theory" },
        { code: "OE-EC803", name: "Open Elective - 4", credits: 3, type: "Theory" },
        { code: "OE-EC804", name: "Open Elective - 5", credits: 3, type: "Theory" },
        { code: "EC881", name: "Project Stage - II", credits: 7.5, type: "Practical" },
        { code: "EC882", name: "Grand Viva", credits: 1.5, type: "Practical" }
      ]
    }
  }
};
