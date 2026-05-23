import { StyleSheet } from 'react-native';
import { theme } from './theme';

export const Style_Cadastro = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: theme.colors.background 
  },
  content: { 
    flex: 1, 
    justifyContent: 'center', 
    padding: 24 
  },
  header: { 
    marginBottom: 32 
  },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    color: theme.colors.text, 
    marginBottom: 8 
  },
  subtitle: { 
    fontSize: 16, 
    color: theme.colors.textSecondary 
  },
  form: { 
    backgroundColor: theme.colors.surface, 
    padding: 20, 
    borderRadius: 16, 
    elevation: 2, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 1 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 3 
  },
  label: { 
    fontSize: 14, 
    fontWeight: '600', 
    color: theme.colors.text, 
    marginBottom: 6 
  },
  input: { 
    height: 48, 
    borderColor: theme.colors.border, 
    borderWidth: 1, 
    borderRadius: 8, 
    paddingHorizontal: 16, 
    marginBottom: 16, 
    color: theme.colors.text, 
    fontSize: 15 
  },
  button: { 
    height: 48, 
    backgroundColor: theme.colors.primary, 
    borderRadius: 8, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginTop: 8 
  },
  buttonDisabled: { 
    opacity: 0.7 
  },
  buttonText: { 
    color: '#FFF', 
    fontSize: 16, 
    fontWeight: 'bold' 
  },
  linkContainer: { 
    marginTop: 24, 
    alignItems: 'center' 
  },
  linkText: { 
    color: theme.colors.primary, 
    fontSize: 14, 
    fontWeight: '600' 
  },
});