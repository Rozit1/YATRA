
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";

const BALANCE_KEY = "YATRA_WALLET_BALANCE";
const TRANSACTIONS_KEY = "YATRA_WALLET_TRANSACTIONS";

type Provider = "eSewa" | "Khalti";

type Transaction = {
  id: string;
  amount: number;
  provider: Provider;
  date: string;
};

export default function WalletScreen() {
  const [balance, setBalance] = useState(450);
  const [selectedAmount, setSelectedAmount] = useState(100);
  const [selectedProvider, setSelectedProvider] =
    useState<Provider>("eSewa");
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    loadWallet();
  }, []);

  const loadWallet = async () => {
    try {
      const savedBalance = await AsyncStorage.getItem(BALANCE_KEY);
      const savedTransactions =
        await AsyncStorage.getItem(TRANSACTIONS_KEY);

      if (savedBalance !== null) {
        setBalance(Number(savedBalance));
      } else {
        await AsyncStorage.setItem(BALANCE_KEY, "450");
      }

      if (savedTransactions !== null) {
        setTransactions(JSON.parse(savedTransactions));
      }
    } catch (error) {
      console.log("Wallet loading error:", error);
      Alert.alert("Error", "Could not load wallet information.");
    } finally {
      setLoading(false);
    }
  };

  const completeDemoPayment = async () => {
    try {
      setPaying(true);

      const newBalance = balance + selectedAmount;

      const newTransaction: Transaction = {
        id: Date.now().toString(),
        amount: selectedAmount,
        provider: selectedProvider,
        date: new Date().toLocaleString(),
      };

      const updatedTransactions = [
        newTransaction,
        ...transactions,
      ];

      await AsyncStorage.setItem(
        BALANCE_KEY,
        newBalance.toString()
      );

      await AsyncStorage.setItem(
        TRANSACTIONS_KEY,
        JSON.stringify(updatedTransactions)
      );

      setBalance(newBalance);
      setTransactions(updatedTransactions);

      Alert.alert(
        "Demo Payment Successful!",
        `Rs. ${selectedAmount} has been added to your YATRA Wallet using ${selectedProvider}.\n\nThis is only a simulated payment.`,
        [{ text: "OK" }]
      );
    } catch (error) {
      console.log("Payment error:", error);
      Alert.alert("Error", "Could not update your wallet.");
    } finally {
      setPaying(false);
    }
  };

  const handlePayment = () => {
    Alert.alert(
      "Confirm Demo Payment",
      `Add Rs. ${selectedAmount} using ${selectedProvider}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Continue",
          onPress: () => {
            void completeDemoPayment();
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#087789" />
        <Text style={styles.loadingText}>Loading wallet...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.logo}>यात्रा.</Text>
          <Text style={styles.heading}>My Wallet</Text>
          <Text style={styles.subtitle}>
            Manage your travel balance
          </Text>
        </View>

        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Available Balance</Text>
          <Text style={styles.balanceAmount}>
            Rs. {balance.toFixed(2)}
          </Text>
          <Text style={styles.balanceNote}>
            Your YATRA travel wallet
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Add Money</Text>
          <Text style={styles.description}>
            Select an amount to add to your wallet.
          </Text>

          <View style={styles.amountContainer}>
            {[100, 200, 500].map((amount) => (
              <TouchableOpacity
                key={amount}
                style={[
                  styles.amountButton,
                  selectedAmount === amount &&
                    styles.selectedAmount,
                ]}
                onPress={() => setSelectedAmount(amount)}
              >
                <Text
                  style={[
                    styles.amountText,
                    selectedAmount === amount &&
                      styles.selectedAmountText,
                  ]}
                >
                  Rs. {amount}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose Payment Method</Text>

          <TouchableOpacity
            style={[
              styles.paymentOption,
              selectedProvider === "eSewa" &&
                styles.selectedPayment,
            ]}
            onPress={() => setSelectedProvider("eSewa")}
          >
            <View style={styles.providerIcon}>
              <Text style={styles.esewaText}>e</Text>
            </View>

            <View style={styles.providerDetails}>
              <Text style={styles.providerName}>eSewa</Text>
              <Text style={styles.providerDescription}>
                Pay using eSewa
              </Text>
            </View>

            <View style={styles.radio}>
              {selectedProvider === "eSewa" && (
                <View style={styles.radioSelected} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.paymentOption,
              selectedProvider === "Khalti" &&
                styles.selectedPayment,
            ]}
            onPress={() => setSelectedProvider("Khalti")}
          >
            <View style={styles.providerIcon}>
              <Text style={styles.khaltiText}>K</Text>
            </View>

            <View style={styles.providerDetails}>
              <Text style={styles.providerName}>Khalti</Text>
              <Text style={styles.providerDescription}>
                Pay using Khalti
              </Text>
            </View>

            <View style={styles.radio}>
              {selectedProvider === "Khalti" && (
                <View style={styles.radioSelected} />
              )}
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.paymentSummary}>
          <Text style={styles.summaryLabel}>Amount to add</Text>
          <Text style={styles.summaryAmount}>
            Rs. {selectedAmount}
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.payButton,
            paying && styles.disabledButton,
          ]}
          onPress={handlePayment}
          disabled={paying}
        >
          <Text style={styles.payButtonText}>
            {paying ? "Processing..." : "Proceed to Payment"}
          </Text>
        </TouchableOpacity>

        <Text style={styles.demoNotice}>
          Demo mode: No real payment will be made.
        </Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Recent Transactions
          </Text>

          {transactions.length === 0 ? (
            <Text style={styles.emptyText}>
              No transactions yet.
            </Text>
          ) : (
            transactions.map((item) => (
              <View key={item.id} style={styles.transactionRow}>
                <View>
                  <Text style={styles.transactionTitle}>
                    Wallet Top-up
                  </Text>
                  <Text style={styles.transactionDate}>
                    {item.provider} • {item.date}
                  </Text>
                </View>

                <Text style={styles.transactionAmount}>
                  + Rs. {item.amount}
                </Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7F9",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F4F7F9",
  },
  loadingText: {
    marginTop: 12,
    color: "#102D4A",
  },
  header: {
    paddingHorizontal: 22,
    paddingTop: 15,
    paddingBottom: 20,
  },
  logo: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#087789",
  },
  heading: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#102D4A",
    marginTop: 12,
  },
  subtitle: {
    color: "#687985",
    marginTop: 5,
    fontSize: 14,
  },
  balanceCard: {
    backgroundColor: "#102D4A",
    marginHorizontal: 20,
    padding: 24,
    borderRadius: 18,
  },
  balanceLabel: {
    color: "#C5DDE5",
    fontSize: 15,
  },
  balanceAmount: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "bold",
    marginTop: 12,
  },
  balanceNote: {
    color: "#C5DDE5",
    marginTop: 8,
    fontSize: 13,
  },
  section: {
    marginHorizontal: 20,
    marginTop: 25,
  },
  sectionTitle: {
    color: "#102D4A",
    fontSize: 18,
    fontWeight: "bold",
  },
  description: {
    color: "#687985",
    marginTop: 7,
    fontSize: 13,
  },
  amountContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },
  amountButton: {
    width: "31%",
    paddingVertical: 15,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D9E2E8",
    alignItems: "center",
  },
  selectedAmount: {
    backgroundColor: "#087789",
    borderColor: "#087789",
  },
  amountText: {
    color: "#102D4A",
    fontWeight: "bold",
  },
  selectedAmountText: {
    color: "#FFFFFF",
  },
  paymentOption: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D9E2E8",
    marginTop: 12,
  },
  selectedPayment: {
    borderColor: "#087789",
    borderWidth: 2,
  },
  providerIcon: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: "#F4F7F9",
    alignItems: "center",
    justifyContent: "center",
  },
  esewaText: {
    color: "#39A935",
    fontSize: 25,
    fontWeight: "bold",
  },
  khaltiText: {
    color: "#5C2D91",
    fontSize: 25,
    fontWeight: "bold",
  },
  providerDetails: {
    flex: 1,
    marginLeft: 13,
  },
  providerName: {
    color: "#102D4A",
    fontSize: 15,
    fontWeight: "bold",
  },
  providerDescription: {
    color: "#687985",
    fontSize: 12,
    marginTop: 4,
  },
  radio: {
    width: 21,
    height: 21,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#087789",
    alignItems: "center",
    justifyContent: "center",
  },
  radioSelected: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: "#087789",
  },
  paymentSummary: {
    marginHorizontal: 20,
    marginTop: 25,
    padding: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  summaryLabel: {
    color: "#687985",
    fontSize: 14,
  },
  summaryAmount: {
    color: "#102D4A",
    fontSize: 16,
    fontWeight: "bold",
  },
  payButton: {
    marginHorizontal: 20,
    marginTop: 18,
    backgroundColor: "#087789",
    padding: 17,
    borderRadius: 12,
    alignItems: "center",
  },
  disabledButton: {
    opacity: 0.6,
  },
  payButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  demoNotice: {
    textAlign: "center",
    color: "#A06A16",
    fontSize: 12,
    marginTop: 12,
  },
  emptyText: {
    color: "#687985",
    marginTop: 14,
  },
  transactionRow: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 12,
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  transactionTitle: {
    color: "#102D4A",
    fontWeight: "bold",
    fontSize: 14,
  },
  transactionDate: {
    color: "#687985",
    fontSize: 11,
    marginTop: 5,
    maxWidth: 190,
  },
  transactionAmount: {
    color: "#087789",
    fontWeight: "bold",
    fontSize: 14,
  },
});
