import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.linear_model import LogisticRegression

print("✅ Tous les modules sont importés avec succès par LE BIHAN Gael !")

# Chargement du fichier CSV
df = pd.read_csv("Vitesse - Feuille 1 (1).csv")

# Graphique boxplot avec les données réelles du CSV
sns.boxplot(x="danger", y="vitesse", data=df)
plt.title("Exemple graphique : vitesse selon danger")
plt.show()