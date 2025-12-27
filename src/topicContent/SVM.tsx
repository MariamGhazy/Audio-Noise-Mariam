import { TopicContent, Topic, QuizQuestion } from "../components/Content"
import ContentComponent from "../components/ContentComponent"
import ContentWithImageDesign from "../components/ContentWithImageDesign"
import CodeViewer from "../components/CodeViewer"
import React from "react"
import { MathJax, MathJaxContext } from "better-react-mathjax";
import { AlignHorizontalDistributeCenter } from "lucide-react"
import SVM3D from "../components/visualization/SVM3D";
import SVMVisualizer from "../components/visualization/SVMVisualizer"

export const SupportVectorMachine: Topic = {
    id: 'support-vector-machine',
    title: 'Support Vector Machines in Machine Learning',
    description: 'Understanding support vector machines, their structure, and applications in diabetes prediction',
    duration: '45 min',
    icon: AlignHorizontalDistributeCenter,
    content: [
        {
            content: (
                <ContentWithImageDesign
                    title="What is SVM?"
                    imageSrc="./assets/SVM.png"
                    children={
                        <div>
                            <p>
                                Support Vector Machine (SVM) is a supervised machine learning algorithm primarily used for classification tasks, and sometimes for regression. The core idea behind SVM is to find the best boundary (called a hyperplane) that separates data points of different classes with the greatest margin.
                            </p>
                            <p>
                                If the data is not linearly separable in the original feature space, SVM uses kernel functions (such as RBF, Polynomial) to transform the data into higher dimensions where a linear separation is possible.
                            </p>
                        </div>
                    }
                />
            )
        },
        {
            content: (
                <ContentWithImageDesign
                    title="Types of SVM Kernels"
                    imageSrc="./assets/SVM_kernal.png"
                    children={
                        <div>
                            <p>
                                <b>Kernel Trick:</b> SVM's strength lies in its ability to handle non-linearly separable data through the use of the kernel trick. Kernels allow the algorithm to map input data into higher-dimensional spaces without explicitly computing the transformation. This way, SVM can find a linear boundary in a higher-dimensional space, even when the data is not linearly separable in the original space. By using different kernels, SVM adapts to a variety of datasets and models complex decision boundaries.
                            </p>
                            <p><b>Types of Kernels:</b></p>
                            <ul style={{ marginLeft: "20px" }}>
                                <li><strong>Linear Kernel:</strong> Used when data is linearly separable. It creates a straight hyperplane to separate the classes.</li>
                                <li><strong>RBF Kernel:</strong> Used for non-linear separation. It maps data into a higher-dimensional space where a linear separation is possible.</li>
                                <li><strong>Polynomial Kernel:</strong> Models curved decision boundaries depending on polynomial degree. It can capture complex relationships between features.</li>
                            </ul>
                        </div>
                    }
                />
            )
        },
        {
            "content": (
                <ContentWithImageDesign
                    title="SVM Applications"
                    imageSrc="./assets/SVM_app.png"
                    children={
                        <div>
                            <ul style={{ marginLeft: "20px" }}>
                                <li><strong>Text Classification:</strong> SVM is highly effective for classifying text into categories such as spam filtering, sentiment analysis, and document categorization. It works well on text data because it can efficiently handle high-dimensional feature spaces and find decision boundaries even in noisy data. For instance, in sentiment analysis, SVM can separate positive from negative reviews based on words and phrases.</li>
                                <li><strong>Image Recognition:</strong> SVM is used in object detection, facial recognition, and even handwriting recognition. It performs well on image data, particularly when transformed into feature vectors (e.g., using histograms of oriented gradients). In facial recognition, for example, SVM can separate images of faces from non-faces by learning the distinguishing features in the image space.</li>
                                <li><strong>Bioinformatics:</strong> SVM is a powerful tool in bioinformatics, where it's used for protein classification, gene expression analysis, and cancer prediction. For example, SVM can classify proteins based on their amino acid sequences or predict whether a tumor is benign or malignant based on gene expression data.</li>
                                <li><strong>Fraud Detection:</strong> In financial industries, SVM can be used for detecting fraudulent transactions by classifying data points as either fraudulent or non-fraudulent. This is especially useful in cases where fraud patterns are subtle and complex.</li>
                                <li><strong>Speech Recognition:</strong> SVM can be applied in speech-to-text systems to classify audio features into phonemes or words. It helps in identifying specific speech patterns and can differentiate between various voices or sounds.</li>
                                <li><strong>Medical Diagnosis:</strong> SVM has been used in medical diagnostics, such as classifying MRI scans or ECG readings to detect diseases like cancer or heart conditions. It can separate healthy and diseased cases based on complex, high-dimensional medical data.</li>
                            </ul>
                        </div>
                    }
                />
            )
        },
        {
            content: (
                <MathJaxContext>
                    <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
                        <ContentComponent
                            title="Margin Maximization"
                            list={
                                <div>
                                    <p>
                                        The core idea of SVM is to find the best separating hyperplane between two classes.
                                    </p>
                                    <p>
                                        <MathJax> A hyperplane in{` \\(d\\)-dimensional space is defined as:`}</MathJax>
                                    </p>
                                    <div style={{ textAlign: "center", margin: "10px 0" }}>
                                        <MathJax>
                                            {"\\( w \\cdot x + b = 0 \\)"} where
                                        </MathJax>
                                    </div>
                                    <p>
                                        <MathJax>{` \\(w\\)`}  is the weight vector (normal to the hyperplane),</MathJax> <MathJax>{`\\(x\\)`} is the feature vector, and</MathJax>  <MathJax>{`\\(b\\)`}  is the bias term.</MathJax>
                                    </p>
                                    <p>
                                        The margin is the distance between the hyperplane and the closest data points (called support vectors).
                                        For perfectly separable data, SVM aims to:
                                    </p>
                                    <div style={{ textAlign: "center", margin: "10px 0" }}>
                                        <MathJax>
                                            {"\\( \\text{maximize} \\frac{2}{\\|w\\|} \\)"}
                                        </MathJax>
                                    </div>
                                    <MathJax>
                                        subject to: {"\\( y_i (w \\cdot x_i + b) \\geq 1 \\quad \\forall i \\)"}
                                    </MathJax>
                                    <p>
                                        <MathJax>   where {`\\(y_i \\in \\{-1, +1\\}\\).`}</MathJax>
                                        Intuition: Among all possible separating hyperplanes, SVM picks the one with the widest margin,
                                        as it tends to generalize better to unseen data.
                                    </p>
                                </div>
                            }
                        />
                        <ContentComponent
                            title="Soft vs. Hard Margin SVM"
                            list={
                                <div>
                                    <p>
                                        <strong>Hard Margin SVM:</strong> Assumes the dataset is perfectly linearly separable.
                                    </p>
                                    <div style={{ textAlign: "center", margin: "10px 0" }}>
                                        <MathJax>
                                            {"\\( y_i (w \\cdot x_i + b) \\geq 1 \\)"}
                                        </MathJax>
                                    </div>
                                    <p>
                                        This approach is very sensitive to noise and outliers—one mislabeled point can destroy separability.
                                    </p>
                                    <p>
                                        <MathJax>   <strong>Soft Margin SVM:</strong> Introduces slack variables {'\\( \\xi_i \\geq 0 \\)'} to allow some misclassification.</MathJax>
                                    </p>
                                    <div style={{ textAlign: "center", margin: "10px 0" }}>
                                        <MathJax>
                                            {"\\( y_i (w \\cdot x_i + b) \\geq 1 - \\xi_i \\)"}
                                        </MathJax>
                                    </div>
                                    <p>
                                        The optimization objective is:
                                    </p>
                                    <div style={{ textAlign: "center", margin: "10px 0" }}>
                                        <MathJax>
                                            {"\\( \\text{minimize} \\frac{1}{2} \\|w\\|^2 + C \\sum_{i=1}^n \\xi_i \\)"}
                                        </MathJax>
                                    </div>
                                    <p>
                                        <MathJax>   where {"\(C\)"} is the regularization parameter:</MathJax>
                                    </p>
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li><b>Large {'\(C\)'}:</b> Strong penalization for misclassification, resulting in narrower margin and fewer errors.</li>
                                        <li><b>Small {'\(C\)'}:</b> Allows more violations, resulting in a wider margin and better generalization.</li>
                                    </ul>
                                    <p>
                                        In practice, Soft Margin SVM is the default, as real-world data is rarely perfectly separable.
                                    </p>
                                </div>
                            }
                        />
                        <ContentComponent
                            title="Kernel Trick: Linear, Polynomial, RBF"
                            list={
                                <div>
                                    <p>
                                        Sometimes data is not linearly separable in the original space. The kernel trick allows SVM to project data into higher-dimensional spaces without explicitly computing the transformation.
                                    </p>
                                    <p>
                                        <strong>Linear Kernel:</strong> No transformation; decision boundary is a straight hyperplane.
                                    </p>
                                    <div style={{ textAlign: "center", margin: "10px 0" }}>
                                        <MathJax>
                                            {"\\( K(x_i, x_j) = x_i \\cdot x_j \\)"}
                                        </MathJax>
                                    </div>
                                    <p>
                                        This kernel works well when classes are linearly separable or nearly so.
                                    </p>
                                    <p>
                                        <strong>Polynomial Kernel:</strong> Projects data into a polynomial feature space.
                                    </p>
                                    <div style={{ textAlign: "center", margin: "10px 0" }}>
                                        <MathJax>
                                            {"\\( K(x_i, x_j) = (x_i \\cdot x_j + C)^d \\)"}
                                        </MathJax>
                                    </div>
                                    <p>
                                        <MathJax>   where {'\\(d\\)'} is the polynomial degree (higher {'\\(d\\)'} captures more complex boundaries) and {'\\(C\\)'} controls the influence of higher-order terms.</MathJax>
                                    </p>
                                    <p>
                                        <strong>RBF (Radial Basis Function) Kernel:</strong> The most widely used kernel in practice.
                                    </p>
                                    <div style={{ textAlign: "center", margin: "10px 0" }}>
                                        <MathJax>
                                            {"\\( K(x_i, x_j) = \\exp \\left( - \\frac{||x_i - x_j||^2}{2\\sigma^2} \\right) \\)"}
                                        </MathJax>
                                    </div>
                                    <p>
                                        <MathJax>   where {'\\(\\sigma\\)'} controls the width of the Gaussian function.
                                            This kernel is useful for capturing highly non-linear decision boundaries.
                                        </MathJax>
                                    </p>
                                </div>
                            }
                        />
                    </div>
                </MathJaxContext>
            )
        },
        {
            "content": (
                <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
                    <ContentComponent
                        title="Step 1: Import Libraries"
                        list={
                            <div>
                                <p>Start by importing necessary libraries for training the SVM model.</p>
                                <CodeViewer
                                    code={`from sklearn.svm import SVC
from sklearn.model_selection import train_test_split
from sklearn.datasets import make_classification`}
                                />
                            </div>
                        }
                    />
                    <ContentComponent
                        title="Step 2: Load and Split Data"
                        list={
                            <div>
                                <p>Next, generate or load the dataset and split it into training and testing sets.</p>
                                <CodeViewer
                                    code={`X, y = make_classification(n_samples=100, n_features=2, n_classes=2, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)`}
                                />
                            </div>
                        }
                    />
                    <ContentComponent
                        title="Step 3: Train the SVM Model"
                        list={
                            <div>
                                <p>Now, train the SVM model using the training data.</p>
                                <CodeViewer
                                    code={`svm_model = SVC(kernel="rbf", C=1.0, gamma="scale")
svm_model.fit(X_train, y_train)`}
                                />
                            </div>
                        }
                    />
                    <ContentComponent
                        title="Step 4: Evaluate Model"
                        list={
                            <div>
                                <p>Evaluate the performance of the trained SVM model using testing data.</p>
                                <CodeViewer
                                    code={`y_pred = svm_model.predict(X_test)
print("Classification Report:", classification_report(y_test, y_pred))`}
                                />
                            </div>
                        }
                    />
                </div>
            )
        }
        , {
            "content": (
                <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
                    <ContentComponent
                        title="How a Support Vector Machine Solves Diabetes Prediction"
                        list={
                            <div>
                                <p>
                                    Diabetes is a common but serious condition where the body can’t properly regulate blood sugar. Our goal? To build a highly accurate, reliable, and still interpretable model that uses a patient’s health data — glucose, BMI, age, family history, insulin levels — to predict whether they likely have diabetes (1) or not (0).
                                </p>
                                <p>
                                    This is a binary classification problem:
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><strong>Input features:</strong> Glucose level, BMI, Age, Blood Pressure, Insulin, Skinfold Thickness, Diabetes Pedigree Function, Number of Pregnancies.</li>
                                    <li><strong>Output:</strong></li>
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li>1 = Patient has diabetes</li>
                                        <li>0 = Patient does not have diabetes</li>
                                    </ul>
                                </ul>
                                <p>
                                    We’ve seen how a single decision tree is intuitive but unstable, and how Random Forest improves stability and accuracy by averaging many trees. But what if we could do even better — not by combining trees, but by finding the optimal boundary between classes?
                                </p>
                                <p>
                                    Enter Support Vector Machines (SVM) — not by building trees, but by finding the maximum-margin hyperplane that best separates diabetic from non-diabetic patients in high-dimensional feature space.
                                </p>
                                <p>
                                    Think of it like a radiologist drawing the cleanest possible dividing line on a 3D scan:
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><strong>Radiologist 1:</strong> “If I plot glucose vs. BMI, most diabetics are up and right — let me draw a line that keeps them farthest apart.”</li>
                                    <li><strong>Radiologist 2:</strong> “Wait — some non-diabetics have high insulin. Let me map this into a higher dimension where the separation becomes clearer.”</li>
                                    <li><strong>Radiologist 3:</strong> “Now I see it — when glucose {">"} 135 AND insulin {">"} 180 AND BMI {">"} 30, they form a tight cluster. I’ll use a kernel to bend the boundary around them — without overfitting.”</li>
                                </ul>
                                <p>
                                    That’s SVM: it doesn’t learn from errors like boosting — it finds the most robust separator, maximizing the gap between classes. It’s geometrically elegant, mathematically rigorous, and exceptionally powerful on small, noisy datasets like the Pima Indians Diabetes Dataset.
                                </p>
                                <p>
                                    The result? A model that often outperforms Random Forest — especially when features are well-scaled and interactions are complex — while offering strong generalization and statistical guarantees.
                                </p>
                            </div>
                        }
                    />

                    <ContentComponent
                        title="Hands-on Implementation with Python (SVM)"
                        list={
                            <div>
                                <p>
                                    Below is the Python implementation for training an SVM model on the Pima Indians Diabetes dataset.
                                </p>
                                <CodeViewer code={`import pandas as pd
import numpy as np
from sklearn.svm import SVC
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.metrics import confusion_matrix, roc_curve, auc, classification_report
import matplotlib.pyplot as plt
import seaborn as sns

# Load and preprocess data
data = pd.read_csv('pima-indians-diabetes.csv')
X = data.drop('Outcome', axis=1)
y = data['Outcome']

# SVM requires scaled features — critical step!
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2, random_state=42, stratify=y)

# Train SVM with RBF kernel (best for non-linear medical data)
svm_model = SVC(
    kernel='rbf',           # Non-linear boundary (essential for interactions)
    C=10,                   # Regularization: lower = more margin, higher = less overfitting
    gamma='scale',          # Kernel width — controls flexibility
    class_weight='balanced', # Handles imbalance — equivalent to scale_pos_weight in XGBoost
    probability=True        # Enables probability outputs for ROC/AUC
)

svm_model.fit(X_train, y_train)

# Predictions
y_pred = svm_model.predict(X_test)
y_proba = svm_model.predict_proba(X_test)[:, 1]

# Confusion Matrix
cm = confusion_matrix(y_test, y_pred)
plt.figure(figsize=(5, 4))
sns.heatmap(cm, annot=True, fmt='d', cmap='Blues', xticklabels=['No Diabetes', 'Diabetes'], yticklabels=['No Diabetes', 'Diabetes'])
plt.title("Confusion Matrix: SVM for Diabetes Prediction")
plt.ylabel("Actual")
plt.xlabel("Predicted")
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
plt.title('ROC Curve: SVM for Diabetes Prediction')
plt.legend(loc="lower right")
plt.grid(True)
plt.show()`} />
                            </div>
                        }
                    />

                    <ContentComponent
                        title="Why Support Vector Machines Work Better Than Random Forest for Diabetes Prediction"
                        list={
                            <div>
                                <p>
                                    SVMs often outperform Random Forests in scenarios with small, high-dimensional data:
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><strong>Higher Accuracy on Small, High-Dimensional Data:</strong> SVM tends to find the optimal separating hyperplane, yielding superior performance in small, noisy datasets like the Pima dataset.</li>
                                    <li><strong>Superior Handling of Class Imbalance:</strong> SVM’s margin maximization favors the minority class geometrically, improving recall in imbalanced datasets.</li>
                                    <li><strong>Built-in Regularization:</strong> SVM regularizes the decision boundary, preventing overfitting on small datasets.</li>
                                    <li><strong>Better Probability Calibration:</strong> SVM, with Platt scaling, offers more reliable calibrated probabilities compared to Random Forests, which are often overconfident.</li>
                                    <li><strong>Handles Non-Linearity & Interactions Automatically:</strong> The RBF kernel naturally captures complex, non-linear boundaries, without requiring manual feature engineering.</li>
                                </ul>
                            </div>
                        }
                    />

                    <ContentComponent
                        title="SVM + Permutation Importance for Interpretability"
                        list={
                            <div>
                                <p>
                                    SVM does not directly provide feature importance like Random Forests. However, permutation importance or SHAP values can be used to identify which features are most impactful for the model’s predictions.
                                </p>
                                <CodeViewer code={`from sklearn.inspection import permutation_importance

perm_importance = permutation_importance(svm_model, X_test, y_test, n_repeats=10, random_state=42)
feature_importance = pd.Series(perm_importance.importances_mean, index=X.columns).sort_values(ascending=False)

plt.figure(figsize=(10, 6))
sns.barplot(x=feature_importance.values, y=feature_importance.index, palette="coolwarm")
plt.title("Permutation Importance: SVM for Diabetes Prediction")
plt.xlabel("Importance Score (Decrease in Accuracy)")
plt.show()`} />
                            </div>
                        }
                    />

                    <ContentComponent
                        title="Clinical Impact and Conclusion"
                        list={
                            <div>
                                <p>
                                    The SVM model has a significant clinical impact: improving recall and ensuring early detection of diabetic patients. A small increase in recall (e.g., 65% to 75%) can result in saving lives through early intervention and better management of diabetes.
                                </p>
                                <p>
                                    SVM, with its strong theoretical foundations and robustness to noise, is the gold standard for clinical AI in scenarios involving small, structured tabular data like the Pima Diabetes dataset.
                                </p>
                            </div>
                        }
                    />
                    <ContentComponent
                        title="Performance on Diabetes Dataset"
                        list={
                            <div>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li>
                                        {/* --- ROC & AUC --- */}

                                        <ContentWithImageDesign
                                            title="ROC Curve & AUC"
                                            imageSrc="./assets/SVM_ROC.png"
                                            children={
                                                <div>
                                                    <p>
                                                        The orange line represents the ROC curve, with an AUC (Area Under the Curve) value of 0.796, indicating the model's performance. The dashed blue line represents the "Random Guess" line, showing the baseline performance where the classifier is not better than random chance. A higher AUC value indicates better model performance, and since the AUC is 0.796, the SVM model is fairly effective at distinguishing between the classes. The closer the ROC curve is to the top-left corner, the better the model's ability to make accurate predictions.
                                                    </p>



                                                </div>
                                            }
                                        />

                                    </li>
                                    <li>
                                        {/* --- CALIBRATION CURVE --- */}

                                        <ContentWithImageDesign
                                            title="Calibration of Probabilities"
                                            imageSrc="./assets/SVM_Calib.png"
                                            children={
                                                <div>
                                                    <p>
                                                        The <strong>calibration curve</strong> of the SVM classifier illustrates how well the predicted probabilities align with the actual observed outcomes.
                                                    </p>
                                                    <ul style={{ marginLeft: "20px" }}>
                                                        <li>The <strong>blue line</strong> represents the predicted probabilities of the SVM classifier.</li>
                                                        <li>The <strong>dotted black line</strong> represents perfect calibration, where predicted probabilities exactly match the observed outcomes.</li>
                                                    </ul>
                                                    <p>
                                                        If the points closely align with the dotted black line, it indicates perfect calibration. For example, if the model predicts a probability of 0.7, 70% of those instances should be positive if the model is perfectly calibrated.
                                                    </p>
                                                    <p>
                                                        In this case, the SVM classifier’s calibration curve deviates from the ideal dotted line. While the general trend shows that higher predicted probabilities tend to match higher fractions of positive cases, the points scatter, especially at higher probability ranges. This suggests that the model overestimates probabilities in some cases, particularly in the middle range.
                                                    </p>
                                                    <p>
                                                        To improve the calibration of the model, techniques such as <strong>Platt scaling</strong> or <strong>isotonic regression</strong> can be applied, which would enhance the reliability of the predicted probabilities.
                                                    </p>
                                                </div>
                                            }
                                        />



                                    </li>

                                    <li>
                                        {/* --- CALIBRATION CURVE --- */}

                                        <ContentWithImageDesign
                                            title="Confusion Matrix"
                                            imageSrc="./assets/SVM_Confusion.png"
                                            children={
                                                <div>
                                                    <p>
                                                        The confusion matrix for the SVM model shows how well it predicts diabetes status:
                                                    </p>
                                                    <ul style={{ marginLeft: "20px" }}>
                                                        <li><strong>True Negatives (TN):</strong> 84 non-diabetic individuals correctly predicted as non-diabetic.</li>
                                                        <li><strong>False Positives (FP):</strong> 16 non-diabetic individuals incorrectly predicted as diabetic.</li>
                                                        <li><strong>False Negatives (FN):</strong> 25 diabetic individuals misclassified as non-diabetic.</li>
                                                        <li><strong>True Positives (TP):</strong> 29 diabetic individuals correctly predicted as diabetic.</li>
                                                    </ul>

                                                    <p>
                                                        The model performed better at identifying non-diabetics (higher number of true negatives) than diabetics, as indicated by the darker color for correct predictions and lighter color for misclassifications.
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
            "content": (
                <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
                
                            <ContentWithImageDesign
                                title="Confusion Matrix (TP, FP, TN, FN)"
                                imageSrc="./assets/Confusion_Matrix.png"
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
                                        <ContentWithImageDesign
                                            title="Evaluation Metrics"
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
                                                </div>
                                            }
                                        />
                                        <CodeViewer code={`from sklearn.metrics import confusion_matrix, classification_report

y_pred = clf.predict(X_test)
print(confusion_matrix(y_test, y_pred))
print(classification_report(y_test, y_pred, digits=3))`} />
                                    </div>
                                }
                            />
                       
                      
                  
                        <ContentWithImageDesign
                            title="ROC & AUC"
                            imageSrc="./assets/SVM_ROC.png"
                            children={
                                <div>
                                    <p>
                                        SVMs produce a decision score (distance to the hyperplane) via decision_function. You can also enable calibrated probabilities with probability=True (Platt scaling).
                                    </p>
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li><strong>ROC Curve:</strong> Plot TPR (Recall) vs. FPR across thresholds.</li>
                                        <li><strong>AUC:</strong> Probability a random positive is scored higher than a random negative (0.5 = random, 1.0 = perfect).</li>
                                    </ul>
                                    <p><strong>Why SVMs pair well with ROC/AUC:</strong></p>
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li>The margin induces a continuous score (decision_function) that is ideal for ranking across thresholds.</li>
                                        <li>For imbalanced tasks, also look at PR-AUC; ROC can look optimistic.</li>
                                    </ul>
                                    <CodeViewer code={`from sklearn.metrics import RocCurveDisplay, roc_auc_score

scores = clf.decision_function(X_test)  # or predict_proba(... )[:,1] if probability=True
RocCurveDisplay.from_predictions(y_test, scores)  # draws ROC
print("ROC AUC:", roc_auc_score(y_test, scores))`} />
                                </div>
                            }
                        />
                       
                    {/* --- CALIBRATION CURVE --- */}
                   
                            <ContentWithImageDesign
                                title="Calibration of Probabilities"
                                imageSrc="./assets/SVM_Calib.png"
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
                                            SVMs often produce decision scores instead of probabilities, which can be miscalibrated. Calibration techniques like Platt scaling and isotonic regression adjust the decision scores to produce more reliable probabilities. This is important for applications where accurate probability estimates are crucial, such as medical diagnostics, ensuring the model's predicted risk aligns with actual outcomes. Proper calibration improves decision-making by providing more trustworthy probability values.  </p>
                                    </div>
                                }
                            />

                    <ContentComponent
                        title="Margin Visualization in 2D Data"
                        list={
                            <div>
                                <p>
                                    The following code visualizes the margin in 2D data for an SVM with a linear kernel.
                                </p>
                                <CodeViewer code={`import numpy as np, matplotlib.pyplot as plt
from sklearn.svm import SVC
from sklearn.datasets import make_classification
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline

X, y = make_classification(n_samples=300, n_features=2, n_redundant=0, n_clusters_per_class=1, class_sep=1.5, random_state=7)
clf = make_pipeline(StandardScaler(), SVC(kernel="linear", C=1.0))
clf.fit(X, y)

# grid for contours
xx, yy = np.meshgrid(np.linspace(X[:,0].min()-1, X[:,0].max()+1, 400), np.linspace(X[:,1].min()-1, X[:,1].max()+1, 400))
Z = clf.decision_function(np.c_[xx.ravel(), yy.ravel()]).reshape(xx.shape)

plt.figure(figsize=(6,5))
# decision boundary and margins
cs = plt.contour(xx, yy, Z, levels=[-1, 0, 1], linestyles=['--', '-', '--'])
plt.scatter(X[:,0], X[:,1], c=y, s=30, edgecolor='k')

# highlight support vectors
sv = clf.named_steps['svc'].support_vectors_
plt.scatter(sv[:,0], sv[:,1], s=120, facecolors='none', edgecolors='r', linewidths=1.5, label='SVs')
plt.legend()
plt.title("Linear SVM: boundary (0) and margins (±1)")
plt.show()`} />
                            </div>
                        }
                    />


                        <ContentWithImageDesign
                            title="Error Trade-offs (C Parameter Tuning)"
                            imageSrc="./assets/SVM_C_Para.png"
                            children={
                                <div>
                                    <p>
                                        The <strong>C</strong> parameter controls the soft-margin penalty (slack). It directly trades margin width vs training errors:
                                    </p>
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li><strong>Large C:</strong> Strong penalty for misclassifications → tries to classify all training points correctly. Effect: narrow margin, higher variance, risk of overfitting.</li>
                                        <li><strong>Small C:</strong> Weaker penalty → allows violations to keep a wider margin. Effect: higher bias, lower variance, better generalization on noisy data.</li>
                                    </ul>
                                    <p><strong>Metrics:</strong> Monitor Precision and Recall. A trade-off exists where a narrow margin can increase precision but may decrease recall (and vice versa).</p>
                                </div>
                            }
                        />
                       
                        <ContentWithImageDesign
                            title="Bias and Variance in SVM"
                            imageSrc="./assets/SVM_bais_varience.png"
                            children={
                                <div>
                                    <p>
                                        In Support Vector Machines (SVM), bias and variance are crucial for model performance.
                                    </p>
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li><strong>Bias:</strong> SVM’s bias is controlled by the <code>C</code> parameter. A high <code>C</code> value reduces bias by fitting the training data closely, but can lead to overfitting (high variance). A small <code>C</code> value increases bias but leads to a simpler model with lower variance.</li>
                                        <li><strong>Variance:</strong> SVM generally has low variance because it maximizes the margin between classes. This helps avoid overfitting, even with complex datasets.</li>
                                        <li><strong>Trade-off:</strong> The <code>C</code> parameter directly controls the balance between bias and variance in SVM. A large <code>C</code> leads to lower bias but higher variance, while a small <code>C</code> increases bias and reduces variance.</li>
                                    </ul>
                                    <p>
                                        SVM's ability to control this trade-off makes it especially useful for small datasets with noisy data, providing a robust model with excellent generalization.
                                    </p>
                                </div>
                            }
                        />
                     
                    <ContentComponent
                        title="Practical Tuning Loop"
                        list={
                            <div>
                                <p>
                                    The following code demonstrates how to tune the <code>C</code> parameter in SVM using cross-validation. The code tests various values of <code>C</code> and evaluates the model's performance based on the F1-score.
                                </p>
                                <CodeViewer code={`import numpy as np
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

Cs = np.logspace(-3, 2, 8)  # Range of C values to test
mean_f1 = []  # List to store mean F1 scores

for C in Cs:
    model = make_pipeline(StandardScaler(), SVC(kernel="rbf", C=C, gamma="scale"))
    scores = cross_val_score(model, X, y, cv=StratifiedKFold(5, shuffle=True, random_state=42), scoring="f1")
    mean_f1.append(scores.mean())

for c, f in zip(Cs, mean_f1):
    print(f"C={c:.3g}  CV-F1={f:.3f}")`} />
                            </div>
                        }
                    />


                    <ContentComponent
                        title="Threshold Tuning"
                        list={
                            <div>
                                <p>
                                    Threshold tuning is useful for optimizing the model's decision boundary. By adjusting the threshold for positive classification, we can balance precision and recall according to the task requirements. The following code demonstrates how to perform threshold tuning based on F1-score.
                                </p>
                                <CodeViewer code={`import numpy as np
from sklearn.metrics import precision_recall_curve, f1_score

# Using predicted probabilities from the calibrated SVM
proba = calibrated_svc.predict_proba(X_val)[:,1]  # or scores from decision_function
prec, rec, thr = precision_recall_curve(y_val, proba)  # Calculate precision, recall, and thresholds
f1s = 2*prec*rec/(prec+rec + 1e-12)  # Compute F1-scores for each threshold

# Find the threshold that maximizes F1-score
best_idx = np.argmax(f1s)
print("Best threshold:", thr[max(best_idx-1,0)], "F1:", f1s[best_idx])`} />
                            </div>
                        }
                    />




                </div>

            )
        },
        {
            "content": (
                <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
                    <ContentComponent
                        title="Advanced Understanding of SVM"
                        list={
                            <MathJaxContext>
                                <div>
                                    <h3>Kernel Methods for Non-Linear Problems</h3>
                                    <p>
                                        <MathJax> SVMs are powerful for both linear and non-linear classification. When classes aren't linearly separable in the original feature space, SVMs can learn a linear separator in a higher-dimensional space through a mapping {'\\( \\phi : \\mathbb{R}^d \\to H \\)'}. However, directly computing {'\\( \\phi(x) \\)'} is computationally expensive. Instead, the kernel trick is used to compute the inner product in this higher-dimensional space:
                                        </MathJax>
                                    </p>
                                    <div style={{ textAlign: "center", margin: "20px 0" }}>
                                        <MathJax>{"\\( K(x, z) = \\langle \\phi(x), \\phi(z) \\rangle \\)"}</MathJax>
                                    </div>
                                    <p>
                                        The decision function for binary classification is given by:
                                    </p>
                                    <div style={{ textAlign: "center", margin: "20px 0" }}>
                                        <MathJax>{"\\( f(x) = \\sum_{i=1}^{n} \\alpha_i y_i K(x_i, x) + b \\)"} Where</MathJax>
                                    </div>
                                    <p>
                                        <MathJax>{'\\( \\alpha_i \\)'} are the Lagrange multipliers (support vectors),  {'\\( y_i \\)'}is the class label, and   {'\\( K(x_i, x) \\)'}  is the kernel function. Only points with {'\\( \\alpha_i > 0 \\)'}  (support vectors) contribute to the decision function.</MathJax>
                                    </p>
                                    <h4>Types of Kernels</h4>
                                    <ul style={{ marginLeft: "20px" }}>

                                        <li><b>Linear Kernel:</b>
                                            <div style={{ textAlign: "center", margin: "10px 0" }}>
                                                <MathJax>{'\\( K(x_i, x_j) = x^T z \\)'} — Fast, ideal for high-dimensional sparse data (e.g., text).</MathJax>
                                            </div>
                                        </li>
                                        <li><b>Polynomial Kernel:</b>
                                            <div style={{ textAlign: "center", margin: "10px 0" }}>
                                                <MathJax>{'\\( K(x, z) = ( \\gamma x^T z + r )^d \\)'} — {'\\( d \\)'} controls the boundary complexity.</MathJax>
                                            </div>
                                        </li>
                                        <li><b>RBF (Gaussian) Kernel:</b>
                                            <div style={{ textAlign: "center", margin: "10px 0" }}>
                                                <MathJax>{'\\( K(x, z) = \\exp(-\\gamma \\|x - z\\|^2) \\)'} — Flexible and controls boundary locality. </MathJax>
                                            </div>
                                        </li>
                                        <li><b>Others:</b> Sigmoid, Chi-square, string and graph kernels.</li>
                                    </ul>
                                    <p>
                                        The choice of kernel depends on the problem at hand. For non-linear problems, RBF is often used, while Linear is preferred for high-dimensional, sparse problems. Kernel SVMs can be computationally expensive, with time complexity scaling as {'\\( O(n^2) \\)'} for training.
                                    </p>

                                    <h4 className="font-bold">Scaling and Normalization</h4>
                                    <p>
                                        SVMs are sensitive to feature scales, particularly with distance-based kernels like RBF and polynomial. It's crucial to standardize numeric features and apply appropriate scaling to avoid bias due to different feature magnitudes. For sparse data (e.g., text), the features are usually already normalized, so standardization might not be necessary.
                                    </p>
                                    <CodeViewer code={`from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

clf = make_pipeline(StandardScaler(), SVC(kernel="rbf", C=1.0, gamma="scale"))`} />
                                    <h4 className="font-bold">Gamma Settings for RBF</h4>
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li><MathJax><b>gamma="scale":</b> Default value{'\\( \\gamma \\approx \\frac{1}{d \\cdot \\text{Var}(X)} \\)'} </MathJax></li>
                                        <li><b>Larger γ:</b> Leads to a narrow Gaussian kernel and overfitting (high variance).</li>
                                        <li><b>Smaller γ:</b> Creates a smoother decision boundary (higher bias).</li>
                                    </ul>
                                </div>
                            </MathJaxContext>
                        }
                    />
                    <ContentComponent
                        title="One-vs-All and One-vs-One for Multiclass SVMs"
                        list={
                            <div>
                                <p>
                                    SVMs are inherently binary classifiers, but to handle multiclass problems, we employ strategies like One-vs-All (OvA) and One-vs-One (OvO).
                                </p>
                                <h4 className="font-bold">One-vs-All (OvA):</h4>
                                <p>
                                    In OvA, a binary SVM is trained for each class, where each class is compared against all other classes. This results in K classifiers, where K is the number of classes. The final prediction is made based on the classifier with the highest margin or probability.
                                </p>
                                <h4 className="font-bold">One-vs-One (OvO):</h4>
                                <p>
                                    In OvO, a classifier is trained for every pair of classes. This results in \( K(K-1)/2 \) classifiers. The final label is chosen by voting across all classifiers.
                                </p>
                                <p>
                                    The choice between OvA and OvO depends on the problem size and the number of classes. OvA is simpler but may suffer from overlapping decision regions, whereas OvO typically performs better in terms of classification boundaries but requires more models to train.
                                </p>
                            </div>
                        }
                    />
                        <ContentWithImageDesign
                            title="Support Vectors & Sparsity"
                            imageSrc="./assets/SVM_margin.png"
                            children={
                                <MathJaxContext>
                                    <div>

                                        <p>
                                            Support vectors (SVs) are critical points in SVMs that lie on the margin boundaries. The number of SVs and their corresponding weights help define the decision boundary and are essential for making accurate predictions.
                                        </p>
                                        <MathJax>{`\\(\\text{Margin width} = \\frac{2}{\\|w\\|}\\)`}</MathJax>
                                        <p>
                                            <MathJax>         The margin width is maximized to improve generalization, and only support vectors (points with {'\\( \\alpha_i \\gt 0 \\)'}) affect the final decision function. The remaining points do not impact the model.</MathJax>
                                        </p>
                                        <h4>Geometric Picture of Support Vectors</h4>
                                        <p>
                                            <MathJax>  The support vectors lie on the margin planes defined by the equations {'\\( w^T x + b = \\pm 1 \\)'}. These points are crucial in determining the optimal hyperplane and thus the decision boundary.</MathJax>
                                        </p>
                                        <p>
                                            <MathJax>    In soft margin SVM, the Karush-Kuhn-Tucker (KKT) conditions govern the behavior of {'\\( \\alpha_i \\)'}. Points with {'\\( \\alpha_i = 0 \\)'} are non-support vectors and do not affect the decision function. Points with {'\\( \\alpha_i = C \\)'} are error support vectors, and those with {'\\( 0 \\lt \\alpha_i \\lt C \\)'} are on the margin.</MathJax>
                                        </p>
                                    </div>
                                </MathJaxContext>
                            }
                        />
                     
                    <ContentWithImageDesign
                        title="Practical Design Cheatsheet"
                        children={
                            <div>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><b>Nonlinear data:</b> Use RBF kernel with StandardScaler in a Pipeline. Grid-search C and gamma.</li>
                                    <li><b>High-dim sparse (text):</b> Use LinearSVC (OvR), tune C, and calibrate if needed.</li>
                                    <li><b>Multiclass:</b> Use OvO for SVC; macro-F1 or balanced accuracy for evaluation.</li>
                                    <li><b>Speed & size:</b> If n is large, prefer linear SVMs or kernel approximations (Random Fourier Features, Nyström).</li>
                                    <li><b>Interpretability & efficiency:</b> Monitor support vector count—fewer SVs lead to faster predictions and better generalization.</li>
                                </ul>
                            </div>
                        }
                    />
                    <ContentComponent
                        title="Creative Extensions"
                        list={
                            <div>
                                <h4>Hybrid Models: SVM + Random Forest</h4>
                                <p>
                                    Combining Random Forest with SVM can improve performance. For example, training an RF model and mapping each sample to the leaf indices of the trees, followed by one-hot encoding of the leaves, and then training an SVM on those features.
                                </p>
                                <CodeViewer code={`from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import OneHotEncoder
from sklearn.svm import LinearSVC
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split

X_tr, X_te, y_tr, y_te = train_test_split(X, y, stratify=y, random_state=42)
rf = RandomForestClassifier(n_estimators=300, max_depth=None, random_state=42)
rf.fit(X_tr, y_tr)

# Leaf indices
leaves_tr = rf.apply(X_tr)
leaves_te = rf.apply(X_te)

ohe = OneHotEncoder(handle_unknown="ignore")
Z_tr = ohe.fit_transform(leaves_tr)
Z_te = ohe.transform(leaves_te)

svm = LinearSVC(C=1.0, class_weight="balanced", random_state=42)
svm.fit(Z_tr, y_tr)
print("SVM on RF-leaf features accuracy:", svm.score(Z_te, y_te))`} />
                            </div>
                        }
                    />
                </div>
            )
        },
        {
            content: (
                <SVMVisualizer></SVMVisualizer>
            )
        }
    ],

    questions: [
        {
            id: 'q1',
            question: 'What is the main goal of SVM?',
            options: [
                'To minimize training time',
                'To maximize the margin between classes',
                'To average class probabilities',
                'To cluster unlabeled data'
            ],
            correctAnswer: 1,
            explanation: 'SVM focuses on maximizing the margin between classes to improve separation and generalization.'
        },
        {
            id: 'q2',
            question: 'What are support vectors?',
            options: [
                'Random points in the dataset',
                'Points far from the hyperplane',
                'Data points closest to the decision boundary',
                'Misclassified examples only'
            ],
            correctAnswer: 2,
            explanation: 'Support vectors are the closest points to the hyperplane and influence its placement.'
        },
        {
            id: 'q3',
            question: 'What is the role of the C parameter in SVM?',
            options: [
                'It scales the input features',
                'It chooses the number of neighbors',
                'It balances margin size and misclassification tolerance',
                'It sets the number of trees'
            ],
            correctAnswer: 2,
            explanation: 'C controls the tradeoff between maximizing the margin and allowing classification errors.'
        },
        {
            id: 'q4',
            question: 'What is the purpose of the kernel trick?',
            options: [
                'To reduce memory usage',
                'To transform data for nonlinear separation',
                'To normalize predictions',
                'To remove irrelevant features'
            ],
            correctAnswer: 1,
            explanation: 'The kernel trick enables SVM to separate data by mapping it into higher-dimensional spaces.'
        },
        {
            id: 'q5',
            question: 'Which kernel is most commonly used for nonlinear problems?',
            options: ['Linear', 'RBF', 'Sigmoid', 'Polynomial'],
            correctAnswer: 1,
            explanation: 'RBF (Radial Basis Function) is widely used for nonlinear classification tasks.'
        },
        {
            id: 'q6',
            question: 'True or False: SVM works well with high-dimensional data.',
            options: ['True', 'False'],
            correctAnswer: 0,
            explanation: 'SVM handles high-dimensional spaces effectively and is often used in text and image classification.'
        },
        {
            id: 'q7',
            question: 'What does the hyperplane represent in SVM?',
            options: [
                'A cluster of random points',
                'A boundary that separates classes',
                'A measure of model accuracy',
                'A weight initialization method'
            ],
            correctAnswer: 1,
            explanation: 'The hyperplane is the boundary that separates classes in SVM.'
        },
        {
            id: 'q8',
            question: 'Which parameter affects model complexity in SVM?',
            options: ['gamma', 'n_neighbors', 'learning_rate', 'max_depth'],
            correctAnswer: 0,
            explanation: 'Gamma defines how much influence a single training point has in the decision boundary.'
        },
        {
            id: 'q9',
            question: 'What happens if C is set very high?',
            options: [
                'The model allows more misclassifications',
                'The model overfits to the training data',
                'The margin becomes very large',
                'The kernel is disabled'
            ],
            correctAnswer: 1,
            explanation: 'A large C forces the model to classify everything correctly, increasing risk of overfitting.'
        },
        {
            id: 'q10',
            question: 'Which of the following is a limitation of SVM?',
            options: [
                'It cannot work with text data',
                'It struggles with very large datasets',
                'It supports only regression',
                'It ignores support vectors'
            ],
            correctAnswer: 1,
            explanation: 'SVM can be slow on large datasets due to complex optimization and memory use.'
        },
        {
            id: 'q11',
            question: 'What is gamma responsible for in RBF-based SVM?',
            options: [
                'Controlling the learning rate',
                'Determining hyperplane orientation',
                'Defining how far a point’s influence reaches',
                'Reducing input dimensions'
            ],
            correctAnswer: 2,
            explanation: 'Gamma controls how much influence each training example has on the decision boundary.'
        },
        {
            id: 'q12',
            question: 'Which type of problems is SVM commonly used for?',
            options: [
                'Unsupervised clustering',
                'Binary and multiclass classification',
                'Time series forecasting',
                'Genetic algorithms'
            ],
            correctAnswer: 1,
            explanation: 'SVM is widely used for classification tasks, both binary and multiclass.'
        },
        {
            id: 'q13',
            question: 'True or False: SVM can only handle linearly separable data.',
            options: ['True', 'False'],
            correctAnswer: 1,
            explanation: 'False. With kernels, SVM can handle nonlinear separations effectively.'
        },
        {
            id: 'q14',
            question: 'What is a hyperplane in 2D space?',
            options: [
                'A single point',
                'A decision boundary line',
                'A cluster of features',
                'A probability distribution'
            ],
            correctAnswer: 1,
            explanation: 'In 2D, the hyperplane is simply a line separating classes.'
        },
        {
            id: 'q15',
            question: 'What does maximizing the margin help with?',
            options: [
                'Overfitting more often',
                'Improving generalization',
                'Reducing training time',
                'Increasing noise'
            ],
            correctAnswer: 1,
            explanation: 'A larger margin reduces overfitting and improves generalization to unseen data.'
        },
        {
            id: 'q16',
            question: 'Which library provides SVM in Python?',
            options: ['NLTK', 'Matplotlib', 'scikit-learn', 'Pandas'],
            correctAnswer: 2,
            explanation: 'scikit-learn provides SVC for classification and SVR for regression tasks.'
        },
        {
            id: 'q17',
            question: 'True or False: SVM can be used for regression.',
            options: ['True', 'False'],
            correctAnswer: 0,
            explanation: 'True — Support Vector Regression (SVR) is an SVM variant for regression tasks.'
        },
        {
            id: 'q18',
            question: 'What is the main advantage of using the kernel trick?',
            options: [
                'It avoids explicit transformation to high-dimensional space',
                'It reduces dataset size automatically',
                'It trains multiple trees',
                'It removes all outliers'
            ],
            correctAnswer: 0,
            explanation: 'The kernel trick lets SVM operate in high-dimensional feature space without computing coordinates explicitly.'
        },
        {
            id: 'q19',
            question: 'Which of the following is a real-world application of SVM?',
            options: [
                'Spam detection',
                'Weather simulation',
                'Audio compression',
                'Video rendering'
            ],
            correctAnswer: 0,
            explanation: 'SVM is commonly used in text classification, including spam detection.'
        },
        {
            id: 'q20',
            question: 'What is one reason to scale data before using SVM?',
            options: [
                'To remove duplicate labels',
                'To make distance-based kernels work properly',
                'To eliminate the need for C',
                'To convert classification to regression'
            ],
            correctAnswer: 1,
            explanation: 'Scaling ensures all features contribute fairly, which is essential for kernels like RBF.'
        }
    ]

};



