// CEDS quiz content — sourced live from the EDUcore Education Standards
// Knowledge Graph (CEDS Ontology v14.0.0.0). Names and definitions are verbatim.

const CEDS_META = {
  version: "14.0.0.0",
  classCount: 402,
  propertyCount: 2324,
  optionSetCount: 965,
  optionValueCount: 19546,
};

// Option sets: property that uses the set, the set name, its definition, and real values.
const OPTION_SETS = [
  {
    property: "Has Academic Rank",
    set: "Academic Rank",
    definition:
      "The academic rank of staff whose primary responsibility is instruction, research, and/or public service.",
    values: ["Professor", "Associate Professor", "Assistant Professor", "Instructor", "Lecturer", "No Academic Rank"],
  },
  {
    property: "Has Academic Term Designator",
    set: "Academic Term Designator",
    definition: "The academic term for which the data apply.",
    values: ["Fall", "Winter", "Spring", "Summer", "Summer 1", "Summer 2", "Winter Intersession", "Spring Intersession"],
  },
  {
    property: "Has Accessibility Feature Category",
    set: "Accessibility Feature Category",
    definition: "The category of features implemented to enhance accessibility.",
    values: ["Presentation", "Response", "Setting", "Timing"],
  },
  {
    property: "Has Accessibility Feature Application Type",
    set: "Accessibility Feature Application Type",
    definition: "An indication of how this accessibility feature can be applied.",
    values: ["Universal feature", "Designated feature", "Accommodation", "Administrative consideration"],
  },
  {
    property: "Has Academic Award Prerequisite Type",
    set: "Academic Award Prerequisite Type",
    definition: "Prerequisite conditions for earning an academic award.",
    values: ["Status", "Achievement", "Score", "Experience", "Course"],
  },
  {
    property: "Has Academic Award Level Conferred",
    set: "Academic Award Level Conferred",
    definition:
      "An indicator of the category of award conferred by a college, university, or other postsecondary education institution as official recognition for the successful completion of a program of study.",
    values: [
      "Associate's Degree",
      "Bachelor's Degree",
      "Master's Degree",
      "Doctor's Degree-Research/Scholarship",
      "Doctor's Degree-Professional Practice",
      "Postbaccalaureate Certificate",
      "Post-Master's Certificate",
    ],
  },
  {
    property: "Has Academic Honors Type",
    set: "Academic Honors Type",
    definition: "A designation of the type of academic distinctions earned by or awarded to the student.",
    values: [
      "Honor society",
      "Scholarships",
      "Prize awards",
      "Honorable mention",
      "Promotion or advancement",
      "Citizenship award/recognition",
      "Letter of student commendation",
    ],
  },
  {
    property: "Has Active Military Status Indicator",
    set: "Active Military Status Indicator",
    definition:
      "Indicates whether a person is an active member of the active duty forces, national guard, or reserve forces.",
    values: ["Active", "Not Active", "National Guard Or Reserve", "Unknown"],
  },
  {
    property: "Has Admission Consideration Level",
    set: "Admission Consideration Level",
    definition:
      "The level of consideration given a type of admission criteria used at an institution during the selection process.",
    values: ["Required", "Recommended", "Neither Required nor Recommended", "Don't Know"],
  },
  {
    property: "Has Admitted Student",
    set: "Admitted Student",
    definition:
      "Applicant who has been granted an official offer to enroll in a postsecondary institution.",
    values: ["Regular Admit", "Early Action", "Early Decision", "Waitlist Admit", "Conditional Admit", "Early Admit"],
  },
  {
    property: "Has Adult Education Instructional Program Type",
    set: "Adult Education Instructional Program Type",
    definition: "The type of instructional program in which an adult is enrolled.",
    values: [
      "Adult Basic Education",
      "Adult Secondary Education",
      "English as a Second Language/English Language Acquisition Program",
      "Integrated English Literacy and Civics Education",
    ],
  },
  {
    property: "Has Assessment Academic Subject",
    set: "Assessment Academic Subject",
    definition:
      "The description of the academic content or subject area (e.g., arts, mathematics, reading, or a foreign language) being evaluated.",
    values: ["Mathematics", "English", "Writing", "Arts", "Foreign Languages", "Career and Technical Education", "Language arts"],
  },
  {
    property: "Has Assessment Component Type",
    set: "Assessment Component Type",
    definition: "The various components of text that make up the whole of an assessment.",
    values: [
      "Test directions",
      "Assessment item stem",
      "Assessment item body text",
      "Assessment item stimulus",
      "Assessment item possible response options",
    ],
  },
  {
    property: "Has Assessment Content Standard Type",
    set: "Assessment Content Standard Type",
    definition: "An indication as to whether an assessment conforms to a standard.",
    values: ["Statewide standard", "Local standard", "School standard", "Regional standard", "Association standard"],
  },
  {
    property: "Has Assessment Early Learning Developmental Domain",
    set: "Assessment Early Learning Developmental Domain",
    definition:
      "Developmental domains related to early learning and used for assessing a child's kindergarten readiness.",
    values: [
      "Language and Literacy",
      "Cognition and General Knowledge",
      "Physical Well-being and Motor",
      "Social and Emotional Development",
      "Approaches Toward Learning",
    ],
  },
  {
    property: "Has Assessment Item Response Status",
    set: "Assessment Item Response Status",
    definition: "The status of the response for a given item.",
    values: ["Correct", "Incorrect", "Attempted", "In Progress", "Complete", "Viewed", "Not Viewed", "Partial Complete"],
  },
  {
    property: "Has Assessment Item Text Complexity System",
    set: "Assessment Item Text Complexity System",
    definition: "The scaling system used to specify the text complexity of an assessment item.",
    values: [
      "Lexile",
      "Flesch-Kincaid Grade Level",
      "Dale-Chall Readability Formula",
      "SMOG Index",
      "Automated Readability Index",
      "Fry Readability Formula",
      "Flesch Reading Ease Formula",
    ],
  },
  {
    property: "Has Additional Credit Type",
    set: "Additional Credit Type",
    definition:
      "The type of credits or units of value available for the completion of a course in addition to Carnegie Units.",
    values: [
      "Advanced Placement",
      "International Baccalaureate",
      "Dual Credit",
      "Career and Technical Education",
      "State Scholarship",
      "Apprenticeship Credit",
    ],
  },
  {
    property: "Has Adult Education Provider Type",
    set: "Adult Education Provider Type",
    definition: "The type of institution responsible for providing adult education instructional services.",
    values: ["Local Education Agency", "Postsecondary Institution", "Community-Based Organization", "Library", "Correctional Institution"],
  },
  {
    property: "Has Assessment Level for Which Designed",
    set: "Grade Level",
    definition:
      "The typical grade or combination of grade-levels, developmental levels, or age-levels for which an assessment is designed.",
    values: ["Kindergarten", "Seventh grade", "Eighth grade", "Eleventh grade", "Twelfth grade", "Grade 13", "Ungraded", "Infant/toddler", "Adult Education"],
  },
  {
    property: "Has Assessment Identification System",
    set: "Assessment Identification System",
    definition:
      "A coding scheme that is used for identification and record-keeping purposes by schools, social services, or other agencies to refer to an assessment.",
    values: [
      "Federal identification number",
      "District-assigned number",
      "School-assigned number",
      "State-assigned number",
      "Test contractor assigned assessment number",
    ],
  },
  {
    property: "Has Alternate Response Option Type",
    set: "Alternate Response Option Type",
    definition: "The type of alternative method for inputting a response.",
    values: ["Adapted keyboard", "Large keyboard", "Adapted mouse", "Touch screen", "Head wand", "Sticky keys", "Filter keys", "Switches"],
  },
  {
    property: "Has Assessment Accommodation Category",
    set: "Assessment Accommodation Category",
    definition: "A category of accommodations needed for a given assessment.",
    values: [
      "Test response accommodation",
      "Settings accommodations",
      "Scheduling accommodations",
      "Test material accommodations",
      "Test administration accommodation",
      "English learner accommodation",
      "504 accommodation",
    ],
  },
  {
    property: "Has Address Type for Learner or Family",
    set: "Address Type for Learner or Family",
    definition:
      "The type of address listed for a learner or a parent, guardian, family member or related person.",
    values: ["Physical", "Mailing", "Shipping", "On campus", "Off-campus, temporary", "Guardian's address", "Mother's address", "Father's address"],
  },
  {
    property: "Has Assessment Item Interaction Type",
    set: "Assessment Item Interaction Type",
    definition: "The assessment item body interaction type as defined by IMS Global specifications.",
    values: [
      "Choice Interaction",
      "Text Entry Interaction",
      "Extended Text Interaction",
      "Match Interaction",
      "Hotspot Interaction",
      "Media Interaction",
      "Upload Interaction",
      "Inline Choice Interaction",
    ],
  },
];

// CEDS properties (elements) with their verbatim definitions.
const PROPERTIES = [
  { name: "First Name", definition: "The full legal first name given to a person at birth, baptism, or through legal change." },
  { name: "Cohort Year", definition: "The school year in which the student entered the baseline group used for computing completion rates (e.g., high school, program)." },
  { name: "Assessment Item Difficulty", definition: "The percentage of students who answered the item correctly during trial testing of the item." },
  { name: "Instructional Minutes Per Day", definition: "The number of instructional minutes in the day in which the school is normally in session." },
  { name: "Learning Resource URL", definition: "The Uniform Resource Locator where the resource may be accessed, or a proxy for the resource, such as an information page for a commercially available resource." },
  { name: "Student Attendance Rate", definition: "The number of school days during the regular school year the student attended school divided by the maximum number of days the student could have attended school during the regular school year." },
  { name: "Hours Available Per Day", definition: "The number of hours per day the site or classroom is open for children to attend." },
  { name: "Funding Source Percentage", definition: "The proportion or percentage of financial support or resources contributed by a specific funding or revenue stream in relation to the total funding." },
  { name: "Financial Account Description", definition: "The description for the financial account in an organization's accounting system." },
  { name: "Number of Household College Students", definition: "Number of people, including the student, who will attend at least half-time in the current academic year, a program that leads to a college degree or certificate." },
  { name: "Credential Award Evidence URL", definition: "A URL to a page that describes the evidence that the learner met the criteria for attainment of the credential award." },
  { name: "Credential Issuer Revocation List URL", definition: "The URL to a document that includes a list of credential award assertions an issuer has revoked." },
  { name: "Professional Development Session Identifier", definition: "The unique, non-duplicated, identification number assigned by the registry data system for a session of a particular professional development activity." },
  { name: "Alternate Day Name", definition: "An alternate name used for the school day, typically used for the bell schedule (e.g., Blue day, Red day)." },
  { name: "Honors Description", definition: "A description of the type of academic distinctions earned by or awarded to the person." },
  { name: "Learner Activity Title", definition: "The title for work assigned to the learner, which can comprise of learning resources, activities, and assessments." },
  { name: "Assessment Result Descriptive Feedback", definition: "The formative descriptive feedback that was given to a learner based on a scored/evaluated portion of an assessment as recorded in the result entity." },
  { name: "IEP Present Level Preschool Description", definition: "For preschool children, as appropriate, how the disability affects the child's participation in appropriate activities." },
  { name: "Individualized Program NonInclusion Minutes Per Week", definition: "The number of minutes per week that a student with disabilities is served in a special education setting separate from his or her non-disabled peers." },
  { name: "Competency Definition Valid Start Date", definition: "The year, month and day the competency definition was adopted by the jurisdiction in which it was intended to apply." },
  { name: "Building Addition Code", definition: "A unique number or alphanumeric code assigned to a building addition by a school, school system, state, or other agency or entity." },
  { name: "Component or Fixture Useful Life", definition: "The anticipated time (in years) from the time of installation or service that a properly maintained system, component, equipment, or fixture is expected to operate effectively and efficiently." },
  { name: "Course Section Enrollment Status Start Date", definition: "The date on which the enrollment status began related to a student enrolled in an instance of a course." },
  { name: "Installation Date", definition: "The year in which the system, component, equipment, or fixture was originally installed." },
  { name: "Transition Conference Decline Date", definition: "The date the parents declined approval for the transition conference from IDEA Part C to Part B 619 or another early learning program or service." },
  { name: "Supplemental Educational Services Per Pupil Expenditure", definition: "The maximum dollar amount that may be spent per child for expenditures related to supplemental educational services under Title I of the ESEA." },
  { name: "Public School Choice Funds Spent", definition: "The dollar amount spent on transportation for public school choice during the school year under Title I of ESEA as amended, Part A, Section 1116." },
  { name: "Credential Definition Maximum Duration", definition: "The maximum amount of time in minutes it will take to earn the described credential." },
  { name: "Facility Block Number Area", definition: "The informal description of location sometimes used in rural areas, for example, \"from the highway to the railroad tracks.\"" },
  { name: "Assessment Need Volume", definition: "Defines as part of an Assessment Personal Needs Profile the volume of a speech synthesizer." },
];

// CEDS classes (entities) with verbatim descriptions.
const CLASSES = [
  { name: "Credential Definition", description: "Defines a qualification, achievement, personal or organizational quality, or aspect of an identity typically used to indicate suitability." },
  { name: "Credential Issuer", description: "An organization or person that issues a credential." },
  { name: "Credentialing Organization", description: "An institution, organization, federation, or other such group that is responsible for accrediting or endorsing an individual's preparation, skills, or performance." },
  { name: "Early College", description: "An institution in which all students participate in a comprehensive plan that integrates their high school course of study and an intentionally designed authentic postsecondary experience leading to their regular high school diploma, an official college transcript and transferable college credit towards a recognized postsecondary degree or credential." },
  { name: "Early Learning Organization", description: "An organization that provides educational and developmental services to children from birth through the age of kindergarten entry, including but not limited to child care centers, Head Start programs, pre-kindergarten programs, family child care homes, and other settings that support early childhood learning and development." },
  { name: "Early Learning Class Section", description: "A cohort of children receiving services together, or in some cases individually, usually for a predetermined amount of time, with at least one assigned primary teacher." },
  { name: "Contact", description: "An individual within an organization who serves as a point of communication for specific roles or responsibilities." },
  { name: "Incident", description: "The details for an incident involving a student or school." },
  { name: "Location", description: "A location such as a physical address or mailing address." },
  { name: "Affiliated Institution", description: "An institution that has an ongoing, functional relationship with the education institution in order to provide improved educational experiences to an individual and/or the school." },
  { name: "Professional Development Activity", description: "An activity designed for the purpose of developing someone professionally." },
  { name: "Professional Membership Organization", description: "An association or corporation established for the purpose of providing services on a nonprofit basis to its members." },
  { name: "Emergency Response Agency", description: "The local, state, or federal agency that has primary responsibility for responding to an emergency situation." },
  { name: "Postsecondary Student Admission Test", description: "A student's performance on a test prepared and administered by an agency that is independent of any postsecondary education institution and is typically used for admissions purposes." },
  { name: "Membership Full Time Equivalency", description: "Information about the percentage of full-time equivalent work that a person contributes in a specific role for an organization." },
  { name: "Goal Measurement", description: "Information that defines how a goal is to be measured. This may be included in a performance plan, learning plan or IEP." },
  { name: "Data Collection", description: "Data collections track the details of data submissions as part of an organized, time-bound collection event, typically governed by specific deadlines and requirements, to ensure accurate and timely data reporting in a structured system." },
  { name: "Organization Calendar Event", description: "OrganizationCalendarEvent handles scheduled or unscheduled events such as holidays or closings that may interrupt the course section schedule on a specified date." },
  { name: "Role Status", description: "RoleStatus supports cases such as when a student \"applied\" for enrollment in a Course Section, Program, or School/Institution, was \"accepted,\" and then was \"enrolled.\" Each status may have different begin and end dates." },
  { name: "Quarterly Employment Record", description: "Person-level employment and earnings information from quarterly employment and earnings-related data from sources such as State UI Wage Records, the Wage Record Interchange System, or the Federal Employment Data Exchange System (FEDES)." },
  { name: "Peer Rating System", description: "The peer rating / scaling system used to rate a Learning Resource." },
  { name: "Competency Set", description: "CompetencySet supports defining criteria for award or recognition of a credential or micro-credential based on a person's attainment of one or more CompetencyFrameworkItem(s)." },
  { name: "Student Course Section Enrollment", description: "A specific type of Membership that represents a student's enrollment in a specific course section, characterized by properties related to their participation and performance over a defined period of time." },
  { name: "Assessment Registration", description: "Information related to a specific person registered for an Assessment Administration, assigned a specific Assessment Form for participation in one or more Assessment Sessions." },
  { name: "Facility Utilization", description: "The ratio in which a facility is being utilized by the school district." },
  { name: "Postsecondary Price Of Attendance", description: "The price of attendance data for a postsecondary institution and a given session." },
  { name: "IPEDS Finance", description: "Information related to the Integrated Postsecondary Education Data System requirements for postsecondary financial data reporting." },
  { name: "Person Learning Device", description: "Information related to learning devices used by a person." },
  { name: "Individualized Program Service", description: "Information that defines a service that may be delivered to a student through an individualized program." },
  { name: "Early Learning Child Outcome Summary", description: "The Child Outcomes Summary (COS) process is a way for states to measure the progress of preschool and pre-K students receiving IEP services." },
];

// Class -> real member properties (for structure questions).
const CLASS_PROPS = [
  { class: "Postsecondary Price Of Attendance", properties: ["Board Charges", "Tuition - Published", "Room Charges", "Price of Attendance", "Required Student Fees", "Comprehensive Fee"] },
  { class: "Quarterly Employment Record", properties: ["Quarterly Earnings", "Has Employment NAICS Code", "Has Employment Location", "Employment Record Reference Period Start Date"] },
  { class: "Early Learning Enrollment", properties: ["Enrollment Date", "Number of Days in Attendance", "Has Participation in School Food Service Programs", "Has Public School Residence Status"] },
  { class: "Contact", properties: ["Has Primary Contact Indicator", "Has Telephone", "Has Location Address", "Has Person Name", "Has Person Email Address"] },
  { class: "Postsecondary Student Section", properties: ["Has Course Repeat Code", "Number of Credits Attempted", "Course Academic Grade", "Number of Credits Earned", "Course Quality Points Earned"] },
  { class: "Role Status", properties: ["Has Enrollment Status", "Has Postsecondary Enrollment Status", "Status End Date", "Status Start Date"] },
  { class: "Assessment Registration", properties: ["Has Reason Not Tested", "Has Accessibility Feature", "Has Assessment Administration", "Has Assessment Form"] },
  { class: "K12 Student Course Section Mark", properties: ["Mid Term Mark", "Student Course Section Grade Earned", "Marking Period Name", "Grade Value Qualifier"] },
  { class: "Credential Offered", properties: ["Has Credential Definition", "Credential Offered Start Date", "Credential Offered End Date", "Has Credential Issuer"] },
  { class: "Facility Utilization", properties: ["Building Number of Teaching Stations", "Enrollment Capacity", "Building Hours of Public Use Per Week", "Building Net Area of Instructional Space"] },
  { class: "Postsecondary Student Application", properties: ["Size of High School Graduating Class", "High School Student Class Rank", "High School Percentile", "Has Admitted Student", "Has Wait Listed Student"] },
  { class: "Person Learning Device", properties: ["Has Primary Learning Device Away From School", "Has Primary Learning Device Access", "Has Person Digital Access Speed", "Has Primary Learning Device Provider"] },
  { class: "Individualized Program Service", properties: ["Has Method of Service Delivery", "Individualized Program Planned Service Start Date", "Individualized Program Planned Service Duration"] },
  { class: "Organization Calendar Event", properties: ["Calendar Event Date", "Has Calendar Event Type", "Start Time", "End Time", "Calendar Event Day Name"] },
  { class: "Early Learning Facility Licensing", properties: ["Has Facility Licensing Status", "Continuing License Date", "State Licensed Facility Capacity", "Initial License Date"] },
  { class: "Peer Rating System", properties: ["Peer Rating System Maximum Value", "Peer Rating System Optimum Value", "Peer Rating System Name", "Peer Rating System Minimum Value"] },
];

// Authoritative MAPS_TO crosswalks from the graph (CEDS property -> other standard's field).
const MAPPINGS = [
  { ceds: "Middle Name", standard: "SIF", field: "middleName" },
  { ceds: "Address Street Number and Name", standard: "SIF", field: "StreetName" },
  { ceds: "Address Street Number and Name", standard: "CLR (Comprehensive Learner Record)", field: "address" },
  { ceds: "Credential Definition Estimated Duration", standard: "CTDL", field: "Minimum Duration" },
  { ceds: "Learning Resource License URL", standard: "CASE", field: "licenseURI" },
  { ceds: "Credential Definition Keywords", standard: "CASE", field: "conceptKeywords" },
  { ceds: "Rubric URL Reference", standard: "CASE", field: "uri" },
  { ceds: "Academic Award Title", standard: "SIF", field: "Title" },
  { ceds: "Session End Date", standard: "SIF", field: "EndDateTime" },
  { ceds: "Activity Description", standard: "SIF", field: "Description" },
  { ceds: "Has Learning Resource Language", standard: "Edu-API", field: "recordLanguage" },
  { ceds: "Has Standard Occupational Classification", standard: "SOC (O*NET)", field: "occupation codes" },
];

const ALL_STANDARDS = [
  "SIF",
  "Ed-Fi",
  "CTDL",
  "CASE",
  "CLR (Comprehensive Learner Record)",
  "Edu-API",
  "PESC",
  "SOC (O*NET)",
  "Open Badges",
  "LIF",
];

// Hand-checked general knowledge questions about CEDS itself.
const FACT_QUESTIONS = [
  {
    q: "What does CEDS stand for?",
    options: ["Common Education Data Standards", "Central Education Data System", "Common Educational Descriptor Schema", "Consortium for Education Data Sharing"],
    answer: 0,
    explanation: "CEDS is the Common Education Data Standards, a national collaborative effort to develop voluntary, common data standards for education.",
  },
  {
    q: "Which version of the CEDS ontology is loaded in the EDUcore knowledge graph?",
    options: ["14.0.0.0", "7.1", "10.0", "2024.1"],
    answer: 0,
    explanation: "The EDUcore graph carries CEDS Ontology version 14.0.0.0.",
  },
  {
    q: "Roughly how many properties (data elements) does the CEDS v14 ontology define?",
    options: ["About 2,300", "About 250", "About 700", "About 12,000"],
    answer: 0,
    explanation: `CEDS v14 in the EDUcore graph defines ${CEDS_META.propertyCount.toLocaleString()} properties.`,
  },
  {
    q: "Roughly how many classes (entities) does the CEDS v14 ontology define?",
    options: ["About 400", "About 40", "About 1,500", "About 5,000"],
    answer: 0,
    explanation: `CEDS v14 defines ${CEDS_META.classCount} classes in the EDUcore graph.`,
  },
  {
    q: "How many option sets (controlled vocabularies) does CEDS v14 include?",
    options: ["Nearly 1,000", "About 50", "About 100", "Over 10,000"],
    answer: 0,
    explanation: `CEDS v14 includes ${CEDS_META.optionSetCount} option sets containing ${CEDS_META.optionValueCount.toLocaleString()} option values.`,
  },
  {
    q: "In the EDUcore knowledge graph, what distinguishes a MAPS_TO edge from an IMPLIED_MAPPING edge?",
    options: [
      "MAPS_TO is an authoritative, spec-documented crosswalk; IMPLIED_MAPPING is inferred from semantic similarity",
      "MAPS_TO is bidirectional; IMPLIED_MAPPING is one-way",
      "MAPS_TO links classes; IMPLIED_MAPPING links properties",
      "There is no difference; the names are interchangeable",
    ],
    answer: 0,
    explanation: "MAPS_TO edges come from a standard's own documented crosswalks (confidence 1.0). IMPLIED_MAPPING edges are semantically inferred hypotheses.",
  },
  {
    q: "CEDS is a voluntary data standard effort sponsored by which organization?",
    options: [
      "The U.S. Department of Education (National Center for Education Statistics)",
      "IMS Global / 1EdTech",
      "The College Board",
      "UNESCO",
    ],
    answer: 0,
    explanation: "CEDS is sponsored by the National Center for Education Statistics (NCES) at the U.S. Department of Education.",
  },
  {
    q: "Which education spans does CEDS aim to cover?",
    options: [
      "Early learning through postsecondary, adult education, and the workforce",
      "K-12 only",
      "Postsecondary only",
      "Early learning only",
    ],
    answer: 0,
    explanation: "CEDS covers the full P-20W spectrum: early learning, K-12, postsecondary, adult education, and workforce.",
  },
  {
    q: "In CEDS, what is an 'option set'?",
    options: [
      "The controlled list of allowed values for a data element",
      "A group of optional entities",
      "A configuration file for CEDS tools",
      "The set of elements a state may skip",
    ],
    answer: 0,
    explanation: "An option set is the controlled vocabulary — the list of permitted values — attached to a CEDS data element.",
  },
  {
    q: "The CEDS ontology publishes its terms at which persistent URI base?",
    options: ["https://w3id.org/CEDStandards/terms/", "https://ceds.io/schema/", "https://nces.gov/ceds/xml/", "https://schema.org/ceds/"],
    answer: 0,
    explanation: "The CEDS ontology source URI in the graph is https://w3id.org/CEDStandards/terms/.",
  },
];
