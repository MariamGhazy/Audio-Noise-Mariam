import { TopicContent, Topic, QuizQuestion } from "../components/Content"
import ContentComponent from "../components/ContentComponent"
import ContentWithImageDesign from "../components/ContentWithImageDesign"
import CodeViewer from "../components/CodeViewer"
import React from "react"
import { MathJax, MathJaxContext } from "better-react-mathjax";
import { ChartSpline } from "lucide-react"
import LogisticRegression3D from "../components/visualization/LogisticRegression3D";
import ContentWithImage from "../components/ContentWithImage"
import { Center } from "@react-three/drei"
import LogisticVisulizer from "../components/visualization/LogisticVisulizer"

export const LogisticRegression: Topic = {
    id: 'logistic-regression',
    title: 'Logistic Regression in Machine Learning',
    description: 'Understanding classification, sigmoid function, and diabetes prediction',
    duration: '45 min',
    icon: ChartSpline,
    content: [
        {
            content: (
                <ContentWithImageDesign title="What is Logistic Regression?"
                    imageSrc="./assets/log-reg-idea.png"
                    children={
                        <p>
                            Logistic Regression is a supervised machine learning algorithm mainly used for classification. Despite the name, it does not perform regression like predicting continuous values. Instead, it predicts categories — most often binary outcomes such as 0/1, yes/no, or diabetic/non-diabetic. The model works by estimating the probability that an input belongs to a certain class, and then classifies it using a threshold (commonly 0.5).
                        </p>
                    }
                />
            )
        },
        {
            content: (
                <ContentWithImageDesign title="Why Not Linear Regression for Classification?" imageSrc="./assets/log-reg.png"
                    children=
                    {
                        <p>
                            Linear Regression outputs continuous numbers, which can fall outside the probability range of 0–1. That makes it unreliable for classification tasks. Logistic Regression fixes this by using the sigmoid (logistic) function to squash values into [0,1], so the outputs can be directly interpreted as probabilities. This ensures stable decision boundaries and makes it suitable for binary classification tasks."
                        </p>
                    }
                />
            )
        },
        {
            content: (
                <ContentWithImageDesign title="Key Use Cases of Logistic Regression" imageSrc="./assets/customer-chun.png"

                    children={
                        <p>

                            <ul>
                                <li> <b> Diabetes prediction:</b> estimating risk based on features like glucose, BMI, and age.</li>
                                <li><b>Medical diagnosis:</b> classifying whether a patient has a disease.</li>
                                <li><b>Spam detection:</b> filtering emails into spam or not spam.</li>
                                <li><b>Credit scoring:</b> predicting whether a loan applicant might default.</li>
                            </ul>
                        </p>
                    }

                />
            )
        },
        {
            content: (
                <div style={{ alignSelf: "center" }}>
                    <ContentWithImageDesign
                        title="The Logistic (Sigmoid) Function"
                        // imageSrc="./assets/log-reg.png"
                        children={
                            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
                                <MathJaxContext>
                                    <MathJax>{"\\(\\sigma(z) = \\frac{1}{1 + e^{-z}}\\)"}</MathJax>
                                    <MathJax>{"\\(z = b + w_1 x_1 + w_2 x_2 + ... + w_n x_n\\)"}</MathJax>
                                </MathJaxContext>
                                <MathJaxContext>
                                    <ul style={{ marginLeft: "20px", textAlign: "left" }}>
                                        <li><b>• σ(z):</b> The output of the sigmoid function, always in the range (0, 1).</li>
                                        <li>
                                            <b>• z:</b> The input to the function, usually a linear combination of features plus bias
                                            (e.g., <MathJax inline>{"\\(w^T x + b\\)"}</MathJax>).
                                        </li>
                                        <li><b>• e:</b> The mathematical constant (~2.718), base of the natural logarithm, used for exponential scaling.</li>
                                        <li>
                                            <b>• e<sup>-z</sup>:</b> Controls the steepness of the curve. When z is large and positive, the value of
                                            the exponential term becomes very small; when z is large and negative, it becomes very large, making σ(z) approach 0.
                                        </li>
                                        <li><b>• Denominator (1 + e<sup>-z</sup>):</b> Ensures the function smoothly maps any real number into a probability range between 0 and 1.</li>
                                    </ul>
                                </MathJaxContext>
                            </div>
                        }
                    />
                    <ContentWithImageDesign
                        title=""
                        children={
                            <p>
                                At the heart of <b>Logistic Regression</b> is the <b>sigmoid function</b>.
                                It transforms any real number into a value between 0 and 1,
                                which we interpret as a probability. A threshold (commonly 0.5)
                                decides the final class: above it is positive (1), below it is negative (0).
                            </p>
                        }
                    />
                </div>
            )
        },
        {
            content: (
                <div style={{ display: "flex", flexDirection: "row", gap: "20px", overflow: "auto", alignSelf: "center" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "start" }}>
                        <ContentComponent
                            title="Mathematical Representation of Logistic Regression"
                            list={
                                <div style={{ display: "flex", flexDirection: "column" }}>
                                    <MathJaxContext>
                                        <MathJax>
                                            {"\\( h_{w,b}(x) = \\sigma(w^T x + b) = \\frac{1}{1 + e^{-(w^T x + b)}} \\)"}
                                        </MathJax>
                                    </MathJaxContext>
                                    <p>
                                        Here, <b>w</b> represents the weight vector (one weight per feature), <b>b</b> is the bias term,
                                        and <b>x</b> represents the input features. The output is always between 0 and 1,
                                        making it suitable to interpret as probability.
                                    </p>
                                </div>
                            }
                        />

                        <ContentComponent
                            title="Cost Function: Log Loss"
                            list={
                                <MathJaxContext>
                                    <div style={{ display: "flex", flexDirection: "column" }}>
                                        <MathJax>
                                            {
                                                "\\( J(w,b) = - \\frac{1}{m} \\sum_{i=1}^m [ y^{(i)} \\log(h_{w,b}(x^{(i)})) + (1-y^{(i)}) \\log(1-h_{w,b}(x^{(i)})) ] \\)"
                                            }
                                        </MathJax>
                                        <p>
                                            <MathJax>
                                                {"\\( J(w,b) \\)"} represents the cost function, measuring how well the model's predictions match the actual labels.
                                            </MathJax>
                                            <MathJax>
                                                {"\\( m \\)"}  is the number of training examples

                                            </MathJax>
                                            <MathJax>
                                                {"\\( y^{(i)} \\)"} is the true label (0 or 1) for the i-th example
                                            </MathJax>
                                            <MathJax>
                                                {"\\( h_{w,b}(x^{(i)}) \\)"} is the predicted probability for the i-th example
                                            </MathJax>
                                        </p>
                                        <p>
                                            Instead of Mean Squared Error (used in Linear Regression), Logistic Regression uses
                                            <b> Log Loss (Cross-Entropy Loss)</b>. It penalizes wrong predictions more heavily,
                                            making it suitable for classification problems.
                                        </p>
                                    </div>
                                </MathJaxContext>
                            }
                        />
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", alignItems: "start" }}>
                        <ContentComponent
                            title="Decision Boundary"
                            list={
                                <div>
                                    <div style={{ display: "flex", flexDirection: "column" }}>
                                        <MathJaxContext>
                                            <MathJax>{"\\( w^T x + b = 0 \\) is the decision boundary"}</MathJax>
                                        </MathJaxContext>
                                    </div>
                                    <p>
                                        A decision boundary separates the two classes. For logistic regression, this boundary is linear,
                                        defined where probability = 0.5. That means the model predicts class 1 if probability ≥ 0.5,
                                        otherwise class 0.
                                    </p>
                                </div>
                            }
                        />

                        <ContentComponent
                            title="Optimization using Gradient Descent"
                            list={
                                <div style={{ display: "flex", flexDirection: "column" }}>
                                    <MathJaxContext>
                                        <MathJax>
                                            {"\\( w_j := w_j - \\alpha \\frac{\\partial J(w,b)}{\\partial w_j} \\)"}
                                        </MathJax>
                                        <MathJax>
                                            {"\\( b := b - \\alpha \\frac{\\partial J(w,b)}{\\partial b} \\)"}
                                        </MathJax>
                                    </MathJaxContext>
                                    <p>
                                        The goal is to find the best weights <b>w</b> and bias <b>b</b> that minimize the cost function.
                                        Gradient Descent iteratively updates these parameters in the opposite direction of the gradient
                                        until convergence.
                                    </p>
                                </div>
                            }
                        />
                    </div>
                </div>
            )
        },
        {
            content: (
                <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>



                    <ContentWithImageDesign
                        imageSrc="./assets/Confusion_Matrix.png"

                        title="Evaluating Logistic Regression in Diabetes Prediction"
                        children={
                            <div>
                                <p>
                                    Evaluating a medical prediction model goes beyond accuracy.
                                    In diabetes detection, <b>recall</b>, <b>ROC-AUC</b>, and <b>calibration</b> are crucial.
                                    These ensure we minimize missed diagnoses while providing reliable probability estimates.
                                </p>
                                <table style={{ borderCollapse: "collapse", width: "100%" }}>
                                    <thead>
                                        <tr style={{ backgroundColor: "#f2f2f2" }}>
                                            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Metric</th>
                                            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Description</th>
                                            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Equation</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        <tr>
                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}><b>Accuracy</b></td>
                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}>Overall correctness of the model.</td>
                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                                                <MathJaxContext>
                                                    <MathJax>{`\\( \\frac{TP + TN}{TP + TN + FP + FN} \\)`}</MathJax>
                                                </MathJaxContext>
                                            </td>
                                        </tr>

                                        <tr>
                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}><b>Precision</b></td>
                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}>Out of predicted diabetics, how many were correct?</td>
                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                                                <MathJaxContext>
                                                    <MathJax>{`\\( \\frac{TP}{TP + FP} \\)`}</MathJax>
                                                </MathJaxContext>
                                            </td>
                                        </tr>

                                        <tr>
                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}><b>Recall (Sensitivity)</b></td>
                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}>Out of actual diabetics, how many were detected?</td>
                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                                                <MathJaxContext>
                                                    <MathJax>{`\\( \\frac{TP}{TP + FN} \\)`}</MathJax>
                                                </MathJaxContext>
                                            </td>
                                        </tr>

                                        <tr>
                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}><b>F1-score</b></td>
                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}>Balance between precision and recall.</td>
                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                                                <MathJaxContext>
                                                    <MathJax>{`\\( 2 \\times \\frac{Precision \\times Recall}{Precision + Recall} \\)`}</MathJax>
                                                </MathJaxContext>
                                            </td>
                                        </tr>

                                        <tr>
                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}><b>ROC-AUC</b></td>
                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}>Ability to discriminate between classes at all thresholds.</td>
                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                                                <MathJaxContext>
                                                    <MathJax>{`\\( \\int_0^1 TPR(FPR)\\, d(FPR) \\)`}</MathJax>
                                                </MathJaxContext>
                                            </td>
                                        </tr>

                                        <tr>
                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}><b>Calibration</b></td>
                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}>Whether predicted probabilities match real risk.</td>
                                            <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                                                <MathJaxContext>
                                                    <MathJax>{`\\( | \\text{Predicted Probability} - \\text{Observed Frequency} | \\)`}</MathJax>
                                                </MathJaxContext>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>


                            </div>
                        }
                    />

                    <ContentWithImageDesign
                        title=" Confusion Matrix Interpretation"
                        children={
                            <div style={{ display: "flex", flexDirection: 'column', justifyContent: "space-between" }}>
                                <CodeViewer code={`from sklearn.metrics import confusion_matrix

y_pred = log_reg.predict(X_test)
cm = confusion_matrix(y_test, y_pred)
print(cm)

# Example output:
# [[85 15]   -> TN=85, FP=15
#  [12 49]]  -> FN=12, TP=49`} />
                                <p>
                                    summarizes predictions compared to actual outcomes:
                                </p>
                                <p>
                                    <ul style={{ marginLeft: '20px' }}>
                                        <li>  • <b>True Positive (TP):</b> Diabetic correctly classified as diabetic.</li>
                                        <li>  • <b>False Positive (FP):</b> Non-diabetic incorrectly classified as diabetic.</li>
                                        <li>  • <b>True Negative (TN):</b> Non-diabetic correctly classified as non-diabetic.</li>
                                        <li>  • <b>False Negative (FN):</b> Diabetic incorrectly classified as non-diabetic.</li>
                                    </ul>
                                </p>

                            </div>
                        }
                    />


                    <ContentWithImageDesign
                        title="ROC Curve & AUC"
                        imageSrc="./assets/log-ROC.png"
                        children={
                            <div>
                                <p>
                                    The <b>Receiver Operating Characteristic (ROC) curve</b> plots the
                                    <b> True Positive Rate (Recall)</b> against the <b>False Positive Rate</b> at different thresholds.
                                    <ul>

                                        <li>• X-axis → False Positive Rate (1 - Specificity)  </li>
                                        <li>• Y-axis → True Positive Rate (Sensitivity)  </li>
                                    </ul>
                                </p>
                                <p>
                                    The <b>Area Under the Curve (AUC)</b> summarizes this performance:
                                    <ul>
                                        <li>• AUC = 1 → Perfect model.  </li>
                                        <li>• AUC = 0.5 → Random guessing.  </li>
                                        <li>• AUC ≈ 0.8 → Good discrimination.  </li>
                                    </ul>
                                </p>
                                <p>
                                    For the Pima Indians Diabetes dataset, Logistic Regression achieves an AUC ≈ <b>0.81</b>,
                                    showing strong ability to distinguish diabetic from non-diabetic patients.
                                </p>
                            </div>
                        } />



                    <ContentWithImageDesign
                        title="Calibration Curves (Probability Interpretation)"
                        imageSrc="./assets/log-calibration.png"
                        children={
                            <div>
                                <p>
                                    A well-calibrated model provides probabilities that match real-world likelihoods.
                                    Example: among patients predicted with 70% risk, ~70% should truly be diabetic.
                                </p>
                                <p>
                                    In calibration curves:
                                    <ul>
                                        <li>• X-axis → Mean predicted probability.  </li>
                                        <li>• Y-axis → Actual fraction of positives.  </li>
                                        <li>• Dotted diagonal → Perfect calibration.  </li>
                                    </ul>
                                </p>
                                <p>
                                    In practice:
                                    <ul>
                                        <li>• Curve above diagonal → Model overestimates risk.  </li>
                                        <li>• Curve below diagonal → Model underestimates risk.  </li>
                                    </ul>
                                    Proper calibration is vital in healthcare for treatment planning and patient communication.
                                </p>
                            </div>
                        }
                    />


                    {/* --- ERROR ANALYSIS --- */}

                    <ContentWithImageDesign
                        title="Error Analysis with Examples"
                        imageSrc="./assets/log-diabetes-confusion-matrix.png"
                        children={
                            <div>
                                <p>
                                    Examining <b>false negatives</b> (missed diabetics) and <b>false positives</b>
                                    (non-diabetics flagged) helps refine the model.
                                </p>
                                <p>
                                    • <b>False Negatives:</b> Often occur when glucose/BMI are borderline.
                                    Patients may be missed despite moderate risk.
                                </p>
                                <p>
                                    • <b>False Positives:</b> Model may over-rely on glucose or insulin,
                                    predicting diabetes too aggressively.
                                </p>
                            </div>
                        }
                    />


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
                                    We start by importing essential Python libraries. NumPy and pandas help with data handling,
                                    matplotlib and seaborn for visualization, and scikit-learn for machine learning functions.
                                </p>
                                <CodeViewer code={`import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report`} />
                            </div>
                        }
                    />
                    <ContentComponent
                        title="Step 2: Load and Explore the Dataset"
                        list={
                            <div>
                                <p>
                                    We use a diabetes dataset (for example, from Kaggle).
                                    The first step is to load the data and check its structure, missing values, and summary statistics.
                                </p>
                                <CodeViewer code={`# Load the dataset
data = pd.read_csv("diabetes.csv")
print(data.head())
print(data.info())`} />
                            </div>
                        }
                    />
                    <ContentComponent
                        title="Step 3: Split Dataset into Training and Testing"
                        list={
                            <div>
                                <p>
                                    We split the dataset into training (80%) and testing (20%).
                                    Training data is used to fit the model, while testing data evaluates its performance.
                                </p>
                                <CodeViewer code={`X = data.drop("Outcome", axis=1)  # Features
y = data["Outcome"]               # Target

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)`} />
                            </div>
                        }
                    />
                    <ContentComponent
                        title="Step 4: Train Logistic Regression Model"
                        list={
                            <div>
                                <p>
                                    Now we fit the Logistic Regression model using the training dataset. We set max_iter=1000 to ensure convergence.
                                </p>
                                <CodeViewer code={`model = LogisticRegression(max_iter=1000)
model.fit(X_train, y_train)          # Train the model`} />
                            </div>
                        }
                    />
                    <ContentComponent
                        title="Step 5: Make Predictions & Evaluate"
                        list={
                            <div>
                                <p>
                                    Finally, we test the model on the unseen data and check accuracy, confusion matrix,
                                    and classification report.
                                </p>
                                <CodeViewer code={`y_pred = model.predict(X_test)

print("Accuracy:", accuracy_score(y_test, y_pred))
print("Confusion Matrix:\\n", confusion_matrix(y_test, y_pred))
print("Classification Report:\\n", classification_report(y_test, y_pred))`} />
                            </div>
                        }
                    />

                </div>
            )
        },
        {
            content: (
                <div style={{ display: "flex", flexDirection: "column", gap: "30px", textAlign: "justify" }}>

                    <ContentComponent
                        title="How Logistic Regression Solves Diabetes Prediction"
                        list={
                            <div>
                                <p>
                                    Logistic Regression is widely used in healthcare for predicting diseases like diabetes.
                                    It works by estimating the probability of a patient having diabetes based on medical features
                                    such as glucose level, BMI, blood pressure, age, and insulin levels.
                                    If the probability is greater than 0.5, the model predicts “diabetic,”
                                    otherwise “non-diabetic.”
                                </p>
                                <p>
                                    One advantage of Logistic Regression is its interpretability:
                                    doctors can understand which features contribute most to the prediction.
                                    For example, higher glucose levels and BMI strongly increase diabetes risk.
                                    This makes the model not just a black box, but a tool to support medical decision-making.
                                </p>
                            </div>
                        }
                    />



                    <ContentComponent
                        title="Python Implementation for Diabetes Prediction"
                        list={
                            <div>
                                <p>
                                    Below is an example using scikit-learn where we train Logistic Regression
                                    on a diabetes dataset and make predictions.
                                </p>
                                <CodeViewer code={`from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, confusion_matrix

# Features and target
X = data.drop("Outcome", axis=1)
y = data["Outcome"]

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

# Train Logistic Regression
model = LogisticRegression(max_iter=1000)
model.fit(X_train, y_train)

# Predictions
y_pred = model.predict(X_test)

print("Accuracy:", accuracy_score(y_test, y_pred))
print("Confusion Matrix:\\n", confusion_matrix(y_test, y_pred))`} />
                            </div>
                        }
                    />
                    <ContentComponent
                        title="Medical Relevance and Limitations"
                        list={
                            <div >
                                <p>
                                    <b>Medical Use:</b> Logistic Regression helps in early detection of diabetes,
                                    assisting doctors in identifying at-risk patients and planning lifestyle interventions.
                                    Since it outputs probabilities, it allows doctors to measure risk rather than just giving
                                    a binary yes/no result.
                                </p>
                                <p>
                                    <b>Limitations:</b>
                                    <ul style={{ marginLeft: '20px' }}>
                                        <li> <b>Linear Assumption:</b> Assumes a linear relationship between features and log-odds, which may oversimplify reality.</li>
                                        <li><b>Correlation Issues:</b> Performance can drop when features are highly correlated or when the data is imbalanced.</li>
                                        <li><b>Complexity vs Interpretability:</b> More complex models (like Random Forests or Neural Networks) may outperform Logistic Regression,
                                            but at the cost of interpretability.</li>
                                    </ul>
                                </p>
                            </div>
                        }
                    />
                    <ContentWithImageDesign
                        title="Confusion Matrix Example"
                        imageSrc="./assets/log-diabetes-confusion-matrix.png"
                        children={
                            <div>
                                <p>
                                    The diagonal elements (81 and 27) represent the correct classifications. The model correctly identified 81 non-diabetic cases and 27 diabetic cases. The off-diagonal elements (19 and 27) represent misclassifications. The model mistakenly classified 19 non-diabetic cases as diabetic and 27 diabetic cases as non-diabetic.
                                </p>

                            </div>

                        }
                    />
                </div>
            )
        },

        {
            content: (
                <div style={{ display: "flex", flexDirection: "column", gap: "40px", textAlign: "justify" }}>

                    {/* --- REGULARIZATION --- */}

                    <ContentWithImageDesign
                        title="Regularization (L1, L2) & Overfitting Control"
                        imageSrc="./assets/regulariztion.png"
                        children={
                            <div>
                                <p>
                                    Logistic Regression can overfit — especially with many features or noisy data.
                                    <b>Regularization</b> adds a penalty to prevent overly complex models:
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><b>L1 (Lasso):</b> Shrinks some coefficients to zero → acts as feature selection.</li>
                                    <li><b>L2 (Ridge):</b> Smoothly shrinks coefficients toward zero → reduces variance without dropping features.</li>
                                </ul>
                                <CodeViewer code={`from sklearn.linear_model import LogisticRegression

log_reg_l1 = LogisticRegression(penalty="l1", solver="liblinear", max_iter=1000)
log_reg_l2 = LogisticRegression(penalty="l2", solver="lbfgs", max_iter=1000)`} />
                            </div>
                        }
                    />


                    {/* --- MULTICOLLINEARITY --- */}

                    <ContentWithImageDesign
                        imageSrc="./assets/Multicollinearity.jpg"
                        title="Multicollinearity Issues in Diabetes Data"
                        children={
                            <div>
                                <p>
                                    Highly correlated features (e.g., BMI & SkinThickness) destabilize coefficients.
                                    This is called <b>multicollinearity</b> and leads to misleading interpretations.
                                </p>
                                <p>
                                    Example from the Pima Indians dataset:
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li>• BMI (VIF = 11.35), SkinThickness (9.81), Insulin (7.83).</li>
                                    </ul>
                                    <b>→ Severe multicollinearity inflates coefficients and confuses risk attribution.</b>
                                </p>
                                <p>
                                    <b>Solutions:</b>
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li>• Remove redundant features.</li>
                                        <li>• Apply dimensionality reduction (PCA).</li>
                                        <li>• Use L1 regularization for feature selection.</li>
                                    </ul>
                                </p>
                                <CodeViewer
                                    code={`from statsmodels.stats.outliers_influence import variance_inflation_factor  # Import the VIF function to measure multicollinearity between features
import pandas as pd  # Import pandas for data manipulation and DataFrame handling

# Create an empty DataFrame to store VIF results
vif = pd.DataFrame()

# Store the feature (column) names from X (the feature matrix) in the 'Feature' column
vif["Feature"] = X.columns

# For each feature (column) in X, compute its Variance Inflation Factor (VIF)
# X.values: converts the DataFrame X to a NumPy array
# i: index of the feature/column
# X.shape[1]: number of columns (features) in X
vif["VIF"] = [variance_inflation_factor(X.values, i) for i in range(X.shape[1])]

# Print the resulting table showing each feature and its corresponding VIF value
print(vif)`}
                                />

                            </div>
                        }
                    />


                    {/* --- FEATURE SCALING --- */}
                    <ContentWithImageDesign
                        imageSrc="./assets/Feature Scaling & Normalization.png"
                        title="Feature Scaling & Normalization"
                        children={
                            <div>
                                <p>
                                    <b>Feature Scaling</b> refers to adjusting numerical feature values so they share a similar scale.
                                    This prevents features with large ranges (like Glucose) from dominating features with smaller
                                    ranges (like Pregnancies). Scaling improves model optimization and convergence.
                                </p>

                                <p>
                                    <b>Normalization</b> transforms values into a fixed range, typically 0–1.
                                    <b>Standardization</b> transforms values to have mean 0 and standard deviation 1.
                                    Both techniques ensure that all features contribute proportionally during training.
                                </p>

                                <p>
                                    While Logistic Regression does not require scaling for correctness, scaling significantly
                                    improves optimization stability and is essential when applying regularization (L1/L2).
                                </p>

                                <CodeViewer
                                    code={`from sklearn.preprocessing import StandardScaler

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)`}
                                />
                            </div>
                        }
                    />



                    {/* --- MULTICLASS --- */}

                    <ContentWithImageDesign
                        imageSrc="./assets/One-vs-All.png"
                        title="Multiclass Logistic Regression"
                        children={
                                <MathJaxContext>
                            <div>
                                <p>
                                    Logistic Regression extends beyond binary tasks. When dealing with three or more classes,
                                    we can generalize the model using two main approaches:
                                </p>

                                <ul style={{ marginLeft: "20px" }}>
                                    <li>
                                        <b>One-vs-All (OvA):</b> Train one classifier per class vs. all others.
                                    </li>

                                    <li>
                                        <b>Softmax (Multinomial Regression):</b>
                                        Softmax regression is used when we want a single model that predicts the probability of every class simultaneously.
                                        Instead of outputting one probability (as in binary logistic regression), Softmax outputs a probability distribution across all classes that sums to 1.
                                    </li>
                                </ul>

                                <p>
                                    <b>How Softmax Works:</b>
                                    For an input feature vector <MathJax inline>{"\\(x\\)"}</MathJax>, the model computes a score
                                    for each class using a weight vector and bias term. These scores are then passed through the
                                    <b>Softmax function</b> to convert them into normalized probabilities.
                                </p>

                                    <MathJax>
                                        {`\\( P(y = k | x) = \\frac{e^{w_k^T x + b_k}}{\\sum_{j=1}^{K} e^{w_j^T x + b_j}} \\)`}
                                    </MathJax>

                                <p>
                                    This ensures:
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li>Each class gets a probability between 0 and 1</li>
                                        <li>All probabilities across classes sum to 1</li>
                                        <li>The highest probability determines the final predicted class</li>
                                    </ul>
                                </p>

                                <p>
                                    <b>Why Softmax is used:</b>
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li>Provides a smooth probability distribution over all classes</li>
                                        <li>Trains a single unified model instead of multiple binary ones</li>
                                        <li>Works best when classes are mutually exclusive (only one correct class per sample)</li>
                                        <li>Used extensively in neural networks and deep learning for classification</li>
                                    </ul>
                                </p>

                                <CodeViewer
                                    code={`log_reg_ova = LogisticRegression(multi_class="ovr", max_iter=1000)
                                        log_reg_softmax = LogisticRegression(multi_class="multinomial", solver="lbfgs", max_iter=1000)`}
                                        />
                            </div>
                                        </MathJaxContext>
                        }
                    />


                    {/* --- INTERPRETABILITY --- */}
                    <ContentComponent
                        title="Interpretability of Coefficients"
                        list={
                            <div>
                                <p>
                                    Logistic Regression is prized for <b>explainability</b>.
                                    Each coefficient shows how a unit increase in a feature changes the log-odds of diabetes.
                                </p>
                                <p>
                                    Converting to <b>odds ratios (exp(coef))</b>:
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li>• Odds ratio {">"} 1 → increases risk.</li>
                                        <li>• Odds ratio {"<"} 1 → decreases risk.</li>
                                    </ul>
                                </p>
                                <CodeViewer code={`import numpy as np

odds_ratios = np.exp(log_reg.coef_[0])
print(pd.Series(odds_ratios, index=X.columns))`} />
                            </div>
                        }
                    />


                    {/* --- CRITICAL THINKING --- */}


                    <ContentComponent
                        title="Critical Thinking: Strengths & Weaknesses"
                        list={
                            <div>
                                <p><b>When Logistic Regression works best:</b> linearly separable data, small-to-medium datasets, interpretability required.</p>
                                <p><b>When it fails:</b> complex non-linear patterns, strong feature interactions, limited by linear decision boundary.</p>
                                <p><b>Comparison with Deep Learning:</b>
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li>• Deep learning → excels with large, complex data (e.g., images, text).</li>
                                        <li>• Logistic Regression → simpler, faster, more interpretable for structured/tabular data.</li>
                                    </ul>
                                </p>
                                <p><b>Assumptions:</b>
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li>• Log-odds linearity.</li>
                                        <li>• Independent observations.</li>
                                        <li>• No perfect multicollinearity.</li>
                                        <li>• Large enough dataset for stable estimates.</li>
                                    </ul>
                                </p>
                            </div>
                        }
                    />
                    <ContentComponent
                        title="Creative Extensions of Logistic Regression"
                        list={
                            <div>
                                <p>
                                    Logistic Regression can be extended creatively:
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><b> • Polynomial Features:</b> Capture non-linear effects (e.g., Glucose × BMI).</li>
                                    <li><b> • Feature Engineering:</b> Ratios, bins, log transforms for clinical meaning.</li>
                                    <li><b> • Deploy as Web App:</b> Streamlit/Flask for medical decision support tools.</li>
                                    <li><b> • Stacking:</b> Use Logistic Regression as a meta-learner in ensembles.</li>
                                </ul>
                                <CodeViewer code={`from sklearn.ensemble import StackingClassifier, RandomForestClassifier, GradientBoostingClassifier

base = [
    ("rf", RandomForestClassifier(n_estimators=300, random_state=42)),
    ("gb", GradientBoostingClassifier(random_state=42)),
]
meta = LogisticRegression(max_iter=2000, penalty="l2")

stack = StackingClassifier(estimators=base, final_estimator=meta, cv=5)
stack.fit(X_train, y_train)
print("AUC (stack):", roc_auc_score(y_valid, stack.predict_proba(X_valid)[:,1]))`} />
                            </div>
                        }
                    />


                </div>
            )
        },
        {
            content: (
                <LogisticVisulizer />
            )
        }
    ],
    questions: [
        {
            id: 'q1',
            question: 'What type of problems is logistic regression mainly used for?',
            options: ['Regression problems', 'Binary classification problems', 'Unsupervised learning tasks', 'Clustering tasks'],
            correctAnswer: 1,
            explanation: 'Logistic regression is mainly used for binary classification problems.'
        },
        {
            id: 'q2',
            question: 'What does logistic regression output?',
            options: ['Exact categories', 'Probabilities between 0 and 1', 'Continuous values', 'Decision trees'],
            correctAnswer: 1,
            explanation: 'Logistic regression outputs probabilities that are then mapped to categories.'
        },
        {
            id: 'q3',
            question: 'Which mathematical function is used in logistic regression?',
            options: ['Linear function', 'Sigmoid function', 'Exponential function', 'Square root function'],
            correctAnswer: 1,
            explanation: 'The sigmoid function is used to map outputs into probabilities between 0 and 1.'
        },
        {
            id: 'q4',
            question: 'In diabetes prediction, logistic regression predicts:',
            options: ['The exact blood sugar level', 'Whether someone is diabetic or not', 'The patient’s weight', 'Future glucose readings'],
            correctAnswer: 1,
            explanation: 'It predicts the probability of being diabetic or not (binary outcome).'
        },
        {
            id: 'q5',
            question: 'What happens if the predicted probability is greater than 0.5?',
            options: ['The patient is predicted non-diabetic', 'The patient is predicted diabetic', 'The result is inconclusive', 'The model retrains'],
            correctAnswer: 1,
            explanation: 'A probability greater than 0.5 is classified as diabetic.'
        },
        {
            id: 'q6',
            question: 'What is the role of the decision boundary?',
            options: ['It removes outliers', 'It separates the two classes', 'It calculates BMI', 'It encodes patient features'],
            correctAnswer: 1,
            explanation: 'The decision boundary is the threshold that separates diabetic and non-diabetic predictions.'
        },
        {
            id: 'q7',
            question: 'Which of the following is NOT an application of logistic regression?',
            options: ['Fraud detection', 'Spam classification', 'Diabetes prediction', 'Sorting unlabeled data into clusters'],
            correctAnswer: 3,
            explanation: 'Sorting unlabeled data into clusters is an unsupervised task, not logistic regression.'
        },
        {
            id: 'q8',
            question: 'Why is logistic regression popular in healthcare?',
            options: ['It requires no data', 'It predicts continuous sugar levels', 'It is interpretable and efficient', 'It is only used for images'],
            correctAnswer: 2,
            explanation: 'Logistic regression is simple, interpretable, and effective for binary medical diagnoses.'
        },
        {
            id: 'q9',
            question: 'During training, what does logistic regression optimize?',
            options: ['The distance between data points', 'The error between predictions and actual labels', 'The clustering of features', 'The random forest splits'],
            correctAnswer: 1,
            explanation: 'It minimizes the error between predicted probabilities and actual outcomes.'
        },
        {
            id: 'q10',
            question: 'True or False: Logistic regression can only be used for predicting continuous outcomes.',
            options: ['True', 'False'],
            correctAnswer: 1,
            explanation: 'False, it is used for classification, not continuous outcomes.'
        },
        {
            id: 'q11',
            question: 'True or False: Logistic regression uses the sigmoid function to generate probabilities.',
            options: ['True', 'False'],
            correctAnswer: 0,
            explanation: 'True, the sigmoid function maps values to probabilities between 0 and 1.'
        },
        {
            id: 'q12',
            question: 'Which field often uses logistic regression for churn prediction?',
            options: ['Astronomy', 'Marketing', 'Agriculture', 'Geology'],
            correctAnswer: 1,
            explanation: 'Marketing uses logistic regression to predict customer churn.'
        },
        {
            id: 'q13',
            question: 'Which algorithm is simpler: logistic regression or neural networks?',
            options: ['Logistic regression', 'Neural networks', 'Both are the same', 'It depends on data'],
            correctAnswer: 0,
            explanation: 'Logistic regression is simpler and more interpretable than neural networks.'
        },
        {
            id: 'q14',
            question: 'In logistic regression, what threshold is commonly used to classify outcomes?',
            options: ['0.3', '0.5', '0.7', '1.0'],
            correctAnswer: 1,
            explanation: 'By default, 0.5 is used as the classification threshold.'
        },
        {
            id: 'q15',
            question: 'True or False: Logistic regression is a type of supervised learning.',
            options: ['True', 'False'],
            correctAnswer: 0,
            explanation: 'True, it requires labeled data for training.'
        },
        {
            id: 'q16',
            question: 'Which is NOT a step in logistic regression?',
            options: ['Training with labeled data', 'Using sigmoid function', 'Creating a decision boundary', 'Clustering unlabeled data'],
            correctAnswer: 3,
            explanation: 'Clustering unlabeled data is unsupervised learning, not logistic regression.'
        },
        {
            id: 'q17',
            question: 'Which is an advantage of logistic regression?',
            options: ['Difficult to interpret', 'Computationally efficient', 'Works only for images', 'Requires huge datasets'],
            correctAnswer: 1,
            explanation: 'It is efficient and easy to interpret.'
        },
        {
            id: 'q18',
            question: 'True or False: Logistic regression can classify multiple categories without modification.',
            options: ['True', 'False'],
            correctAnswer: 1,
            explanation: 'False, logistic regression by default is binary, though extensions like multinomial logistic regression exist.'
        },
        {
            id: 'q19',
            question: 'Which function best describes the shape of the logistic curve?',
            options: ['Linear', 'S-shaped (sigmoid)', 'Circular', 'Exponential growth'],
            correctAnswer: 1,
            explanation: 'The sigmoid curve is S-shaped.'
        },
        {
            id: 'q20',
            question: 'Why is logistic regression considered interpretable?',
            options: ['It requires no math', 'Coefficients show how features affect outcomes', 'It creates random trees', 'It skips feature importance'],
            correctAnswer: 1,
            explanation: 'The coefficients of logistic regression show how features influence the predicted probability.'
        }
    ]
}