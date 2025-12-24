import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  StatusBar,
  useColorScheme,
} from 'react-native';
import { Plus, Filter } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { databases } from '../appwrite';

// ================== Constants ==================
const COLLECTION_CIRCLES = 'your_circles_collection_id'; // replace with your Appwrite collection ID

const darkColors = {
  background: "#0a0f18",
  cardBackground: "rgba(255, 255, 255, 0.08)",
  cardBorder: "rgba(255, 255, 255, 0.1)",
  cardTitle: "#e0e0e0",
  cardSubtitle: "#aaaaaa",
  inputPlaceholder: "#6a6a6a",
  inputBackground: "rgba(255, 255, 255, 0.05)",
  inputText: "#e0e0e0",
  buttonBackground: "#00bfff",
  buttonText: "black",
  switchLink: "#00bfff",
};

const lightColors = {
  background: "#f0f2f5",
  cardBackground: "white",
  cardBorder: "#e5e7eb",
  cardTitle: "#374151",
  cardSubtitle: "#6b7280",
  inputPlaceholder: "#9ca3af",
  inputBackground: "#f9fafb",
  inputText: "#374151",
  buttonBackground: "#6a0dad",
  buttonText: "white",
  switchLink: "#6a0dad",
};

// ================== Types ==================
interface Circle {
  $id?: string;
  name: string;
  description: string;
  totalMembers: number;
  monthlyContribution: number;
  nextPayout: string;
  status: 'active' | 'pending' | 'completed';
}

// ================== Main Screen ==================
export default function CirclesScreen() {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? darkColors : lightColors;
  const insets = useSafeAreaInsets();

  const [circles, setCircles] = useState<Circle[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [createModalVisible, setCreateModalVisible] = useState(false);

  const [newCircleName, setNewCircleName] = useState('');
  const [newCircleDescription, setNewCircleDescription] = useState('');
  const [newCircleContribution, setNewCircleContribution] = useState('');
  const [newCircleMembers, setNewCircleMembers] = useState('');
  const [newCircleStartDate, setNewCircleStartDate] = useState('');

  // ================== Fetch Circles ==================
  const fetchCircles = async () => {
    try {
      const response = await databases.listDocuments(COLLECTION_CIRCLES);
      setCircles(response.documents as Circle[]);
    } catch (error) {
      console.error('Error fetching circles:', error);
    }
  };

  useEffect(() => {
    fetchCircles();
  }, []);

  // ================== Create Circle ==================
  const handleCreateCircleSubmit = async () => {
    if (!newCircleName || !newCircleDescription || !newCircleContribution || !newCircleMembers || !newCircleStartDate) {
      Alert.alert('Error', 'Please fill in all fields to create a circle.');
      return;
    }

    const newCircle: Circle = {
      name: newCircleName,
      description: newCircleDescription,
      totalMembers: parseInt(newCircleMembers),
      monthlyContribution: parseInt(newCircleContribution),
      nextPayout: newCircleStartDate,
      status: 'pending',
    };

    try {
      await databases.createDocument(COLLECTION_CIRCLES, newCircle);
      Alert.alert('Success', `Circle "${newCircleName}" created successfully!`);
      setCreateModalVisible(false);
      setNewCircleName('');
      setNewCircleDescription('');
      setNewCircleContribution('');
      setNewCircleMembers('');
      setNewCircleStartDate('');
      fetchCircles();
    } catch (error) {
      console.error('Error creating circle:', error);
      Alert.alert('Error', 'Failed to create circle. Check console.');
    }
  };

  // ================== Filtered Circles ==================
  const filteredCircles = circles.filter(circle =>
    circle.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    circle.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={colorScheme === 'dark' ? "light-content" : "dark-content"} />
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <Text style={[styles.title, { color: colors.cardTitle }]}>My Circles</Text>
        <TouchableOpacity style={[styles.addButton, { backgroundColor: colors.buttonBackground }]} onPress={() => setCreateModalVisible(true)}>
          <Plus size={20} color={colors.buttonText} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search circles..."
          placeholderTextColor={colors.inputPlaceholder}
          style={[styles.searchInput, { backgroundColor: colors.inputBackground, color: colors.inputText }]}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <TouchableOpacity onPress={() => Alert.alert('Filter', 'Filter clicked!')}>
          <Filter size={20} color={colors.cardTitle} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {filteredCircles.map(circle => (
          <View key={circle.$id} style={[styles.circleCard, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}>
            <Text style={[styles.circleName, { color: colors.cardTitle }]}>{circle.name}</Text>
            <Text style={{ color: colors.cardSubtitle }}>{circle.description}</Text>
            <Text style={{ color: colors.cardSubtitle }}>Monthly: ₦{circle.monthlyContribution}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Create Circle Modal */}
      <Modal visible={createModalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContainer, { backgroundColor: colors.cardBackground }]}>
            <Text style={[styles.modalTitle, { color: colors.cardTitle }]}>Create New Circle</Text>
            <TextInput placeholder="Circle Name" placeholderTextColor={colors.inputPlaceholder} style={[styles.modalInput, { backgroundColor: colors.inputBackground, color: colors.inputText }]} value={newCircleName} onChangeText={setNewCircleName} />
            <TextInput placeholder="Description" placeholderTextColor={colors.inputPlaceholder} style={[styles.modalInput, { backgroundColor: colors.inputBackground, color: colors.inputText }]} value={newCircleDescription} onChangeText={setNewCircleDescription} />
            <TextInput placeholder="Monthly Contribution" placeholderTextColor={colors.inputPlaceholder} keyboardType="numeric" style={[styles.modalInput, { backgroundColor: colors.inputBackground, color: colors.inputText }]} value={newCircleContribution} onChangeText={setNewCircleContribution} />
            <TextInput placeholder="Total Members" placeholderTextColor={colors.inputPlaceholder} keyboardType="numeric" style={[styles.modalInput, { backgroundColor: colors.inputBackground, color: colors.inputText }]} value={newCircleMembers} onChangeText={setNewCircleMembers} />
            <TextInput placeholder="Start Date (YYYY-MM-DD)" placeholderTextColor={colors.inputPlaceholder} style={[styles.modalInput, { backgroundColor: colors.inputBackground, color: colors.inputText }]} value={newCircleStartDate} onChangeText={setNewCircleStartDate} />
            <TouchableOpacity style={[styles.modalButton, { backgroundColor: colors.buttonBackground }]} onPress={handleCreateCircleSubmit}>
              <Text style={{ color: colors.buttonText }}>Create Circle</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setCreateModalVisible(false)} style={{ marginTop: 8 }}>
              <Text style={{ color: colors.switchLink }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// ================== Styles ==================
const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16 },
  title: { fontSize: 28, fontWeight: 'bold' },
  addButton: { padding: 10, borderRadius: 10 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginVertical: 8 },
  searchInput: { flex: 1, borderRadius: 12, paddingHorizontal: 12, height: 40, marginRight: 8 },
  circleCard: { borderRadius: 12, padding: 16, marginBottom: 12, borderWidth: 1 },
  circleName: { fontSize: 16, fontWeight: 'bold' },
  modalOverlay: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.3)' },
  modalContainer: { width: '90%', borderRadius: 16, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  modalInput: { height: 40, borderRadius: 10, paddingHorizontal: 10, marginBottom: 10 },
  modalButton: { height: 45, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginTop: 8 },
});
