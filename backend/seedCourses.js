const mongoose = require('mongoose')
const dotenv = require('dotenv')

const Course = require('./models/Course')

dotenv.config()

mongoose.connect(process.env.MONGO_URI)

const courses = [
  {
    title: 'Complete MERN Stack Bootcamp',
    instructor: 'Muhammad Ali',
    description:
      'Learn MongoDB, Express, React, and Node.js by building real-world projects.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3',
    category: 'Web Development',
    level: 'Beginner',
    duration: '12 Weeks',
    price: 49,
    students: 2400,
    rating: 4.9
  },
  {
    title: 'Advanced React Masterclass',
    instructor: 'Muhammad Ali',
    description:
      'Master React hooks, context API, Redux, and scalable frontend architecture.',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee',
    category: 'Frontend',
    level: 'Intermediate',
    duration: '8 Weeks',
    price: 39,
    students: 1800,
    rating: 4.8
  },
  {
    title: 'Node.js Backend Engineering',
    instructor: 'Muhammad Ali',
    description:
      'Build scalable REST APIs with authentication, MongoDB, and deployment.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c',
    category: 'Backend',
    level: 'Advanced',
    duration: '10 Weeks',
    price: 59,
    students: 1200,
    rating: 4.9
  }
]

async function seedData() {
  try {
    await Course.deleteMany()

    await Course.insertMany(courses)

    console.log('Courses Added')
    process.exit()
  } catch (error) {
    console.log(error)
    process.exit(1)
  }
}

seedData()
