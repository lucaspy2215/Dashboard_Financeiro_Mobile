import pandas as pd
import numpy as np
from datetime import datetime, timedelta

class FinancialDataGenerator:
    """Classe responsável por simular dados financeiros realistas."""
    
    def __init__(self, user_id: str):
        self.user_id = user_id
        self.categories = {
            'income': ['Salário', 'Investimentos', 'Freelance'],
            'expense': ['Alimentação', 'Transporte', 'Lazer', 'Contas', 'Saúde']
        }

    def generate_records(self, num_records: int = 50) -> pd.DataFrame:
        data = []
        start_date = datetime.now() - timedelta(days=90)

        for _ in range(num_records):
            t_type = np.random.choice(['income', 'expense'], p=[0.3, 0.7])
            category = np.random.choice(self.categories[t_type])
            
            # Valores aleatórios dependendo do tipo
            amount = round(np.random.uniform(5000, 8000) if t_type == 'income' 
                           else np.random.uniform(15, 350), 2)
            
            days_offset = np.random.randint(0, 90)
            date_record = start_date + timedelta(days=days_offset)

            data.append({
                "user_id": self.user_id,
                "description": f"Transação {category}",
                "amount": amount,
                "type": t_type,
                "category": category,
                "date": date_record.strftime("%Y-%m-%d %H:%M:%S")
            })

        
        df = pd.DataFrame(data)
        # Ordena por data de forma decrescente (mais recente primeiro)
        return df.sort_values(by="date", ascending=False)

# Exemplo de uso para gerar o arquivo que irá para o GitHub/Supabase
if __name__ == "__main__":
    generator = FinancialDataGenerator(user_id="user_id_do_supabase_aqui")
    df_finance = generator.generate_records(30)
    
    # Salva o arquivo conforme a especificação do seu relatório
    df_finance.to_csv("transacoes_processadas.csv", index=False)
    print("✅ Dados financeiros gerados com sucesso com Pandas!")