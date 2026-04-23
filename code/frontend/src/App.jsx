import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Leaf, TreePine, Car, Home, Zap, ShoppingBag, Award, TrendingDown, Plus } from 'lucide-react'

function App() {
  const [footprint, setFootprint] = useState({
    transport: 2.5,
    energy: 1.8,
    food: 1.2,
    shopping: 0.8
  })
  const [offsets, setOffsets] = useState([
    { id: 1, name: 'Forest Preservation', tons: 5, price: 25 },
    { id: 2, name: 'Renewable Energy', tons: 10, price: 45 },
    { id: 3, name: 'Ocean Cleanup', tons: 3, price: 15 },
  ])
  const [totalFootprint, setTotalFootprint] = useState(6.3)

  const categories = [
    { name: 'Transport', icon: Car, value: footprint.transport, color: 'from-blue-500 to-cyan-500' },
    { name: 'Energy', icon: Zap, value: footprint.energy, color: 'from-yellow-500 to-orange-500' },
    { name: 'Food', icon: ShoppingBag, value: footprint.food, color: 'from-green-500 to-emerald-500' },
    { name: 'Shopping', icon: Home, value: footprint.shopping, color: 'from-purple-500 to-pink-500' },
  ]

  const totalOffset = offsets.reduce((acc, o) => acc + o.tons, 0)
  const netFootprint = totalFootprint - totalOffset

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900/20 to-slate-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent mb-4"
          >
            CarbonTrace
          </motion.h1>
          <p className="text-gray-400 text-lg">Personal Carbon Footprint Tracker with NFT Offsets</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Leaf className="w-5 h-5 text-green-400" />
                Your Footprint
              </h2>
              
              <div className="text-center mb-6">
                <div className="text-5xl font-bold mb-2">{totalFootprint.toFixed(1)}</div>
                <div className="text-gray-400">tons CO₂/month</div>
              </div>

              <div className="space-y-4">
                {categories.map((cat) => (
                  <div key={cat.name} className="p-3 bg-white/5 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <cat.icon className="w-4 h-4 text-gray-400" />
                        <span className="text-sm">{cat.name}</span>
                      </div>
                      <span className="text-sm font-semibold">{cat.value.toFixed(1)}t</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <motion.div
                        className={`h-2 rounded-full bg-gradient-to-r ${cat.color}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${(cat.value / 3) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-green-400" />
                Carbon Offsets
              </h2>
              
              <div className="space-y-3">
                <div className="p-4 bg-green-500/10 rounded-xl border border-green-500/20">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Total Offset</span>
                    <span className="font-semibold text-green-400">{totalOffset}t</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Net Footprint</span>
                    <span className={`font-semibold ${netFootprint > 0 ? 'text-red-400' : 'text-green-400'}`}>
                      {netFootprint.toFixed(1)}t
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <TreePine className="w-4 h-4 text-blue-400" />
                    <span className="text-sm">NFTs Owned</span>
                  </div>
                  <div className="text-2xl font-bold text-blue-400">{offsets.length}</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <TreePine className="w-5 h-5 text-green-400" />
                Offset Marketplace
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {offsets.map((offset) => (
                  <motion.div
                    key={offset.id}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 bg-white/5 rounded-xl border border-white/10"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <TreePine className="w-5 h-5 text-green-400" />
                      <span className="font-semibold">{offset.name}</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Carbon Offset</span>
                        <span className="text-green-400">{offset.tons}t</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Price</span>
                        <span className="text-blue-400">${offset.price}</span>
                      </div>
                    </div>
                    <div className="mt-3 px-2 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-xs text-center text-green-400">
                      NFT Owned
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="p-6 bg-gradient-to-r from-green-500/10 to-teal-500/10 rounded-xl border border-green-500/20">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <TrendingDown className="w-5 h-5 text-green-400" />
                  Impact Summary
                </h3>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <div className="text-2xl font-bold text-green-400">{totalOffset}</div>
                    <div className="text-gray-400 text-sm">Tons Offset</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-teal-400">{(totalOffset * 0.5).toFixed(0)}</div>
                    <div className="text-gray-400 text-sm">Trees Equivalent</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-cyan-400">{(totalOffset * 200).toFixed(0)}</div>
                    <div className="text-gray-400 text-sm">Miles Not Driven</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-emerald-400">{offsets.length}</div>
                    <div className="text-gray-400 text-sm">NFT Certificates</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-green-400">{totalFootprint.toFixed(1)}t</div>
            <div className="text-gray-400 text-sm">Monthly Footprint</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-teal-400">{totalOffset}t</div>
            <div className="text-gray-400 text-sm">Total Offset</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-cyan-400">NFT</div>
            <div className="text-gray-400 text-sm">Blockchain Verified</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-emerald-400">{netFootprint > 0 ? 'Reduce' : 'Neutral'}</div>
            <div className="text-gray-400 text-sm">Status</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
