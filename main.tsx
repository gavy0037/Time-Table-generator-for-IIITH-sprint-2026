import React, { useState } from 'react';
import { Search, X, AlertCircle, Moon, Sun } from 'lucide-react';

export default function TimetableGenerator() {
  const [courses, setCourses] = useState([]);
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [conflicts, setConflicts] = useState([]);
  const [filesUploaded, setFilesUploaded] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // All courses extracted from PDFs
  const sampleCourses = [
    // B.Tech I year II Semester - CSE&CSD
    { id: 1, code: 'CS6.201', name: 'Introduction to Software Systems (H)', faculty: 'Anil Nelakanti + Anoop Namboodiri', credits: '1-0-3-2', schedule: [{ day: 'Wednesday', timeSlot: '1', time: '08:30-09:55' }, { day: 'Saturday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 2, code: 'CS1.201', name: 'Data Structures and Algorithms', faculty: 'Lini Thomas + Kshitij Gajjar + Raghavendra', credits: '3-1-3-5', schedule: [{ day: 'Tuesday', timeSlot: '1', time: '08:30-09:55' }, { day: 'Friday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 3, code: 'CS2.201', name: 'Computer Systems Organization', faculty: 'Deepak Gangadhar + Priyesh Shukla + Abhishek Kumar Singh', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '1', time: '08:30-09:55' }, { day: 'Thursday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 4, code: 'CS3.303', name: 'Introduction to IoT', faculty: 'Kavitha V + Suresh Purini', credits: '1-0-3-3', schedule: [{ day: 'Monday', timeSlot: '2', time: '10:05-11:30' }, { day: 'Thursday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 5, code: 'MA2.101', name: 'Linear Algebra', faculty: 'Atul Singh Arora + Siddhartha Das + Gowtham Kurri', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '3', time: '11:40-13:05' }, { day: 'Friday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 6, code: 'OC2.102', name: 'Arts-2 (H1&H2)', faculty: 'Saroja TK (Coordinator)', credits: '2-0-0-2', schedule: [{ day: 'Wednesday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 7, code: 'OC1.102', name: 'Sports-2', faculty: 'Physical Education Centre', credits: '0-2-0-1', schedule: [{ day: 'Saturday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 8, code: 'EC2.103', name: 'Analog Electronic Circuits', faculty: 'Zia Abbas', credits: '3-1-3-5', schedule: [{ day: 'Monday', timeSlot: '2', time: '10:05-11:30' }, { day: 'Thursday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 9, code: 'EC5.102', name: 'Information and Communication', faculty: 'Arti Yardi + Lalitha V', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '3', time: '11:40-13:05' }, { day: 'Thursday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 10, code: 'SC4.102', name: 'Computing in Sciences II (H2)', faculty: 'Abhishek Deshpande', credits: '3-1-0-2', schedule: [{ day: 'Tuesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 11, code: 'SC1.102', name: 'Classical Mechanics (H1)', faculty: 'Diganta Das', credits: '3-1-0-2', schedule: [{ day: 'Tuesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 12, code: 'SC1.101', name: 'Electrodynamics (H2)', faculty: 'Diganta Das', credits: '3-1-0-2', schedule: [{ day: 'Tuesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 13, code: 'SC2.101', name: 'General and Structural Chemistry', faculty: 'Tapan K Sau', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '2', time: '10:05-11:30' }, { day: 'Thursday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 14, code: 'CL1.102', name: 'Introduction to Linguistics II', faculty: 'Aditi Mukherjee', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '2', time: '10:05-11:30' }, { day: 'Thursday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 15, code: 'CL3.101', name: 'Computational Linguistics 1', faculty: 'Parameshwari Krishnamurthy + Manish Shrivastava', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '2', time: '10:05-11:30' }, { day: 'Friday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 16, code: 'CS6.301', name: 'Design and Analysis of Software Systems', faculty: 'Raghu Reddy', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '2', time: '10:05-11:30' }, { day: 'Thursday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 17, code: 'CS7.301', name: 'Machine, Data and Learning', faculty: 'Sujit Gujar + Praveen P', credits: '3-1-0-4', schedule: [{ day: 'Wednesday', timeSlot: '2', time: '10:05-11:30' }, { day: 'Saturday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 18, code: 'HS8.102b', name: 'Intro to Human Sciences', faculty: 'Coordinated by Aniket Alam + Ashwin J', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 19, code: 'SC1.111a', name: 'Science II', faculty: 'Chittaranjan Hens and Prabhakar B', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 20, code: 'OC3.102', name: 'Value Education II (H)', faculty: 'TBD', credits: '0-2-0-2', schedule: [{ day: 'Wednesday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 21, code: 'OC1.104', name: 'Sports-4', faculty: 'Physical Education Centre', credits: '0-2-0-1', schedule: [{ day: 'Friday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 22, code: 'EC5.203', name: 'Communication Theory', faculty: 'Sachin Chaudhari', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '2', time: '10:05-11:30' }, { day: 'Thursday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 23, code: 'EC2.204', name: 'Intro to Processor Architecture (H1)', faculty: 'Deepak Gangadharan', credits: '3-1-0-2', schedule: [{ day: 'Monday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 24, code: 'HS8.102a', name: 'Intro to Human Sciences', faculty: 'Coordinated by Aniket Alam + Ashwin J', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 25, code: 'CS8.301', name: 'Introduction to Information Security (H1)', faculty: 'Ankit Gangwal', credits: '3-1-0-2', schedule: [{ day: 'Monday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 26, code: 'EC5.205', name: 'Introduction to Coding Theory (H2)', faculty: 'Lalitha V', credits: '3-1-0-2', schedule: [{ day: 'Monday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 27, code: 'CS1.305', name: 'Introduction to Algorithms Engineering(H2)', faculty: 'Kishore Kothapalli', credits: '3-1-0-2', schedule: [{ day: 'Tuesday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 28, code: 'CS9.312', name: 'Introduction to Quantum Information and Computation (H1)', faculty: 'Uttam Singh', credits: '3-1-0-2', schedule: [{ day: 'Tuesday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 29, code: 'CS1.306', name: 'Numerical Algorithms (H1)', faculty: 'Pawan Kumar', credits: '3-1-0-2', schedule: [{ day: 'Tuesday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 30, code: 'EC5.207', name: 'The Mathematics of Information: Theory & Application (H1)', faculty: 'Prasad Krishnan', credits: '3-1-0-2', schedule: [{ day: 'Monday', timeSlot: '1', time: '08:30-09:55' }, { day: 'Thursday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 31, code: 'CS6.303', name: 'Foundations for Trustworthy Parallel Computing (H2)', faculty: 'Abhishek Kumar Singh', credits: '3-1-0-2', schedule: [{ day: 'Monday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 32, code: 'CS7.303', name: 'Digital Signal Analysis (H2)', faculty: 'Chiranjeevi Yarra', credits: '3-1-0-2', schedule: [{ day: 'Monday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 33, code: 'CS4.302', name: 'Data Visualisation (H1)', faculty: 'Kamal Karlapalem', credits: '2-0-1-2', schedule: [{ day: 'Friday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 34, code: 'CS9.311', name: 'Introduction to Brain and Cognition (H2)', faculty: 'Bapi Raju S', credits: '3-1-0-2', schedule: [{ day: 'Tuesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 35, code: 'CS7.302', name: 'Computer Graphics (H2)', faculty: 'Raghavendra GS + PJ Narayanan', credits: '3-1-0-2', schedule: [{ day: 'Wednesday', timeSlot: '2', time: '10:05-11:30' }, { day: 'Saturday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 36, code: 'CS3.307', name: 'Performance Modeling of Computer Systems (H1)', faculty: 'Tejas Bodas', credits: '3-1-0-2', schedule: [{ day: 'Tuesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 37, code: 'CS3.302', name: 'Software Programming for Performance (H1)', faculty: 'Suresh Purini', credits: '3-1-0-2', schedule: [{ day: 'Friday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 38, code: 'GS0.301', name: 'Introduction to Spatial Sciences & Technology (H2)', faculty: 'RC Prasad + Kuldeep K', credits: '3-1-0-2', schedule: [{ day: 'Monday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 39, code: 'CS6.402', name: 'Engineering Virtual Reality Systems (H)', faculty: 'Sai Anirudh Karre+Raghu Reddy', credits: '3-1-0-2', schedule: [{ day: 'Friday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 40, code: 'EC4.202', name: 'Intro to Robotics: Perception and Planning (H1)', faculty: 'K Madhava Krishna + Antony Thomas', credits: '3-1-0-2', schedule: [{ day: 'Tuesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 41, code: 'EC5.206', name: 'Foundations of RF and Microwave Sensors (H2)', faculty: 'Andleeb Zahra', credits: '3-1-0-2', schedule: [{ day: 'Friday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 42, code: 'EC2.207', name: 'Intro to VLSI and Embedded Systems (H1)', faculty: 'Aftab Hussain (Coordinator)', credits: '3-1-0-2', schedule: [{ day: 'Tuesday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 43, code: 'SC1.204', name: 'Thermodynamics (H1)', faculty: 'Harjinder Singh', credits: '3-1-0-2', schedule: [{ day: 'Monday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 44, code: 'SC1.205', name: 'Statistical Mechanics (H2)', faculty: 'Marimutu Krishnan', credits: '3-1-0-2', schedule: [{ day: 'Tuesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 45, code: 'SC2.203', name: 'Biomolecular Structures (H1)', faculty: 'Deva Priyakumar', credits: '3-1-0-2', schedule: [{ day: 'Tuesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 46, code: 'SC2.202', name: 'Organic Chemistry (H2)', faculty: 'Prabhakar Bhimalpuram', credits: '3-1-0-2', schedule: [{ day: 'Monday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 47, code: 'SC4.111', name: 'Science Lab II (H)', faculty: 'Tapan Kumar Sau + Chittaranjan Hens', credits: '0-0-3-2', schedule: [{ day: 'Saturday', timeSlot: '4', time: '14:00-17:00' }] },
    { id: 48, code: 'CL2.204', name: 'Language Typology and Universals', faculty: 'Radhika Mamidi', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 49, code: 'CS7.401', name: 'Introduction to NLP', faculty: 'Manish Shrivastava + Parameshwari Krishnamurthy', credits: '3-1-0-4', schedule: [{ day: 'Wednesday', timeSlot: '1', time: '08:30-09:55' }, { day: 'Saturday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 50, code: 'CS8.402', name: 'Information Security Audit and Assurance', faculty: 'Shatrunjay Rawat', credits: '3-1-0-4', schedule: [{ day: 'Wednesday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 51, code: 'CS1.502', name: 'Information-Theoretic Methods in Computer Science', faculty: 'Gowtham Kurri', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 52, code: 'CS1.403', name: 'Compilers', faculty: 'Venkatesh Choppella', credits: '3-1-0-4', schedule: [{ day: 'Friday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 53, code: 'CS7.505', name: 'Computer Vision', faculty: 'Makarand Tapaswi + Charu Sharma', credits: '3-1-0-4', schedule: [{ day: 'Wednesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 54, code: 'CS7.403', name: 'Statistical Methods in AI', faculty: 'Vineet Gandhi + CV Jawahar', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 55, code: 'CS1.408', name: 'Introduction to Game Theory', faculty: 'Sujit Gujar', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 56, code: 'CS1.409', name: 'Quantum Algorithms', faculty: 'Shantanav Chakraborty', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 57, code: 'CS7.405', name: 'Responsible & Safe AI Systems', faculty: 'Ponnurangam Kumaraguru', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 58, code: 'CS5.401', name: 'User Interaction and Usability of Digital Products', faculty: 'Raman Saxena', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 59, code: 'CS4.401', name: 'Data Systems', faculty: 'Kamal Karlapalem', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 60, code: 'CS6.401', name: 'Software Engineering', faculty: 'Karthik Vaidhyanathan', credits: '3-1-0-4', schedule: [{ day: 'Friday', timeSlot: '5', time: '15:35-17:00' }] },
    { id: 61, code: 'CS3.401', name: 'Distributed Systems', faculty: 'Lini Thomas', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 62, code: 'EC4.403', name: 'Robotics: Planning and Navigation', faculty: 'Madhava Krishna K + Antony thomas', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 63, code: 'EC4.404', name: 'Mechatronics System Design', faculty: 'Harikumar K + Antony Thomas', credits: '3-1-0-4', schedule: [{ day: 'Wednesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 64, code: 'EC2.413', name: 'Instrumentation and Devices', faculty: 'Anshu Sarje', credits: '3-1-0-4', schedule: [{ day: 'Friday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 65, code: 'EC2.412', name: 'CMOS Oscillator Design', faculty: 'Abhishek Pullela', credits: '3-1-0-2', schedule: [{ day: 'Monday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 66, code: 'EC2.401', name: 'Analog IC Design', faculty: 'Abhishek Srivastava', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 67, code: 'EC2.502', name: 'Flexible Electronics', faculty: 'Aftab Hussain', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 68, code: 'EC4.402', name: 'Intro to UAV Design', faculty: 'Harikumar K', credits: '3-1-0-4', schedule: [{ day: 'Friday', timeSlot: '5', time: '15:35-17:00' }] },
    { id: 69, code: 'GS2.503', name: 'Spatial Data Sciences', faculty: 'Kuldeep Kurte + KS Rajan', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 70, code: 'CL2.404', name: 'Computational Psycholinguistics', faculty: 'Rajakrishnan P Rajkumar', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 71, code: 'CL5.401', name: 'Topics in SSMT', faculty: 'Chiranjeevi Yarra + Parameswari Krishnamurthy', credits: '3-1-0-4', schedule: [{ day: 'Friday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 72, code: 'EC5.414', name: 'Machine Learning for Communication', faculty: 'Saikiran Bulusu', credits: '3-1-0-4', schedule: [{ day: 'Friday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 73, code: 'EC5.408', name: 'Speech Signal Processing', faculty: 'Anil Kumar Vuppala', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 74, code: 'HS8.101', name: 'Making of Contemporary World', faculty: 'Khaliq Parkar + Angarika Rakshit', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 75, code: 'HS0.201', name: 'Thinking and Knowing in the Human Sciences-I', faculty: 'Saurabh Todariya + Nazia Akhtar', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 76, code: 'HS0.302', name: 'Research Methods in Human Sciences', faculty: 'Anirban Dasgupa + Rajorshi Ray', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 77, code: 'HS7.301', name: 'Science, Technology and Society', faculty: 'Radhika Krishnan', credits: '3-1-0-4', schedule: [{ day: 'Friday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 78, code: 'HS0.305', name: 'Introduction to Philosophy of Technology', faculty: 'Ashwin Jayanti', credits: '3-1-0-4', schedule: [{ day: 'Friday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 79, code: 'HS5.301', name: 'Growth and Development', faculty: 'Anirban Dasgupta', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 80, code: 'HS1.302', name: 'Readings in Russian Literature', faculty: 'Nazia Akhtar', credits: '3-1-0-4', schedule: [{ day: 'Friday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 81, code: 'HS1.301', name: 'Critical Viewing and Reading', faculty: 'Sushmita Banerji', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 82, code: 'HS4.303', name: 'Digital Democracy and Data Governance in the European Union', faculty: 'Aakansha Natani', credits: '3-1-0-4', schedule: [{ day: 'Wednesday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 83, code: 'HS3.303', name: 'Theories and Practices of Nationalism', faculty: 'Aniket Alam', credits: '3-1-0-4', schedule: [{ day: 'Friday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 84, code: 'HS2.304', name: 'Sociology of Platform Economies', faculty: 'Rajorshi Ray', credits: '3-1-0-4', schedule: [{ day: 'Wednesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 85, code: 'HS8.304', name: 'The Digital City', faculty: 'Khaliq Parkar', credits: '3-1-0-4', schedule: [{ day: 'Friday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 86, code: 'HS8.202', name: 'Gender, Culture and Representation', faculty: 'Subha Chakraburtty', credits: '3-1-0-4', schedule: [{ day: 'Wednesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 87, code: 'HS1.209', name: 'Music Language Creativity', faculty: 'TK Saroja', credits: '3-1-0-4', schedule: [{ day: 'Friday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 88, code: 'HS0.203a', name: 'Basics of Ethics (H1 + H2)', faculty: 'Saurabh Todariya + Guest faculty', credits: '3-0-0-2', schedule: [{ day: 'Monday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 89, code: 'HS0.220', name: 'Language and Power (H1)', faculty: 'Priya Prithiviraj', credits: '3-0-0-2', schedule: [{ day: 'Tuesday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 90, code: 'HS0.217', name: 'Ethics and the Digital Society (H1)', faculty: 'Nimmi Rangaswamy', credits: '3-0-0-2', schedule: [{ day: 'Tuesday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 91, code: 'HS0.210', name: 'Literature and the Ethics of telling a Story (H2)', faculty: 'Sushmita Banerji', credits: '3-0-0-2', schedule: [{ day: 'Tuesday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 92, code: 'HS0.218a', name: 'Ethics in Research (H2)', faculty: 'Priyanka Srivastava + Bhaktee Dongaonkar', credits: '3-0-0-2', schedule: [{ day: 'Tuesday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 93, code: 'HS0.215', name: 'AI and Human Rights (H1)', faculty: 'Aakansha Natani', credits: '3-0-0-2', schedule: [{ day: 'Tuesday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 94, code: 'HS0.221', name: 'Constitutional Ethics (H2)', faculty: 'Khaliq Parkar', credits: '3-0-0-2', schedule: [{ day: 'Tuesday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 95, code: 'MA1.404', name: 'Optimization Methods', faculty: 'Naresh Manwani', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 96, code: 'MA1.406', name: 'Advanced Algorithms', faculty: 'Suryajith Ch', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 97, code: 'MA4.303', name: 'Linear Partial Differential Equations and Variational Calculus', faculty: 'Samyadeb Bhattacharya', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 98, code: 'MA4.301', name: 'Differential Equations', faculty: 'Lakshmi Burra', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 99, code: 'MA5.501', name: 'Topics in Discrete Mathematics', faculty: 'Prasad Krishnan', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 100, code: 'MA7.501', name: 'Continuous Variable Quantum Information Theory and Computation', faculty: 'UttamSingh', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 101, code: 'MA8.402', name: 'Mathematics for Finance', faculty: 'Sukrit Mittal', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 102, code: 'SC4.411', name: 'Machine Learning for Natural Sciences', faculty: 'Vinod PK + Deva Priyakumar + Prabhakar B', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 103, code: 'SC2.301', name: 'Physics of Soft Condensed Matter', faculty: 'Marimuthu Krishnan', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 104, code: 'SC2.316', name: 'Molecular Modeling and Simulations', faculty: 'Marimuthu Krishnan + Deva Priyakumar', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 105, code: 'SC3.316', name: 'Mathematical Models in Biology', faculty: 'Abhishek Deshpande', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 106, code: 'SC5.450', name: 'Mathematical Methods in Sciences', faculty: 'Monalisa Patra', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 107, code: 'SC1.420', name: 'Introduction to Particle Physics', faculty: 'Subhadip Mitra', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 108, code: 'SC3.404', name: 'Molecular Biology', faculty: 'Jagan Pongubala', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 109, code: 'SC3.410', name: 'NGS Data Analysis', faculty: 'Nita Parekh', credits: '3-1-0-4', schedule: [{ day: 'Friday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 110, code: 'SC1.308', name: 'The Universe Across Scales', faculty: 'Subhadip Mitra+Chittaranjan Hens+Diganta Das', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 111, code: 'SC2.315', name: 'Molecular Symmetry and Quantum Mechanics', faculty: 'Harjinder Singh', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 112, code: 'CL3.406', name: 'Linguistic Data 3: Data Modeling in ILs (H1)', faculty: 'Rajakrishnan P Rajkumar', credits: '3-1-0-2', schedule: [{ day: 'Tuesday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 113, code: 'CL3.409', name: 'Evaluation Methods for NLP (H2)', faculty: 'Manish Shrivastava + Parameswari Krishnamurthy', credits: '3-1-0-2', schedule: [{ day: 'Tuesday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 114, code: 'CE1.603', name: 'Advanced Structural Analysis', faculty: 'Pravin Kumar Venkat Rao', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 115, code: 'CE1.608', name: 'Analysis & Design of Precast and Prestressed Structures', faculty: 'Shubham Singhal', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 116, code: 'CE1.609', name: 'Analysis and Design of Bridge Infrastructure', faculty: 'Jofin George', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 117, code: 'CE1.601', name: 'Earthquake Engineering', faculty: 'Sunitha P', credits: '3-1-0-4', schedule: [{ day: 'Friday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 118, code: 'CE8.401', name: 'Disaster Management', faculty: 'Jofin George + Shubham Singhal', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 119, code: 'CG3.501', name: 'Cognitive Science and AI', faculty: 'Bapi Raju S', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 120, code: 'CG3.403', name: 'Behavioral Research: Statistical Methods', faculty: 'Vishnu Sreekumar + Bapi Raju S', credits: '3-0-1-4', schedule: [{ day: 'Monday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 121, code: 'CG2.401', name: 'Cognitive Neuroscience', faculty: 'Bhaktee Dongaonkar', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 122, code: 'CG1.403', name: 'Learning and Memory', faculty: 'Bhaktee Dongaonkar', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 123, code: 'CG5.405', name: 'Art, Vision, & Feelings (H2)', faculty: 'Priyanka Srivastava + Shrikant Bharadwaj, LVPEI', credits: '3-1-0-2', schedule: [{ day: 'Monday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 124, code: 'CS6.504', name: 'Law, Technology and Digital Governance', faculty: 'Raman Saxena + G.K. Goswami', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 125, code: 'CS3.404', name: 'Internals of Application Servers', faculty: 'Ramesh Loganathan + Arjun Rajashekar', credits: '3-1-0-4', schedule: [{ day: 'Friday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 126, code: 'CS9.424', name: 'Technology Product Entrepreneurship', faculty: 'Ramesh Loganathan + Prakash Yalla', credits: '3-1-0-4', schedule: [{ day: 'Friday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 127, code: 'CS7.603', name: 'Topics in Reinforcement Learning', faculty: 'Tejas Bodas + Harikumar K', credits: '3-1-0-4', schedule: [{ day: 'Monday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 128, code: 'GS1.401', name: 'Optical Remote Sensing', faculty: 'RC Prasad + Kiran Chand T', credits: '3-1-0-4', schedule: [{ day: 'Friday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 129, code: 'GS3.401', name: 'Geospatial for Sustainable Development', faculty: 'T R Kiran Chand (Faculty Coordinator)', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '3', time: '11:40-13:05' }] },
    { id: 130, code: 'CS0.302', name: 'Computing Tools', faculty: 'Vikram Pudi', credits: '3-1-3-4', schedule: [{ day: 'Tuesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 131, code: 'PD2.422', name: 'Business Finance', faculty: 'Dr. Sarath Babu A (Guest Faculty)', credits: '3-1-0-4', schedule: [{ day: 'Wednesday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 132, code: 'PD1.411', name: 'Product Design Workshop', faculty: 'Prakash Yalla+Raghu Reddy', credits: '3-1-0-4', schedule: [{ day: 'Wednesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 133, code: 'PD2.502', name: 'Product Lifecycle Management', faculty: 'Ravi Warrier', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 134, code: 'PD2.403', name: 'Sustainable Growth Strategy for Startup (H1)', faculty: 'Sridhar Kalyanasundaram', credits: '3-1-0-2', schedule: [{ day: 'Friday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 135, code: 'HS8.305', name: 'Knowing India Through Data (H2)', faculty: 'Angarika Rakshit', credits: '3-1-0-2', schedule: [{ day: 'Monday', timeSlot: '4', time: '14:00-15:25' }] },
    { id: 136, code: 'CS9.433', name: 'Hydro Informatics & Climate Sciences', faculty: 'Shaik Rehana', credits: '3-1-0-4', schedule: [{ day: 'Tuesday', timeSlot: '2', time: '10:05-11:30' }] },
    { id: 137, code: 'EC5.206', name: 'Introduction to Statistical Signal Processing (H2)', faculty: 'Santosh Nannuru', credits: '3-1-0-2', schedule: [{ day: 'Tuesday', timeSlot: '1', time: '08:30-09:55' }] },
    { id: 138, code: 'EC2.202', name: 'Electronics Workshop II', faculty: 'Arti Yardi + Priyesh Shukla', credits: '0-1-3-4', schedule: [{ day: 'Tuesday', timeSlot: '2', time: '10:00-13:00' }] },
  ];

  const timeSlots = [
    { id: '1', time: '08:30-09:55', label: 'Slot 1' },
    { id: '2', time: '10:05-11:30', label: 'Slot 2' },
    { id: '3', time: '11:40-13:05', label: 'Slot 3' },
    { id: '4', time: '14:00-15:25', label: 'Slot 4' },
    { id: '5', time: '15:35-17:00', label: 'Slot 5' },
    { id: '6', time: '17:10-18:40', label: 'Slot 6' }
  ];

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const handleFileUpload = () => {
    setCourses(sampleCourses);
    setFilesUploaded(true);
  };

  const checkTimeConflict = (schedule1, schedule2) => {
    for (let s1 of schedule1) {
      for (let s2 of schedule2) {
        if (s1.day === s2.day && s1.timeSlot === s2.timeSlot) {
          return true;
        }
      }
    }
    return false;
  };

  const findConflicts = (courseId) => {
    const newCourse = courses.find(c => c.id === courseId);
    const conflictList = [];

    selectedCourses.forEach(selectedId => {
      const selectedCourse = courses.find(c => c.id === selectedId);
      if (checkTimeConflict(newCourse.schedule, selectedCourse.schedule)) {
        const conflictSlots = newCourse.schedule.filter(s1 =>
          selectedCourse.schedule.some(s2 => s1.day === s2.day && s1.timeSlot === s2.timeSlot)
        );
        conflictList.push({
          course1: newCourse.code,
          course1Name: newCourse.name,
          course2: selectedCourse.code,
          course2Name: selectedCourse.name,
          slots: conflictSlots
        });
      }
    });

    return conflictList;
  };

  const handleSelectCourse = (courseId) => {
    if (selectedCourses.includes(courseId)) {
      setSelectedCourses(selectedCourses.filter(id => id !== courseId));
      setConflicts(conflicts.filter(c => {
        const courseCodes = courses.filter(co => co.id === courseId).map(co => co.code);
        return !courseCodes.includes(c.course1) && !courseCodes.includes(c.course2);
      }));
    } else {
      const newConflicts = findConflicts(courseId);
      if (newConflicts.length > 0) {
        setConflicts([...conflicts, ...newConflicts]);
      }
      setSelectedCourses([...selectedCourses, courseId]);
    }
  };

  const filteredCourses = courses.filter(course =>
    course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.faculty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedCoursesData = courses.filter(c => selectedCourses.includes(c.id));

  const getTotalCredits = () => {
    return selectedCoursesData.reduce((sum, course) => {
      const credits = parseInt(course.credits.split('-')[3]);
      return sum + credits;
    }, 0);
  };

  return (
    <div className={`min-h-screen transition-colors ${isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-indigo-100'} p-6`}>
      <div className="max-w-7xl mx-auto">
        {/* Header with Theme Toggle */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className={`text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'} mb-2`}>College Timetable Generator</h1>
            <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Select your courses and get a conflict-free timetable</p>
          </div>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-3 rounded-lg transition ${isDarkMode ? 'bg-yellow-500 text-gray-900' : 'bg-gray-800 text-yellow-400'}`}
          >
            {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
          </button>
        </div>

        {!filesUploaded && (
          <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg p-8 mb-8`}>
            <div className="flex flex-col items-center gap-4">
              <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'} font-semibold`}>Load course and timetable data</p>
              <button
                onClick={handleFileUpload}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                Load Sample Data
              </button>
            </div>
          </div>
        )}

        {filesUploaded && (
          <>
            {/* Timetable Section */}
            <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg p-6 mb-8 overflow-x-auto`}>
              <div className="flex justify-between items-center mb-4">
                <h2 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Your Timetable</h2>
                {selectedCoursesData.length > 0 && (
                  <span className="text-sm font-semibold text-indigo-600">
                    Total Credits: {getTotalCredits()}
                  </span>
                )}
              </div>

              {selectedCoursesData.length === 0 ? (
                <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'} text-center py-8`}>Select courses to view your timetable</p>
              ) : (
                <div className="min-w-full overflow-x-auto">
                  <table className="border-collapse text-sm">
                    <thead>
                      <tr>
                        <th className={`border ${isDarkMode ? 'border-gray-600 bg-gray-700' : 'border-gray-300 bg-indigo-100'} p-2 text-center font-semibold min-w-[100px] ${isDarkMode ? 'text-white' : ''}`}>Day</th>
                        {timeSlots.map(slot => (
                          <th key={slot.id} className={`border ${isDarkMode ? 'border-gray-600 bg-gray-700' : 'border-gray-300 bg-indigo-100'} p-2 text-center font-semibold min-w-[150px] ${isDarkMode ? 'text-white' : ''}`}>
                            <div className="font-bold">{slot.time}</div>
                            <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{slot.label}</div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {days.map(day => (
                        <tr key={day}>
                          <td className={`border ${isDarkMode ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300 bg-gray-50'} p-2 font-semibold text-gray-700 text-center`}>
                            {day}
                          </td>
                          {timeSlots.map(slot => {
                            const coursesInSlot = selectedCoursesData.filter(course =>
                              course.schedule.some(s => s.day === day && s.timeSlot === slot.id)
                            );

                            return (
                              <td
                                key={`${day}-${slot.id}`}
                                className={`border ${isDarkMode ? 'border-gray-600 bg-gray-750' : 'border-gray-300'} p-2 text-center`}
                              >
                                {coursesInSlot.map(course => (
                                  <div
                                    key={course.id}
                                    className="bg-indigo-500 text-white rounded p-2 mb-1 text-xs font-semibold break-words hover:bg-indigo-600 transition"
                                  >
                                    <div className="font-bold">{course.code}</div>
                                    <div className="text-xs opacity-90 line-clamp-2">{course.name}</div>
                                  </div>
                                ))}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Search and Conflicts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Search Section */}
              <div className="lg:col-span-1">
                <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg p-6`}>
                  <div className="mb-6">
                    <label className={`block text-sm font-semibold ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Search Courses</label>
                    <div className="relative">
                      <Search className={`absolute left-3 top-3 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} size={20} />
                      <input
                        type="text"
                        placeholder="Search by code, name, or faculty..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'border-gray-300'}`}
                      />
                    </div>
                  </div>

                  <div className={`space-y-2 max-h-96 overflow-y-auto`}>
                    {filteredCourses.length === 0 ? (
                      <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'} text-center py-4`}>No courses found</p>
                    ) : (
                      filteredCourses.map(course => (
                        <div
                          key={course.id}
                          className={`p-3 border rounded-lg cursor-pointer transition ${isDarkMode ? 'border-gray-600 bg-gray-700 hover:bg-gray-600' : 'border-gray-200 hover:bg-blue-50'}`}
                          onClick={() => handleSelectCourse(course.id)}
                        >
                          <div className="flex items-start gap-3">
                            <input
                              type="checkbox"
                              checked={selectedCourses.includes(course.id)}
                              onChange={() => handleSelectCourse(course.id)}
                              className="mt-1 w-4 h-4 text-indigo-600 rounded cursor-pointer"
                            />
                            <div className="flex-1">
                              <p className={`font-semibold text-sm ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>{course.code}</p>
                              <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{course.name}</p>
                              <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>{course.faculty}</p>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Conflicts Section */}
              <div className="lg:col-span-2">
                <div className={`${isDarkMode ? 'bg-gray-800 border-red-900' : 'bg-red-50 border-red-300'} border-l-4 rounded-lg p-6`}>
                  <div className="flex items-start gap-3">
                    <AlertCircle className={`${isDarkMode ? 'text-red-500' : 'text-red-600'} flex-shrink-0`} size={24} />
                    <div className="flex-1">
                      <h3 className={`font-bold mb-3 ${isDarkMode ? 'text-red-400' : 'text-red-800'}`}>
                        {conflicts.length === 0 ? '✓ No Conflicts' : `${conflicts.length} Scheduling Conflict(s) Detected`}
                      </h3>
                      {conflicts.length > 0 && (
                        <div className="space-y-3">
                          {conflicts.map((conflict, idx) => (
                            <div key={idx} className={`text-sm rounded p-3 ${isDarkMode ? 'bg-gray-700 text-red-300' : 'bg-white text-red-700'}`}>
                              <div className="font-semibold mb-1">
                                <span className="text-indigo-600 font-bold">{conflict.course1}</span> ↔ <span className="text-indigo-600 font-bold">{conflict.course2}</span>
                              </div>
                              <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                {conflict.slots.map((s, i) => (
                                  <div key={i}>
                                    {s.day} • {s.time}
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      {conflicts.length === 0 && (
                        <p className={`text-sm ${isDarkMode ? 'text-green-400' : 'text-green-700'}`}>Your selected courses don't have any time conflicts!</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Selected Courses Summary */}
                {selectedCoursesData.length > 0 && (
                  <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg p-6 mt-6`}>
                    <h3 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'} mb-4`}>Selected Courses ({selectedCoursesData.length})</h3>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {selectedCoursesData.map(course => (
                        <div key={course.id} className={`p-3 rounded-lg flex justify-between items-start ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                          <div className="flex-1">
                            <p className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>{course.code}</p>
                            <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{course.name}</p>
                            <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>Credits: {course.credits.split('-')[3]}</p>
                          </div>
                          <button
                            onClick={() => handleSelectCourse(course.id)}
                            className={`ml-2 ${isDarkMode ? 'text-red-400 hover:text-red-300' : 'text-red-500 hover:text-red-700'} transition`}
                          >
                            <X size={18} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
