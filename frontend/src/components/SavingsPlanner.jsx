import React, { useState, useEffect } from 'react';
import { Plus, X, TrendingUp, Wallet, Target, Edit3, Trash2 } from 'lucide-react';

export default function SavingsPlanner() {
  const [goals, setGoals] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [exchangeRate, setExchangeRate] = useState(0.012);
  const [lastUpdated, setLastUpdated] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    target: '',
    currency: 'INR',
    saved: 0
  });

  useEffect(() => {
    fetchExchangeRate();
    const interval = setInterval(() => {
      fetchExchangeRate();
    }, 60000);
    
    return () => clearInterval(interval);
  }, []);

  const fetchExchangeRate = async () => {
    try {
      const response = await fetch('https://api.exchangerate-api.com/v4/latest/INR');
      const data = await response.json();
      setExchangeRate(data.rates.USD);
      const now = new Date();
      const time = now.toLocaleString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit',
        hour12: true 
      });
      setLastUpdated(time);
    } catch (error) {
      setExchangeRate(0.012);
      const now = new Date();
      const time = now.toLocaleString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit',
        hour12: true 
      });
      setLastUpdated(time + ' (offline)');
    }
  };

  const handleSubmit = () => {
    if (!formData.name.trim() || !formData.target || parseFloat(formData.target) <= 0) {
      alert('Please fill in all the fields');
      return;
    }

    if (editingId) {
      setGoals(goals.map(g => 
        g.id === editingId 
          ? { ...g, name: formData.name.trim(), target: parseFloat(formData.target), currency: formData.currency }
          : g
      ));
      setEditingId(null);
    } else {
      const newGoal = {
        id: Date.now(),
        name: formData.name.trim(),
        target: parseFloat(formData.target),
        currency: formData.currency,
        saved: 0
      };
      setGoals([...goals, newGoal]);
    }

    setFormData({ name: '', target: '', currency: 'INR', saved: 0 });
    setShowForm(false);
  };

  const handleEdit = (goal) => {
    setFormData({
      name: goal.name,
      target: goal.target.toString(),
      currency: goal.currency,
      saved: goal.saved
    });
    setEditingId(goal.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ name: '', target: '', currency: 'INR', saved: 0 });
  };

  const deleteGoal = (id) => {
    if (window.confirm('Are you sure you want to delete this goal?')) {
      setGoals(goals.filter(g => g.id !== id));
    }
  };

  const updateSaved = (id, amount) => {
    const amt = parseFloat(amount);
    if (isNaN(amt) || amt <= 0) return;

    setGoals(goals.map(g => {
      if (g.id === id) {
        const newSaved = Math.min(g.saved + amt, g.target);
        return { ...g, saved: newSaved };
      }
      return g;
    }));
  };

  const convertToUSD = (amount) => {
    return amount * exchangeRate;
  };

  const getProgress = (saved, target) => {
    return Math.min((saved / target) * 100, 100);
  };

  const getTotals = () => {
    let totalTarget = 0;
    let totalSaved = 0;

    goals.forEach(g => {
      totalTarget += g.target;
      totalSaved += g.saved;
    });

    const progress = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;
    return { totalTarget, totalSaved, progress };
  };

  const totals = getTotals();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-100 p-3 sm:p-6">
      <div className="max-w-6xl mx-auto">
        
        <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 rounded-3xl shadow-2xl p-6 sm:p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-white bg-opacity-20 backdrop-blur-sm p-3 rounded-2xl">
              <Wallet className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-4xl font-bold text-white">Savings Planner</h1>
              <p className="text-sm sm:text-base text-blue-100">Track your financial goals</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-white bg-opacity-20 backdrop-blur-md text-white rounded-2xl p-5 hover:bg-opacity-30 transition-all shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-5 h-5" />
                <div className="text-sm font-medium">Total Target</div>
              </div>
              <div className="text-3xl font-bold">₹{totals.totalTarget.toLocaleString()}</div>
            </div>
            <div className="bg-white bg-opacity-20 backdrop-blur-md text-white rounded-2xl p-5 hover:bg-opacity-30 transition-all shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <Wallet className="w-5 h-5" />
                <div className="text-sm font-medium">Total Saved</div>
              </div>
              <div className="text-3xl font-bold">₹{totals.totalSaved.toFixed(2)}</div>
            </div>
            <div className="bg-white bg-opacity-20 backdrop-blur-md text-white rounded-2xl p-5 hover:bg-opacity-30 transition-all shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5" />
                <div className="text-sm font-medium">Progress</div>
              </div>
              <div className="text-3xl font-bold">{totals.progress.toFixed(1)}%</div>
            </div>
          </div>

          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-4 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 text-white">
              <div>
                <span className="font-semibold">Exchange Rate:</span> 1 INR = ${exchangeRate.toFixed(4)} USD
              </div>
              <div className="text-blue-200 text-xs">
                Updated {lastUpdated || 'now'}
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={() => editingId ? handleCancel() : setShowForm(!showForm)}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-2xl font-semibold mb-6 hover:from-blue-700 hover:to-indigo-700 shadow-xl hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-2"
        >
          {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {showForm ? 'Cancel' : editingId ? 'Cancel Edit' : 'Add New Goal'}
        </button>

        {showForm && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl mb-6 border-2 border-blue-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-900 flex items-center gap-2">
              {editingId ? '✏️ Edit Goal' : '✨ Create New Goal'}
            </h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Goal Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., New Laptop, Vacation, Emergency Fund"
                  className="w-full border-2 border-blue-200 rounded-xl px-4 py-3 focus:border-blue-500 focus:outline-none transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Target Amount</label>
                <input
                  type="number"
                  value={formData.target}
                  onChange={(e) => setFormData({ ...formData, target: e.target.value })}
                  placeholder="50000"
                  className="w-full border-2 border-blue-200 rounded-xl px-4 py-3 focus:border-blue-500 focus:outline-none transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Currency</label>
                <select
                  value={formData.currency}
                  onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                  className="w-full border-2 border-blue-200 rounded-xl px-4 py-3 focus:border-blue-500 focus:outline-none transition bg-white"
                >
                  <option value="INR">🇮🇳 Indian Rupee (INR)</option>
                  <option value="USD">🇺🇸 US Dollar (USD)</option>
                </select>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-xl font-bold hover:from-green-600 hover:to-emerald-700 shadow-lg hover:scale-105 transition-all"
              >
                {editingId ? 'Update Goal' : 'Create Goal'}
              </button>
            </div>
          </div>
        )}

        {goals.length > 0 && (
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Target className="w-6 h-6 text-blue-600" />
              Your Goals
            </h2>
          </div>
        )}

        <div className="space-y-5">
          {goals.map((goal) => {
            const prog = getProgress(goal.saved, goal.target);
            const usdSaved = convertToUSD(goal.saved);
            const usdTarget = convertToUSD(goal.target);
            const isComplete = prog >= 100;

            return (
              <div 
                key={goal.id} 
                className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all border-2 border-blue-100 hover:border-blue-300"
              >
                <div className="flex justify-between items-start mb-5 gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 break-words" style={{ overflowWrap: 'anywhere' }}>
                      {goal.name}
                    </h3>
                    <div className="text-sm text-gray-600">
                      Target: <span className="font-bold text-blue-700">{goal.currency === 'INR' ? '₹' : '$'}{goal.target.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <button
                      onClick={() => handleEdit(goal)}
                      className="text-blue-600 hover:bg-blue-50 p-2.5 rounded-xl transition"
                      title="Edit goal"
                    >
                      <Edit3 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => deleteGoal(goal.id)}
                      className="text-red-600 hover:bg-red-50 p-2.5 rounded-xl transition"
                      title="Delete goal"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="mb-5">
                  <div className="flex justify-between text-sm mb-3">
                    <span className="text-gray-600 font-semibold">Progress</span>
                    <span className="font-bold text-blue-600 text-lg">{prog.toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden shadow-inner">
                    <div
                      className={isComplete ? 
                        "bg-gradient-to-r from-green-500 to-emerald-600 h-4 rounded-full transition-all duration-700 shadow-lg" :
                        "bg-gradient-to-r from-blue-500 to-indigo-600 h-4 rounded-full transition-all duration-700 shadow-lg"
                      }
                      style={{ width: prog + '%' }}
                    />
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 mt-2 font-medium">
                    <span>{goal.currency === 'INR' ? '₹' : '$'}{goal.saved.toFixed(2)}</span>
                    <span>{goal.currency === 'INR' ? '₹' : '$'}{goal.target.toLocaleString()}</span>
                  </div>
                </div>

                {isComplete && (
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-2xl p-4 mb-4">
                    <p className="text-green-700 font-bold text-center">
                      🎉 Goal Completed! Well done!
                    </p>
                  </div>
                )}

                {goal.currency === 'INR' && (
                  <div className="bg-blue-50 rounded-xl p-4 mb-4 border border-blue-200">
                    <p className="text-sm text-blue-900">
                      <span className="font-bold">In USD:</span> ${usdSaved.toFixed(2)} / ${usdTarget.toFixed(2)}
                    </p>
                  </div>
                )}

                {!isComplete && (
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="number"
                      placeholder="Enter amount to add"
                      id={'input-' + goal.id}
                      className="flex-1 border-2 border-blue-200 rounded-xl px-4 py-3 focus:border-blue-500 focus:outline-none transition min-w-0"
                    />
                    <button
                      onClick={() => {
                        const input = document.getElementById('input-' + goal.id);
                        updateSaved(goal.id, input.value);
                        input.value = '';
                      }}
                      className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-3 rounded-xl font-bold hover:from-green-600 hover:to-emerald-700 shadow-lg hover:scale-105 transition-all whitespace-nowrap"
                    >
                      Add Money
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {goals.length === 0 && !showForm && (
          <div className="text-center py-20 bg-white rounded-3xl shadow-xl border-2 border-blue-100">
            <div className="text-7xl mb-6">🎯</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">No Goals Yet</h3>
            <p className="text-gray-600 mb-8">Start creating your first savings goal</p>
            <button
              onClick={() => setShowForm(true)}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:from-blue-700 hover:to-indigo-700 shadow-xl hover:scale-105 transition-all inline-flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Create First Goal
            </button>
          </div>
        )}

        <div className="mt-10 text-center text-gray-600 text-sm bg-white rounded-2xl p-4 shadow-lg">
          <p>Keep saving, keep growing! 💪</p>
        </div>
      </div>
    </div>
  );
}