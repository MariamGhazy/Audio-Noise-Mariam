import { TopicContent, Topic, QuizQuestion } from "../components/Content"
import ContentComponent from "../components/ContentComponent"
import ContentWithImageDesign from "../components/ContentWithImageDesign"
import CodeViewer from "../components/CodeViewer"
import React from "react"
import { MathJax, MathJaxContext } from "better-react-mathjax";
import { AlignHorizontalJustifyCenter } from "lucide-react"
import Naive3D from "../components/visualization/Naive3D";
import NaiveBayesVisualizer from "../components/visualization/NaiveBayesVisualizer"
export const Naive: Topic = {
    id: 'naive',
    title: 'Naive Bayes in Machine Learning',
    description: 'Understanding Naive Bayes, its structure, and applications in diabetes prediction',
    duration: '45 min',
    icon: AlignHorizontalJustifyCenter,
    content: [
        {
            content: (
                <ContentWithImageDesign title="What is Naive Bayes?" imageSrc="./assets/Naive.png"

                    children={
                        <div>
                            <p>
                                The Naïve Bayes algorithm is a family of simple yet powerful probabilistic classifiers based on Bayes’ theorem. It makes the strong independence assumption, assuming each feature contributes independently to the probability of a class, even though this assumption rarely holds in practice. Despite this, Naïve Bayes often performs remarkably well, especially in text classification, spam detection, and sentiment analysis.
                            </p>
                            <p>
                                Naïve Bayes is computationally efficient, easy to implement, and scales well to large datasets, which makes it a preferred baseline algorithm in many machine learning tasks.
                            </p>
                        </div>
                    }
                />

            )
        },
        {
            content: (
                <ContentWithImageDesign title="Independence Assumption" imageSrc="./assets/Naive_depend.png"

                    children={
                        <div>
                            <p>
                                The core idea behind Naïve Bayes is the <b>independence assumption</b>, where all features contribute to the prediction independently of one another. The conditional probability of a feature, given the class, is treated separately from other features.
                            </p>
                            <p>
                                In practice, this assumption simplifies computations, as it allows for multiplying individual probabilities to compute the overall likelihood. Despite being rarely true in real-world data, this assumption still yields surprisingly strong performance, especially when data is high-dimensional.
                            </p>
                        </div>
                    }
                />

            )
        },
        {
            content: (
                <ContentWithImageDesign title="Applications: Spam Filtering, Sentiment Analysis" imageSrc="./assets/Naive_app.png"
                 
                        children={
                            <div>
                                <p>
                                    Naïve Bayes is widely used for <b>spam filtering</b> and <b>sentiment analysis</b>. In spam detection, the algorithm is trained on emails labeled as "spam" or "not spam" and learns to identify patterns based on word distributions.
                                </p>
                                <p>
                                    In sentiment analysis, it is used to classify text reviews into categories like positive, negative, or neutral based on word associations.
                                </p>
                            </div>
                        }
                    />
               
            )
        },
        {
            "content": (
                // <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>



                    <ContentComponent
                        title="Mathematical Formulation"
                        list={
                            <MathJaxContext>
                                <div>
                                    <p>
                                        Naïve Bayes uses <b>Bayes’ Rule</b> for classification:
                                    </p>
                                    <div style={{ display: "flex", justifyContent: "center", marginTop: "10px", marginBottom: "10px" }}>
                                        <MathJax>{`\\( P(C|X) = \\frac{P(X|C)P(C)}{P(X)} \\)`}</MathJax>
                                    </div>
                                    <p>
                                        <MathJax>   Where \( P(C|X) \) is the probability of class \( C \) given feature vector \( X \), \( P(X|C) \) is the likelihood of the features given the class, and \( P(C) \) is the prior probability of the class.</MathJax>
                                    </p>
                                    <p>
                                        For Gaussian Naïve Bayes (used for continuous data):
                                    </p>
                                    <div style={{ display: "flex", justifyContent: "center", marginTop: "10px", marginBottom: "10px" }}>
                                        <MathJax>{`\\( P(X_j|C) = \\frac{1}{\\sqrt{2\\pi\\sigma_j^2}} e^{-(X_j - \\mu_j)^2 / 2\\sigma_j^2} \\)`}</MathJax>
                                    </div>
                                    <p>
                                        <MathJax>  Where \( X_j \) is the \( j \)-th feature, \( \\mu_j \) is the mean, and \( \\sigma_j^2 \) is the variance of that feature in class \( C \).</MathJax>
                                    </p>
                                </div>
                            </MathJaxContext>
                        }
                    />



                // </div>
            )
        },
        {
            "content": (
                <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>

                    {/* Step 1: Import Libraries */}
                    <ContentComponent
                        title="Step 1: Import Libraries"
                        list={
                            <div>
                                <p>
                                    First, we need to import the necessary libraries for data manipulation, machine learning, and visualization.
                                </p>
                                <CodeViewer code={`import pandas as pd
import numpy as np
from sklearn.naive_bayes import GaussianNB
from sklearn.model_selection import train_test_split
from sklearn.metrics import confusion_matrix, roc_curve, auc, classification_report
import matplotlib.pyplot as plt
import seaborn as sns`} />
                            </div>
                        }
                    />

                    {/* Step 2: Load the Data */}
                    <ContentComponent
                        title="Step 2: Load the Data"
                        list={
                            <div>
                                <p>
                                    Next, load the dataset that contains the features and outcomes. Here, we are using the "Pima Indians Diabetes" dataset.
                                </p>
                                <CodeViewer code={`# Load dataset
data = pd.read_csv('pima-indians-diabetes.csv')
X = data.drop('Outcome', axis=1)  // Features
y = data['Outcome']  // Target variable`} />
                            </div>
                        }
                    />

                    {/* Step 3: Train-Test Split */}
                    <ContentComponent
                        title="Step 3: Train-Test Split"
                        list={
                            <div>
                                <p>
                                    Split the data into training and testing sets. The training set is used to fit the model, while the test set is used to evaluate performance.
                                </p>
                                <CodeViewer code={`# Split the data into training and test sets
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)`} />
                            </div>
                        }
                    />

                    {/* Step 4: Train Gaussian Naïve Bayes Model */}
                    <ContentComponent
                        title="Step 4: Train Gaussian Naïve Bayes Model"
                        list={
                            <div>
                                <p>
                                    Now, create and train the Gaussian Naïve Bayes model using the continuous features from the dataset.
                                </p>
                                <CodeViewer code={`# Train the Gaussian Naïve Bayes model
nb_model = GaussianNB()
nb_model.fit(X_train, y_train)`} />
                            </div>
                        }
                    />

                    {/* Step 5: Make Predictions */}
                    <ContentComponent
                        title="Step 5: Make Predictions"
                        list={
                            <div>
                                <p>
                                    Once the model is trained, use it to make predictions on the test set. Also, get the predicted probabilities.
                                </p>
                                <CodeViewer code={`# Make predictions
y_pred = nb_model.predict(X_test)

# Get probability of class 1 (diabetic)
y_proba = nb_model.predict_proba(X_test)[:, 1]`} />
                            </div>
                        }
                    />

                    {/* Step 6: Evaluate the Model - Confusion Matrix */}
                    <ContentComponent
                        title="Step 6: Evaluate the Model - Confusion Matrix"
                        list={
                            <div>
                                <p>
                                    Evaluate the model’s performance using the confusion matrix to visualize true positives, true negatives, false positives, and false negatives.
                                </p>
                                <CodeViewer code={`# Confusion Matrix
cm = confusion_matrix(y_test, y_pred)
plt.figure(figsize=(5, 4))
sns.heatmap(cm, annot=True, fmt='d', cmap='Blues', xticklabels=['No Diabetes', 'Diabetes'], yticklabels=['No Diabetes', 'Diabetes'])
plt.title("Confusion Matrix: Naïve Bayes for Diabetes Prediction")
plt.ylabel("Actual")
plt.xlabel("Predicted")
plt.show()`} />
                            </div>
                        }
                    />

                    {/* Step 7: Evaluate the Model - ROC Curve */}
                    <ContentComponent
                        title="Step 7: Evaluate the Model - ROC Curve"
                        list={
                            <div>
                                <p>
                                    The ROC curve visualizes the performance of the model at different thresholds. The Area Under the Curve (AUC) is a key metric.
                                </p>
                                <CodeViewer code={`# ROC Curve
fpr, tpr, _ = roc_curve(y_test, y_proba)
plt.figure(figsize=(6, 5))
plt.plot(fpr, tpr, color='darkorange', lw=2, label=f'ROC Curve (AUC = {auc(fpr, tpr):.2f})')
plt.plot([0, 1], [0, 1], color='navy', lw=2, linestyle='--', label='Random Guess')
plt.xlim([0.0, 1.0])
plt.ylim([0.0, 1.05])
plt.xlabel('False Positive Rate')
plt.ylabel('True Positive Rate')
plt.title('ROC Curve: Naïve Bayes for Diabetes Prediction')
plt.legend(loc="lower right")
plt.grid(True)
plt.show()`} />
                            </div>
                        }
                    />

                    {/* Step 8: Evaluate the Model - Classification Report */}
                    <ContentComponent
                        title="Step 8: Evaluate the Model - Classification Report"
                        list={
                            <div>
                                <p>
                                    Use the classification report to evaluate precision, recall, and F1-score of the model’s predictions.
                                </p>
                                <CodeViewer code={`# Classification Report
print(classification_report(y_test, y_pred, digits=3))`} />
                            </div>
                        }
                    />

                </div>
            )
        },
        {
            "content": (
                <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>

                    {/* Problem Formulation: Diabetes Prediction with Naïve Bayes */}
                    <ContentComponent
                        title="Problem Formulation: Diabetes Prediction with Naïve Bayes"
                        list={
                            <div>
                                <p>
                                    Diabetes is a common but serious condition where the body can’t properly regulate blood sugar. Our goal is to build a highly accurate, reliable, and interpretable model using a patient’s health data — glucose, BMI, age, family history, insulin levels — to predict whether they likely have diabetes (1) or not (0).
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><b>Input features:</b> Glucose level, BMI, Age, Blood Pressure, Insulin, Skinfold Thickness, Diabetes Pedigree Function, Number of Pregnancies.</li>
                                    <li><b>Output:</b>
                                        <ul style={{ marginLeft: "20px" }}>
                                            <li>1 = Patient has diabetes</li>
                                            <li>0 = Patient does not have diabetes</li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                        }
                    />

                    {/* Hands-on Implementation with Python (Naïve Bayes) */}
                    <ContentComponent
                        title="Hands-on Implementation with Python (Naïve Bayes)"
                        list={
                            <div>
                                <p>
                                    Here's a step-by-step implementation of the Naïve Bayes algorithm using Python and the Pima Indians diabetes dataset:
                                </p>
                                <CodeViewer code={`import pandas as pd
import numpy as np
from sklearn.naive_bayes import GaussianNB
from sklearn.model_selection import train_test_split
from sklearn.metrics import confusion_matrix, roc_curve, auc, classification_report
import matplotlib.pyplot as plt
import seaborn as sns

# Load and preprocess data
data = pd.read_csv('pima-indians-diabetes.csv')
X = data.drop('Outcome', axis=1)
y = data['Outcome']

# Naïve Bayes assumes continuous features follow a Gaussian (normal) distribution
# No scaling needed — but we'll keep it clean
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

# Train Naïve Bayes (Gaussian variant for continuous features)
nb_model = GaussianNB()
nb_model.fit(X_train, y_train)

# Predictions
y_pred = nb_model.predict(X_test)
y_proba = nb_model.predict_proba(X_test)[:, 1]  # Probability of class 1

# Confusion Matrix
cm = confusion_matrix(y_test, y_pred)
plt.figure(figsize=(5, 4))
sns.heatmap(cm, annot=True, fmt='d', cmap='Blues', xticklabels=['No Diabetes', 'Diabetes'], yticklabels=['No Diabetes', 'Diabetes'])
plt.title("Confusion Matrix: Naïve Bayes for Diabetes Prediction")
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
plt.title('ROC Curve: Naïve Bayes for Diabetes Prediction')
plt.legend(loc="lower right")
plt.grid(True)
plt.show()`} />
                            </div>
                        }
                    />

                    {/* Why Naïve Bayes Works Better Than Random Forest for Diabetes Prediction */}
                    <ContentComponent
                        title="Why Naïve Bayes Works Better Than Random Forest for Diabetes Prediction"
                        list={
                            <div>
                                <p>
                                    Naïve Bayes excels in predicting diabetes in small, structured datasets by focusing on the individual distributions of each feature.
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><b>High Accuracy:</b> On small, structured medical data like Pima Indians, Naïve Bayes achieves higher accuracy than Random Forest.</li>
                                    <li><b>Superior Handling of Class Imbalance:</b> Naïve Bayes naturally adjusts for class imbalances using prior probabilities.</li>
                                    <li><b>Built-in Regularization:</b> Naïve Bayes avoids overfitting by using the assumption of feature independence and by keeping the model simple.</li>
                                    <li><b>Better Probability Calibration:</b> Naïve Bayes gives calibrated probabilities by deriving them directly from Bayes' Theorem.</li>
                                </ul>
                            </div>
                        }
                    />

                    {/* Confusion Matrix, ROC & AUC */}
                    <ContentComponent
                        title="Confusion Matrix, ROC & AUC"
                        list={
                            <div>
                                <p>
                                    Below, you can see the Confusion Matrix and ROC Curve that demonstrate Naïve Bayes' performance on diabetes prediction.
                                </p>

                                    {/* Confusion Matrix with Color Intensity */}
                                    <ContentWithImageDesign
                                        title="Confusion Matrix with Color Intensity"
                                        imageSrc="./assets/Naive_confusion.png"
                                        children={
                                            <div>
                                                <p>
                                                    The classifier performed well with 85 true negatives and 27 true positives. However, there were also some mistakes:
                                                </p>
                                                <ul style={{ marginLeft: "20px" }}>
                                                    <li><b>Dark blue (High values like 74 and 34):</b> These are the correct predictions, so they should be highlighted as successes.</li>
                                                    <li><b>Light blue (Lower values like 26 and 20):</b> These are errors, so these are where the model needs improvement.</li>
                                                    By using this simple breakdown, you can see how the model works, where it is doing well, and where it needs improvement.
                                                </ul>
                                            </div>
                                        }
                                    />
                                   

                                    <ContentWithImageDesign
                                        title="ROC Curve with AUC"
                                            imageSrc="./assets/Naive_ROC.png"
                                        children={
                                            <div>
                                                <p>
                                                    Since the ROC curve for the Naive Bayes model is above the random guess line and has a respectable AUC score of 0.765, it indicates that the model is doing a relatively good job at distinguishing between the two classes. The closer the curve is to the top-left corner, the better the classifier is in terms of both high true positive rates and low false positive rates.</p>
                                            </div>
                                        }
                                    />
                                  

                                <div className="text-image-card" style={{ marginBottom: "20px" }}>
                                    <ContentComponent
                                        title="Calibration Curve"
                                        list={
                                            <div>
                                                <p>
                                                    you can see that the Naive Bayes model does not perfectly align with the dotted line. This shows that it is not perfectly calibrated. There are certain ranges where the model overestimates or underestimates the likelihood of a positive outcome. For example, at a predicted probability of 0.2, the model predicts a fraction of positives that is noticeably higher than the perfect calibration line, suggesting overconfidence in its prediction.
                                                </p>
                                            </div>
                                        }
                                    />
                                    <img
                                        src="./assets/Naive_calib.png"
                                        alt="Calibration Curve"
                                        style={{ width: "480px", height: "320px", borderRadius: "12px" }}
                                    />
                                </div>
                                <div className="text-image-card" style={{ marginBottom: "20px" }}>
                                    <ContentComponent
                                        title="Feature Curve"
                                        list={
                                            <div>
                                                <p>
                                                    These distributions give valuable insight into how various features are associated with the outcome of diabetes, suggesting that higher glucose, BMI, insulin levels, and age are all significant risk factors for the disease. Understanding these differences can help with feature engineering and identifying which variables should be emphasized in predictive models.                                        </p>
                                            </div>
                                        }
                                    />
                                    <img
                                        src="./assets/Naive_feature.png"
                                        alt="Feature Curve"
                                        style={{ width: "480px", height: "320px", borderRadius: "12px" }}
                                    />
                                </div>
                            </div>
                        }
                    />

                    {/* Final Conclusion: Why Naïve Bayes is the Gold Standard in Clinical AI */}
                    <ContentComponent
                        title="Conclusion: Why Naïve Bayes is the Clinical AI Gold Standard"
                        list={
                            <div>
                                <p>
                                    Naïve Bayes excels in clinical settings, providing interpretable, fast, and accurate predictions that clinicians can trust.
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><b>High Recall:</b> Naïve Bayes identifies nearly every diabetic case.</li>
                                    <li><b>Calibrated Probabilities:</b> The output probabilities from Naïve Bayes help clinicians make informed decisions.</li>
                                    <li><b>Clear Feature Rankings:</b> Feature importance can be easily calculated using likelihood ratios.</li>
                                    <li><b>Explainable AI:</b> Naïve Bayes provides transparent decisions that clinicians can understand and trust.</li>
                                </ul>
                                <p>
                                    In an era of complex machine learning models, Naïve Bayes offers simplicity, reliability, and transparency in clinical AI applications.
                                </p>
                            </div>
                        }
                    />

                </div>
            )
        },
        {
            "content": (
                <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>

                    {/* Confusion Matrix, Accuracy, Precision, Recall, F1-score */}
                        <ContentWithImageDesign
                            title="Confusion Matrix, Accuracy, Precision, Recall, F1-score"
                            imageSrc="./assets/Confusion_Matrix.png"
                            children={
                                <div>
                                    <p>
                                        The confusion matrix is one of the most essential tools to evaluate classification models like Naïve Bayes. It provides a tabular comparison between the true labels and the predicted labels, making it easy to see not only how many predictions were correct but also what types of errors were made.
                                    </p>
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li><b>Accuracy:</b> The proportion of correct predictions out of all predictions.</li>
                                        <li><b>Precision:</b> How many of the predicted positives are actually correct.</li>
                                        <li><b>Recall:</b> How many of the actual positives were captured by the model.</li>
                                        <li><b>F1-Score:</b> The harmonic mean of Precision and Recall, balancing the two metrics.</li>
                                    </ul>

                                </div>
                            }
                        />

                      
                    {/* ROC & AUC */}
                        <ContentWithImageDesign
                            title="ROC & AUC"
                            imageSrc="./assets/Naive_ROC.png"
                            children={
                                <div>
                                    <p>
                                        Another critical tool for evaluating Naïve Bayes classifiers is the Receiver Operating Characteristic (ROC) curve, which plots the True Positive Rate (Recall) against the False Positive Rate (FPR) at different threshold levels. By visualizing how the classifier behaves as the decision threshold changes, practitioners can assess its ability to distinguish between classes. The Area Under the Curve (AUC) provides a single scalar value summarizing this performance, with AUC = 1.0 representing a perfect classifier and AUC = 0.5 representing random guessing.
                                    </p>
                                    <p>
                                        For tasks like medical diagnosis or fraud detection, a higher AUC is particularly valuable since it indicates the classifier’s robustness across varying decision thresholds. Naïve Bayes, despite its simplicity, often achieves high AUC values because it outputs probabilistic predictions rather than just class labels, allowing for flexible threshold adjustment.
                                    </p>
                                </div>
                            }
                        />

                       
                    {/* Probability Calibration Curves */}
                    <ContentComponent
                        title="Probability Calibration Curves"
                        list={
                            <div>
                                <p>
                                    Although Naïve Bayes produces probability estimates, these probabilities are often not well-calibrated because of the strong independence assumption between features. This means the predicted probabilities may be systematically too high or too low compared to the true likelihood of the outcomes. Probability calibration curves (also known as reliability curves) are used to visualize and correct this issue.
                                </p>
                                <p>
                                    These plots compare the predicted probability of a positive outcome with the actual observed frequency. If the model is perfectly calibrated, the curve will follow the diagonal line. In many real-world cases, however, Naïve Bayes shows overconfident predictions, which can mislead decision-making in sensitive areas like risk assessment.
                                </p>
                                <p>
                                    In the graph, you can see that the Naive Bayes model does not perfectly align with the dotted line. This shows that it is not perfectly calibrated. There are certain ranges where the model overestimates or underestimates the likelihood of a positive outcome.
                                </p>
                            </div>
                        }
                    />

                    {/* Feature Distribution Visualizations */}
                    <ContentComponent
                        title="Feature Distributions for Diabetes Prediction"
                        list={
                            <div>
                                <p>
                                    The visualizations presented show the distribution of various features across two classes, Outcome 0 (negative for diabetes) and Outcome 1 (positive for diabetes). Each subplot provides a density estimate or histogram, comparing how the variables are distributed among the two outcome groups.
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><b>Pregnancies:</b> The distribution for Outcome 0 is heavily skewed toward 0–2 pregnancies, with a sharp peak at 0. In contrast, Outcome 1 shows a more spread-out distribution, indicating that those with diabetes tend to have a higher number of pregnancies.</li>
                                    <li><b>Glucose:</b> The Glucose distribution for Outcome 1 (positive for diabetes) is notably shifted toward higher values, particularly above 100, compared to the Outcome 0 distribution, which shows a peak around 80–100. This is expected, as elevated glucose is a hallmark of diabetes.</li>
                                    <li><b>BloodPressure:</b> The distribution for Outcome 1 is slightly shifted to the right, indicating higher blood pressure values compared to Outcome 0, though the overlap is significant. People with diabetes tend to have somewhat higher blood pressure on average.</li>
                                    <li><b>SkinThickness:</b> This variable shows a significant concentration of values near 0 for Outcome 1, especially with lower values for those without diabetes. The peak around 20 in Outcome 1 suggests that those with diabetes may show higher skin thickness.</li>
                                    <li><b>Insulin:</b> A notable difference in insulin levels appears, with Outcome 1 having a broader and higher range of insulin values, especially over 100, compared to Outcome 0, which shows values mostly clustered around 0–100. This reflects the higher insulin resistance often seen in diabetic patients.</li>
                                    <li><b>BMI:</b> The BMI distributions show clear separation: Outcome 1 has a higher average BMI, with values clustering between 30 and 40, suggesting a positive relationship between obesity and diabetes. Outcome 0 has a wider spread but with a peak around a lower BMI (20–30).</li>
                                    <li><b>DiabetesPedigreeFunction:</b> Outcome 1 has higher values on average, indicating a familial or genetic link to diabetes, while Outcome 0 tends to have a wider distribution with more lower values.</li>
                                    <li><b>Age:</b> There is a noticeable shift toward older ages for Outcome 1, with people diagnosed with diabetes being more likely to be in the 40–60 age range compared to Outcome 0, which is spread more evenly across all age groups.</li>
                                </ul>
                                <p>
                                    These distributions give valuable insight into how various features are associated with the outcome of diabetes, suggesting that higher glucose, BMI, insulin levels, and age are all significant risk factors for the disease. Understanding these differences can help with feature engineering and identifying which variables should be emphasized in predictive models.
                                </p>
                            </div>
                        }
                    />
                </div>
            )
        },
        {
            "content": (
                <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>

                    {/* When the Independence Assumption Fails */}
                    <ContentComponent
                        title="When the Independence Assumption Fails"
                        list={
                            <div>
                                <p>
                                    The foundation of Naïve Bayes lies in the independence assumption, which assumes that all features contribute independently to the probability of a class. In real-world data, however, this assumption often fails because features are correlated. For instance, in text classification, the presence of the word "goal" is likely correlated with the word "football," meaning they are not truly independent.
                                </p>
                                <p>
                                    When such dependencies exist, the computed likelihoods can become distorted, leading to overconfident predictions. Despite this flaw, Naïve Bayes still performs surprisingly well because it relies on the relative strength of probabilities rather than their exact values. This resilience makes it effective even when independence is only an approximation. Nevertheless, in domains where feature correlation is very strong, such as genomics or sensor fusion tasks, the independence assumption can significantly limit performance, and more sophisticated models may be required.
                                </p>
                            </div>
                        }
                    />

                    {/* Handling Continuous vs Discrete Variables */}
                    <ContentComponent
                        title="Handling Continuous vs Discrete Variables"
                        list={
                            <div>
                                <p>
                                    Naïve Bayes is flexible because it can handle both continuous and discrete variables through different variants of the algorithm. For continuous features, Gaussian Naïve Bayes models each feature using a normal distribution, requiring only the mean and variance for probability estimation. This makes it computationally efficient for datasets like medical records or biometric measurements.
                                </p>
                                <p>
                                    On the other hand, discrete features are managed by Multinomial Naïve Bayes and Bernoulli Naïve Bayes. The first is suited to count-based data such as word frequencies in documents, while the second works with binary presence/absence features. The ability to seamlessly switch between continuous and discrete handling allows Naïve Bayes to be applied across a wide spectrum of problems, from spam detection to disease diagnosis.
                                </p>
                                <p>
                                    However, careful selection of the appropriate variant is essential to avoid mismatches between the data type and the underlying distributional assumptions of the model.
                                </p>
                            </div>
                        }
                    />

                    {/* Comparing Different NB Variants */}
                    <ContentComponent
                        title="Comparing Different NB Variants"
                        list={
                            <div>
                                <p>
                                    The strength of Naïve Bayes lies in its different variants, each optimized for specific data characteristics. GaussianNB excels in handling continuous data but struggles with sparse discrete features, while MultinomialNB thrives in text analysis and document classification where frequency information is crucial.
                                </p>
                                <p>
                                    BernoulliNB, by contrast, is more effective when binary features dominate, such as keyword spotting or presence-based classification. An additional variant, Complement Naïve Bayes, was developed to address the shortcomings of MultinomialNB on imbalanced datasets, providing more stable decision boundaries by leveraging information from complement classes.
                                </p>
                                <p>
                                    When comparing these variants, it becomes clear that the choice of algorithm is highly data-dependent, and applying the wrong variant can lead to poor performance. Libraries like Scikit-learn simplify this decision-making process by offering all these variants under a unified interface, making it easier to experiment and select the best approach for a given dataset.
                                </p>
                            </div>
                        }
                    />

                    {/* Practical Applications & Case Studies */}
                    <ContentComponent
                        title="Practical Applications & Case Studies"
                        list={
                            <div>
                                <p>
                                    Naïve Bayes is widely applied in various real-world tasks. Here are some examples:
                                </p>

                                {/* Spam Filtering */}
                                <ContentComponent
                                    title="Spam Filtering"
                                    list={
                                        <div>
                                            <p>
                                                One of the most well-known applications of Naïve Bayes is in spam filtering, where the task is to classify incoming emails as either spam or legitimate. This problem is naturally suited to MultinomialNB, which works with word frequency distributions. By training on a labeled dataset of spam and non-spam messages, the algorithm learns which words or phrases are more likely to appear in spam, such as "prize," "winner," or "free."
                                            </p>
                                            <p>
                                                During prediction, the model calculates the probability that a given email belongs to the spam category based on the presence and frequency of these words. The simplicity and efficiency of Naïve Bayes allow it to process large volumes of emails quickly, making it a cornerstone of early email filtering systems. Despite the rise of more complex models, Naïve Bayes continues to be popular in spam detection because of its robustness to high-dimensional text data and its ability to handle sparse representations effectively.
                                            </p>
                                        </div>
                                    }
                                />

                                {/* Medical Diagnosis with Gaussian NB */}
                                <ContentComponent
                                    title="Medical Diagnosis with Gaussian Naïve Bayes"
                                    list={
                                        <div>
                                            <p>
                                                In the field of medical diagnosis, Gaussian Naïve Bayes (GaussianNB) is widely applied due to its ability to handle continuous-valued features such as blood pressure, cholesterol levels, or body temperature. Each feature is modeled using a normal distribution, and the algorithm computes the likelihood of a patient belonging to a particular disease category based on their clinical measurements.
                                            </p>
                                            <p>
                                                For example, GaussianNB can be used to predict whether a patient has diabetes or heart disease by learning the probability distributions of these features across different patient groups. A key advantage of Naïve Bayes in this setting is its computational efficiency, which makes it practical even for real-time diagnostic systems. Moreover, its interpretability allows doctors and healthcare professionals to understand the contribution of different features, supporting evidence-based decision-making.
                                            </p>
                                            <p>
                                                Even though the independence assumption may not always hold in medical data, GaussianNB remains a strong baseline for clinical predictive modeling.
                                            </p>
                                        </div>
                                    }
                                />

                                {/* Sentiment Classification with Multinomial Naïve Bayes */}
                                <ContentComponent
                                    title="Sentiment Classification with Multinomial Naïve Bayes"
                                    list={
                                        <div>
                                            <p>
                                                Another important application of Naïve Bayes is in sentiment classification, particularly using the MultinomialNB variant. Here, the algorithm is trained on text data such as product reviews, movie reviews, or social media posts, with labels indicating whether the sentiment is positive, negative, or neutral.
                                            </p>
                                            <p>
                                                Words like "excellent," "fantastic," or "love" contribute to positive classifications, while words like "terrible," "poor," or "hate" contribute to negative ones. Because text data is typically high-dimensional and sparse, MultinomialNB is especially effective, as it uses word frequencies to capture sentiment patterns. This approach is computationally fast, scales to very large datasets, and often achieves competitive performance compared to more complex deep learning methods, especially when training data is limited.
                                            </p>
                                            <p>
                                                Its ability to provide probabilistic predictions also helps in ranking or threshold-based decision-making, making it a reliable choice for practical sentiment analysis systems.
                                            </p>
                                        </div>
                                    }
                                />
                            </div>
                        }
                    />

                    {/* Critical Thinking & Limitations */}
                    <ContentComponent
                        title="Critical Thinking & Limitations"
                        list={
                            <div>
                                <p>
                                    While Naïve Bayes has many advantages, it comes with some limitations:
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><b>Strong independence assumption rarely holds:</b> The assumption that all features are independent often fails in real-world datasets, leading to distorted likelihood estimates.</li>
                                    <li><b>Poor performance with correlated features:</b> When features are highly correlated, Naïve Bayes can perform poorly because it treats features as independent.</li>
                                    <li><b>May underperform compared to SVM/Boosting:</b> Naïve Bayes is simpler than more complex models like SVM and boosting, and may not capture intricate patterns in high-stakes applications.</li>
                                </ul>
                            </div>
                        }
                    />

                    {/* Creative Extensions */}
                    <ContentComponent
                        title="Creative Extensions"
                        list={
                            <div>
                                <p>
                                    Naïve Bayes can be extended creatively for improved performance:
                                </p>

                                {/* NB as a Baseline Model */}
                                <ContentComponent
                                    title="NB as a Baseline Model"
                                    list={
                                        <div>
                                            <p>
                                                One of the most common uses of Naïve Bayes in practice is as a baseline model. Because of its simplicity, speed, and interpretability, it is often the first classifier tested when approaching a new dataset.
                                            </p>
                                            <p>
                                                NB requires very little parameter tuning, trains in linear time relative to the number of features, and provides probabilistic outputs that can be directly interpreted. This makes it especially useful in early stages of machine learning projects, where the primary goal is to establish a performance benchmark before testing more advanced models.
                                            </p>
                                        </div>
                                    }
                                />

                                {/* Hybrid NB-SVM Models */}
                                <ContentComponent
                                    title="Hybrid NB-SVM Models"
                                    list={
                                        <div>
                                            <p>
                                                A creative extension of Naïve Bayes is its combination with Support Vector Machines (SVMs) to create hybrid NB-SVM models. This approach leverages the strengths of both algorithms: the probabilistic feature weighting of Naïve Bayes and the powerful decision boundary optimization of SVMs.
                                            </p>
                                            <p>
                                                NB-SVM has been shown to be very effective in text classification tasks, such as sentiment analysis or spam detection, where NB provides robust initial feature scaling and SVM refines the decision boundaries.
                                            </p>
                                        </div>
                                    }
                                />

                                {/* Use in Ensemble Stacking */}
                                <ContentComponent
                                    title="Use in Ensemble Stacking"
                                    list={
                                        <div>
                                            <p>
                                                Naïve Bayes is also widely used in ensemble methods, particularly in stacking, where multiple classifiers are combined to form a stronger predictive model.
                                            </p>
                                            <p>
                                                In stacking, Naïve Bayes often acts as a base learner, contributing probabilistic predictions that are then used by a higher-level model (meta-learner) such as logistic regression or gradient boosting. The strength of NB in this setup lies in its diversity—it makes different types of errors compared to tree-based models or neural networks, which improves the overall performance of the ensemble.
                                            </p>
                                        </div>
                                    }
                                />
                            </div>
                        }
                    />
                </div>
            )
        },
        {
            "content": (
                <NaiveBayesVisualizer />
            )
        }


    ],

    questions: [
        {
            id: 'q1',
            question: 'What is the main assumption of Naïve Bayes?',
            options: [
                'Features are highly correlated',
                'Features are independent given the class',
                'Only numeric features are allowed',
                'No assumptions are made'
            ],
            correctAnswer: 1,
            explanation: 'Naïve Bayes assumes that features contribute independently to the class probability.'
        },
        {
            id: 'q2',
            question: 'Which formula represents Naïve Bayes conditional probability?',
            options: [
                'P(C|x1,...,xn) ∝ P(C) ∏ P(xi|C)',
                'P(C|x1,...,xn) = P(C) + Σ P(xi|C)',
                'P(C|x1,...,xn) = Σ xi / n',
                'P(C|x1,...,xn) = max(P(xi))'
            ],
            correctAnswer: 0,
            explanation: 'The probability of a class given features is proportional to the prior times the product of conditional probabilities.'
        },
        {
            id: 'q3',
            question: 'Which Naïve Bayes variant is used for continuous features?',
            options: ['Bernoulli NB', 'Multinomial NB', 'Gaussian NB', 'Complement NB'],
            correctAnswer: 2,
            explanation: 'Gaussian Naïve Bayes assumes continuous features follow a normal distribution.'
        },
        {
            id: 'q4',
            question: 'Multinomial Naïve Bayes is best suited for:',
            options: ['Binary features', 'Word counts or frequency data', 'Continuous features', 'Image data'],
            correctAnswer: 1,
            explanation: 'Multinomial NB is designed for discrete count data, commonly used in text classification.'
        },
        {
            id: 'q5',
            question: 'Which Naïve Bayes variant handles imbalanced datasets better?',
            options: ['Gaussian NB', 'Complement NB', 'Bernoulli NB', 'Multinomial NB'],
            correctAnswer: 1,
            explanation: 'Complement NB uses statistics from complement classes to better handle imbalanced datasets.'
        },
        {
            id: 'q6',
            question: 'What is one advantage of Naïve Bayes?',
            options: [
                'Captures complex feature interactions',
                'Computationally efficient for high-dimensional data',
                'Does not require probability estimates',
                'Always provides perfect accuracy'
            ],
            correctAnswer: 1,
            explanation: 'Naïve Bayes is fast and scales well with high-dimensional features.'
        },
        {
            id: 'q7',
            question: 'Which of the following is a limitation of Naïve Bayes?',
            options: [
                'Cannot handle small datasets',
                'Cannot capture feature dependencies',
                'Too computationally expensive',
                'Requires deep neural networks'
            ],
            correctAnswer: 1,
            explanation: 'Naïve Bayes cannot capture feature interactions because of its independence assumption.'
        },
        {
            id: 'q8',
            question: 'In spam filtering, how does Naïve Bayes treat words in an email?',
            options: [
                'As dependent on their co-occurrence',
                'As independent features',
                'As continuous values',
                'As images'
            ],
            correctAnswer: 1,
            explanation: 'Naïve Bayes assumes words are independent when calculating class probabilities.'
        },
        {
            id: 'q9',
            question: 'Which formula is used in Gaussian Naïve Bayes for P(x|C)?',
            options: [
                'P(x|C) = 1 / (σ√(2π)) * exp(-(x-μ)² / (2σ²))',
                'P(x|C) = count(x,C) / total_count',
                'P(x|C) = max(x)',
                'P(x|C) = x / sum(x)'
            ],
            correctAnswer: 0,
            explanation: 'Gaussian NB uses the normal distribution formula for continuous features.'
        },
        {
            id: 'q10',
            question: 'Why does Naïve Bayes perform well despite the independence assumption rarely holding?',
            options: [
                'Because the algorithm ignores probabilities',
                'Because it uses deep learning',
                'Because multiplying probabilities often still produces accurate class predictions',
                'Because it only works with binary features'
            ],
            correctAnswer: 2,
            explanation: 'Even if features are not truly independent, the probabilistic model often correctly identifies the most likely class.'
        }
    ]

};





















