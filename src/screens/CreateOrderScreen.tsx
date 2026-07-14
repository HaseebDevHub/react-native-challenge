import React, {useState} from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type {CreateOrder, Order} from '../api/orders';

type Props = {
  createOrder: CreateOrder;
  onSuccess: (order: Order) => void;
};

export function CreateOrderScreen({createOrder, onSuccess}: Props) {
  const [customerName, setCustomerName] = useState('');
  const [item, setItem] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!customerName.trim() || !item.trim()) {
      Alert.alert('Missing information', 'Complete both fields.');
      return;
    }

    setIsSubmitting(true);

    try {
      const order = await createOrder({
        customerName: customerName.trim(),
        item: item.trim(),
      });
      onSuccess(order);
    } catch {
      Alert.alert('Order failed', 'Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create order</Text>
      <TextInput
        accessibilityLabel="Customer name"
        onChangeText={setCustomerName}
        placeholder="Customer name"
        value={customerName}
      />
      <TextInput
        accessibilityLabel="Item"
        onChangeText={setItem}
        placeholder="Item"
        value={item}
      />
      <Pressable
        accessibilityRole="button"
        disabled={isSubmitting}
        onPress={handleSubmit}
        style={styles.button}>
        {isSubmitting ? (
          <ActivityIndicator testID="submit-loading" />
        ) : (
          <Text>Submit order</Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {padding: 24, gap: 16},
  title: {fontSize: 24, fontWeight: '700'},
  button: {alignItems: 'center', backgroundColor: '#88d66c', padding: 14},
});
