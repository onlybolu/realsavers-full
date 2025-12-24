import React from 'react'
import { useUser } from '../../../hooks/usestore'
import useFetchProfile from '../../../api/profile-me'

const Home = () => {
    useFetchProfile()
    const {user} = useUser()
    
  return (
    <main className="p-6 flex flex-col gap-8 w-full bg-gray-100 min-h-screen">
      <header>
        <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
        <p className="text-sm text-gray-400">
          Here is a summary of your account.
        </p>
      </header>

      <section className="w-full">
        <h2 className="text-xl font-bold mb-4">Account Summary</h2>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between text-white bg-orange-500 md:py-12 py-6 px-6 md:px-12 gap-6 mt-4  rounded-2xl shadow-lg">
          <div className="">
            <h3 className="mb-2 text-lg font-semibold">Total Savings</h3>
            <p className="md:text-3xl font-bold">${user.totalsavings || '0.00'}</p>
          </div>
          <div>
            <h3 className="mb-2 text-lg font-semibold">Available Balance</h3>
            <p className="md:text-3xl font-bold">${user.balance || '0.00'}</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="flex gap-4">
          <button className="bg-orange-500 text-white px-6 py-3 rounded-lg shadow hover:bg-orange-600 transition-colors">Start Saving</button>
          <button className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg shadow hover:bg-gray-300 transition-colors">Create a Group</button>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold mb-4">Recent Transactions</h2>
        <div className="bg-white rounded-lg shadow">
          <ul>
            {user.transactions && user.transactions.length > 0 ? (
              user.transactions.slice(0, 5).map((tx) => (
                <li key={tx.id} className="flex justify-between items-center p-4 border-b last:border-b-0">
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="font-semibold">{tx.description}</p>
                      <p className="text-sm text-gray-500">{new Date(tx.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <span className={`font-bold ${tx.amount > 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {tx.amount > 0 ? '+' : '-'}${Math.abs(tx.amount).toFixed(2)}
                  </span>
                </li>
              ))
            ) : (
              <p className="p-4 text-gray-500">No recent transactions</p>
            )}
          </ul>
        </div>
        <a href="/transactions" className="text-orange-500 hover:underline mt-4 inline-block">View All Transactions</a>
      </section>
    </main>
  );
}

export default Home
