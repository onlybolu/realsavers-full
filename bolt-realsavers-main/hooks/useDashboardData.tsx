import { useEffect, useState } from 'react';
import { Client, Account, Databases, Query } from 'appwrite';

const appwriteEndpoint = process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!;
const appwriteProjectId = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!;
const appwriteDatabaseId = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const appwriteStatsCollectionId = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_STATS!;
const appwriteCirclesCollectionId = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_CIRCLES!;
const appwriteActivitiesCollectionId = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ACTIVITIES!; 

if (!appwriteEndpoint || !appwriteProjectId || !appwriteDatabaseId) {
  throw new Error('Missing Appwrite environment variables');
}

const client = new Client()
  .setEndpoint(appwriteEndpoint)
  .setProject(appwriteProjectId);

const account = new Account(client);
const databases = new Databases(client);

console.log({ appwriteCirclesCollectionId, appwriteStatsCollectionId, appwriteActivitiesCollectionId });

export default function useDashboardData() {
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [activeCircles, setActiveCircles] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState<any>(null);

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);
      setIsError(null);

      // 1️⃣ Get current user
      const userData = await account.get();
      setUser(userData);

      // 2️⃣ Fetch user stats
      const statsRes = await databases.listDocuments(
        appwriteDatabaseId,
        appwriteStatsCollectionId,
        [Query.equal('userId', userData.$id)]
      );
      setStats(statsRes.documents[0] || {});

      // 3️⃣ Fetch active circles
      const circlesRes = await databases.listDocuments(
        appwriteDatabaseId,
        appwriteCirclesCollectionId,
        [Query.equal('members', userData.$id)]
      );
      setActiveCircles(
        circlesRes.documents.map((doc) => ({
          id: doc.$id,
          name: doc.name,
          totalMembers: doc.totalMembers,
          currentRound: doc.currentRound,
          totalRounds: doc.totalRounds,
          status: doc.status,
          monthlyContribution: doc.monthlyContribution,
          nextPayout: doc.nextPayout,
        }))
      );

      // 4️⃣ Fetch recent activities
      const activitiesRes = await databases.listDocuments(
        appwriteDatabaseId,
        appwriteActivitiesCollectionId,
        [
          Query.equal('userId', userData.$id),
          Query.orderDesc('$createdAt')
        ]
      );
      setActivities(activitiesRes.documents);

    } catch (err: any) {
      console.error('Dashboard error:', err);
      setIsError(err.message || 'Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return {
    user,
    stats,
    activeCircles,
    activities, 
    isLoading,
    isError,
    refresh: fetchDashboardData,
  };
}
