import { supabase } from '../lib/supbase';

// Interface que define o formato de uma transação
export interface Transaction {
  id?: string;
  user_id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
}

export class TransactionService {
  /**
   * Busca todas as transações do usuário logado
   */
  async getTransactions(userId: string): Promise<Transaction[]> {
    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false });

    if (error) throw new Error(error.message);
    return data as Transaction[];
  }

  /**
   * Salva uma nova transação no banco de dados
   */
  async createTransaction(transaction: Transaction): Promise<Transaction> {
    const { data, error } = await supabase
      .from('transactions')
      .insert([transaction])
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data as Transaction;
  }
}