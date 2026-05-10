const express = require('express')
const router = express.Router()

const Course = require('../models/Course')

// GET ALL COURSES
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find()

    res.status(200).json({
      success: true,
      courses
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

module.exports = router
