import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Autenticao } from './src/services/Autenticao';

import Login from './src/pages/Login';
import Cadastro from './src/pages/Cadastro';
import Dashboard from './src/pages/Dashboard';

type ScreenState = 'loading' | 'login' | 'register' | 'dashboard';

const authService = new Autenticao();

export default function App() {
    const [currentScreen, setCurrentScreen] = useState<ScreenState>('loading');

    useEffect(() => {
        authService.getCurrentUser()
            .then(user => setCurrentScreen(user ? 'dashboard' : 'login'))
            .catch(() => setCurrentScreen('login'));
    }, []);

    if (currentScreen === 'loading') {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#6366F1" />
            </View>
        );
    }

    return (
        <SafeAreaProvider>
            <StatusBar style="dark" />

            {currentScreen === 'login' && (
                <Login
                    onNavigateToRegister={() => setCurrentScreen('register')}
                    onLoginSuccess={() => setCurrentScreen('dashboard')}
                />
            )}

            {currentScreen === 'register' && (
                <Cadastro
                    onNavigateToLogin={() => setCurrentScreen('login')}
                />
            )}

            {currentScreen === 'dashboard' && (
                <Dashboard
                    onLogout={() => setCurrentScreen('login')}
                />
            )}
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F6F8FA' },
});