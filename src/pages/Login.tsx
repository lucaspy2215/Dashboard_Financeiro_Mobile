import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, SafeAreaView, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Autenticao } from '../services/Autenticao';
import { theme } from '../styles/theme';
import { Style_Login } from '../styles/Style_Login';

interface LoginProps {
  onNavigateToRegister: () => void;
  onLoginSuccess: () => void;
}

export default function Login({ onNavigateToRegister, onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const authService = new Autenticao();

  async function handleLogin() {
    if (!email || !password) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }
    setLoading(true);
    try {
      await authService.signIn(email, password);
      onLoginSuccess();
    } catch (error: any) {
      Alert.alert('Erro no Login', error.message || 'Verifique suas credenciais.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={Style_Login.container}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={Style_Login.header}>
            <Text style={Style_Login.title}>Bem-vindo ao Controle Financeiro</Text>
            <Text style={Style_Login.subtitle}>Gerencie suas finanças de forma simples</Text>
          </View>

          <View style={Style_Login.form}>

            {/* Campo E-mail */}
            <Text style={Style_Login.label}>E-mail</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
              <Ionicons
                name="mail-outline"
                size={20}
                color={theme.colors.textSecondary}
                style={{ position: 'absolute', left: 14, zIndex: 1 }}
              />
              <TextInput
                style={[Style_Login.input, { flex: 1, marginBottom: 0, paddingLeft: 44 }]}
                placeholder="seuemail@exemplo.com"
                placeholderTextColor={theme.colors.textSecondary}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>

            {/* Campo Senha */}
            <Text style={Style_Login.label}>Senha</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color={theme.colors.textSecondary}
                style={{ position: 'absolute', left: 14, zIndex: 1 }}
              />
              <TextInput
                style={[Style_Login.input, { flex: 1, marginBottom: 0, paddingLeft: 44, paddingRight: 48 }]}
                placeholder="Digite sua senha"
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

            <TouchableOpacity
              style={[Style_Login.button, loading ? Style_Login.buttonDisabled : null]}
              onPress={handleLogin}
              disabled={loading}
            >
              <Text style={Style_Login.buttonText}>{loading ? 'Acessando...' : 'Entrar'}</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={Style_Login.linkContainer} onPress={onNavigateToRegister}>
            <Text style={Style_Login.linkText}>Não tem uma conta? Cadastre-se</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}