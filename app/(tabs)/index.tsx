import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  TouchableOpacity, 
  Alert, 
  Platform, 
  SafeAreaView 
} from 'react-native';

export default function RestaurantMenuScreen() {
  
  // Hàm xử lý khi nhấn vào các nút để hiển thị Alert
  const handlePressAction = (actionName: string) => {
    Alert.alert('Thông báo', `Bạn đã nhấn nút: ${actionName}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.mainTitle}>Mini Restaurant Menu</Text>
        <Text style={styles.subTitle}>React Native Homework Project</Text>
      </View>
      <View style={styles.cardContainer}>
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=500&auto=format&fit=crop' }} 
          style={styles.foodImage} 
        />
        <View style={styles.cardContent}>
          <Text style={styles.foodName}>Grilled Salmon Bowl</Text>
          <Text style={styles.foodDescription} numberOfLines={2}>
            Fresh grilled salmon served with rice, avocado, vegetables, and signature sauce. Healthy, delicious, nutritious and perfect for a clean-eating lifestyle.
          </Text>
          <View style={styles.priceBadgeRow}>
            {/* 4. Giá tiền */}
            <Text style={styles.foodPrice}>$12.99</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>BEST SELLER</Text>
            </View>
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity 
              style={[styles.button, styles.btnCart]} 
              onPress={() => handlePressAction('Add to Cart')}
            >
              <Text style={styles.buttonText}>Add to Cart</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.button, styles.btnOrder]} 
              onPress={() => handlePressAction('Order Now')}
            >
              <Text style={styles.buttonText}>Order Now</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
            style={[styles.button, styles.btnDetails]} 
            onPress={() => handlePressAction('View Details')}
          >
            <Text style={styles.buttonText}>VIEW DETAILS</Text>
          </TouchableOpacity>
          <Text style={styles.platformText}>
            Special layout for {Platform.OS === 'ios' ? 'iOS' : 'Android'}
          </Text>

        </View>
      </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  mainTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  subTitle: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
  },
  cardContainer: {
    width: '90%',
    maxWidth: 360,
    backgroundColor: '#ffffff',
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    overflow: 'hidden', // Giúp ảnh không đè lên viền bo góc của card
  },
  foodImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  cardContent: {
    padding: 20,
  },
  foodName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 8,
  },
  foodDescription: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 20,
    marginBottom: 16,
  },
  priceBadgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  foodPrice: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#dc2626',
  },
  badge: {
    backgroundColor: '#fef3c7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#d97706',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  button: {
    height: 44,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  btnCart: {
    width: '48%',
    backgroundColor: '#2563eb',
  },
  btnOrder: {
    width: '48%',
    backgroundColor: '#16a34a',
  },
  btnDetails: {
    width: '100%',
    backgroundColor: '#1d9bf0',
    marginBottom: 16,
  },
  platformText: {
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});