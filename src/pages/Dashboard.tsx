import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, ActivityIndicator,
  SafeAreaView, TouchableOpacity, ScrollView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TransactionService, Transaction } from '../services/TransactionService';
import { Autenticao } from '../services/Autenticao';

interface DashboardProps {
  onLogout?: () => void;
}

export default function Dashboard({ onLogout }: DashboardProps) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState<string>('');

  const transactionService = new TransactionService();
  const authService = new Autenticao();

  useEffect(() => {
    async function init() {
      try {
        const user = await authService.getCurrentUser();
        if (!user) return;
        setUserEmail(user.email ?? '');
        const data = await transactionService.getTransactions(user.id);
        setTransactions(data);
      } catch (error) {
        console.error('Erro ao buscar dados:', error);
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const firstName = userEmail.split('@')[0];

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#6366F1" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32 }}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Olá, {firstName}</Text>
            <Text style={styles.subtitle}>Aqui está seu resumo financeiro</Text>
          </View>
          <TouchableOpacity onPress={onLogout} style={styles.logoutButton}>
            <Ionicons name="log-out-outline" size={22} color="#6366F1" />
          </TouchableOpacity>
        </View>

        {/* Card de saldo */}
        <View style={styles.balanceCard}>
          <Text style={styles.cardLabel}>Saldo Atual</Text>
          <Text style={[styles.cardBalance, { color: balance >= 0 ? '#10B981' : '#EF4444' }]}>
            R$ {balance.toFixed(2)}
          </Text>
          <View style={styles.divider} />
          <View style={styles.totalsRow}>
            <View style={styles.totalItem}>
              <View style={styles.totalIconRow}>
                <Ionicons name="arrow-down-circle-outline" size={18} color="#10B981" />
                <Text style={styles.totalLabel}>  Entradas</Text>
              </View>
              <Text style={[styles.totalValue, { color: '#10B981' }]}>
                R$ {totalIncome.toFixed(2)}
              </Text>
            </View>
            <View style={styles.separator} />
            <View style={styles.totalItem}>
              <View style={styles.totalIconRow}>
                <Ionicons name="arrow-up-circle-outline" size={18} color="#EF4444" />
                <Text style={styles.totalLabel}>  Saídas</Text>
              </View>
              <Text style={[styles.totalValue, { color: '#EF4444' }]}>
                R$ {totalExpense.toFixed(2)}
              </Text>
            </View>
          </View>
        </View>

        {/* Lista de transações */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Últimas Transações</Text>
          <Text style={styles.sectionCount}>{transactions.length} registros</Text>
        </View>

        {transactions.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="receipt-outline" size={48} color="#D1D5DB" />
            <Text style={styles.emptyText}>Nenhuma transação encontrada</Text>
            <Text style={styles.emptySubText}>Suas transações aparecerão aqui</Text>
          </View>
        ) : (
          transactions.map((item) => (
            <View key={item.id ?? Math.random().toString()} style={styles.transactionItem}>
              <View style={[styles.transactionIcon, {
                backgroundColor: item.type === 'income' ? '#ECFDF5' : '#FEF2F2'
              }]}>
                <Ionicons
                  name={item.type === 'income' ? 'arrow-down-outline' : 'arrow-up-outline'}
                  size={18}
                  color={item.type === 'income' ? '#10B981' : '#EF4444'}
                />
              </View>
              <View style={styles.transactionInfo}>
                <Text style={styles.itemDescription}>{item.description}</Text>
                <Text style={styles.itemCategory}>{item.category}</Text>
              </View>
              <Text style={[styles.itemAmount, { color: item.type === 'income' ? '#10B981' : '#EF4444' }]}>
                {item.type === 'income' ? '+' : '-'} R$ {item.amount.toFixed(2)}
              </Text>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F8FA' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 48,
    paddingBottom: 16,
  },
  greeting: { fontSize: 22, fontWeight: 'bold', color: '#1F2937' },
  subtitle: { fontSize: 13, color: '#6B7280', marginTop: 2 },
  logoutButton: {
    padding: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
  },

  balanceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    marginHorizontal: 20,
    marginBottom: 24,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  cardLabel: { fontSize: 13, color: '#6B7280', marginBottom: 6 },
  cardBalance: { fontSize: 38, fontWeight: 'bold', marginBottom: 20 },
  divider: { height: 1, backgroundColor: '#E5E7EB', marginBottom: 16 },
  totalsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  totalItem: { flex: 1 },
  totalIconRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  totalLabel: { fontSize: 12, color: '#6B7280' },
  totalValue: { fontSize: 16, fontWeight: '700' },
  separator: { width: 1, backgroundColor: '#E5E7EB', marginHorizontal: 16 },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', color: '#1F2937' },
  sectionCount: { fontSize: 13, color: '#9CA3AF' },

  emptyContainer: { alignItems: 'center', marginTop: 48, paddingHorizontal: 20 },
  emptyText: { color: '#6B7280', fontSize: 16, fontWeight: '600', marginTop: 12 },
  emptySubText: { color: '#9CA3AF', fontSize: 13, marginTop: 4 },

  transactionItem: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    marginHorizontal: 20,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionInfo: { flex: 1 },
  itemDescription: { fontSize: 15, fontWeight: '500', color: '#1F2937' },
  itemCategory: { fontSize: 12, color: '#9CA3AF', marginTop: 2 },
  itemAmount: { fontSize: 15, fontWeight: '700' },
});