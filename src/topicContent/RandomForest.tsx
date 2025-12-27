import { TopicContent, Topic, QuizQuestion } from "../components/Content"
import ContentComponent from "../components/ContentComponent"
import ContentWithImageDesign from "../components/ContentWithImageDesign"
import CodeViewer from "../components/CodeViewer"
import React from "react"
import { MathJax, MathJaxContext } from "better-react-mathjax";
import { Waypoints } from "lucide-react"
import RandomForest3D from "../components/visualization/RandomForest3D";
import RandomForestVisualizer from "../components/visualization/RandomForestVisualizer"

export const RandomForest: Topic = {
    id: 'random-forest',
    title: 'Random Forests in Machine Learning',
    description: 'Understanding random forests, their structure, and applications in diabetes prediction',
    duration: '45 min',
    icon: Waypoints,
    content: [
        {
            content: (
                <ContentWithImageDesign title="What is a Random Forest?" imageSrc="./assets/random-forest.jpg"
                    children={
                        <div>
                            <p>
                                A <strong>Random Forest</strong> is an ensemble machine learning
                                algorithm that combines the predictions of multiple decision trees to
                                achieve higher accuracy, stability, and robustness. It belongs to the
                                family of <strong>bagging</strong> (Bootstrap Aggregating) methods, where
                                many weak learners (individual trees) are trained on different subsets of
                                the data and their outputs are aggregated (majority voting for classification,
                                averaging for regression).
                            </p>
                            <p>
                                The key advantage of Random Forests is that they reduce the high variance
                                of individual trees while maintaining interpretability and flexibility. This
                                makes them one of the most widely used algorithms in practice.
                            </p>
                        </div>
                    }
                />


            )
        },
        {
            content: (
                <ContentWithImageDesign title="Why Not Just One Tree?" imageSrc="./assets/Random-Forest-vs-Decision-Tree.jpg"
                    children={
                        <div>

                            Single decision trees are intuitive but unstable—small data changes can flip splits and final predictions. Random Forest averages across many trees trained on different samples/features, yielding higher accuracy and much more stable decisions.
                        </div>
                    }
                />

            )
        },
        {
            content: (
                <ContentWithImageDesign title="Bagging & Feature Randomness" imageSrc="./assets/RF_boosting.png"

                    children={
                        <div>
                            <p>
                                <strong>Bagging (Bootstrap Aggregating)</strong>:
                                <ul style={{ marginLeft: "20px" }}>
                                    <li>• Each tree is trained on a different bootstrap sample (random sample with replacement) of the dataset.</li>
                                    <li>• Predictions from all trees are combined to form the final output.</li>
                                </ul>
                            </p>
                            <p>
                                <strong>Feature Randomness (Random Subspace Method)</strong>:
                                <ul style={{ marginLeft: "20px" }}>
                                    <li>• At each split in a tree, only a random subset of features is considered.</li>
                                    <li>• This prevents dominant features from controlling all splits, enhancing diversity among trees.</li>
                                </ul>
                            </p>
                            <p>
                                This combination of bagging and feature randomness is what gives
                                Random Forest its power; that not only it retains the low bias of a single deep
                                Decision Tree but also, significantly reduces the high variance and overfitting.
                            </p>
                        </div>
                    }
                />

            )
        },
        {
            content: (
                <ContentWithImageDesign title="Use Cases of Random Forest" imageSrc="./assets/Random-Forests-Use-key.png"
                    children={
                        <div>
                            <p>Random Forests shine in the following use cases:</p>
                            <ul style={{ marginLeft: "20px" }}>
                                <li><strong>Fraud Detection</strong>: Detecting subtle, non-linear patterns in transaction data.</li>
                                <li><strong>Customer Segmentation</strong>: Splitting customers into actionable groups for targeted marketing.</li>
                                <li><strong>Medical Diagnosis</strong>: Identifying disease risks based on health indicators.</li>
                                <li><strong>Credit Risk Scoring</strong>: Predicting loan defaults with higher accuracy than single decision trees.</li>
                            </ul>
                            <p>
                                These use cases demonstrate how Random Forests combine practical interpretability with robust decision-making capabilities.
                            </p>
                        </div>
                    }
                />

            )
        },
        {
            content: (
                <MathJaxContext>
                    <div style={{ height: "20px", width: "100%", display: "flex", flexDirection: "row", gap: "10px", justifyContent: "center" }}>
                        <h2 className="font-bold font-sans text-xl" style={{ alignSelf: "center" }}>Mathematical Formulation of Random Forest</h2>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                        {/* <div style={{ display: "flex", flexDirection: "row", alignItems: "center", flex: 1 }}> */}
                        <ContentComponent
                            title="Bootstrapping Samples"
                            list={
                                <div>
                                    <p>
                                        Random Forest uses <strong>bagging</strong> (Bootstrap Aggregating) to build diverse trees:
                                        <ul>
                                            <li>From the training dataset of size <strong>n</strong>, a bootstrap sample of size <strong>n</strong> is drawn with replacement.</li>
                                            <li>Each tree is trained on its own bootstrap sample.</li>
                                            <li>On average, each bootstrap sample contains about 63% of the original data (since <sup>(1 - 1/n)</sup><sup>n</sup> ≈ e<sup>-1</sup> ≈ 0.37 of samples are left out) purpose of choosing a small numbers of features per each tree
                                                inorder to reduce varaiance and reduce the possibility for
                                                overfitting.</li>
                                        </ul>
                                        This randomness ensures that each tree sees a slightly different dataset, encouraging diversity in the ensemble.
                                    </p>
                                </div>
                            }
                        />
                        {/* </div> */}
                        {/* <div style={{ display: "flex", flexDirection: "row", alignItems: "center", flex: 1 }}> */}
                        <ContentComponent
                            title="Random Feature Selection per Split"
                            list={
                                <div>
                                    <p>
                                        Unlike bagging alone, Random Forests add another layer of randomness: <strong>feature subspace sampling</strong>.
                                        <ul style={{ marginLeft: "20px" }}>
                                            <li><b>•</b> At each node split, instead of considering all features, only a random subset of features is chosen.</li>
                                            <li><b>•</b> The best split is selected only among this subset.</li>
                                        </ul>
                                        Typical default values:
                                        <ul style={{ marginLeft: "20px" }}>
                                            <li><strong>Classification:</strong> √p features (where p = total features).</li>
                                            <li><strong>Regression:</strong> p/3 features.</li>
                                        </ul>
                                        This reduces correlation among trees, leading to lower variance in the final ensemble.
                                    </p>
                                </div>
                            }
                        />
                        {/* </div> */}
                        {/* <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", flex: 1, gap: "20px" }}> */}
                        <ContentComponent
                            title="Voting Mechanism for Classification"
                            list={
                                <div>
                                    <p>
                                        <div style={{ display: "flex", flexDirection: "row", gap: "10px", justifyContent: "center" }}>
                                            <MathJax>
                                                {"\\( \\hat{y} = \\frac{1}{T} \\sum_{t=1}^{T} y^{(t)} \\)"}
                                            </MathJax>
                                        </div>
                                        where <strong>T</strong> is the number of trees, and <strong>y^(t)</strong> is the prediction from the t-th tree.
                                        Each decision tree produces a prediction.
                                        <p>
                                            <b>For classification:</b>
                                        </p>

                                        <ul style={{ marginLeft: "20px" }}>
                                            <li>The final class is chosen by <strong>majority voting</strong> among all trees.</li>
                                            <li>Posterior probabilities can be estimated by averaging the predicted class probabilities across trees.</li>
                                        </ul>
                                        <p>
                                            <b>For regression:</b>
                                        </p>
                                        For regression:
                                        <ul style={{ marginLeft: "20px" }}>
                                            <li>The final prediction is the <strong>average</strong> of all tree outputs.</li>
                                        </ul>
                                    </p>
                                </div>
                            }
                        />
                        {/* </div> */}
                        {/* <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", flex: 1, gap: "20px" }}> */}
                        <ContentComponent
                            title="Out-of-Bag Error Estimation"
                            list={
                                <div>
                                    <p>
                                        Since each tree is trained on a bootstrap sample, about 37% of the data is left out (not used in training that tree). These unused samples are called <strong>Out-of-Bag (OOB)</strong> samples.

                                        <ul style={{ marginLeft: "20px" }}>
                                            <li>• OOB samples provide a built-in cross-validation mechanism.</li>
                                            <li>• For each observation, aggregate predictions from trees where it was OOB.</li>
                                            <li>• Compare to true labels to estimate the OOB error.</li>
                                        </ul>
                                        <b>Advantages:</b>
                                        <ul style={{ marginLeft: "20px" }}>
                                            <li>• No need for a separate validation set.</li>
                                            <li>• Provides an unbiased estimate of generalization error.</li>
                                        </ul>
                                    </p>
                                </div>
                            }
                        />
                    </div>
                    {/* </div> */}
                </MathJaxContext>
            )

        },
        {
            content: (
                <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>

                    {/* --- CONFUSION MATRIX --- */}
                    <ContentWithImageDesign title="Confusion Matrix (TP, FP, TN, FN)" imageSrc="./assets/Confusion_Matrix.png"
                        children={
                            <div>
                                <p>
                                    The <b>confusion matrix</b> summarizes Random Forest predictions compared to actual diabetes outcomes:
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><b>True Positive (TP):</b> Diabetic correctly classified as diabetic.</li>
                                    <li><b>False Positive (FP):</b> Non-diabetic incorrectly classified as diabetic.</li>
                                    <li><b>True Negative (TN):</b> Non-diabetic correctly classified as non-diabetic.</li>
                                    <li><b>False Negative (FN):</b> Diabetic incorrectly classified as non-diabetic.</li>
                                </ul>
                                <p>
                                    In clinical diagnosis, <b>false negatives are most dangerous</b> because they delay treatment.
                                </p>

                            </div>
                        }
                    />
                    <ContentWithImageDesign title="Evaluation Metrics"
                        children={

                            <div>
                                <p>
                                    Beyond accuracy, Random Forest evaluation for diabetes must consider <b>precision</b>, <b>recall</b>, <b>F1-score</b>, and <b>ROC-AUC</b>.
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><b>Accuracy</b> → Fraction of correct predictions.</li>
                                    <li><b>Precision</b> → Of predicted diabetics, how many are correct?</li>
                                    <li><b>Recall (Sensitivity)</b> → Of actual diabetics, how many were detected?</li>
                                    <li><b>F1-score</b> → Balance between precision & recall.</li>
                                </ul>
                                <CodeViewer
                                    code={`from sklearn.metrics import confusion_matrix

y_pred = rf_model.predict(X_test)
cm = confusion_matrix(y_test, y_pred)
print(cm)

# Example output:
# [[87 13]   -> TN=87, FP=13
#  [26 28]]  -> FN=26, TP=28`}
                                />
                            </div>
                        }
                    />

                    {/* --- ROC & AUC --- */}
                    <ContentWithImageDesign title="ROC Curve & AUC" imageSrc="./assets/RF_ROC.png">
                        <div style={{ flex: 1 }}>
                            <div>
                                <p>
                                    Random Forest can output class probabilities by averaging predictions across trees. The <b>ROC curve</b> plots <b>True Positive Rate</b> vs. <b>False Positive Rate</b> across various classification thresholds.
                                </p>
                                <ul>
                                    <li>X-axis → False Positive Rate (1 - Specificity)</li>
                                    <li>Y-axis → True Positive Rate (Recall)</li>
                                </ul>
                                <p>
                                    <b>AUC</b> summarizes model performance:
                                </p>
                                <ul>
                                    <li>1.0 → Perfect classifier</li>
                                    <li>0.5 → Random guess</li>
                                    <li>0.814 → Random Forest (Pima dataset)</li>
                                </ul>
                            </div>
                        </div>
                    </ContentWithImageDesign>

                    {/* --- CALIBRATION CURVE --- */}

                    <ContentWithImageDesign

                        title="Calibration of Probabilities"
                        imageSrc="./assets/RF_Calib.png"
                        children={
                            <div>
                                <p>
                                    Calibration curves compare predicted probabilities vs. actual outcomes.
                                    For medical risk, reliable probabilities are essential.
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li>X-axis → Predicted probability</li>
                                    <li>Y-axis → Observed fraction of diabetics</li>
                                    <li>Dotted diagonal → Perfect calibration</li>
                                </ul>
                                <p>
                                    Random Forests can sometimes <b>miscalibrate</b>, underestimating at lower predicted probabilities and overestimating at higher ones.
                                    Improvements can include techniques like <b>Platt scaling</b> or <b>Isotonic regression</b>.
                                </p>
                            </div>
                        }
                    />


                    {/* --- OOB ERROR ANALYSIS --- */}
                    <div className="text-image-card">
                        <div style={{ flex: 1 }}>
                            <ContentComponent
                                title="OOB Error Analysis"
                                list={
                                    <div>
                                        <p>
                                            Each tree in Random Forest is trained on a bootstrap sample (~63% of the data), leaving ~37% of the data as Out-of-Bag (OOB) samples for validation.
                                        </p>
                                        <ul>
                                            <li>Predictions from trees where a sample was OOB are aggregated and compared with the true label.</li>
                                            <li>OOB error rate ≈ validation/test error rate.</li>
                                        </ul>
                                        <p><b>Advantages:</b></p>
                                        <ul style={{ marginLeft: "20px" }}>
                                            <li>No need for a separate validation dataset.</li>
                                            <li>Provides unbiased generalization estimate during training.</li>
                                            <li>Helps with hyperparameter tuning (e.g., n_estimators, max_features) without cross-validation overhead.</li>
                                        </ul>
                                    </div>
                                }
                            />
                        </div>
                    </div>

                    {/* --- BIAS-VARIANCE ANALYSIS --- */}
                    <div className="text-image-card">
                        <div style={{ flex: 1 }}>
                            <ContentComponent
                                title="Bias-Variance Analysis"
                                list={
                                    <div>
                                        <p><b>Bias:</b> Random Forests retain low bias due to deep and flexible trees.</p>
                                        <p><b>Variance:</b> Averaging predictions across many uncorrelated trees reduces variance significantly compared to a single tree.</p>
                                        <p><b>Trade-off behavior:</b></p>
                                        <ul style={{ marginLeft: "20px" }}>
                                            <li>Adding more trees → variance decreases, bias remains stable.</li>
                                            <li>Limiting depth or increasing min_samples_split → reduces variance further but increases bias.</li>
                                        </ul>
                                        <p><b>Result:</b> Random Forests achieve a strong bias–variance balance, making them robust to overfitting in most scenarios.</p>
                                    </div>
                                }
                            />
                        </div>
                    </div>






                </div>
            )
        },
        {
            content: (
                <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
                    <ContentComponent
                        title="Step 1: Import Required Libraries"
                        list={
                            <div>
                                <p>
                                    We start by importing the necessary Python libraries for data handling, visualization, and training the Random Forest model.
                                </p>
                                <CodeViewer code={`import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report`} />
                            </div>
                        }
                    />

                    <ContentComponent
                        title="Step 2: Load and Explore the Dataset"
                        list={
                            <div>
                                <p>
                                    In this step, we load a sample dataset and explore its structure before training our model.
                                </p>
                                <CodeViewer code={`# Load dataset
url = "https://raw.githubusercontent.com/jbrownlee/Datasets/master/iris.csv"
data = pd.read_csv(url, names=['SepalLength', 'SepalWidth', 'PetalLength', 'PetalWidth', 'Species'])

print(data.head())`} />
                            </div>
                        }
                    />

                    <ContentComponent
                        title="Step 3: Split Dataset into Training and Testing"
                        list={
                            <div>
                                <p>
                                    Next, we split the data into training and testing sets to evaluate the performance of our Random Forest model.
                                </p>
                                <CodeViewer code={`X = data.drop("Species", axis=1)
y = data["Species"]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)`} />
                            </div>
                        }
                    />

                    <ContentComponent
                        title="Step 4: Train Random Forest Model"
                        list={
                            <div>
                                <p>
                                    We now train the Random Forest model with the training data.
                                </p>
                                <CodeViewer code={`rf = RandomForestClassifier(n_estimators=100, random_state=42)
rf.fit(X_train, y_train)`} />
                            </div>
                        }
                    />

                    <ContentComponent
                        title="Step 5: Evaluate Model Performance"
                        list={
                            <div>
                                <p>
                                    Finally, we use the trained model to make predictions and evaluate its performance using classification metrics.
                                </p>
                                <CodeViewer code={`print("Classification Report:", classification_report(y_test, rf.predict(X_test)))`} />
                            </div>
                        }
                    />
                </div>
            )
        },
        {
            content: (
                <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>

                    {/* --- PROBLEM FORMULATION --- */}
                    <ContentComponent
                        title="How a Random Forest Solves Diabetes Prediction"
                        list={
                            <div>
                                <p>
                                    Diabetes is a common but serious condition where the body can’t properly regulate blood sugar. Our goal? To build a robust, interpretable, and reliable model that uses a patient’s health data — like glucose level, BMI, age, and family history — to predict whether they likely have diabetes (<b>1</b>) or not (<b>0</b>).
                                </p>
                                <p>
                                    This is a <b>binary classification</b> problem:
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li><b>Input features:</b> Glucose, BMI, Age, Blood Pressure, Insulin, Family History, Number of Pregnancies, Skinfold Thickness.</li>
                                        <li><b>Output:</b> 1 = Diabetic, 0 = Non-Diabetic.</li>
                                    </ul>
                                </p>
                                <p>
                                    Unlike models like neural networks or single decision trees, Random Forest combines the power of many decision trees to deliver higher accuracy, better generalization, and greater reliability — all while keeping much of the interpretability needed in healthcare.
                                </p>
                                <p>
                                    Think of it like a panel of expert doctors reviewing a patient’s case:
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li>“Dr. A says: If glucose {'>'} 140 and BMI {'>'} 30 → high risk.”</li>
                                        <li>“Dr. B says: If age {'>'} 35 and pregnancies {'>'} 3 → watch closely.”</li>
                                        <li>“Dr. C says: If insulin {'>'} 200 and skinfold {'>'} 25 → suspicious.”</li>
                                    </ul>
                                </p>
                                <p>
                                    Each doctor sees a slightly different version of the data — some features are randomly ignored, and some samples are bootstrapped. Then, they vote. The majority wins.
                                    That’s Random Forest: an ensemble of diverse decision trees, each learning from a random subset of data and features, working together to make a smarter, more stable prediction than any single tree ever could.
                                </p>
                            </div>
                        }
                    />

                    {/* --- HANDS-ON IMPLEMENTATION --- */}
                    <ContentComponent
                        title="Hands-on Implementation with Python (Random Forest)"
                        list={
                            <div>
                                <p>Here’s how to implement the Random Forest model to predict diabetes:</p>
                                <CodeViewer
                                    code={`import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import (
    confusion_matrix, classification_report, roc_curve, auc,
    brier_score_loss, accuracy_score, recall_score
)
import warnings
warnings.filterwarnings('ignore')

# Load dataset
url = "https://raw.githubusercontent.com/jbrownlee/Datasets/master/pima-indians-diabetes.data.csv"
columns = ['Pregnancies', 'Glucose', 'BloodPressure', 'SkinThickness',
           'Insulin', 'BMI', 'DiabetesPedigreeFunction', 'Age', 'Outcome']
data = pd.read_csv(url, names=columns)

# Replace invalid zeros with NaN (e.g., Glucose=0 is impossible)
zero_columns = ['Glucose', 'BloodPressure', 'SkinThickness', 'Insulin', 'BMI']
data[zero_columns] = data[zero_columns].replace(0, np.nan)

# Fill missing values with median (robust to outliers)
imputer = SimpleImputer(strategy='median')
data[zero_columns] = imputer.fit_transform(data[zero_columns])

# Separate features and target
X = data.drop('Outcome', axis=1)
y = data['Outcome']

# Optional: Scale features (not required for RF, but helpful for visualization/comparison)
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)
X_scaled = pd.DataFrame(X_scaled, columns=X.columns)

# Train-test split (80% training, 20% testing)
X_train, X_test, y_train, y_test = train_test_split(
    X_scaled, y, test_size=0.2, random_state=42, stratify=y
)

# Train Random Forest Classifier
rf_model = RandomForestClassifier(
    n_estimators=200,           # Number of trees in the forest
    max_depth=6,                # Limit depth per tree to avoid overfitting
    min_samples_split=10,       # Minimum samples to split a node
    min_samples_leaf=5,         # Minimum samples in a leaf
    max_features='sqrt',        # Use sqrt(n_features) at each split (random subspace)
    class_weight='balanced',    # Handle class imbalance (more diabetics get attention)
    random_state=42,
    oob_score=True              # Use out-of-bag samples to estimate generalization error
)
rf_model.fit(X_train, y_train)

# Make predictions
y_pred = rf_model.predict(X_test)
y_proba = rf_model.predict_proba(X_test)[:, 1]  # Probability of being diabetic

# Evaluate performance
print("Accuracy:", round(accuracy_score(y_test, y_pred), 3))
print("Recall (Sensitivity):", round(recall_score(y_test, y_pred), 3))
print("AUC:", round(auc(*roc_curve(y_test, y_proba)[:2]), 3))
print("OOB Score (Est. Generalization):", round(rf_model.oob_score_, 3))

# Confusion Matrix
plt.figure(figsize=(6, 5))
cm = confusion_matrix(y_test, y_pred)
sns.heatmap(cm, annot=True, fmt='d', cmap='Blues', xticklabels=['Non-Diabetic', 'Diabetic'],
            yticklabels=['Non-Diabetic', 'Diabetic'])
plt.title("Confusion Matrix: Random Forest")
plt.ylabel("Actual")
plt.xlabel("Predicted")
plt.show()

# Feature Importance (What Matters Most?)
feature_importance = pd.Series(rf_model.feature_importances_, index=X.columns).sort_values(ascending=False)
plt.figure(figsize=(10, 6))
sns.barplot(x=feature_importance.values, y=feature_importance.index, palette="viridis")
plt.title("Feature Importance in Random Forest (Diabetes Prediction)")
plt.xlabel("Importance Score")
plt.show()

# ROC Curve
fpr, tpr, _ = roc_curve(y_test, y_proba)
plt.figure(figsize=(6, 5))
plt.plot(fpr, tpr, color='darkorange', lw=2, label=f'ROC Curve (AUC = {auc(fpr, tpr):.2f})')
plt.plot([0, 1], [0, 1], color='navy', lw=2, linestyle='--', label='Random Guess')
plt.xlim([0.0, 1.0])
plt.ylim([0.0, 1.05])
plt.xlabel('False Positive Rate')
plt.ylabel('True Positive Rate')
plt.title('ROC Curve: Random Forest for Diabetes Prediction')
plt.legend(loc="lower right")
plt.grid(True)
plt.show()`}
                                />
                            </div>
                        }
                    />

                    {/* --- WHY RANDOM FOREST WORKS --- */}
                    <ContentComponent
                        title="Why Random Forest Works Better Than a Single Decision Tree for Diabetes Prediction"
                        list={
                            <div>
                                <p><b>Higher Accuracy & Stability</b></p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li>Single decision trees are unstable: small changes in data can flip the whole structure.</li>
                                    <li>Random Forest averages hundreds of trees, making predictions more consistent and reliable.</li>
                                    <li>On the Pima dataset, Random Forest achieves:
                                        <ul>
                                            <li>Accuracy: 78–82%</li>
                                            <li>Recall (Sensitivity): 65–72% (much better than a single tree’s ~55%)</li>
                                            <li>AUC: 0.82–0.86 (excellent for a simple, interpretable model)</li>
                                        </ul>
                                    </li>
                                </ul>
                                <p>
                                    In healthcare, catching 70% of diabetics instead of 55% means hundreds of lives saved over time.
                                </p>
                            </div>
                        }
                    />

                    {/* --- OOB ERROR & BIAS-VARIANCE --- */}
                    <ContentComponent
                        title="Performance on Diabetes Dataset"
                        list={
                            <div>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li>
                                        {/* --- ROC & AUC --- */}

                                        <ContentWithImageDesign
                                            title="ROC Curve & AUC"
                                            imageSrc="./assets/RF_ROC.png"
                                            children={
                                                <div>
                                                    <p>
                                                        <b>The curve in orange</b>    represents the performance of the Random Forest model, and the area under this curve (AUC) is 0.814, indicating the model's ability to distinguish between classes. An AUC of 1 would indicate perfect performance, while 0.5 would represent random guessing.
                                                    </p>
                                                    <p>
                                                        <b>
                                                            The dashed blue diagonal line</b>       represents the Random Guess scenario, where the model is performing no better than random classification (AUC = 0.5). A model performing better than random guess will have a curve above this line, as seen in this case. The closer the ROC curve is to the top-left corner, the better the model's performance.
                                                    </p>


                                                </div>
                                            }
                                        />



                                    </li>
                                    <li>
                                        {/* --- CALIBRATION CURVE --- */}

                                        <ContentWithImageDesign
                                            title="Calibration of Probabilities"
                                            imageSrc="./assets/RF_Calib.png"
                                            children={
                                                <div>
                                                    <p>
                                                        <b>Calibration Curve</b>   for the Random Forest model shows that its predicted probabilities align fairly well with actual outcomes, though not perfectly. While the model’s curve generally follows the ideal diagonal line of perfect calibration, it tends to underestimate risk at lower probabilities (around 0.2–0.4) and overestimate at higher probabilities (around 0.6–0.8), before aligning more closely near the top end. This indicates that the model is reasonably well calibrated overall but still has areas where its probability estimates could be improved to better reflect true risk.               </p>

                                                </div>
                                            }
                                        />


                                    </li>

                                    <li>
                                        {/* --- CALIBRATION CURVE --- */}

                                        <ContentWithImageDesign
                                            title="Confusion Matrix"
                                            imageSrc="./assets/RF_Confusion.png"
                                            children={
                                                <div>
                                                    <p>
                                                        <b>Confusion Matrix</b> for the Random Forest model shows strong performance in correctly identifying non-diabetic individuals, with 87 true negatives and only 13 false positives, indicating few false alarms. However, it struggles more with diabetic cases: while it correctly classifies 28 true positives, it misses 26 (false negatives), suggesting under-detection of the condition. Overall, the model is reliable in ruling out healthy individuals but less effective in capturing all diabetic patients, which highlights a trade-off between avoiding over-prediction and ensuring early, accurate detection of diabetes.
                                                    </p>
                                                </div>
                                            }
                                        />


                                    </li>
                                </ul>

                            </div>
                        }
                    />

                </div>
            )
        },
        {
            content: (
                <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>

                    {/* --- INTERPRETABILITY VS. COMPLEXITY --- */}
                    <div className="text-image-card">
                        <ContentComponent
                            title="Interpretability vs. Complexity"
                            list={
                                <div>
                                    <p>
                                        <b>Single Decision Trees</b> are transparent: you can trace predictions through splits and thresholds.
                                    </p>
                                    <p>
                                        <b>Random Forests</b>, however, aggregate hundreds of trees, making the final decision harder to interpret.
                                    </p>
                                    <p>
                                        While <b>feature importance scores</b> offer some transparency, the detailed reasoning behind each prediction is obscured.
                                    </p>
                                    <p>
                                        This trade-off reflects the <b>interpretability vs. accuracy dilemma</b>:
                                        <ul style={{ marginLeft: "20px" }}>
                                            <li><b>A single tree</b> = highly interpretable, lower accuracy.</li>
                                            <li><b>Random Forest</b> = less interpretable, higher accuracy.</li>
                                        </ul>
                                    </p>
                                    <p>
                                        Solutions for interpretability: use tree visualization for small subsets, or model-agnostic explainability tools (e.g., <b>LIME</b>, <b>SHAP</b>).
                                    </p>
                                </div>
                            }
                        />
                        <img
                            src="./assets/RF_vs_DT.png"
                            alt="Decision Tree vs Random Forest"
                            style={{ width: "480px", height: "320px", borderRadius: "12px" }}
                        />
                    </div>

                    {/* --- FEATURE IMPORTANCE & PERMUTATION IMPORTANCE --- */}
                    <div className="text-image-card">
                        <ContentComponent
                            title="Feature Importance & Permutation Importance"
                            list={
                                <div>
                                    <p>
                                        <b>Impurity-based importance (Gini importance)</b>:
                                        <ul style={{ marginLeft: "20px" }}>
                                            <li> <b>•</b>Measures the total decrease in impurity brought by each feature across all splits.</li>
                                            <li><b>•</b>Fast and built-in (via <code>.feature_importances_</code> in scikit-learn).</li>
                                            <li><b>•</b>Limitation: biased towards features with many categories or large ranges.</li>
                                        </ul>
                                    </p>
                                    <p>
                                        <b>Permutation importance</b>:
                                        <ul style={{ marginLeft: "20px" }}>
                                            <li><b>•</b> Randomly shuffle values of one feature and measure the drop in performance.</li>
                                            <li><b>•</b> More reliable, model-agnostic, but computationally heavier.</li>
                                            <li><b>•</b> Captures real-world predictive contribution of features.</li>
                                        </ul>
                                    </p>
                                    <p>
                                        <b>Best practice:</b> Use permutation importance for trustworthy analysis, and impurity-based importance for quick exploration.
                                    </p>
                                </div>
                            }
                        />
                        <img
                            src="./assets/feature_importance.png"
                            alt="Random Forest Feature Importance"
                            style={{ width: "480px", height: "320px", borderRadius: "12px" }}
                        />
                    </div>

                    {/* --- DEALING WITH IMBALANCED DATASETS --- */}
                    <ContentComponent
                        title="Dealing with Imbalanced Datasets"
                        list={
                            <div>
                                <p>
                                    Random Forests may favor the majority class when datasets are highly imbalanced (e.g., fraud detection, medical diagnosis).
                                </p>
                                <p>
                                    Techniques to mitigate imbalance:
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li><b>Class weighting:</b> Assign higher weights to minority class (<code>class_weight="balanced"</code> in scikit-learn).</li>
                                        <li><b>Resampling:</b> Oversample minority (e.g., SMOTE) or undersample majority.</li>
                                        <li><b>Threshold tuning:</b> Adjust probability cutoff to improve Recall or Precision depending on context.</li>
                                        <li><b>Balanced Random Forests:</b> A variation that bootstraps balanced samples for each tree.</li>
                                    </ul>
                                </p>
                            </div>
                        }
                    />

                    {/* --- MULTI-CLASS RANDOM FORESTS --- */}
                    <ContentComponent
                        title="Multi-class Random Forests"
                        list={
                            <div>
                                <p>
                                    Random Forests handle multi-class classification natively without one-vs-rest schemes.
                                    Each tree votes for one of the classes; the final prediction is the majority vote.
                                    Probabilities are estimated by averaging class distributions across trees.
                                </p>

                                <p>
                                    Performance evaluation in multi-class problems uses:
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li><b>•</b> Confusion matrices.</li>
                                        <li><b>•</b>Macro/micro/weighted Precision, Recall, and F1-scores.</li>
                                    </ul>
                                </p>
                                <p>
                                    <b>Example:</b> Random Forest on the Iris dataset directly distinguishes between all three flower species without modification.
                                </p>
                            </div>
                        }
                    />

                    {/* --- PRACTICAL APPLICATIONS & CASE STUDIES --- */}
                    <div className="text-image-card">
                        <ContentWithImageDesign
                            title="Practical Applications & Case Studies"
                            imageSrc="./assets/Random-Forests-Use-key.png"
                            children={
                                <div>
                                    <p>
                                        <b>Compare with Gradient Boosting:</b> Random Forests are robust, but Gradient Boosting may perform better on certain datasets with complex feature interactions.
                                    </p>
                                    <p>
                                        <b>Real-world applications:</b> Random Forests excel in various domains:
                                    </p>
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li><b>Banking fraud detection</b></li>
                                        <li><b>Healthcare risk prediction</b></li>
                                        <li><b>Recommendation systems</b></li>
                                    </ul>
                                </div>
                            }
                        />
                        {/* <img
                            src="./assets/Random-Forests-Use-key.png"
                            alt="Random Forest Applications"
                            style={{ width: "480px", height: "320px", borderRadius: "12px" }}
                        /> */}
                    </div>

                    {/* --- CRITICAL THINKING & LIMITATIONS --- */}
                    <ContentComponent
                        title="Critical Thinking & Limitations"
                        list={
                            <div>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><b>Large memory and training time requirements:</b>
                                        <ul style={{ marginLeft: "20px" }}>
                                            <li><b>•</b>Random Forests train hundreds or even thousands of trees, each built on bootstrap samples with random feature subsets.</li>
                                            <li><b>•</b>Memory usage increases with the number of trees and dataset size.</li>
                                            <li><b>•</b>Training time grows linearly with the number of trees.</li>
                                        </ul>
                                    </li>
                                    <li><b>Less interpretable than single trees:</b> Random Forests act like a “black box,” difficult to explain the aggregated vote from hundreds of trees.</li>
                                    <li><b>May not perform well on sparse, high-dimensional data:</b> Struggles with sparse data (e.g., text, genomics) and high-dimensional datasets where the number of features exceeds samples.</li>
                                </ul>
                            </div>
                        }
                    />

                    {/* --- CREATIVE EXTENSIONS --- */}


                    <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>

                        {/* --- CREATIVE EXTENSIONS --- */}
                        <ContentComponent
                            title="Creative Extensions"
                            list={
                                <div>
                                    <p><b>Random Forest + Feature Engineering Pipelines</b></p>
                                    <p><b>Feature Selection:</b> Use feature importance (or permutation importance) to identify the most informative variables, then retrain with a reduced feature set.</p>
                                    <CodeViewer
                                        code={`from sklearn.ensemble import RandomForestClassifier
from sklearn.datasets import load_iris
from sklearn.feature_selection import SelectFromModel

# Train Random Forest
rf = RandomForestClassifier(n_estimators=100, random_state=42)
rf.fit(X, y)

# Feature selection using impurity-based importance
selector = SelectFromModel(rf, threshold="mean", max_features=3)
X_selected = selector.transform(X)

# Example for Feature Transformation: Using leaf indices as features for Logistic Regression
leaf_indices = rf.apply(X)
X_transformed = np.array([np.bincount(leaf_indices[i]) for i in range(len(leaf_indices))])
logreg = LogisticRegression()
logreg.fit(X_transformed, y)`}
                                    />

                                    <p><b>Hybrid Ensemble Models (RF + SVM, RF + NN)</b></p>
                                    <p><b>RF + SVM:</b> Use RF for dimensionality reduction, then feed compressed representations into an SVM for fine-grained separation.</p>
                                    <CodeViewer
                                        code={`from sklearn.svm import SVC
from sklearn.decomposition import PCA

# Use RF for dimensionality reduction
leaf_indices = rf.apply(X)

# Apply PCA for dimensionality reduction
pca = PCA(n_components=2)
X_pca = pca.fit_transform(leaf_indices)

# Train SVM model on reduced representation
svm = SVC(kernel='linear', random_state=42)
svm.fit(X_pca, y)`}
                                    />

                                    <p><b>RF + Neural Networks:</b> Use RF to capture feature interactions, then feed outputs into a neural net for higher-level learning.</p>
                                    <CodeViewer
                                        code={`X_rf_features = rf.apply(X)
mlp = MLPClassifier(hidden_layer_sizes=(100, ), random_state=42)
mlp.fit(X_rf_features, y)`}
                                    />

                                    <p><b>Stacking Ensembles:</b> Stack RF predictions with other models (e.g., Gradient Boosting, k-NN) using a meta-learner (e.g., Logistic Regression).</p>
                                    <CodeViewer
                                        code={`from sklearn.ensemble import StackingClassifier
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.neighbors import KNeighborsClassifier
from sklearn.linear_model import LogisticRegression

# Define base learners
base_learners = [
    ('rf', RandomForestClassifier(n_estimators=100, random_state=42)),
    ('gb', GradientBoostingClassifier(n_estimators=100, random_state=42)),
    ('knn', KNeighborsClassifier())
]

# Define meta-learner
meta_learner = LogisticRegression()

# Create stacking classifier
stacking_model = StackingClassifier(estimators=base_learners, final_estimator=meta_learner)

# Train the stacked model
stacking_model.fit(X_train, y_train)`}
                                    />

                                    <p><b>Deployment in Scalable ML Systems</b></p>
                                    <p><b>Distributed training:</b> Parallelize Random Forest training using frameworks like Spark MLlib and Dask.</p>
                                    <CodeViewer
                                        code={`import dask.dataframe as dd
from dask_ml.ensemble import RandomForestClassifier

# Load data using Dask
df = dd.read_csv('data.csv')

# Train Random Forest using Dask
rf_dask = RandomForestClassifier(n_estimators=100, random_state=42)
rf_dask.fit(df.drop('target', axis=1), df['target'])`}
                                    />
                                </div>
                            }
                        />

                    </div>





                </div>
            )
        },
        {
            content: (
                <RandomForestVisualizer />
            )
        }


    ]
    ,

    questions: [
        {
            id: 'q1',
            question: 'Random Forest primarily reduces which weakness of a single decision tree?',
            options: ['High bias', 'High variance', 'Linear assumptions', 'Need for scaling'],
            correctAnswer: 1,
            explanation: 'Averaging many decorrelated trees reduces variance dramatically.'
        },
        {
            id: 'q2',
            question: 'What does “bagging” mean in Random Forest?',
            options: [
                'Training on the whole dataset once',
                'Using gradient-based boosting',
                'Training each tree on a bootstrap sample',
                'Dropping features at random during training'
            ],
            correctAnswer: 2,
            explanation: 'Each tree sees a bootstrap (sample-with-replacement) version of the dataset.'
        },
        {
            id: 'q3',
            question: 'At each split, Random Forest considers:',
            options: [
                'All features',
                'A random subset of features',
                'Only the most important feature',
                'No features (random splits)'
            ],
            correctAnswer: 1,
            explanation: 'Random feature subspaces reduce correlation among trees.'
        },
        {
            id: 'q4',
            question: 'For classification, Random Forest combines trees by:',
            options: ['Averaging numeric outputs', 'Majority voting', 'Stacking', 'Boosting'],
            correctAnswer: 1,
            explanation: 'Most-voted class across trees is selected.'
        },
        {
            id: 'q5',
            question: 'Typical default for max_features in classification is:',
            options: ['All features', '√p', 'p/3', 'log2(p)'],
            correctAnswer: 1,
            explanation: 'Using √p per split is a common, effective default.'
        },
        {
            id: 'q6',
            question: 'Out-of-Bag (OOB) score is useful because it:',
            options: [
                'Requires a separate validation set',
                'Is calculated on training samples only',
                'Provides a built-in generalization estimate',
                'Measures feature correlation'
            ],
            correctAnswer: 2,
            explanation: 'OOB samples are unused by a tree and serve as a free validation set.'
        },
        {
            id: 'q7',
            question: 'Which parameter primarily controls ensemble size?',
            options: ['max_depth', 'n_estimators', 'min_samples_split', 'ccp_alpha'],
            correctAnswer: 1,
            explanation: 'n_estimators is the number of trees in the forest.'
        },
        {
            id: 'q8',
            question: 'Random Forest is typically strong on:',
            options: [
                'Image pixels without CNNs',
                'Tabular data with mixed feature types',
                'Raw audio waveforms',
                'Unstructured text without preprocessing'
            ],
            correctAnswer: 1,
            explanation: 'It excels on structured/tabular datasets.'
        },
        {
            id: 'q9',
            question: 'Which option helps with class imbalance?',
            options: [
                'class_weight="balanced"',
                'Reducing n_estimators',
                'Increasing max_depth only',
                'Disabling bootstrap'
            ],
            correctAnswer: 0,
            explanation: 'Balanced class weights improve minority-class recall.'
        },
        {
            id: 'q10',
            question: 'Permutation importance is preferred because it:',
            options: [
                'Is faster than impurity-based importance',
                'Is model-agnostic and less biased',
                'Never changes with random_state',
                'Eliminates the need for validation data'
            ],
            correctAnswer: 1,
            explanation: 'It measures real performance drop when a feature is shuffled.'
        },
        {
            id: 'q11',
            question: 'For regression, Random Forest output is:',
            options: ['Median of tree outputs', 'Mode of tree outputs', 'Average of tree outputs', 'Sum of tree outputs'],
            correctAnswer: 2,
            explanation: 'Regression aggregates via averaging.'
        },
        {
            id: 'q12',
            question: 'Which hyperparameter reduces correlation between trees the most?',
            options: ['max_features', 'n_estimators', 'random_state', 'oob_score'],
            correctAnswer: 0,
            explanation: 'Smaller feature subsets per split yield more diverse trees.'
        },
        {
            id: 'q13',
            question: 'OOB samples per tree are roughly:',
            options: ['0%', '37%', '50%', '63%'],
            correctAnswer: 1,
            explanation: 'About 1 - (1 - 1/n)^n ≈ 1 - e^{-1} ≈ 0.37 are OOB.'
        },
        {
            id: 'q14',
            question: 'A key advantage over a single tree is:',
            options: [
                'Lower computational cost',
                'Much higher interpretability',
                'Better stability and accuracy',
                'No need for hyperparameters'
            ],
            correctAnswer: 2,
            explanation: 'Averaging many trees yields robust predictions.'
        },
        {
            id: 'q15',
            question: 'Which is TRUE for Random Forest probabilities?',
            options: [
                'Always perfectly calibrated',
                'Averaged across trees; may need calibration',
                'Identical to logistic regression probabilities',
                'Unavailable for classification'
            ],
            correctAnswer: 1,
            explanation: 'Probabilities come from averaging tree distributions and may need calibration.'
        },
        {
            id: 'q16',
            question: 'When evaluating a diabetes classifier, prioritize:',
            options: ['Precision only', 'Accuracy only', 'Recall/AUC along with accuracy', 'MSE'],
            correctAnswer: 2,
            explanation: 'Recall and AUC matter for medical screening to avoid missed positives.'
        },
        {
            id: 'q17',
            question: 'Which combo is MOST standard for a strong baseline?',
            options: [
                'n_estimators=10, max_depth=None',
                'n_estimators=400, max_features="sqrt"',
                'n_estimators=20, max_features=1.0',
                'n_estimators=50, bootstrap=False'
            ],
            correctAnswer: 1,
            explanation: 'Hundreds of trees with √p features per split is a solid baseline.'
        },
        {
            id: 'q18',
            question: 'What happens as you add more trees (keeping others fixed)?',
            options: [
                'Bias increases',
                'Variance typically decreases',
                'Training time decreases',
                'OOB estimate becomes unusable'
            ],
            correctAnswer: 1,
            explanation: 'Averaging more trees reduces variance until saturation.'
        },
        {
            id: 'q19',
            question: 'Random Forest is LESS ideal for:',
            options: [
                'High-dimensional sparse text features',
                'Mixed numeric/categorical tables',
                'Noisy tabular data',
                'Non-linear interactions'
            ],
            correctAnswer: 0,
            explanation: 'Linear models often do better on very sparse, high-dimensional data.'
        },
        {
            id: 'q20',
            question: 'RF vs. Boosting (e.g., XGBoost):',
            options: [
                'RF trains trees sequentially',
                'RF is usually more interpretable than a single tree',
                'Boosting corrects previous errors sequentially; RF averages independent trees',
                'Both require features to be scaled'
            ],
            correctAnswer: 2,
            explanation: 'Boosting is sequential error-correction; RF is parallel bagging + averaging.'
        }
    ]


};
