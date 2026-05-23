import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, SafeAreaView, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Autenticao } from '../services/Autenticao';
import { theme } from '../styles/theme';
import { Style_Cadastro } from '../styles/Style_Cadastro';

interface CadastroProps {
  onNavigateToLogin: () => void;
}

export default function Cadastro({ onNavigateToLogin }: CadastroProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const authService = new Autenticao();

  async function handleRegister() {
    if (!email || !password || !confirmPassword) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Erro', 'As senhas não coincidem.');
      return;
    }
    setLoading(true);
    try {
      await authService.signUp(email, password);
      Alert.alert('Sucesso!', 'Conta criada com sucesso.');
      onNavigateToLogin();
    } catch (error: any) {
      Alert.alert('Erro no Cadastro', error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={Style_Cadastro.container}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={Style_Cadastro.header}>
            <Text style={Style_Cadastro.title}>Nova Conta</Text>
            <Text style={Style_Cadastro.subtitle}>Crie seu perfil para começar a organizar suas finanças</Text>
          </View>

          <View style={Style_Cadastro.form}>

            {/* Campo E-mail */}
            <Text style={Style_Cadastro.label}>E-mail</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
              <Ionicons
                name="mail-outline"
                size={20}
                color={theme.colors.textSecondary}
                style={{ position: 'absolute', left: 14, zIndex: 1 }}
              />
              <TextInput
                style={[Style_Cadastro.input, { flex: 1, marginBottom: 0, paddingLeft: 44 }]}
                placeholder="seuemail@exemplo.com"
                placeholderTextColor={theme.colors.textSecondary}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>

            {/* Campo Senha */}
            <Text style={Style_Cadastro.label}>Senha</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color={theme.colors.textSecondary}
                style={{ position: 'absolute', left: 14, zIndex: 1 }}
              />
              <TextInput
                style={[Style_Cadastro.input, { flex: 1, marginBottom: 0, paddingLeft: 44, paddingRight: 48 }]}
                placeholder="Mínimo 6 caracteres"
                placeholderTextColor={theme.colors.textSecondary}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity
                onPress={() => setShowPassword(prev => !prev)}
                style={{ position: 'absolute', right: 14 }}
              >
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={22}
                  color={theme.colors.textSecondary}
                />
              </TouchableOpacity>
            </View>

            {/* Campo Confirmar Senha */}
            <Text style={Style_Cadastro.label}>Confirmar Senha</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color={theme.colors.textSecondary}
                style={{ position: 'absolute', left: 14, zIndex: 1 }}
              />
              <TextInput
                style={[Style_Cadastro.input, { flex: 1, marginBottom: 0, paddingLeft: 44, paddingRight: 48 }]}
                placeholder="Digite a senha novamente"
                placeholderTextColor={theme.colors.textSecondary}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirmPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity
                onPress={() => setShowConfirmPassword(prev => !prev)}
                style={{ position: 'absolute', right: 14 }}
              >
                <Ionicons
                  name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={22}
                  color={theme.colors.textSecondary}
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[Style_Cadastro.button, loading ? Style_Cadastro.buttonDisabled : null]}
              onPress={handleRegister}
              disabled={loading}
            >
              <Text style={Style_Cadastro.buttonText}>
                {loading ? 'Cadastrando...' : 'Criar Conta'}
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={Style_Cadastro.linkContainer} onPress={onNavigateToLogin}>
            <Text style={Style_Cadastro.linkText}>Já tem uma conta? Entre aqui</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}