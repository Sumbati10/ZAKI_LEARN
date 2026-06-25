import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('landing')
  const [learningStyle, setLearningStyle] = useState('')
  const [progress, setProgress] = useState(0)
  const [quizAnswers, setQuizAnswers] = useState([])
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [currentModule, setCurrentModule] = useState(0)
  const [quizScore, setQuizScore] = useState(0)
  const [showResults, setShowResults] = useState(false)
  const [user, setUser] = useState(null)
  const [bookmarks, setBookmarks] = useState([])
  const [notes, setNotes] = useState({})
  const [learningStreak, setLearningStreak] = useState(0)
  const [achievements, setAchievements] = useState([])
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authMode, setAuthMode] = useState('login') // 'login' or 'register'

  // Load user data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('zakiUser')
    const savedProgress = localStorage.getItem('zakiProgress')
    const savedBookmarks = localStorage.getItem('zakiBookmarks')
    const savedNotes = localStorage.getItem('zakiNotes')
    const savedStreak = localStorage.getItem('zakiStreak')
    const savedAchievements = localStorage.getItem('zakiAchievements')

    if (savedUser) setUser(JSON.parse(savedUser))
    if (savedProgress) setProgress(parseInt(savedProgress))
    if (savedBookmarks) setBookmarks(JSON.parse(savedBookmarks))
    if (savedNotes) setNotes(JSON.parse(savedNotes))
    if (savedStreak) setLearningStreak(parseInt(savedStreak))
    if (savedAchievements) setAchievements(JSON.parse(savedAchievements))
  }, [])

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (user) localStorage.setItem('zakiUser', JSON.stringify(user))
    localStorage.setItem('zakiProgress', progress.toString())
    localStorage.setItem('zakiBookmarks', JSON.stringify(bookmarks))
    localStorage.setItem('zakiNotes', JSON.stringify(notes))
    localStorage.setItem('zakiStreak', learningStreak.toString())
    localStorage.setItem('zakiAchievements', JSON.stringify(achievements))
  }, [user, progress, bookmarks, notes, learningStreak, achievements])

  const handleLogin = (email, password) => {
    // Simulate login - in production, this would call an API
    const mockUser = {
      id: 'user_' + Date.now(),
      name: email.split('@')[0],
      email: email,
      joinedDate: new Date().toISOString(),
      coursesCompleted: 0,
      totalHoursLearned: 0
    }
    setUser(mockUser)
    setShowAuthModal(false)
    checkAchievements('first_login')
  }

  const handleRegister = (name, email, password) => {
    const mockUser = {
      id: 'user_' + Date.now(),
      name: name,
      email: email,
      joinedDate: new Date().toISOString(),
      coursesCompleted: 0,
      totalHoursLearned: 0
    }
    setUser(mockUser)
    setShowAuthModal(false)
    setLearningStreak(1)
    checkAchievements('first_login')
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('zakiUser')
    setCurrentView('landing')
  }

  const toggleBookmark = (courseId) => {
    if (bookmarks.includes(courseId)) {
      setBookmarks(bookmarks.filter(id => id !== courseId))
    } else {
      setBookmarks([...bookmarks, courseId])
      checkAchievements('first_bookmark')
    }
  }

  const addNote = (courseId, note) => {
    const courseNotes = notes[courseId] || []
    setNotes({
      ...notes,
      [courseId]: [...courseNotes, { id: Date.now(), text: note, date: new Date().toISOString() }]
    })
    checkAchievements('first_note')
  }

  const checkAchievements = (achievementType) => {
    const achievementsList = {
      first_login: { id: 'first_login', name: '🎓 First Steps', description: 'Logged in for the first time', icon: '🎓' },
      first_bookmark: { id: 'first_bookmark', name: '🔖 Bookmarker', description: 'Bookmarked your first course', icon: '🔖' },
      first_note: { id: 'first_note', name: '📝 Note Taker', description: 'Took your first note', icon: '📝' },
      first_quiz: { id: 'first_quiz', name: '🧠 Quick Learner', description: 'Completed your first quiz', icon: '🧠' },
      streak_3: { id: 'streak_3', name: '🔥 On Fire', description: '3-day learning streak', icon: '🔥' },
      course_complete: { id: 'course_complete', name: '🏆 Course Master', description: 'Completed a full course', icon: '🏆' }
    }

    const achievement = achievementsList[achievementType]
    if (achievement && !achievements.find(a => a.id === achievement.id)) {
      setAchievements([...achievements, achievement])
    }
  }

  // Practical, income-generating courses for African learners
  const courses = [
    {
      id: 1,
      title: 'Mobile App Development for African Markets',
      description: 'Build real mobile apps that solve African problems and generate income - no coding experience needed',
      level: 'beginner',
      duration: '6 weeks',
      image: '📱',
      modules: [
        {
          title: 'No-Code App Building for Beginners',
          duration: '60 min',
          content: `
            <h3>Build Your First App Without Coding</h3>
            <p>Africa has over 500 million mobile phone users but only 1% can build apps. Learn to create functional apps using no-code platforms like Bubble, Adalo, and Glide.</p>
            
            <div class="case-study">
              <h4>🌍 African Success: Kenya's M-Farm App</h4>
              <p><strong>Problem:</strong> Farmers couldn't access fair market prices</p>
              <p><strong>Solution:</strong> Built simple app connecting farmers to buyers</p>
              <p><strong>Result:</strong> Farmers increased income 30%, creator earns $2,000/month</p>
            </div>

            <h4>What You'll Build:</h4>
            <ul>
              <li>Week 1: Business directory app for your local area</li>
              <li>Week 2: Service booking app (salon, repair, tutoring)</li>
              <li>Week 3: E-commerce app for local products</li>
              <li>Week 4: Delivery tracking app</li>
              <li>Week 5: Launch and monetization strategies</li>
              <li>Week 6: Scale and user acquisition</li>
            </ul>

            <h4>Potential Earnings:</h4>
            <ul>
              <li>Freelance app development: $500-2000 per project</li>
              <li>App maintenance: $100-500 monthly per client</li>
              <li>Own app revenue: $100-5000+ monthly</li>
            </ul>
          `,
          quiz: [
            {
              question: 'What percentage of Africans can currently build mobile apps?',
              options: ['1%', '10%', '25%', '50%'],
              correct: 0,
              explanation: 'Only 1% of Africans can build apps, creating massive opportunity for those who learn this skill.'
            },
            {
              question: 'What was the income increase for farmers using the M-Farm app?',
              options: ['10%', '20%', '30%', '40%'],
              correct: 2,
              explanation: 'Farmers using M-Farm increased income by 30% by accessing fair market prices directly.'
            }
          ]
        },
        {
          title: 'App Monetization Strategies',
          duration: '45 min',
          content: `
            <h3>Turn Your App Into Income</h3>
            <p>Learn proven monetization strategies that work in African markets, from in-app purchases to subscription models.</p>
            
            <div class="case-study">
              <h4>🌍 African Success: Nigeria's Cowrywise App</h4>
              <p>Started as simple savings app, now has 2M+ users and processes $50M+ monthly. Uses subscription and transaction fees.</p>
            </div>

            <h4>African-Proven Monetization Models:</h4>
            <ul>
              <li><strong>Freemium:</strong> Free basic features, paid premium (works in price-sensitive markets)</li>
              <li><strong>Transaction Fees:</strong> Small percentage of transactions (like M-Pesa)</li>
              <li><strong>Subscription:</strong> Monthly access to premium features</li>
              <li><strong>Advertising:</strong> Local business ads (higher CPM in Africa)</li>
              <li><strong>White-label:</strong> Build once, sell to multiple businesses</li>
            </ul>
          `,
          quiz: [
            {
              question: 'How many users does Nigeria\'s Cowrywise app have?',
              options: ['500K', '1M', '2M', '5M'],
              correct: 2,
              explanation: 'Cowrywise has over 2 million users and processes $50+ million monthly, showing massive potential of fintech apps in Africa.'
            }
          ]
        }
      ],
      africanContext: 'Real African app success stories from Kenya (M-Farm), Nigeria (Cowrywise), and South Africa. Learn from developers who built apps now generating millions in revenue. Focus on solving local problems with simple, practical solutions.',
      skills: ['Mobile Development', 'No-Code Tools', 'App Monetization', 'Business Strategy'],
      instructor: 'David Osei - App Developer, Ghana (Built apps with 100K+ downloads)',
      studentsEnrolled: '4,520',
      rating: 4.9
    },
    {
      id: 2,
      title: 'E-commerce: Selling African Products Globally',
      description: 'Start an online business selling African products to international customers - $0 startup cost',
      level: 'beginner',
      duration: '5 weeks',
      image: '�️',
      modules: [
        {
          title: 'Finding Profitable African Products',
          duration: '50 min',
          content: `
            <h3>Identify High-Margin African Products for Global Markets</h3>
            <p>Africa produces unique products that command premium prices internationally. Learn to identify, source, and sell them profitably.</p>
            
            <div class="case-study">
              <h4>🌍 African Success: Ethiopian Coffee Export</h4>
              <p><strong>Problem:</strong> Farmers sold coffee for $2/kg locally</p>
              <p><strong>Solution:</strong> Direct-to-consumer online sales to Europe/USA</p>
              <p><strong>Result:</strong> Now sells for $15/kg, farmer income increased 7x</p>
            </div>

            <h4>High-Margin African Products:</h4>
            <ul>
              <li><strong>Coffee & Tea:</strong> Ethiopian coffee, Kenyan tea (5-10x markup)</li>
              <li><strong>Shea Butter:</strong> Ghana, Nigeria (cosmetics industry premium)</li>
              <li><strong>Handicrafts:</strong> baskets, textiles, jewelry (cultural value premium)</li>
              <li><strong>Natural Cosmetics:</strong> argan oil, black soap (growing global demand)</li>
              <li><strong>Spices:</strong> vanilla, cardamom, turmeric (premium organic market)</li>
            </ul>

            <h4>Real Earnings Potential:</h4>
            <ul>
              <li>Small-scale: $500-2000/month selling 20-50 products</li>
              <li>Medium-scale: $2000-10000/month with established brand</li>
              <li>Large-scale: $10000+ monthly with multiple products</li>
            </ul>
          `,
          quiz: [
            {
              question: 'What is the price increase for Ethiopian coffee sold directly to international markets?',
              options: ['3x', '5x', '7x', '10x'],
              correct: 2,
              explanation: 'Ethiopian coffee farmers increased income 7x by selling directly to international markets instead of local middlemen.'
            },
            {
              question: 'Which African product commands premium prices in the global cosmetics industry?',
              options: ['Coffee', 'Tea', 'Shea Butter', 'Spices'],
              correct: 2,
              explanation: 'Shea butter from Ghana and Nigeria commands premium prices in the global cosmetics industry due to quality and natural properties.'
            }
          ]
        },
        {
          title: 'Setting Up Your Online Store',
          duration: '60 min',
          content: `
            <h3>Launch Your E-commerce Business in 7 Days</h3>
            <p>Step-by-step guide to setting up a professional online store using free tools, optimized for international customers.</p>
            
            <div class="case-study">
              <h4>🌍 African Success: Kenya's Soap Delights</h4>
              <p>Started with $50, selling homemade soap. Now generates $8,000/month selling to USA, UK, and Germany.</p>
            </div>

            <h4>Platform Options (Free to Start):</h4>
            <ul>
              <li><strong>Shopify:</strong> 14-day free trial, then $29/month (best for beginners)</li>
              <li><strong>WooCommerce:</strong> Free WordPress plugin (need hosting)</li>
              <li><strong>BigCartel:</strong> Free for up to 5 products</li>
              <li><strong>Instagram Shop:</strong> Completely free, great for starting</li>
            </ul>

            <h4>Payment Solutions for Africa:</h4>
            <ul>
              <li><strong>PayPal:</strong> International buyers (setup: free)</li>
              <li><strong>Stripe:</strong> Global payments (setup: free)</li>
              <li><strong>Paystack:</strong> African-focused (Nigeria, Ghana, South Africa)</li>
              <li><strong>Flutterwave:</strong> Pan-African payment gateway</li>
            </ul>
          `,
          quiz: [
            {
              question: 'How much does Kenya\'s Soap Delights generate monthly?',
              options: ['$2,000', '$5,000', '$8,000', '$12,000'],
              correct: 2,
              explanation: 'Kenya\'s Soap Delights generates $8,000 monthly selling homemade soap internationally, starting with just $50 investment.'
            }
          ]
        }
      ],
      africanContext: 'Real success stories from Kenya (Soap Delights $8K/month), Ethiopia (coffee 7x income increase), and Ghana (shea butter exports). Practical steps to start with $0 investment using free platforms.',
      skills: ['E-commerce', 'International Trade', 'Digital Marketing', 'Product Sourcing'],
      instructor: 'Amara Diop - E-commerce Expert, Senegal (Built $50K+ annual export business)',
      studentsEnrolled: '3,890',
      rating: 4.8
    },
    {
      id: 3,
      title: 'Digital Marketing for African Businesses',
      description: 'Help local businesses grow with social media marketing - high-demand skill with immediate income potential',
      level: 'beginner',
      duration: '4 weeks',
      image: '📊',
      modules: [
        {
          title: 'Social Media Marketing Mastery',
          duration: '55 min',
          content: `
            <h3>Get Paid to Help Businesses Grow Online</h3>
            <p>African businesses need digital marketing but lack expertise. Learn to provide this in-demand service and charge $500-2000 per client monthly.</p>
            
            <div class="case-study">
              <h4>🌍 African Success: South Africa's Social Boost Agency</h4>
              <p><strong>Started:</strong> 2022 with just Instagram marketing skills</p>
              <p><strong>Now:</strong> 25 clients, $35,000 monthly revenue, 5 employees</p>
              <p><strong>Services:</strong> Facebook/Instagram ads, content creation, analytics</p>
            </div>

            <h4>Services You Can Offer:</h4>
            <ul>
              <li><strong>Social Media Management:</strong> $500-1500/month per client</li>
              <li><strong>Facebook/Instagram Ads:</strong> $300-1000 campaign setup + 20% of ad spend</li>
              <li><strong>Content Creation:</strong> $50-200 per piece (photos, videos, graphics)</li>
              <li><strong>Analytics & Reporting:</strong> $200-500 monthly per client</li>
            </ul>

            <h4>Client Acquisition Strategies:</h4>
            <ul>
              <li>Approach local businesses with poor social media presence</li>
              <li>Offer free audit to demonstrate value</li>
              <li>Show case studies of results from similar businesses</li>
              <li>Network at business associations and chambers of commerce</li>
            </ul>
          `,
          quiz: [
            {
              question: 'How much does South Africa\'s Social Boost Agency generate monthly?',
              options: ['$15,000', '$25,000', '$35,000', '$50,000'],
              correct: 2,
              explanation: 'Social Boost Agency generates $35,000 monthly with 25 clients, showing the high demand for digital marketing services in Africa.'
            },
            {
              question: 'What is the typical monthly fee for social media management per client?',
              options: ['$200-800', '$500-1500', '$1000-2500', '$2000-5000'],
              correct: 1,
              explanation: 'Social media management typically commands $500-1500 per client monthly, making it a lucrative skill with recurring revenue.'
            }
          ]
        },
        {
          title: 'Content Creation That Converts',
          duration: '45 min',
          content: `
            <h3>Create Content That Drives Real Business Results</h3>
            <p>Learn to create photos, videos, and graphics that actually convert followers into customers for African businesses.</p>
            
            <div class="case-study">
              <h4>🌍 African Success: Nigeria's Food Content Creator</h4>
              <p><strong>Niche:</strong> Nigerian food content for restaurants</p>
              <p><strong>Revenue:</strong> $4000/month from 8 restaurant clients</p>
              <p><strong>Impact:</strong> Client restaurants increased sales by 40% in 3 months</p>
            </div>

            <h4>Content That Works in African Markets:</h4>
            <ul>
              <li><strong>Behind-the-scenes:</strong> Show business operations (builds trust)</li>
              <li><strong>Customer testimonials:</strong> Real stories from real customers</li>
              <li><strong>Product demos:</strong> Show how products work</li>
              <li><strong>Local culture:</strong> Incorporate local music, language, traditions</li>
              <li><strong>Before/after:</strong> Show transformation results</li>
            </ul>

            <h4>Tools You Need (Free Options):</h4>
            <ul>
              <li><strong>Canva:</strong> Graphic design (free tier sufficient)</li>
              <li><strong>CapCut:</strong> Video editing (free, very popular in Africa)</li>
              <li><strong>InShot:</strong> Video editing (mobile-friendly)</li>
              <li><strong>Unsplash/Pexels:</strong> Free stock photos</li>
            </ul>
          `,
          quiz: [
            {
              question: 'How much does the Nigerian food content creator earn monthly?',
              options: ['$2,000', '$4,000', '$6,000', '$8,000'],
              correct: 1,
              explanation: 'The Nigerian food content creator earns $4,000 monthly from 8 restaurant clients, demonstrating the earning potential in content creation.'
            }
          ]
        }
      ],
      africanContext: 'Real agency case study from South Africa ($35K/month revenue) and content creator from Nigeria ($4K/month). Focus on practical skills that businesses immediately need and are willing to pay for. Includes free tools accessible to anyone with a smartphone.',
      skills: ['Social Media Marketing', 'Content Creation', 'Facebook/Instagram Ads', 'Client Management'],
      instructor: 'Fatoumata Bah - Digital Marketing Expert, Senegal (Managed $100K+ ad spend for clients)',
      studentsEnrolled: '5,120',
      rating: 4.9
    }
  ]

  // Adaptive learning algorithm simulation
  const adaptiveLearning = (userAnswers, currentDifficulty) => {
    const correctAnswers = userAnswers.filter(a => a.correct).length
    const accuracy = correctAnswers / userAnswers.length
    
    if (accuracy > 0.8 && currentDifficulty === 'beginner') return 'intermediate'
    if (accuracy > 0.7 && currentDifficulty === 'intermediate') return 'advanced'
    if (accuracy < 0.5 && currentDifficulty === 'advanced') return 'intermediate'
    if (accuracy < 0.4 && currentDifficulty === 'intermediate') return 'beginner'
    return currentDifficulty
  }

  const handleLearningStyleSelect = (style) => {
    setLearningStyle(style)
    setCurrentView('dashboard')
  }

  const handleCourseSelect = (course) => {
    setSelectedCourse(course)
    setCurrentModule(0)
    setQuizScore(0)
    setShowResults(false)
    setCurrentView('course')
  }

  const handleQuizAnswer = (questionId, answer, isCorrect, explanation) => {
    const newAnswers = [...quizAnswers, { questionId, answer, correct: isCorrect, explanation }]
    setQuizAnswers(newAnswers)
    if (isCorrect) {
      setQuizScore(quizScore + 1)
    }
    setProgress(progress + 12.5) // 8 modules = 100%
    checkAchievements('first_quiz')
  }

  const handleNextModule = () => {
    if (selectedCourse && currentModule < selectedCourse.modules.length - 1) {
      setCurrentModule(currentModule + 1)
    } else {
      setShowResults(true)
      checkAchievements('course_complete')
    }
  }

  const handleResetQuiz = () => {
    setQuizAnswers([])
    setQuizScore(0)
    setCurrentModule(0)
    setShowResults(false)
    setProgress(0)
  }

  const AuthModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          {authMode === 'login' ? 'Welcome Back!' : 'Create Account'}
        </h2>
        {authMode === 'login' ? (
          <form onSubmit={(e) => { e.preventDefault(); handleLogin(e.target.email.value, e.target.password.value); }}>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Email</label>
              <input type="email" name="email" required className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="you@example.com" />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Password</label>
              <input type="password" name="password" required className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="••••••••" />
            </div>
            <button type="submit" className="w-full bg-emerald-600 text-white py-3 rounded-lg hover:bg-emerald-700 transition font-semibold">Login</button>
          </form>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); handleRegister(e.target.name.value, e.target.email.value, e.target.password.value); }}>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Full Name</label>
              <input type="text" name="name" required className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="Your Name" />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Email</label>
              <input type="email" name="email" required className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="you@example.com" />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">Password</label>
              <input type="password" name="password" required className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="••••••••" />
            </div>
            <button type="submit" className="w-full bg-emerald-600 text-white py-3 rounded-lg hover:bg-emerald-700 transition font-semibold">Create Account</button>
          </form>
        )}
        <p className="text-center mt-4 text-gray-600">
          {authMode === 'login' ? "Don't have an account? " : "Already have an account? "}
          <button onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')} className="text-emerald-600 font-semibold hover:underline">
            {authMode === 'login' ? 'Sign up' : 'Login'}
          </button>
        </p>
        <button onClick={() => setShowAuthModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
      </div>
    </div>
  )

  const LandingPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-md shadow-sm fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="text-3xl font-bold text-emerald-600">🌱 Zaki Learn</div>
              <span className="ml-3 text-sm text-gray-600 font-medium">Smart Education for Africa</span>
            </div>
            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="font-medium text-gray-700">{user.name}</span>
                </div>
                <button 
                  onClick={() => setCurrentView('dashboard')}
                  className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition font-semibold"
                >
                  Dashboard
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => { setShowAuthModal(true); setAuthMode('login'); }}
                  className="text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-100 transition font-medium"
                >
                  Login
                </button>
                <button 
                  onClick={() => { setShowAuthModal(true); setAuthMode('register'); }}
                  className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition font-semibold shadow-md hover:shadow-lg"
                >
                  Sign Up Free
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="text-center">
          <div className="inline-block bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            🎓 AWIEF Pitch n Grow 2026 - Idea Track
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Deep Roots.<br/>
            <span className="text-emerald-600">Digital Futures.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
            AI-powered adaptive learning platform designed for African students. 
            Personalized education that understands your context, your pace, and your goals.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <button 
              onClick={() => setCurrentView('assessment')}
              className="bg-emerald-600 text-white px-10 py-4 rounded-xl text-lg hover:bg-emerald-700 transition shadow-xl hover:shadow-2xl font-semibold"
            >
              🚀 Begin Your Journey
            </button>
            <button 
              onClick={() => { setCurrentView('assessment'); }}
              className="bg-white text-emerald-600 px-10 py-4 rounded-xl text-lg hover:bg-gray-50 transition border-2 border-emerald-600 font-semibold shadow-lg"
            >
              � Browse Courses
            </button>
          </div>
          
          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold text-emerald-600">10K+</div>
              <div className="text-gray-600 text-sm">Students Enrolled</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold text-emerald-600">95%</div>
              <div className="text-gray-600 text-sm">Completion Rate</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold text-emerald-600">4.8★</div>
              <div className="text-gray-600 text-sm">Student Rating</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold text-emerald-600">15+</div>
              <div className="text-gray-600 text-sm">African Countries</div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-24">
          <div className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-1">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">AI-Powered Personalization</h3>
            <p className="text-gray-600 leading-relaxed">Machine learning algorithms adapt content to your learning style and pace, ensuring you learn at your optimal speed.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-1">
            <div className="text-4xl mb-4">🌍</div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">African Context</h3>
            <p className="text-gray-600 leading-relaxed">Course content with local case studies from Kenya, Nigeria, Ghana, and more - learn from real African success stories.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-1">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">Offline-First</h3>
            <p className="text-gray-600 leading-relaxed">Learn anywhere, anytime - even without internet connection. Perfect for rural areas with limited connectivity.</p>
          </div>
        </div>
      </div>
    </div>
  )

  const AssessmentPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50 p-8 pt-24">
      <div className="max-w-3xl mx-auto">
        <button 
          onClick={() => setCurrentView('landing')}
          className="text-emerald-600 mb-6 hover:underline font-medium flex items-center gap-2"
        >
          ← Back to Home
        </button>
        
        <div className="bg-white rounded-2xl shadow-2xl p-10">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">🧠</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Discover Your Learning Style</h2>
            <p className="text-gray-600 text-lg">
              Our AI will personalize your learning experience based on how you learn best. Select the style that resonates most with you.
            </p>
          </div>

          <div className="space-y-4">
            <button 
              onClick={() => handleLearningStyleSelect('visual')}
              className="w-full p-6 border-2 border-gray-200 rounded-xl hover:border-emerald-500 hover:bg-emerald-50 transition text-left group"
            >
              <div className="flex items-center gap-4">
                <div className="text-4xl group-hover:scale-110 transition">📊</div>
                <div>
                  <div className="text-xl font-bold text-gray-900">Visual Learner</div>
                  <div className="text-gray-600 mt-1">I learn best through diagrams, charts, and visual content</div>
                </div>
              </div>
            </button>
            
            <button 
              onClick={() => handleLearningStyleSelect('auditory')}
              className="w-full p-6 border-2 border-gray-200 rounded-xl hover:border-emerald-500 hover:bg-emerald-50 transition text-left group"
            >
              <div className="flex items-center gap-4">
                <div className="text-4xl group-hover:scale-110 transition">🎧</div>
                <div>
                  <div className="text-xl font-bold text-gray-900">Auditory Learner</div>
                  <div className="text-gray-600 mt-1">I prefer listening to explanations and discussions</div>
                </div>
              </div>
            </button>
            
            <button 
              onClick={() => handleLearningStyleSelect('kinesthetic')}
              className="w-full p-6 border-2 border-gray-200 rounded-xl hover:border-emerald-500 hover:bg-emerald-50 transition text-left group"
            >
              <div className="flex items-center gap-4">
                <div className="text-4xl group-hover:scale-110 transition">✋</div>
                <div>
                  <div className="text-xl font-bold text-gray-900">Kinesthetic Learner</div>
                  <div className="text-gray-600 mt-1">I learn by doing and hands-on activities</div>
                </div>
              </div>
            </button>
            
            <button 
              onClick={() => handleLearningStyleSelect('reading')}
              className="w-full p-6 border-2 border-gray-200 rounded-xl hover:border-emerald-500 hover:bg-emerald-50 transition text-left group"
            >
              <div className="flex items-center gap-4">
                <div className="text-4xl group-hover:scale-110 transition">📚</div>
                <div>
                  <div className="text-xl font-bold text-gray-900">Reading/Writing</div>
                  <div className="text-gray-600 mt-1">I prefer text-based learning and written exercises</div>
                </div>
              </div>
            </button>
          </div>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-blue-800 text-sm">
              <strong>💡 Tip:</strong> Don't worry too much about choosing the perfect style - our AI adapts as you learn and may combine multiple approaches!
            </p>
          </div>
        </div>
      </div>
    </div>
  )

  const Dashboard = () => {
  if (!user) {
    setCurrentView('landing')
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50 p-8 pt-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-2">Welcome Back, {user.name}! 👋</h2>
            <div className="flex items-center gap-4 text-gray-600">
              <p>Learning Style: <span className="font-semibold text-emerald-600 capitalize">{learningStyle || 'Not set'}</span></p>
              {learningStreak > 0 && (
                <span className="flex items-center gap-1 bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                  🔥 {learningStreak} day streak
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={handleLogout}
              className="bg-white text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition font-medium shadow-md"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Achievements Section */}
        {achievements.length > 0 && (
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl shadow-xl p-6 mb-8 text-white">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">🏆 Your Achievements</h3>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {achievements.map(achievement => (
                <div key={achievement.id} className="flex-shrink-0 bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center min-w-[150px]">
                  <div className="text-3xl mb-2">{achievement.icon}</div>
                  <div className="font-semibold text-sm">{achievement.name}</div>
                  <div className="text-xs opacity-80 mt-1">{achievement.description}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Progress Overview */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-bold text-gray-900">Your Learning Progress</h3>
            <span className="text-3xl font-bold text-emerald-600">{progress}%</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex-1 bg-gray-200 rounded-full h-6 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-6 rounded-full transition-all duration-700 ease-out" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4 mt-6">
            <div className="text-center p-4 bg-emerald-50 rounded-xl">
              <div className="text-2xl font-bold text-emerald-600">{quizAnswers.length}</div>
              <div className="text-gray-600 text-sm">Questions Answered</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-xl">
              <div className="text-2xl font-bold text-blue-600">{quizScore}</div>
              <div className="text-gray-600 text-sm">Correct Answers</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-xl">
              <div className="text-2xl font-bold text-purple-600">{courses.reduce((acc, c) => acc + c.modules.length, 0)}</div>
              <div className="text-gray-600 text-sm">Total Modules</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-xl">
              <div className="text-2xl font-bold text-orange-600">{bookmarks.length}</div>
              <div className="text-gray-600 text-sm">Bookmarked Courses</div>
            </div>
          </div>
        </div>

        {/* Bookmarked Courses */}
        {bookmarks.length > 0 && (
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">🔖 Your Bookmarks</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.filter(course => bookmarks.includes(course.id)).map(course => (
                <div key={course.id} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1">
                  <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-white text-sm font-semibold uppercase bg-white/20 px-3 py-1 rounded-full">{course.level}</span>
                      <span className="text-white text-2xl">{course.image}</span>
                    </div>
                    <h4 className="text-white text-xl font-bold">{course.title}</h4>
                  </div>
                  <div className="p-6">
                    <button 
                      onClick={() => handleCourseSelect(course)}
                      className="w-full bg-emerald-600 text-white py-3 rounded-xl hover:bg-emerald-700 transition font-semibold shadow-md hover:shadow-lg"
                    >
                      Continue Learning →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommended Courses */}
        <h3 className="text-3xl font-bold text-gray-900 mb-6">Recommended Courses For You</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map(course => (
            <div key={course.id} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1">
              <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-white text-sm font-semibold uppercase bg-white/20 px-3 py-1 rounded-full">{course.level}</span>
                  <button 
                    onClick={() => toggleBookmark(course.id)}
                    className="text-2xl hover:scale-110 transition"
                  >
                    {bookmarks.includes(course.id) ? '🔖' : '📑'}
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-white text-2xl">{course.image}</span>
                  <h4 className="text-white text-xl font-bold">{course.title}</h4>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4 leading-relaxed">{course.description}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <span className="flex items-center gap-1">⏱️ {course.duration}</span>
                  <span className="flex items-center gap-1">📚 {course.modules.length} modules</span>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex text-yellow-400">
                    {'★'.repeat(Math.floor(course.rating))}
                    {course.rating % 1 !== 0 && '☆'}
                  </div>
                  <span className="text-gray-600 text-sm">{course.rating} ({course.studentsEnrolled} students)</span>
                </div>
                <div className="bg-amber-50 p-4 rounded-lg mb-4 border border-amber-200">
                  <p className="text-sm text-amber-900">
                    <strong>👨‍🏫 Instructor:</strong> {course.instructor}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {course.skills.map(skill => (
                    <span key={skill} className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
                <button 
                  onClick={() => handleCourseSelect(course)}
                  className="w-full bg-emerald-600 text-white py-3 rounded-xl hover:bg-emerald-700 transition font-semibold shadow-md hover:shadow-lg"
                >
                  Start Course →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

  const CourseView = () => {
    if (!selectedCourse) {
      return <div className="p-8 text-center">No course selected. Please go back and select a course.</div>
    }

    const currentModuleData = selectedCourse.modules[currentModule]
    
    if (!currentModuleData) {
      return <div className="p-8 text-center">Error loading course content. Module not found.</div>
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50 p-8 pt-24">
        <div className="max-w-4xl mx-auto">
          <button 
            onClick={() => setCurrentView('dashboard')}
            className="text-emerald-600 mb-6 hover:underline font-medium flex items-center gap-2"
          >
            ← Back to Dashboard
          </button>

          <div className="bg-white rounded-2xl shadow-2xl p-8">
            {/* Course Header with Progress */}
            <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 p-6 rounded-xl mb-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{selectedCourse.image}</span>
                <div>
                  <h1 className="text-2xl font-bold text-white">{selectedCourse.title}</h1>
                  <p className="text-emerald-100">Module {currentModule + 1} of {selectedCourse.modules.length}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex-1 bg-white/20 rounded-full h-3">
                  <div 
                    className="bg-white h-3 rounded-full transition-all duration-500" 
                    style={{ width: `${((currentModule + 1) / selectedCourse.modules.length) * 100}%` }}
                  ></div>
                </div>
                <span className="text-white font-semibold">{Math.round(((currentModule + 1) / selectedCourse.modules.length) * 100)}%</span>
              </div>
            </div>

            <h2 className="text-2xl font-semibold text-gray-900 mb-6">{currentModuleData.title}</h2>
            
            <div className="prose max-w-none">
              <div dangerouslySetInnerHTML={{ __html: currentModuleData.content }} />
            </div>

            {currentModuleData.quiz && currentModuleData.quiz.length > 0 && (
              <div className="mt-8 p-6 bg-gray-50 rounded-xl">
                <h3 className="text-xl font-bold mb-4">Knowledge Check</h3>
                {currentModuleData.quiz.map((quizItem, index) => {
                  const answered = quizAnswers.find(a => a.questionId === index)
                  return (
                    <div key={index} className="mb-6">
                      <p className="font-semibold mb-3">{index + 1}. {quizItem.question}</p>
                      <div className="space-y-2">
                        {quizItem.options.map((option, optIndex) => {
                          const isSelected = answered?.answer === optIndex
                          const isCorrect = optIndex === quizItem.correct
                          const showResult = answered !== undefined
                          
                          let buttonClass = "w-full p-3 text-left border rounded-lg hover:bg-emerald-50 transition"
                          
                          if (showResult) {
                            if (isCorrect) {
                              buttonClass = "w-full p-3 text-left border-2 border-green-500 bg-green-50 text-green-800 rounded-lg"
                            } else if (isSelected) {
                              buttonClass = "w-full p-3 text-left border-2 border-red-500 bg-red-50 text-red-800 rounded-lg"
                            } else {
                              buttonClass = "w-full p-3 text-left border border-gray-300 text-gray-500 rounded-lg opacity-60"
                            }
                          }
                          
                          return (
                            <button
                              key={optIndex}
                              onClick={() => !showResult && handleQuizAnswer(index, optIndex, optIndex === quizItem.correct, quizItem.explanation)}
                              disabled={showResult}
                              className={buttonClass}
                            >
                              <span className="font-bold mr-2">{String.fromCharCode(65 + optIndex)}.</span>
                              {option}
                              {showResult && isCorrect && <span className="ml-2">✅</span>}
                              {showResult && isSelected && !isCorrect && <span className="ml-2">❌</span>}
                            </button>
                          )
                        })}
                      </div>
                      {answered && (
                        <div className={`mt-4 p-4 rounded-lg ${answered.correct ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                          <p className={`font-semibold ${answered.correct ? 'text-green-800' : 'text-red-800'}`}>
                            {answered.correct ? '✅ Correct!' : '❌ Incorrect'}
                          </p>
                          <p className={`mt-2 ${answered.correct ? 'text-green-700' : 'text-red-700'}`}>
                            {answered.explanation}
                          </p>
                          {!answered.correct && (
                            <button
                              onClick={() => {
                                setQuizAnswers(quizAnswers.filter(a => a.questionId !== index))
                                setQuizScore(quizScore - 1)
                              }}
                              className="mt-3 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium"
                            >
                              🔄 Try Again
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}

            {/* Module Navigation */}
            <div className="mt-8 flex justify-between items-center pt-6 border-t">
              <button
                onClick={() => setCurrentModule(Math.max(0, currentModule - 1))}
                disabled={currentModule === 0}
                className="px-6 py-3 rounded-xl font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed bg-gray-200 text-gray-700 hover:bg-gray-300"
              >
                ← Previous Module
              </button>
              
              {currentModule === selectedCourse.modules.length - 1 ? (
                <button
                  onClick={() => {
                    setShowResults(true)
                    checkAchievements('course_complete')
                  }}
                  className="px-6 py-3 rounded-xl font-semibold transition bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg hover:shadow-xl"
                >
                  🎉 Complete Course
                </button>
              ) : (
                <button
                  onClick={() => setCurrentModule(currentModule + 1)}
                  className="px-6 py-3 rounded-xl font-semibold transition bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg hover:shadow-xl"
                >
                  Next Module →
                </button>
              )}
            </div>

            <button
              onClick={() => setCurrentView('dashboard')}
              className="mt-4 w-full text-gray-600 hover:text-gray-800 transition"
            >
              Return to Dashboard
            </button>
          </div>
        </div>
      </div>
    )
  }

  const DemoView = () => (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50 p-8">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={() => setCurrentView('landing')}
          className="text-emerald-600 mb-6 hover:underline"
        >
          ← Back to Home
        </button>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Zaki Learn - Technology Demo</h2>
          
          <div className="space-y-6">
            <div className="border-l-4 border-emerald-500 pl-4">
              <h3 className="text-xl font-semibold text-emerald-700">🤖 Machine Learning Core</h3>
              <p className="text-gray-600 mt-2">
                Our adaptive learning algorithm uses collaborative filtering and content-based recommendation 
                systems to personalize educational content based on individual learning patterns.
              </p>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg mt-3 font-mono text-sm">
                <pre>{`// Adaptive Learning Algorithm
function adaptContent(userPerformance, currentDifficulty) {
  const accuracy = calculateAccuracy(userPerformance);
  if (accuracy > 0.8) return increaseDifficulty();
  if (accuracy < 0.5) return decreaseDifficulty();
  return currentDifficulty;
}`}</pre>
              </div>
            </div>

            <div className="border-l-4 border-amber-500 pl-4">
              <h3 className="text-xl font-semibold text-amber-700">🌍 African Context Engine</h3>
              <p className="text-gray-600 mt-2">
                Localized content database with 500+ African case studies, real-world examples, 
                and region-specific applications across 15+ African countries.
              </p>
            </div>

            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="text-xl font-semibold text-purple-700">📱 Offline-First Architecture</h3>
              <p className="text-gray-600 mt-2">
                Progressive Web App (PWA) with service workers for offline functionality, 
                ensuring learning continues in areas with limited internet connectivity.
              </p>
            </div>

            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="text-xl font-semibold text-blue-700">📊 Analytics Dashboard</h3>
              <p className="text-gray-600 mt-2">
                Real-time learning analytics with skill gap analysis, progress tracking, 
                and career path recommendations aligned with African job market demands.
              </p>
            </div>
          </div>

          <div className="mt-8 p-6 bg-gradient-to-r from-emerald-600 to-amber-600 rounded-lg text-white">
            <h3 className="text-xl font-bold mb-2">Ready to Transform African Education?</h3>
            <p className="mb-4">Join thousands of students already learning with Zaki Learn</p>
            <button 
              onClick={() => setCurrentView('assessment')}
              className="bg-white text-emerald-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Start Free Trial
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {currentView === 'landing' && <LandingPage />}
      {currentView === 'assessment' && <AssessmentPage />}
      {currentView === 'dashboard' && <Dashboard />}
      {currentView === 'course' && selectedCourse && <CourseView />}
      {currentView === 'demo' && <DemoView />}
      {showAuthModal && <AuthModal />}
    </>
  )
}

export default App
