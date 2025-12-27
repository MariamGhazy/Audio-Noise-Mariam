import { TopicContent, Topic, QuizQuestion } from "../components/Content"
import ContentComponent from "../components/ContentComponent"
import ContentWithImageDesign from "../components/ContentWithImageDesign"
import CodeViewer from "../components/CodeViewer"
import React from "react"
import { MathJax, MathJaxContext } from "better-react-mathjax";
import { NetworkIcon } from "lucide-react"
import DecisionTree3D from "../components/visualization/DecisionTree3D";
import DecisionTreeVisualizer from "../components/visualization/DecisionTreeVisualizer"
const mjxConfig = {
    tex: {
        // Let MathJax treat \( \) and $ $ as inline math
        inlineMath: [['\\(', '\\)'], ['$', '$']],
        displayMath: [['\\[', '\\]'], ['$$', '$$']],
    },
    // You can add macros here if you need them:
    // macros: { RR: '{\\mathbb{R}}' }
};
export const DecisionTree: Topic = {
    id: 'decision-tree',
    title: 'Decision Trees in Machine Learning',
    description: 'Understanding decision trees, their structure, and applications in diabetes prediction',
    duration: '45 min',
    icon: NetworkIcon,
    content: [
        {
            content: (
                <ContentWithImageDesign title="What is a Decision Tree?" imageSrc="./assets/DT.png">
                    <div style={{ flex: 1 }}>
                        <div>
                            <p>
                                A <strong>Decision Tree</strong> is a supervised machine learning
                                algorithm used for both <strong>classification</strong> and{" "}
                                <strong>regression</strong>. It mimics human decision-making by asking
                                a sequence of yes/no questions, splitting data into branches until a
                                final prediction is reached at a leaf node.
                            </p>
                            <ul>
                                <li>
                                    <strong>Classification</strong>: leaf nodes represent class labels  "categorical data"
                                    (e.g., Diabetic vs Non-Diabetic).
                                </li>
                                <li>
                                    <strong>Regression</strong>: leaf nodes represent continuous values
                                    (e.g., predicting a house price).
                                </li>
                            </ul>
                            <p>
                                Decision Trees are <strong>intuitive, interpretable</strong>, and can
                                capture <strong>non-linear relationships</strong> without heavy
                                preprocessing. Think of it like a <em>flowchart</em> where each
                                decision narrows down the possibilities.
                            </p>
                        </div>
                    </div>
                </ContentWithImageDesign>
            )
        },
        {
            content: (

                <ContentWithImageDesign title="Why Decision Trees?" imageSrc="./assets/DT_vs_Log.png"
                    children={
                        <div>
                            <p>
                                Why not just use <strong>Linear or Logistic Regression</strong> for
                                every task? The answer lies in the patterns we want to model.
                            </p>
                            <ul>
                                <li>
                                    <strong>Linear models</strong> assume straight-line boundaries — a
                                    poor fit for complex, non-linear data.
                                </li>
                                <li>
                                    <strong>Decision Trees</strong> shine when the dataset is irregular,
                                    mixed-type (numerical + categorical), or requires step-by-step
                                    reasoning.
                                </li>
                                <li>
                                    They handle <strong>missing values</strong> and unscaled features
                                    better than most algorithms.
                                </li>
                            </ul>
                            <p>
                                In short: Decision Trees balance <strong>flexibility</strong> and{" "}
                                <strong>interpretability</strong>, making them especially useful in{" "}
                                <em>medicine</em> and <em>finance</em>.
                            </p>
                        </div>
                    }

                />
            )
        },
        {
            content: (
                <ContentWithImageDesign title=" Key Use Cases of Decision Trees" imageSrc="./assets/DT_app.png">
                    <div style={{ flex: 1 }}>
                        <div>
                            <p>Decision Trees are widely applied across industries:</p>
                            <ul style={{ marginLeft: "20px" }}>
                                <li>
                                    <strong>Medical Diagnosis</strong>: predicting disease presence
                                    (e.g., diabetes, cancer risk).
                                </li>
                                <li>
                                    <strong>Finance</strong>: credit scoring and loan default risk.
                                </li>
                                <li>
                                    <strong>Business</strong>: customer segmentation and churn
                                    prediction.
                                </li>
                                <li>
                                    <strong>Classification Tasks</strong>: spam detection, fraud
                                    detection, sentiment analysis.
                                </li>
                            </ul>
                            <p>
                                These examples highlight how Decision Trees combine{" "}
                                <strong>practical interpretability</strong> with{" "}
                                <strong>decision-making power</strong>.
                            </p>
                        </div>
                    </div>
                </ContentWithImageDesign>
            )
        },
        {
            content: (
                <MathJaxContext>
                    <div
                        style={{
                            height: "20px",
                            width: "100%",
                            display: "flex",
                            flexDirection: "row",
                            gap: "10px",
                            justifyContent: "center",
                        }}
                    >
                        <h2
                            className="font-bold font-sans text-xl"
                            style={{ alignSelf: "center" }}
                        >
                            Mathematical Representation of Decision Trees
                        </h2>
                    </div>

                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            flex: 1,
                        }}
                    >
                        <ContentWithImageDesign
                            title="Entropy – Measuring Node Impurity"
                            children={
                                <div style={{ display: "flex", flexDirection: "column" }}>
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}
                                    >
                                        <MathJax>
                                            {"\\( H(S) = - \\sum_{i=1}^{M} p_i \\log_2(p_i) \\)"}
                                        </MathJax>
                                    </div>
                                    <p>
                                        Entropy measures how “mixed” the classes are in a node. It is a
                                        key criterion used to decide which feature and threshold to
                                        split on when growing the tree.
                                    </p>
                                    <ul>
                                        <li>
                                            <b>S</b>: The dataset (or subset) at a given node.
                                        </li>
                                        <li>
                                            <b>M</b>: Number of classes in the dataset (e.g., diabetic vs
                                            non-diabetic → M = 2).
                                        </li>
                                        <li>
                                            <MathJax>
                                                {"\\( p_i \\)"}: Proportion of samples belonging to class{" "}
                                                <MathJax inline>{"\\(i\\)"}</MathJax> in dataset S.
                                            </MathJax>
                                        </li>
                                        <li>
                                            <b>H(S)</b>: Entropy (impurity) of node S. It is:
                                            <ul style={{ marginLeft: "20px" }}>
                                                <li>0 when the node is pure (all samples same class).</li>
                                                <li>
                                                    Higher when classes are more evenly mixed (maximum when
                                                    all classes are equally likely).
                                                </li>
                                            </ul>
                                        </li>
                                    </ul>
                                    <p>
                                        During tree construction, the algorithm prefers splits that{" "}
                                        <b>reduce entropy the most</b>, because they create purer
                                        child nodes and reveal more informative features.
                                    </p>
                                </div>
                            }
                        />

                        <ContentWithImageDesign
                            title="Information Gain – Choosing the Best Split"
                            children={
                                <div style={{ display: "flex", flexDirection: "column" }}>
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}
                                    >
                                        <MathJax>
                                            {
                                                "\\( IG(S, A) = H(S) - \\sum_{v \\in Values(A)} \\frac{|S_v|}{|S|} H(S_v) \\)"
                                            }
                                        </MathJax>
                                    </div>
                                    <p>
                                        Information Gain measures how much a split on feature A reduces
                                        impurity. The tree selects the feature/split with the{" "}
                                        <b>highest Information Gain</b>, so it is directly tied to{" "}
                                        <b>feature importance</b>.
                                    </p>
                                    <ul>
                                        <li>
                                            <b>A</b>: Candidate feature to split on (e.g., Glucose).
                                        </li>
                                        <li>
                                            <b>Values(A)</b>: All possible values (or intervals) of
                                            feature A used to create child nodes.
                                        </li>
                                        <li>
                                            <b>S</b>: Original dataset at the current node.
                                        </li>
                                        <li>
                                            <b>S<sub>v</sub></b>: Subset of S where feature A takes value{" "}
                                            <b>v</b> (or falls into a specific interval).
                                        </li>
                                        <li>
                                            <MathJax inline>{"\\( \\frac{|S_v|}{|S|} \\)"}</MathJax>: The
                                            weight of subset S<sub>v</sub> (fraction of samples going into
                                            that child node).
                                        </li>
                                        <li>
                                            <b>H(S<sub>v</sub>)</b>: Entropy (impurity) of subset
                                            S<sub>v</sub>.
                                        </li>
                                        <li>
                                            <b>IG(S, A)</b>: The reduction in impurity obtained by
                                            splitting node S using feature A.
                                        </li>
                                    </ul>
                                    <p>
                                        In practice, features that consistently produce large{" "}
                                        <MathJax inline>{"\\( IG(S, A) \\)"}</MathJax> across the tree
                                        are considered more important, because they create the most
                                        informative splits.
                                    </p>
                                </div>
                            }
                        />

                        <ContentWithImageDesign
                            title="Gini Impurity – Alternative Split Criterion"
                            children={
                                <div>
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}
                                    >
                                        <MathJax>{"\\( Gini(S) = 1 - \\sum_{i=1}^{M} p_i^2 \\)"}</MathJax>
                                    </div>
                                    <p>
                                        Gini impurity is another measure of node impurity, commonly used
                                        in CART decision trees. It plays a similar role to entropy:
                                        splits are chosen to <b>minimize Gini</b> in the child nodes.
                                    </p>
                                    <ul>
                                        <li>
                                            <b>M</b>: Number of classes.
                                        </li>
                                        <li>
                                            <MathJax inline>{"\\( p_i \\)"}</MathJax>: Proportion of
                                            samples belonging to class i in S.
                                        </li>
                                        <li>
                                            <b>Gini(S)</b>: Gini impurity of node S.
                                            <ul style={{ marginLeft: "20px" }}>
                                                <li>0 when the node is pure.</li>
                                                <li>
                                                    Increases as the classes become more mixed, similar to
                                                    entropy.
                                                </li>
                                            </ul>
                                        </li>
                                    </ul>
                                    <p>
                                        At each split, the algorithm evaluates candidate features and
                                        thresholds using either <b>Entropy / Information Gain</b> or{" "}
                                        <b>Gini impurity</b>. This recursive process continues until
                                        stopping rules are met (maximum depth, minimum samples, or pure
                                        nodes), building a tree that reflects the relative importance of
                                        each feature.
                                    </p>
                                </div>
                            }
                        />
                    </div>
                </MathJaxContext>
            )
        }
        ,
        {
            content: (
                <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>

                    {/* --- CONFUSION MATRIX --- */}

                    <ContentWithImageDesign
                        title="Confusion Matrix (TP, FP, TN, FN)"
                        imageSrc="./assets/Confusion_Matrix.png"
                        children={
                            <div>
                                <p>
                                    The <b>confusion matrix</b> summarizes Decision Tree predictions compared to actual diabetes outcomes:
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
                    <ContentComponent
                        title="Evaluation Metrics"
                        list={
                            <div>
                                <CodeViewer
                                    code={`from sklearn.metrics import confusion_matrix
            
y_pred = tree.predict(X_test)
cm = confusion_matrix(y_test, y_pred)
print(cm)
            
# Example output:
# [[78 22]   -> TN=78, FP=22
#  [15 39]]  -> FN=15, TP=39`}
                                />
                                <p>
                                    Beyond accuracy, Decision Tree evaluation for diabetes must consider <b>precision</b>, <b>recall</b>, <b>F1-score</b>, and <b>ROC-AUC</b>.
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><b>Accuracy</b> → Proportion of correct predictions.</li>
                                    <li><b>Precision</b> → Of predicted diabetics, how many are correct?</li>
                                    <li><b>Recall (Sensitivity)</b> → Of actual diabetics, how many were detected?</li>
                                    <li><b>F1-score</b> → Balance between precision & recall.</li>
                                </ul>
                            </div>
                        }
                    />




                    {/* --- ROC & AUC --- */}

                    <ContentWithImageDesign
                        title="ROC Curve & AUC"
                        imageSrc="./assets/DT_ROC.png"
                        children={
                            <div>
                                <p>
                                    Decision Trees can output class probabilities from leaf frequencies.
                                    The <b>ROC curve</b> plots <b>True Positive Rate</b> vs. <b>False Positive Rate</b>.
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
                                    <li>0.76 → Decision Tree (Pima dataset)</li>
                                </ul>

                            </div>
                        }
                    />


                    {/* --- CALIBRATION CURVE --- */}
                    <ContentWithImageDesign title="Calibration of Probabilities" imageSrc="./assets/DT_Calib.png">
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
                                Decision Trees often <b>miscalibrate</b>, underestimating at low risk and overestimating at mid-risk.
                                Fixes include <b>Platt scaling</b> or <b>Isotonic regression</b>.
                            </p>
                        </div>
                    </ContentWithImageDesign>

                    {/* --- OVERFITTING & PRUNING --- */}
                    <ContentWithImageDesign title="Overfitting & Pruning" imageSrc="./assets/DT_pruning.png">
                        <div>
                            <p>
                                Decision Trees tend to <b>overfit</b> by growing very deep, memorizing noise.
                                <br />
                                Solutions include:
                            </p>
                            <ul>
                                <li><b>Pre-pruning:</b> Early stopping via <code>max_depth</code>, <code>min_samples_split</code>.</li>
                                <li><b>Post-pruning:</b> Cut branches after full growth using <code>ccp_alpha</code>.</li>
                            </ul>
                        </div>
                    </ContentWithImageDesign>

                    {/* --- ERROR ANALYSIS --- */}

                    <ContentWithImageDesign
                        title="Error Patterns & Bias-Variance"
                        imageSrc="./assets/DT_pruning.jpg"
                        children={
                            <div>
                                <p>
                                    Typical Decision Tree error sources:
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><b>Bias:</b> Shallow trees underfit patterns.</li>
                                    <li><b>Variance:</b> Deep trees overfit noise.</li>
                                    <li><b>Imbalance:</b> Skewed toward majority class.</li>
                                    <li><b>Feature dominance:</b> A strong variable may overshadow others.</li>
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
                    <ContentComponent
                        title="Step 1: Import Required Libraries"
                        list={
                            <div>
                                <p>
                                    We begin by importing the necessary Python libraries. Pandas and NumPy help with data handling,
                                    matplotlib and seaborn allow visualization, and scikit-learn provides the Decision Tree classifier
                                    and evaluation metrics.
                                </p>
                                <CodeViewer code={`import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report`} />
                            </div>
                        }
                    />

                    <ContentComponent
                        title="Step 2: Load and Explore the Dataset"
                        list={
                            <div>
                                <p>
                                    We use the popular Pima Indians Diabetes dataset. The first step is to load the dataset
                                    and check its structure to understand the features and the target variable.
                                </p>
                                <CodeViewer code={`# Load dataset
url = "https://raw.githubusercontent.com/jbrownlee/Datasets/master/pima-indians-diabetes.data.csv"
columns = ['Pregnancies', 'Glucose', 'BloodPressure', 'SkinThickness',
           'Insulin', 'BMI', 'DiabetesPedigreeFunction', 'Age', 'Outcome']
data = pd.read_csv(url, names=columns)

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
                                    We split the dataset into training (80%) and testing (20%). The training data is used to
                                    fit the Decision Tree model, while the testing data evaluates how well the model generalizes.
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
                        title="Step 4: Train Decision Tree Model"
                        list={
                            <div>
                                <p>
                                    We train a Decision Tree classifier. By default, it grows fully until leaves are pure,
                                    but you can limit depth or samples per split to avoid overfitting. Here, we keep it simple.
                                </p>
                                <CodeViewer code={`model = DecisionTreeClassifier(random_state=42)
model.fit(X_train, y_train)  # Train the Decision Tree`} />
                            </div>
                        }
                    />

                    <ContentComponent
                        title="Step 5: Make Predictions & Evaluate"
                        list={
                            <div>
                                <p>
                                    Finally, we use the trained model to predict outcomes on the test data and evaluate it
                                    using accuracy, confusion matrix, and classification report.
                                </p>
                                <CodeViewer code={`print("Accuracy:", accuracy_score(y_test, y_pred))
print("Confusion Matrix:", confusion_matrix(y_test, y_pred))
print("Classification Report:", classification_report(y_test, y_pred))

# --- ROC & AUC ---
# If it's a binary classification, use predict_proba or decision_function
y_pred_proba = model.predict_proba(X_test)[:, 1]  # probability of positive class

# ROC curve values
fpr, tpr, thresholds = roc_curve(y_test, y_pred_proba)
roc_auc = auc(fpr, tpr)

print("ROC AUC Score:", roc_auc)

# Plot ROC curve
plt.figure(figsize=(6, 6))
plt.plot(fpr, tpr, color="blue", lw=2, label=f"ROC curve (AUC = {roc_auc:.2f})")
plt.plot([0, 1], [0, 1], color="red", linestyle="--")  # diagonal line
plt.xlabel("False Positive Rate")
plt.ylabel("True Positive Rate")
plt.title("Receiver Operating Characteristic (ROC) Curve")
plt.legend(loc="lower right")
plt.show()`} />
                            </div>
                        }
                    />
                </div>
            )
        },

        {
            content: (
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "30px",
                        textAlign: "justify"
                    }}
                >
                    {/* --- PROBLEM FORMULATION --- */}
                    <ContentComponent
                        title="How a Decision Tree Solves Diabetes Prediction"
                        list={
                            <div>
                                <p>
                                    Diabetes is a common but serious condition where the body can’t
                                    properly regulate blood sugar. Our goal? To build a simple,
                                    understandable model that looks at a patient’s health data — like
                                    glucose level, BMI, age, and family history — and predicts whether
                                    they likely have diabetes (<b>1</b>) or not (<b>0</b>).
                                </p>
                                <p>
                                    This is a <b>binary classification</b> problem:
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li>
                                            <b>Input features:</b> Glucose, BMI, Age, Blood Pressure,
                                            Insulin, Family History, Number of Pregnancies, Skinfold
                                            Thickness.
                                        </li>
                                        <li>
                                            <b>Output:</b> 1 = Diabetic, 0 = Non-Diabetic.
                                        </li>
                                    </ul>
                                </p>
                                <p>
                                    Unlike models that rely on formulas, Decision Trees mimic how
                                    doctors think — by asking a sequence of yes/no questions. For
                                    example:
                                </p>
                                <p style={{ fontStyle: "italic" }}>
                                    “Is Glucose &gt; 140? → Yes → Is BMI &gt; 30? → Yes → Then this
                                    patient is high risk.”
                                </p>
                            </div>
                        }
                    />

                    {/* --- PYTHON IMPLEMENTATION --- */}
                    <ContentComponent
                        title="Python Implementation with Scikit-Learn"
                        list={
                            <div>
                                <p>
                                    Below we train a <b>Decision Tree Classifier</b> using the Pima
                                    Indians Diabetes Dataset. We clean missing values, split the data,
                                    and visualize the tree.
                                </p>
                                <CodeViewer
                                    code={`import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier, plot_tree
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
import matplotlib.pyplot as plt

# Load dataset
url = "https://raw.githubusercontent.com/jbrownlee/Datasets/master/pima-indians-diabetes.data.csv"
columns = ['Pregnancies','Glucose','BloodPressure','SkinThickness',
           'Insulin','BMI','DiabetesPedigreeFunction','Age','Outcome']
data = pd.read_csv(url, names=columns)

# Handle missing values (replace 0 with NaN in some columns)
zero_cols = ['Glucose','BloodPressure','SkinThickness','Insulin','BMI']
data[zero_cols] = data[zero_cols].replace(0, np.nan)
data[zero_cols] = SimpleImputer(strategy="median").fit_transform(data[zero_cols])

# Features and target
X = data.drop("Outcome", axis=1)
y = data["Outcome"]

# Optional scaling (trees don’t require it, but helps plotting)
X_scaled = StandardScaler().fit_transform(X)

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X_scaled, y, test_size=0.2, random_state=42, stratify=y)

# Train model
dt_model = DecisionTreeClassifier(max_depth=5, min_samples_split=10,
                                  min_samples_leaf=5, random_state=42)
dt_model.fit(X_train, y_train)

# Plot tree
plt.figure(figsize=(14,8))
plot_tree(dt_model, feature_names=X.columns, class_names=['Non-Diabetic','Diabetic'],
          filled=True, rounded=True, fontsize=10)
plt.show()`}
                                />
                            </div>
                        }
                    />

                    {/* --- WHY TREES WORK FOR DIABETES --- */}
                    <ContentComponent
                        title="Why Decision Trees Work Well for Diabetes Prediction"
                        list={
                            <div>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li>
                                        <b>Intuitive, human-like reasoning:</b> Trees use simple rules
                                        like “Glucose &gt; 137 AND BMI &gt; 31 → Diabetic,” mirroring
                                        how doctors think.
                                    </li>
                                    <li>
                                        <b>Handles missing and mixed data:</b> Trees don’t need normal
                                        distributions or heavy preprocessing.
                                    </li>
                                    <li>
                                        <b>Strong with small datasets:</b> The Pima dataset has only 768
                                        records, but trees learn useful patterns quickly.
                                    </li>
                                    <li>
                                        <b>Easy to explain & deploy:</b> Rules can be read aloud by a
                                        nurse without needing ML expertise.
                                    </li>
                                    <li>
                                        <b>Feature importance built-in:</b> Glucose usually emerges as
                                        the top predictor, followed by BMI and Age.
                                    </li>
                                </ul>
                            </div>
                        }
                    />

                    {/* --- RESULTS & LIMITATIONS --- */}
                    <ContentComponent
                        title="Performance on Diabetes Dataset"
                        list={
                            <div>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li>
                                        {/* --- ROC & AUC --- */}
                                        <ContentWithImageDesign title="ROC Curve & AUC" imageSrc="./assets/DT_ROC.png">
                                            <div>
                                                <p>
                                                    <b>Orange line</b> is the Decision Tree’s ROC curve. Its AUC = 0.762, which means the model can distinguish between classes fairly well. This is considered good, but not perfect.
                                                </p>
                                                <p>
                                                    <b>Blue dashed line</b>  represents the baseline for random guessing, where the model has no predictive power. A useful model should always perform above this line.

                                                </p>
                                                <p>
                                                    Since the <b>Decision Tree</b>’s ROC curve stays above the baseline, it shows the model achieves a higher true positive rate for the same false positive rate, confirming that it performs better than random guessing.

                                                </p>
                                            </div>
                                        </ContentWithImageDesign>


                                    </li>
                                    <li>
                                        {/* --- CALIBRATION CURVE --- */}
                                        <ContentWithImageDesign title="Calibration of Probabilities" imageSrc="./assets/DT_Calib.png">
                                            <div>
                                                <p>
                                                    <b>The calibration curve (reliability diagram)</b> shows that the Decision Tree model’s predicted probabilities do not align well with actual outcomes. While a perfectly calibrated model would follow the diagonal line where predicted and observed probabilities match, <b>the Decision Tree</b> deviates notably: it underestimates risk at low probabilities, overestimates around mid-range values, and fluctuates inconsistently at higher probabilities. These misalignments indicate poor calibration, meaning the model’s probability estimates are unreliable, and techniques like Platt scaling or isotonic regression may be required to improve its reliability.
                                                </p>
                                            </div>
                                        </ContentWithImageDesign>
                                    </li>

                                </ul>
                                <p>
                                    While not the most accurate model, it is one of the most{" "}
                                    <b>transparent</b>, which is vital in healthcare where trust and
                                    explanation matter.
                                </p>
                            </div>
                        }
                    />

                    {/* --- ERROR ANALYSIS --- */}
                    <ContentWithImageDesign title="Error Analysis: Understanding Mistakes" imageSrc="./assets/DT-Confustion.png">
                        <div>
                            <p>
                                <b> The confusion matrix</b>  for the Decision Tree model highlights its strengths and weaknesses in predicting diabetes. It shows strong performance in identifying non-diabetic individuals, with<b> 78 true negatives</b> , but also <b>22 false positives</b> where healthy cases were mislabeled as diabetic. For diabetic cases, the model<b> correctly identified 39 true positives but missed 15</b>, indicating under-detection of the condition. While the model is effective at ruling out non-diabetic individuals, the relatively high number of false negatives suggests it may fail to detect some true diabetic patients—an important limitation in clinical contexts where early and accurate diagnosis is critical.
                            </p>
                        </div>
                    </ContentWithImageDesign>

                    {/* --- LIMITATIONS --- */}
                    <ContentComponent
                        title="Limitations & How to Improve"
                        list={
                            <div>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li>
                                        <b>Overfitting:</b> Tree learns noise instead of patterns → use{" "}
                                        <code>max_depth</code>, <code>min_samples_split</code>, or prune
                                        the tree.
                                    </li>
                                    <li>
                                        <b>Unstable:</b> Small data changes can reshape the tree → use{" "}
                                        <b>Random Forests</b>.
                                    </li>
                                    <li>
                                        <b>Biased towards dominant features:</b> Rare risks ignored → use{" "}
                                        <code>class_weight='balanced'</code>.
                                    </li>
                                    <li>
                                        <b>Poor probability calibration:</b> Predicted probabilities may
                                        be off → apply Platt scaling or isotonic calibration.
                                    </li>
                                </ul>
                            </div>
                        }
                    />

                    {/* --- FINAL INSIGHT --- */}
                    <ContentComponent
                        title="Final Insight: Why Decision Trees Are Perfect for Healthcare"
                        list={
                            <div>
                                <p>
                                    Decision Trees don’t just <b>predict</b> — they <b>explain</b>.
                                </p>
                                <p>

                                    <b>
                                        They answer the key clinical questions:
                                    </b>
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li>“What’s the next question I should ask?”</li>
                                    <li>“Which patient should I refer first?”</li>
                                    <li>“What’s the simplest rule I can remember?”</li>
                                </ul>
                                <p>
                                    While not the most powerful model, they are often the most{" "}
                                    <b>useful</b> in real-world clinics. Start with a Decision Tree to
                                    learn which features matter most, then extend to Random Forests or
                                    ensembles if needed.
                                </p>
                            </div>
                        }
                    />
                </div>
            )
        },


        {
            content: (
                <div style={{ display: "flex", flexDirection: "column", gap: "30px", textAlign: "justify" }}>

                    {/* --- PRE-PRUNING vs POST-PRUNING --- */}
                    <ContentWithImageDesign title="Pre-pruning vs Post-pruning (Controlling Overfitting)" imageSrc="./assets/DT_pruning.png">
                        <div>
                            <p>
                                Trees can easily grow very deep and memorize noise. Pruning reduces complexity and improves generalization.
                                There are two families of pruning:
                            </p>

                            <ul style={{ marginLeft: "20px" }}>
                                <li>
                                    <b>Pre-pruning (early stopping)</b> — stop growth during training by setting constraints:
                                    <ul style={{ marginLeft: "16px" }}>
                                        <li><b>max_depth:</b> maximum number of splits from root to leaf. Low values increase bias but reduce variance.</li>
                                        <li><b>min_samples_split:</b> minimum samples required to consider splitting a node (prevents tiny splits).</li>
                                        <li><b>min_samples_leaf:</b> minimum samples required to be in a leaf (smooths predictions).</li>
                                        <li><b>min_impurity_decrease:</b> require a minimum impurity reduction before splitting (controls split usefulness).</li>
                                    </ul>
                                    <p style={{ marginTop: "6px" }}>
                                        <i>Why use pre-pruning?</i> It’s cheap (fast) and prevents extremely deep trees. But if it’s too strict you may underfit.
                                    </p>
                                </li>

                                <li style={{ marginTop: "10px" }}>
                                    <b>Post-pruning (cost-complexity pruning)</b> — grow a full tree, then trim branches that don’t improve validation performance.
                                    <ul style={{ marginLeft: "16px" }}>
                                        <li><b>Cost-complexity (ccp_alpha):</b> adds a penalty proportional to number of leaf nodes. Increasing ccp_alpha prunes more.</li>
                                        <li>The usual practical flow: grow a large tree → get pruning path (sequence of candidate alphas) → choose alpha by cross-validation → prune.</li>
                                    </ul>
                                    <p style={{ marginTop: "6px" }}>
                                        <i>Why use post-pruning?</i> The tree sees all possible splits first, so pruning can remove only those branches that truly hurt generalization. It's often more effective but requires extra computation (cross-validation).
                                    </p>
                                </li>
                            </ul>

                            <p style={{ marginTop: "8px" }}>
                                <b>Practical tip:</b> tune both kinds: use sensible pre-pruning defaults (e.g., max_depth 3–12, min_samples_leaf 5–50) to limit search space, then use cost-complexity pruning to fine-trim.
                            </p>
                        </div>
                    </ContentWithImageDesign>

                    {/* --- HANDLING CATEGORICAL vs NUMERICAL --- */}
                    <ContentComponent
                        title="Handling Numerical vs Categorical Features (and High Cardinality)"
                        list={
                            <div>
                                <p>
                                    Trees naturally split numeric features using thresholds (e.g., <i>age ≤ 45</i>). Categorical splits are membership tests (e.g., <i>color ∈ {'{red, blue}'}</i>).
                                </p>

                                <ul style={{ marginLeft: "20px" }}>
                                    <li>
                                        <b>Numeric features</b> — the algorithm tries thresholds (≤ t) and picks the one that maximizes impurity reduction. No scaling required.
                                    </li>

                                    <li style={{ marginTop: "8px" }}>
                                        <b>Categorical features</b> — approaches:
                                        <ul style={{ marginLeft: "16px" }}>
                                            <li><b>Direct grouping:</b> try splits by grouping categories (works when categories are few).</li>
                                            <li><b>One-hot encoding:</b> converts categories to binary columns. Works well but increases dimensionality.</li>
                                            <li><b>Target encoding / mean encoding:</b> map categories to the target mean (powerful but risk of leakage — must be done with proper cross-validation folds).</li>
                                            <li><b>Category grouping:</b> group rare categories into "other" or cluster categories by target distribution.</li>
                                        </ul>
                                    </li>

                                    <li style={{ marginTop: "8px" }}>
                                        <b>High-cardinality warning:</b> many categories (IDs, user names) often cause overfitting if treated naively. Prefer target encoding with careful smoothing or use models that natively handle categories (CatBoost, LightGBM with specific settings).
                                    </li>
                                </ul>

                                <p style={{ marginTop: "8px" }}>
                                    <b>Practical tip:</b> if categories are few, try one-hot. If many, prefer target encoding with regularization or use tree libraries that support categorical splits natively.
                                </p>
                            </div>
                        }
                    />
                    <ContentComponent
                        title="Missing Value Handling (Practical Strategies & Caveats)"
                        list={
                            <div>
                                <p>
                                    Medical datasets often have missing fields. Decision Trees are more robust than some models, but careful handling is still essential.
                                </p>

                                <ul style={{ marginLeft: "20px" }}>
                                    <li>
                                        <b>Simple approaches:</b>
                                        <ul style={{ marginLeft: "16px" }}>
                                            <li><b>Drop rows:</b> only safe when missingness is rare and random.</li>
                                            <li><b>Impute with median/mean/mode:</b> easy and fast, works well when missingness is small.</li>
                                        </ul>
                                    </li>

                                    <li style={{ marginTop: "8px" }}>
                                        <b>Advanced imputation:</b>
                                        <ul style={{ marginLeft: "16px" }}>
                                            <li><b>Iterative Imputer / MICE:</b> model each feature using others (more accurate but slower).</li>
                                            <li><b>Model-based imputation:</b> use a separate model (e.g., random forest) to predict missing values.</li>
                                            <li><b>Missing indicator:</b> add a boolean feature flagging missingness — often informative in medical data.</li>
                                        </ul>
                                    </li>

                                    <li style={{ marginTop: "8px" }}>
                                        <b>Surrogate splits:</b> Some tree algorithms (older CART implementations, specialized libraries) learn surrogate splits — alternative features used when the primary split is missing. Note: scikit-learn does not implement surrogate splits; imputation or libraries with native missing handling are common workarounds.
                                    </li>

                                    <li style={{ marginTop: "8px" }}>
                                        <b>Models that handle missing natively:</b> Certain gradient boosting libraries treat missing values specially (e.g., LightGBM, XGBoost have strategies to handle missing as a distinct branch). Consider them if missingness is structural.
                                    </li>
                                </ul>

                                <p style={{ marginTop: "8px" }}>
                                    <b>Practical tip:</b> do imputation inside a pipeline fit only on training data (avoid information leakage). Always test whether a missingness indicator improves performance — in medical settings, missing tests themselves can be predictive.
                                </p>
                            </div>
                        }
                    />

                    {/* --- MULTI-CLASS TREES --- */}
                    <ContentComponent
                        title="Multi-class Decision Trees (How They Work & Metrics)"
                        list={
                            <div>
                                <p>
                                    Decision Trees extend naturally to multi-class problems — splits are chosen to make child nodes purer
                                    across all classes simultaneously.
                                </p>

                                <MathJaxContext>
                                    <ul style={{ marginLeft: "20px" }}>
                                        <li>
                                            <b>Splitting criterion:</b> Entropy or Gini generalize to multiple classes by using class probabilities{" "}
                                            p<sub>1..C</sub> in the formulas.
                                        </li>

                                        <li style={{ marginTop: "8px" }}>
                                            <b>Prediction:</b> leaf nodes predict the most frequent class (majority vote). If probabilities are needed,
                                            the leaf’s class distribution is returned.
                                        </li>

                                        <li style={{ marginTop: "8px" }}>
                                            <b>Evaluation metrics:</b> choose averaging strategy carefully:
                                            <ul style={{ marginLeft: "16px" }}>
                                                <li>
                                                    <b>Macro-average:</b> simple average over classes (treats all classes equally).
                                                    <div>
                                                        <MathJax>
                                                            {
                                                                "\\( M_{\\text{macro}} = \\frac{1}{C} \\sum_{c=1}^{C} M_c \\)"
                                                            }
                                                        </MathJax>
                                                    </div>
                                                    <small>
                                                        where C is the number of classes and M<sub>c</sub> is the metric (e.g., precision/recall/F1) computed
                                                        for class c.
                                                    </small>
                                                </li>

                                                <li style={{ marginTop: "8px" }}>
                                                    <b>Micro-average:</b> aggregates contributions of all classes (better for imbalanced data).
                                                    <div>
                                                        <MathJax>
                                                            {
                                                                "\\( \\text{Precision}_{\\text{micro}} = \\frac{\\sum_{c=1}^{C} TP_c}{\\sum_{c=1}^{C} (TP_c + FP_c)} \\)"
                                                            }
                                                        </MathJax>
                                                        <MathJax>
                                                            {
                                                                "\\( \\text{Recall}_{\\text{micro}} = \\frac{\\sum_{c=1}^{C} TP_c}{\\sum_{c=1}^{C} (TP_c + FN_c)} \\)"
                                                            }
                                                        </MathJax>
                                                    </div>
                                                    <small>
                                                        where TP<sub>c</sub>, FP<sub>c</sub>, and FN<sub>c</sub> are true positives, false positives, and false
                                                        negatives for class c.
                                                    </small>
                                                </li>

                                                <li style={{ marginTop: "8px" }}>
                                                    <b>Weighted-average:</b> average weighted by class support (balance between macro and micro).
                                                    <div>
                                                        <MathJax>
                                                            {
                                                                "\\( M_{\\text{weighted}} = \\sum_{c=1}^{C} w_c \\, M_c \\)"
                                                            }
                                                        </MathJax>
                                                        <MathJax>
                                                            {
                                                                "\\( w_c = \\frac{n_c}{\\sum_{j=1}^{C} n_j} \\)"
                                                            }
                                                        </MathJax>
                                                    </div>
                                                    <small>
                                                        where n<sub>c</sub> is the support (number of samples) of class c and w<sub>c</sub> is its weight.
                                                    </small>
                                                </li>
                                            </ul>
                                        </li>

                                        <li style={{ marginTop: "8px" }}>
                                            <b>Confusion matrix:</b> becomes C×C — inspect per-class rows/columns to find which classes are confused and why.
                                        </li>
                                    </ul>
                                </MathJaxContext>

                                <p style={{ marginTop: "8px" }}>
                                    <b>Practical tip:</b> for highly imbalanced multiclass tasks, consider per-class calibration and class_weighting
                                    or one-vs-rest approaches only when needed (trees handle multiclass natively).
                                </p>
                            </div>
                        }
                    />



                    {/* --- FEATURE IMPORTANCE & INTERPRETABILITY --- */}

                    <ContentComponent
                        title="Feature Importance & Interpretability (Deep Details)"
                        list={
                            <div>
                                <p>
                                    Trees are prized for interpretability, but not all importance measures are equal — understand the tradeoffs.
                                </p>

                                <ul style={{ marginLeft: "20px" }}>
                                    <li>
                                        <b>Impurity-based importance (default):</b> sums impurity reduction attributed to splits on each feature. Fast but biased toward:
                                        <ul style={{ marginLeft: "16px" }}>
                                            <li>continuous variables with many unique values</li>
                                            <li>categorical features with many categories</li>
                                        </ul>
                                    </li>

                                    <li style={{ marginTop: "8px" }}>
                                        <b>Permutation importance:</b> shuffle a feature’s values and measure performance drop. Model-agnostic and less biased — but more expensive.
                                    </li>

                                    <li style={{ marginTop: "8px" }}>
                                        <b>SHAP values & local explanations:</b> quantify each feature’s contribution to a single prediction. Very useful in healthcare to justify why a patient was flagged, but computationally heavier.
                                    </li>

                                    <li style={{ marginTop: "8px" }}>
                                        <b>Partial dependence plots (PDPs):</b> show average model response as one feature varies (useful to visualize monotonic effects, interactions).
                                    </li>
                                </ul>

                                <p style={{ marginTop: "8px" }}>
                                    <b>Practical tip:</b> present both impurity-based rankings and permutation/SHAP analyses when explaining models to clinicians — impurity gives a quick view, permutation/SHAP provide robustness and per-patient reasoning.
                                </p>
                            </div>
                        }
                    />


                    {/* --- SCALABILITY & COMPUTATION --- */}

                    <ContentComponent
                        title="Scalability & Computational Considerations"
                        list={
                            <div>
                                <p>
                                    For small to medium datasets, single trees train quickly. For large datasets consider algorithmic and engineering choices.
                                </p>

                                <ul style={{ marginLeft: "20px" }}>
                                    <li>
                                        <b>Time complexity:</b> naive splitting tries many thresholds; training cost grows with number of features, samples, and tree depth.
                                    </li>
                                    <li style={{ marginTop: "8px" }}>
                                        <b>Memory:</b> deep trees and one-hot encodings increase memory usage.
                                    </li>
                                    <li style={{ marginTop: "8px" }}>
                                        <b>Histogram / approximate algorithms:</b> libraries like LightGBM use histogram binning to speed up split search on large data.
                                    </li>
                                </ul>

                                <p style={{ marginTop: "8px" }}>
                                    <b>Practical tip:</b> limit max_depth and min_samples_leaf, subsample features or rows, or move to ensemble/histogram implementations when data is large.
                                </p>
                            </div>
                        }
                    />


                    {/* --- PRACTICAL TUNING CHECKLIST --- */}

                    <ContentComponent
                        title="Practical Tuning & Diagnostic Checklist (Actionable Steps)"
                        list={
                            <div>
                                <ol style={{ marginLeft: "20px" }}>
                                    <li><b>Start simple:</b> train a shallow tree (max_depth 3–5) to get a baseline and readable rules.</li>
                                    <li><b>Inspect splits:</b> check thresholds and whether they make clinical sense.</li>
                                    <li><b>Cross-validate depth & min_samples:</b> tune max_depth, min_samples_leaf using CV focused on recall for medical tasks.</li>
                                    <li><b>Apply cost-complexity pruning:</b> compute pruning path and select ccp_alpha by CV to reduce overfitting.</li>
                                    <li><b>Check calibration:</b> if probabilities are needed, apply Platt scaling or isotonic regression and validate calibration curves.</li>
                                    <li><b>Assess feature importance:</b> compare impurity importance with permutation/SHAP to catch biases.</li>
                                    <li><b>Handle missingness carefully:</b> impute inside pipeline, consider missing indicator features, and evaluate whether missingness is predictive.</li>
                                    <li><b>For production:</b> log rules, thresholds, and provide human-readable explanations for each decision (essential in healthcare).</li>
                                </ol>

                                <p style={{ marginTop: "8px" }}>
                                    <b>Final note:</b> Decision Trees are both a modeling tool and an exploratory tool — use them to discover interpretable rules, then validate those rules rigorously with clinicians and holdout data.
                                </p>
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
                        title="Practical Applications & Case Studies"
                        list={
                            <div>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><b>Customer churn prediction:</b> Decision Trees capture behavioral thresholds (e.g., low engagement time → higher churn risk).</li>
                                    <li><b>Medical diagnosis trees:</b> Provide interpretable rules for clinicians (e.g., <i>if blood sugar ≥ X and BMI ≥ Y → diabetes risk</i>).</li>
                                    <li><b>Credit scoring models:</b> Trees segment borrowers into risk groups based on income, debt, and history.</li>
                                    <li><b>Comparison with Logistic Regression:</b> Trees handle non-linear thresholds and interactions, while Logistic Regression offers direct coefficient interpretability. Trees often outperform in heterogeneous, non-linear data.</li>
                                </ul>
                            </div>
                        }
                    />

                    <ContentComponent
                        title="Critical Thinking & Limitations"
                        list={
                            <div>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li>
                                        <b>Instability with small data changes:</b> Decision Trees are high-variance models. A few added/removed samples can change root splits, cascading through the structure.
                                        <p><i>Solution:</i> Ensemble methods (Random Forest, Gradient Boosting) stabilize predictions.</p>
                                    </li>
                                    <li style={{ marginTop: "10px" }}>
                                        <b>Overfitting in deep trees:</b> Trees can memorize training data.
                                        <ul style={{ marginLeft: "16px" }}>
                                            <li>Apply pre-pruning (limit depth, min samples per leaf).</li>
                                            <li>Use post-pruning (cost-complexity).</li>
                                            <li>Use ensembles to reduce variance.</li>
                                        </ul>
                                    </li>
                                    <li style={{ marginTop: "10px" }}>
                                        <b>Lower predictive performance vs ensembles:</b> Single trees rarely achieve state-of-the-art accuracy. Ensembles (RF, XGBoost, LightGBM) consistently outperform them.
                                    </li>
                                    <li style={{ marginTop: "10px" }}>
                                        <b>Interpretability vs. accuracy trade-off:</b> Shallow trees are interpretable but weak; deep trees are stronger but less transparent. Compared to Logistic Regression, trees are more intuitive but less stable. Critical in healthcare/finance to balance transparency and accuracy.
                                    </li>
                                </ul>
                            </div>
                        }
                    />

                    <ContentComponent
                        title="Creative Extensions & Future Uses"
                        list={
                            <div>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li>
                                        <b>Use in ensemble methods:</b>
                                        <ul style={{ marginLeft: "16px" }}>
                                            <li><b>Bagging (Bootstrap Aggregating):</b> trains trees on random subsets, averages results → reduces variance.</li>
                                            <li><b>Random Forests:</b> bagging + random feature subsets → better generalization, widely used.</li>
                                            <li><b>Boosting (AdaBoost, XGBoost, LightGBM, CatBoost):</b> sequential trees correct previous errors → state-of-the-art accuracy in many domains.</li>
                                        </ul>
                                    </li>
                                    <li style={{ marginTop: "10px" }}>
                                        <b>Hybrid models (Tree + Logistic Regression):</b>
                                        <ul style={{ marginLeft: "16px" }}>
                                            <li><i>Tree as feature generator:</i> leaf indices become categorical features for Logistic Regression.</li>
                                            <li><i>Stacking:</i> Tree predictions feed into a Logistic Regression meta-model.</li>
                                            <li><i>Example:</i> Credit scoring — trees capture non-linearities, LR provides interpretable odds ratios.</li>
                                        </ul>
                                    </li>
                                    <li style={{ marginTop: "10px" }}>
                                        <b>Visualization tools:</b>
                                        <ul style={{ marginLeft: "16px" }}>
                                            <li><b>Graphviz (export_graphviz):</b> professional-quality tree diagrams for reports.</li>
                                            <li><b>scikit-learn:</b> <code>plot_tree()</code> for inline visualizations, with node impurity and thresholds.</li>
                                            <li><b>DTreeViz / Plotly:</b> interactive exploration of splits and leaf distributions.</li>
                                        </ul>
                                    </li>
                                </ul>
                                <p style={{ marginTop: "8px" }}>
                                    <b>Note:</b> Decision Trees serve as <i>building blocks</i> for powerful ensemble methods and hybrid models, making them central to modern ML workflows.
                                </p>
                            </div>
                        }
                    />

                </div>
            )
        },
        {
            content: (
                <DecisionTreeVisualizer />
            )
        }


    ],
    questions: [
        {
            id: 'q1',
            question: 'What type of machine learning algorithm is a Decision Tree?',
            options: [
                'Unsupervised',
                'Supervised',
                'Reinforcement',
                'Semi-supervised'
            ],
            correctAnswer: 1,
            explanation: 'Decision Trees are supervised algorithms because they learn from labeled data.'
        },
        {
            id: 'q2',
            question: 'Which of these is a common use case for Decision Trees?',
            options: [
                'Clustering customer segments',
                'Medical diagnosis',
                'Generating random numbers',
                'Unsupervised pattern detection'
            ],
            correctAnswer: 1,
            explanation: 'Decision Trees are commonly used in classification tasks such as medical diagnosis.'
        },
        {
            id: 'q3',
            question: 'What does a leaf node in a Decision Tree represent?',
            options: [
                'A decision rule',
                'A final prediction',
                'An input feature',
                'A parent node'
            ],
            correctAnswer: 1,
            explanation: 'Leaf nodes represent the final prediction or outcome of the decision path.'
        },
        {
            id: 'q4',
            question: 'Which metric is used in classification trees to determine the best split?',
            options: [
                'Mean Squared Error',
                'Gini Impurity',
                'Euclidean Distance',
                'Cosine Similarity'
            ],
            correctAnswer: 1,
            explanation: 'Gini Impurity or Entropy (Information Gain) is used to find optimal splits in classification trees.'
        },
        {
            id: 'q5',
            question: 'What is a main advantage of Decision Trees?',
            options: [
                'Black-box predictions',
                'High interpretability',
                'Requires normal distribution of data',
                'Performs poorly on small datasets'
            ],
            correctAnswer: 1,
            explanation: 'Decision Trees are highly interpretable and easy to understand.'
        },
        {
            id: 'q6',
            question: 'Which stopping criterion helps prevent overfitting in a Decision Tree?',
            options: [
                'Maximum depth',
                'Minimum samples per leaf',
                'Minimum impurity decrease',
                'All of the above'
            ],
            correctAnswer: 3,
            explanation: 'All these criteria (max depth, min samples, impurity decrease) help prevent overfitting.'
        },
        {
            id: 'q7',
            question: 'Which metric is used in regression trees?',
            options: [
                'Gini Impurity',
                'Entropy',
                'Variance / MSE',
                'Information Gain'
            ],
            correctAnswer: 2,
            explanation: 'Regression trees typically use variance reduction or mean squared error.'
        },
        {
            id: 'q8',
            question: 'Which Python library is commonly used to build Decision Trees?',
            options: [
                'TensorFlow',
                'scikit-learn',
                'Matplotlib',
                'NumPy'
            ],
            correctAnswer: 1,
            explanation: 'scikit-learn provides DecisionTreeClassifier and DecisionTreeRegressor.'
        },
        {
            id: 'q9',
            question: 'What does recursive binary splitting do in a Decision Tree?',
            options: [
                'Splits dataset into smaller subsets based on feature thresholds',
                'Randomly assigns labels to data',
                'Generates features from labels',
                'Performs dimensionality reduction'
            ],
            correctAnswer: 0,
            explanation: 'Recursive binary splitting partitions the dataset at each node to improve prediction accuracy.'
        },
        {
            id: 'q10',
            question: 'Why are Decision Trees preferred in healthcare?',
            options: [
                'Because they are complex and accurate',
                'Because they are transparent and explainable',
                'Because they need lots of data',
                'Because they ignore patient history'
            ],
            correctAnswer: 1,
            explanation: 'Decision Trees provide interpretable rules, making them suitable for high-stakes domains like healthcare.'
        },
        {
            id: 'q11',
            question: 'Which feature typically dominates in diabetes prediction trees?',
            options: [
                'Blood Pressure',
                'Glucose',
                'Insulin',
                'Skinfold Thickness'
            ],
            correctAnswer: 1,
            explanation: 'Glucose is often the top feature used to split the data for diabetes prediction.'
        },
        {
            id: 'q12',
            question: 'Which problem can Decision Trees struggle with?',
            options: [
                'Overfitting',
                'Underfitting',
                'Bias from dominant features',
                'All of the above'
            ],
            correctAnswer: 3,
            explanation: 'Decision Trees can overfit, underfit, and be biased toward dominant features.'
        },
        {
            id: 'q13',
            question: 'How can Decision Trees handle missing data?',
            options: [
                'Drop rows',
                'Impute values',
                'Learn surrogate splits',
                'All of the above'
            ],
            correctAnswer: 3,
            explanation: 'Decision Trees can handle missing data via imputation, dropping rows, or surrogate splits.'
        },
        {
            id: 'q14',
            question: 'Which technique helps stabilize unstable trees?',
            options: [
                'Bagging / Random Forest',
                'Removing features',
                'Reducing data size',
                'Linear regression'
            ],
            correctAnswer: 0,
            explanation: 'Ensemble methods like Random Forest reduce variance and stabilize predictions.'
        },
        {
            id: 'q15',
            question: 'What is post-pruning?',
            options: [
                'Stopping the tree early during growth',
                'Cutting back branches after full growth',
                'Adding more features',
                'Splitting nodes randomly'
            ],
            correctAnswer: 1,
            explanation: 'Post-pruning trims branches after the tree has fully grown to prevent overfitting.'
        },
        {
            id: 'q16',
            question: 'What type of problems can Decision Trees handle naturally?',
            options: [
                'Binary classification',
                'Multi-class classification',
                'Regression',
                'All of the above'
            ],
            correctAnswer: 3,
            explanation: 'Decision Trees can handle binary, multi-class, and regression problems.'
        },
        {
            id: 'q17',
            question: 'Which visualization tool can show Decision Tree structures?',
            options: [
                'Graphviz',
                'Matplotlib plot_tree',
                'dtreeviz',
                'All of the above'
            ],
            correctAnswer: 3,
            explanation: 'All of these tools can visualize Decision Trees.'
        },
        {
            id: 'q18',
            question: 'Why might a Decision Tree be preferred over Logistic Regression?',
            options: [
                'More interpretable',
                'Handles non-linear relationships',
                'Handles missing values',
                'All of the above'
            ],
            correctAnswer: 3,
            explanation: 'Decision Trees are interpretable, handle non-linear relationships, and manage missing data.'
        },
        {
            id: 'q19',
            question: 'What is an advantage of shallow trees?',
            options: [
                'High accuracy',
                'Easier interpretation',
                'Overfitting prevention',
                'Both B & C'
            ],
            correctAnswer: 3,
            explanation: 'Shallow trees are easier to interpret and less prone to overfitting.'
        },
        {
            id: 'q20',
            question: 'Which ensemble method builds trees sequentially, correcting errors of previous trees?',
            options: [
                'Random Forest',
                'Bagging',
                'Boosting',
                'PCA'
            ],
            correctAnswer: 2,
            explanation: 'Boosting builds trees sequentially, improving on previous errors.'
        }
    ]
};
