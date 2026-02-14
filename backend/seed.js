const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Event = require('./models/Event');

dotenv.config();

const mockEvents = [
    { name: "Bellcorp Tech Summit", organizer: "IT Dept", location: "New York", date: "2026-05-20", description: "Annual tech conference", category: "Conference", capacity: 100 },
    { name: "React Workshop", organizer: "Dev Team", location: "Remote", date: "2026-06-15", description: "Hands-on React training", category: "Workshop", capacity: 50 },
    { name: "Node.js Backend Lab", organizer: "Backend Guild", location: "London", date: "2026-07-10", description: "Scaling APIs", category: "Workshop", capacity: 40 },
    { name: "AI & Machine Learning Expo", organizer: "Data Science Team", location: "San Francisco", date: "2026-08-05", description: "Future of AI", category: "Conference", capacity: 200 },
    { name: "Cloud Infrastructure Seminar", organizer: "DevOps Team", location: "Seattle", date: "2026-04-12", description: "AWS and Azure deep dive", category: "Seminar", capacity: 75 },
    { name: "Full Stack Career Fair", organizer: "HR Dept", location: "Austin", date: "2026-05-30", description: "Hiring for tech roles", category: "Social", capacity: 300 },
    { name: "UI/UX Design Sprint", organizer: "Design Studio", location: "Remote", date: "2026-09-22", description: "Figma and Prototyping", category: "Workshop", capacity: 30 },
    { name: "Cybersecurity Briefing", organizer: "Security Team", location: "Washington D.C.", date: "2026-03-15", description: "Threat landscape 2026", category: "Seminar", capacity: 60 },
    { name: "Blockchain Summit", organizer: "Web3 Group", location: "Miami", date: "2026-10-10", description: "Decentralized future", category: "Conference", capacity: 120 },
    { name: "Agile Leadership Forum", organizer: "PMO Office", location: "Chicago", date: "2026-02-28", description: "Managing modern teams", category: "Seminar", capacity: 45 },
    { name: "Python for Data Analysis", organizer: "Data Lab", location: "Remote", date: "2026-11-05", description: "Pandas and Numpy basics", category: "Workshop", capacity: 80 },
    { name: "DevOps Days", organizer: "Engineering", location: "Boston", date: "2026-06-25", description: "CI/CD automation", category: "Conference", capacity: 150 },
    { name: "Mobile App Hackathon", organizer: "Innovation Hub", location: "Los Angeles", date: "2026-12-01", description: "48-hour coding challenge", category: "Social", capacity: 100 },
    { name: "E-commerce Strategy Meetup", organizer: "Marketing", location: "Denver", date: "2026-05-15", description: "Scaling online sales", category: "Social", capacity: 50 },
    { name: "GraphQL API Design", organizer: "API Guild", location: "Remote", date: "2026-07-20", description: "Efficient data fetching", category: "Workshop", capacity: 40 },
    { name: "Digital Transformation Expo", organizer: "Bellcorp Execs", location: "New York", date: "2026-08-18", description: "Enterprise modernization", category: "Conference", capacity: 250 },
    { name: "Docker & Kubernetes Lab", organizer: "Cloud Team", location: "Remote", date: "2026-09-10", description: "Containerization 101", category: "Workshop", capacity: 60 },
    { name: "FinTech Innovation Panel", organizer: "Finance Dept", location: "Charlotte", date: "2026-04-05", description: "Banking of tomorrow", category: "Seminar", capacity: 100 },
    { name: "Quality Assurance Meetup", organizer: "QA Team", location: "Portland", date: "2026-10-15", description: "Automated testing trends", category: "Social", capacity: 40 },
    { name: "Open Source Contributor Night", organizer: "Community", location: "Remote", date: "2026-11-20", description: "Helping the ecosystem", category: "Social", capacity: 200 }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        await Event.deleteMany({}); // Clear old data
        await Event.insertMany(mockEvents);
        console.log("Database Seeded with 20 events!");
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

seedDB();