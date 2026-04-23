import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, Brain, Database, Zap, TrendingUp, Globe, FileText, Clock } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts'
import axios from 'axios'

const API_URL = 'http://localhost:8019'

function App() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [stats, setStats] = useState(null)
  const [searching, setSearching] = useState(false)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/stats`)
      setStats(response.data)
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    }
  }

  const handleSearch = async () => {
    if (!query.trim()) return
    setSearching(true)
    try {
      const response = await axios.post(`${API_URL}/search`, { query })
      setResults(response.data.results)
    } catch (error) {
      console.error('Search failed:', error)
    } finally {
      setSearching(false)
    }
  }

  const searchTrends = [
    { day: 'Mon', queries: 12000, accuracy: 92 },
    { day: 'Tue', queries: 14500, accuracy: 93 },
    { day: 'Wed', queries: 16800, accuracy: 94 },
    { day: 'Thu', queries: 19200, accuracy: 94 },
    { day: 'Fri', queries: 21500, accuracy: 95 },
    { day: 'Sat', queries: 23800, accuracy: 95 }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0d1117] to-[#0a0a0f]">
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b border-indigo-500/20 bg-[#0a0a0f]/80 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Search className="w-8 h-8 text-indigo-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-violet-500 bg-clip-text text-transparent">
              OmniSearch
            </h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Brain className="w-4 h-4 text-indigo-400" />
            <span>AI-Powered Search</span>
          </div>
        </div>
      </motion.header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Search Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-indigo-500/20 rounded-2xl p-8 mb-12"
        >
          <div className="flex gap-4">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Search anything... (try 'machine learning' or 'climate change')"
              className="flex-1 bg-[#0a0a0f] border border-indigo-500/20 rounded-lg px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
            />
            <button
              onClick={handleSearch}
              disabled={searching}
              className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-lg font-semibold text-white hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2"
            >
              {searching ? (
                <>
                  <Zap className="w-5 h-5 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  Search
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="bg-gradient-to-br from-indigo-500/10 to-indigo-500/5 border border-indigo-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Database className="w-5 h-5 text-indigo-400" />
              <span className="text-gray-400 text-sm">Indexed Pages</span>
            </div>
            <p className="text-3xl font-bold text-indigo-400">{stats?.indexed_pages || 0}</p>
          </div>
          <div className="bg-gradient-to-br from-violet-500/10 to-violet-500/5 border border-violet-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Globe className="w-5 h-5 text-violet-400" />
              <span className="text-gray-400 text-sm">Languages</span>
            </div>
            <p className="text-3xl font-bold text-violet-400">{stats?.languages || 0}</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-5 h-5 text-purple-400" />
              <span className="text-gray-400 text-sm">Accuracy</span>
            </div>
            <p className="text-3xl font-bold text-purple-400">{stats?.accuracy || 0}%</p>
          </div>
          <div className="bg-gradient-to-br from-fuchsia-500/10 to-fuchsia-500/5 border border-fuchsia-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="w-5 h-5 text-fuchsia-400" />
              <span className="text-gray-400 text-sm">Avg Response</span>
            </div>
            <p className="text-3xl font-bold text-fuchsia-400">{stats?.response_time || 0}ms</p>
          </div>
        </motion.div>

        {/* Results */}
        {results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-indigo-500/20 rounded-2xl p-8 mb-8"
          >
            <h2 className="text-xl font-semibold mb-6 text-indigo-400">Search Results</h2>
            <div className="space-y-4">
              {results.map((result, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.01 }}
                  className="bg-[#0a0a0f]/50 border border-indigo-500/20 rounded-xl p-6"
                >
                  <div className="flex items-start gap-4">
                    <FileText className="w-5 h-5 text-indigo-400 mt-1" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">{result.title}</h3>
                      <p className="text-gray-400 text-sm mb-3">{result.snippet}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>{result.url}</span>
                        <span>Relevance: {result.relevance}%</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Search Trends */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-indigo-500/20 rounded-2xl p-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-indigo-400">Search Analytics</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={searchTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
              <XAxis dataKey="day" stroke="#4a5568" />
              <YAxis stroke="#4a5568" />
              <Tooltip contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid #6366f1' }} />
              <Area type="monotone" dataKey="queries" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} name="Queries" />
              <Area type="monotone" dataKey="accuracy" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} name="Accuracy %" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </main>
    </div>
  )
}

export default App
