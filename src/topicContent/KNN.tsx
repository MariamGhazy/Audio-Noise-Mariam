import { TopicContent, Topic, QuizQuestion } from "../components/Content"
import ContentComponent from "../components/ContentComponent"
import ContentWithImageDesign from "../components/ContentWithImageDesign"
import CodeViewer from "../components/CodeViewer"
import React from "react"
import { MathJax, MathJaxContext } from "better-react-mathjax";
import { Workflow } from "lucide-react"
import KNN3D from "../components/visualization/KNN3D";
import KNNVisualizer from "../components/visualization/KNNVisualizer"
export const KNN: Topic = {
    id: 'knn',
    title: 'K-Nearest Neighbors in Machine Learning',
    description: 'Understanding KNN, its structure, and applications in diabetes prediction',
    duration: '45 min',
    icon: Workflow,
    content: [
        {
            "content": (
                <ContentWithImageDesign title="What is K-Nearest Neighbors?" imageSrc="./assets/KNN.png"


                    children={
                        <div>
                            <p>
                                The k-Nearest Neighbors (k-NN) algorithm is a supervised machine learning method used for both classification and regression tasks. It works by looking at the k closest data points to the new input and making predictions based on those points.
                            </p>
                            <p>
                                Key Features:
                                <ul style={{ marginLeft: "20px" }}>
                                    <li>Non-parametric method: Does not assume any prior distribution of data.</li>
                                    <li>Flexibility: Can adapt to different kinds of data.</li>
                                    <li>Critical role of <b>k</b> and the distance metric (Euclidean, Manhattan, etc.) in performance.</li>
                                </ul>
                            </p>
                        </div>
                    }
                />


            )
        },
        {
            "content": (
                <ContentWithImageDesign
                    title="Lazy Learning Concept"
                    imageSrc="./assets/KNN_Lazy_Learning.png"
                    children={
                        <div>
                            <p>
                                k-NN is a "lazy learner" because it defers most of its work until prediction time. It does not build an explicit model during training but simply stores the dataset.
                                When a new query point is given, it computes the distances to all stored training examples and identifies the k closest ones.
                            </p>
                            <ul style={{ marginLeft: "20px" }}>
                                <li><b>Advantages:</b> Quick adaptation to new data without retraining, no assumptions about data distribution.</li>
                                <li><b>Disadvantages:</b> Requires high memory and computational resources during prediction, especially for large datasets.</li>
                            </ul>
                        </div>
                    }
                />



            )
        }
        , {
            "content": (
                <ContentComponent
                    title="Distance Metrics: Euclidean, Manhattan, Minkowski, Cosine"
                    list={
                        <MathJaxContext>
                            <div>
                                <p>
                                    k-NN uses distance metrics to quantify the dissimilarity between data points. Below are commonly used distance metrics:
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><b>Euclidean Distance:</b> It is sensitive to feature scale and outliers.</li>
                                    <div style={{ display: "flex", justifyContent: "center", marginTop: "10px", marginBottom: "10px" }}>
                                        <MathJax>{`\\( d_{\\text{Euc}}(x, z) = \\sqrt{\\sum_{j=1}^{d} (x_j - z_j)^2} \\)`}</MathJax>
                                    </div>

                                    {/* <p> */}
                                    <li><b>Manhattan Distance:</b> More robust to outliers compared to Euclidean distance.</li>
                                    <div style={{ display: "flex", justifyContent: "center", marginTop: "10px", marginBottom: "10px" }}>
                                        <MathJax>{`\\( d_{\\text{Man}}(x, z) = \\sum_{j=1}^{d} |x_j - z_j| \\)`}</MathJax>
                                    </div>
                                    <MathJax> \(x\) and \(z\) represent two data points (vectors) in a d-dimensional space. Each point has \(d\) features, and the distance between them is computed by comparing the individual components (\(x_j\) and \(z_j\)) of these vectors.</MathJax>

                                    <p></p>
                                    <li><MathJax><b>Minkowski Distance:</b> This is a generalization, with {'\(p = 1\)'} for Manhattan and {'\(p = 2\)'} for Euclidean distance.</MathJax></li>
                                    <div style={{ display: "flex", justifyContent: "center", marginTop: "10px", marginBottom: "10px" }}>
                                        <MathJax>{`\\( d_p(x, z) = \\left( \\sum_{j=1}^{d} |x_j - z_j|^p \\right)^{1/p}, p \\geq 1 \\)`}</MathJax>
                                    </div>
                                    <MathJax> The parameter \(p\) controls the degree of the distance measure. \(p = 1\) gives Manhattan distance, \(p = 2\) gives Euclidean distance, and as \(p\) increases, the distance becomes more sensitive to larger differences between features.</MathJax>
                                    <p></p>
                                    <li><b>Cosine Distance:</b> Used often for text and high-dimensional sparse data.</li>
                                    <div style={{ display: "flex", justifyContent: "center", marginTop: "10px", marginBottom: "10px" }}>
                                        <MathJax>{`\\( d_{\\text{cos}}(x, z) = 1 - \\frac{x^T z}{\\|x\\|_2 \\|z\\|_2} \\)`}</MathJax>
                                    </div>
                                    <MathJax>Cosine distance focuses on the direction (orientation) between the two vectors, ignoring their magnitudes. The formula calculates the cosine of the angle between the vectors, and the distance is the complement of this value. A cosine distance close to 0 means the vectors are highly similar in direction, while a distance of 1 indicates that they are opposite.</MathJax>
                                    {/* <p></p> */}
                                </ul>

                            </div>
                        </MathJaxContext>
                    }
                />



            )
        },
        {
            "content": (
                <div className="text-image-card">

                    <ContentWithImageDesign
                        title="Scaling Features for Distance Metrics"
                        imageSrc="./assets/Feature Scaling & Normalization.png"
                        children={
                            <div>
                                <p>
                                    Scaling is crucial for the performance of k-NN, as features with different ranges will dominate the distance computation. You can standardize or normalize the data to ensure fair distance calculation:
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><b>Standardization:</b> Rescales features to have zero mean and unit variance.</li>
                                    <li><b>Normalization:</b> Rescales features to a fixed range, e.g., [0, 1].</li>
                                    <li><b>Robust Scaling:</b> Used when there are outliers, based on median and interquartile range.</li>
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

                    {/* Confusion Matrix, Accuracy, Precision, Recall, F1-score */}
                    <ContentWithImageDesign
                        title="Confusion Matrix, Accuracy, Precision, Recall, F1-score"
                        imageSrc="./assets/Confusion_Matrix.png"
                        children={
                            <div>
                                <p>
                                    The confusion matrix is one of the most essential tools to evaluate classification models like k-NN. It provides a tabular comparison between the true labels and the predicted labels, making it easy to see not only how many predictions were correct but also what types of errors were made.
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
                        imageSrc="./assets/KNN_ROC.png"
                        children={
                            <div>
                                <p>
                                    The ROC curve is a critical evaluation method for classification models like k-NN. It shows the trade-off between the True Positive Rate (Recall) and the False Positive Rate at different decision thresholds. The Area Under the Curve (AUC) quantifies this information: an AUC of 1.0 indicates a perfect classifier, while 0.5 indicates random guessing.
                                </p>
                                <p><b>AUC (0.809):</b> A decent performance in distinguishing between positive and negative classes. The curve is well above the random guess line, indicating that the model provides useful predictions.</p>
                            </div>
                        }
                    />


                    {/* Calibration Curve */}
                    <ContentWithImageDesign
                        title="Calibration of Probabilities"
                        imageSrc="./assets/KNN_calib.png"
                        children={
                            <div>
                                <p>
                                    The calibration curve is used to evaluate the quality of probabilistic predictions. The x-axis shows the mean predicted probability, and the y-axis shows the fraction of positives.
                                </p>
                                <p>
                                    <b>Perfect Calibration:</b> The dotted diagonal line represents perfect calibration. The closer the curve is to this line, the better the model's predictions match the actual outcomes.
                                </p>
                            </div>
                        }
                    />



                    {/* Elbow Method for Optimal K */}
                    <ContentWithImageDesign
                        title="Elbow Method for Selecting K"
                        imageSrc="./assets/KNN_elbow.png"
                        children={
                            <div>
                                <p>
                                    The Elbow Method helps identify the optimal value of K for k-NN. The graph shows the testing accuracy for different K values (from 1 to 30). The "elbow" point indicates the optimal K where accuracy levels off, balancing bias and variance.
                                </p>
                            </div>
                        }
                    />



                    {/* Error Patterns for Small and Large K */}
                    <ContentComponent
                        title="Error Patterns When K is Too Small/Large"
                        list={
                            <div>
                                <p>
                                    The choice of K has a significant impact on k-NN performance:
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><b>K too small:</b> High variance, overfits noise (high sensitivity to outliers).</li>
                                    <li><b>K too large:</b> High bias, oversimplifies the decision boundary, and misses finer details.</li>
                                    <li><b>Optimal K:</b> A balanced K selected through cross-validation ensures generalization while minimizing errors.</li>
                                </ul>
                            </div>
                        }
                    />

                    {/* Error Pattern Visualization Image */}
                    {/* <div className="text-image-card">
                <img
                    src="./assets/KNN_Error_Pattern.png"
                    alt="Error Patterns"
                    style={{ width: "480px", height: "320px", borderRadius: "12px" }}
                />
            </div> */}

                </div>
            )
        },

        {
            "content": (
                <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>

                    {/* Step 1: Import Libraries and Prepare Data */}
                    <div>
                        <ContentComponent
                            title="Step 1: Import Libraries and Prepare Data"
                            list={
                                <div>
                                    <p>
                                        In this step, we will import the necessary libraries and prepare the dataset for training.
                                    </p>
                                    <CodeViewer code={`from sklearn.neighbors import KNeighborsClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report

# Split data into training and test sets
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)`} />
                                </div>
                            }
                        />
                    </div>

                    {/* Step 2: Initialize and Train the KNeighbors Classifier */}
                    <div>
                        <ContentComponent
                            title="Step 2: Initialize and Train the KNeighbors Classifier"
                            list={
                                <div>
                                    <p>
                                        Now, we'll initialize the KNeighborsClassifier and train it using the training data.
                                    </p>
                                    <CodeViewer code={`# Initialize and train k-NN classifier
knn = KNeighborsClassifier(n_neighbors=3, metric='euclidean')
knn.fit(X_train, y_train)`} />
                                </div>
                            }
                        />
                    </div>

                    {/* Step 3: Evaluate the Model */}
                    <div>
                        <ContentComponent
                            title="Step 3: Evaluate the Model"
                            list={
                                <div>
                                    <p>
                                        After training the model, we can evaluate its performance using the test set.
                                    </p>
                                    <CodeViewer code={`# Evaluate the model
y_pred = knn.predict(X_test)
print(classification_report(y_test, y_pred))`} />
                                </div>
                            }
                        />
                    </div>



                </div>
            )
        },

        {
            "content": (
                <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>

                    {/* Problem Formulation: Diabetes Prediction with KNN */}
                    <ContentComponent
                        title="Problem Formulation: Diabetes Prediction with K-Nearest Neighbors"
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



                    {/* Hands-on Implementation with Python (KNN) */}
                    <ContentComponent
                        title="Hands-on Implementation with Python (KNN)"
                        list={
                            <div>
                                <p>
                                    Here's a step-by-step implementation of the KNN algorithm using Python and the Pima Indians diabetes dataset:
                                </p>
                                <CodeViewer code={`import pandas as pd
import numpy as np
from sklearn.neighbors import KNeighborsClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.metrics import confusion_matrix, roc_curve, auc, classification_report
import matplotlib.pyplot as plt
import seaborn as sns

# Load and preprocess data
data = pd.read_csv('pima-indians-diabetes.csv')
X = data.drop('Outcome', axis=1)
y = data['Outcome']

# KNN requires scaled features — critical step!
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2, random_state=42, stratify=y)

# Train KNN with optimized parameters
knn_model = KNeighborsClassifier(
    n_neighbors=7,           # Optimal k found via cross-validation
    weights='distance',      # Closer neighbors matter more
    metric='euclidean'       # Standard distance measure
)

knn_model.fit(X_train, y_train)

# Predictions
y_pred = knn_model.predict(X_test)
y_proba = knn_model.predict_proba(X_test)[:, 1]  # Probability of class 1

# Confusion Matrix
cm = confusion_matrix(y_test, y_pred)
plt.figure(figsize=(5, 4))
sns.heatmap(cm, annot=True, fmt='d', cmap='Blues', xticklabels=['No Diabetes', 'Diabetes'], yticklabels=['No Diabetes', 'Diabetes'])
plt.title("Confusion Matrix: KNN for Diabetes Prediction")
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
plt.title('ROC Curve: KNN for Diabetes Prediction')
plt.legend(loc="lower right")
plt.grid(True)
plt.show()`} />
                            </div>
                        }
                    />

                    {/* Why K-Nearest Neighbors Works Better Than Random Forest for Diabetes Prediction */}
                    <ContentComponent
                        title="Why K-Nearest Neighbors Works Better Than Random Forest for Diabetes Prediction"
                        list={
                            <div>
                                <p>
                                    KNN excels in predicting diabetes in small, structured datasets by focusing on local patterns instead of trying to generalize global rules.
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><b>High Accuracy:</b> On small, structured medical data like Pima Indians, KNN achieves higher accuracy than Random Forest.</li>
                                    <li><b>Superior Handling of Class Imbalance:</b> KNN naturally favors dense regions, ensuring that rare diabetic cases are properly captured.</li>
                                    <li><b>Built-in Regularization:</b> KNN regularizes itself through the choice of 'k'. Too small or too large a value for k results in underfitting or overfitting, respectively.</li>
                                    <li><b>Better Probability Calibration:</b> KNN outputs more reliable probabilities by using the weighted voting of neighbors.</li>
                                </ul>
                            </div>
                        }
                    />

                    {/* Confusion Matrix, ROC, and AUC */}
                    <ContentComponent
                        title="Confusion Matrix, ROC & AUC"
                        list={
                            <div>
                                <p>
                                    Below, you can see the Confusion Matrix and ROC Curve that demonstrate KNN's performance on diabetes prediction.
                                </p>

                                {/* Model Performance and Error Analysis */}
                                <ContentWithImageDesign
                                    title="Confusion Matrix Analysis"
                                    imageSrc="./assets/KNN_Confusion.png"
                                    children={
                                        <div>
                                            <p>
                                                The classifier performed well with 85 true negatives and 27 true positives. However, there were also some mistakes:
                                            </p>
                                            <ul style={{ marginLeft: "20px" }}>
                                                <li><b>True Negatives (TN):</b> 85 non-diabetic individuals correctly classified as non-diabetic.</li>
                                                <li><b>True Positives (TP):</b> 27 diabetic individuals correctly classified as diabetic.</li>
                                                <li><b>False Negatives (FN):</b> 27 diabetic individuals misclassified as non-diabetic.</li>
                                                <li><b>False Positives (FP):</b> 15 non-diabetic individuals misclassified as diabetic.</li>
                                                <li><b>Darker Colors:</b> Higher count values (indicating better classification performance).</li>
                                                <li><b>Lighter Colors:</b> Lower count values (indicating errors in classification).</li>
                                            </ul>

                                            <p>
                                                The matrix helps evaluate the performance of the classifier beyond just accuracy by identifying the types of classification errors (e.g., false positives and false negatives).
                                            </p>
                                        </div>
                                    }
                                />



                                <ContentWithImageDesign
                                    title=" ROC Curve"
                                    imageSrc="./assets/KNN_ROC.png"
                                    children={
                                        <p>
                                            The k-NN classifier in this image has an AUC of 0.809, indicating a decent performance in distinguishing between positive and negative classes. The curve is well above the random guess line, meaning the model provides useful predictions.
                                        </p>

                                    }
                                />

                                {/* <div style={{ display: "flex", flexDirection: "row", gap: "10px", alignItems: "center" }}>
                                    <div> */}
                                <ContentWithImageDesign
                                    title=" ROC Curve"
                                    imageSrc="./assets/KNN_calib.png"
                                    children={
                                        <div>

                                            <ul style={{ marginLeft: "20px" }}>
                                                <li>
                                                    <b>k-NN (k-Nearest Neighbors):</b> This is represented by a set of blue squares connected by a line. The points show the observed frequency of positives at different levels of predicted probability.
                                                </li>
                                                <li>
                                                    <b>Perfectly calibrated:</b> This is represented by a dotted diagonal line. If the model were perfectly calibrated, the observed fraction of positives would exactly match the predicted probabilities at every threshold. The closer the blue line is to this dotted line, the better the model's calibration.
                                                </li>
                                            </ul>
                                            <p>
                                                From the plot, we can observe that the k-NN model’s predicted probabilities don’t match the true fraction of positives in several areas. For instance, when the predicted probability is low (e.g., close to 0), the fraction of positives is slightly higher than expected, suggesting the model might be underestimating the probability of positive outcomes. Similarly, at higher predicted probabilities, the model seems to overestimate the true fraction of positives.
                                            </p>
                                        </div>
                                    } />

                            </div>
                        }
                    />

                    {/* Conclusion: Why KNN is the Clinical AI Gold Standard */}
                    <ContentComponent
                        title="Conclusion: Why K-Nearest Neighbors Is the Clinical AI Gold Standard"
                        list={
                            <div>
                                <p>
                                    K-Nearest Neighbors is a model that mirrors human reasoning and provides transparency in decision-making.
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><b>High Recall:</b> KNN excels at identifying all possible diabetic cases.</li>
                                    <li><b>Calibrated Probabilities:</b> KNN's output probability helps clinicians make informed decisions.</li>
                                    <li><b>Clear Feature Rankings:</b> By using permutation importance, we can identify which features matter the most.</li>
                                    <li><b>Explainable AI:</b> KNN is intuitive and transparent, enabling clinicians to trust its decisions.</li>
                                </ul>
                                <p>
                                    KNN is the ideal model for clinical settings where explainability is as important as performance.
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

                    {/* Curse of Dimensionality */}
                    <ContentComponent
                        title="Curse of Dimensionality"
                        list={
                            <div>
                                <p>
                                    The <b>curse of dimensionality</b> refers to the challenges encountered when applying k-NN in high-dimensional spaces. As the number of features increases, the concept of "nearness" becomes less meaningful, and all points tend to be nearly equally distant from one another. This makes it difficult for k-NN to distinguish relevant neighbors, leading to performance degradation.
                                </p>
                                <p>
                                    Additionally, high-dimensional spaces require significantly more data to adequately cover the feature space. Otherwise, the model suffers from sparsity and overfitting.
                                </p>
                                <p>
                                    To mitigate these issues, dimensionality reduction techniques such as PCA (Principal Component Analysis) or feature selection are often applied.
                                </p>
                            </div>
                        }
                    />

                    {/* Approximate Nearest Neighbors for Large Data */}
                    <ContentComponent
                        title="Approximate Nearest Neighbors for Large Data"
                        list={
                            <div>
                                <p>
                                    For very large datasets, finding exact nearest neighbors becomes computationally expensive. Brute-force search requires comparing each query point with all training points, which grows significantly in complexity as the data size increases.
                                </p>
                                <p>
                                    Approximate Nearest Neighbor (ANN) algorithms like KD-tree, Ball-tree, and FAISS trade exactness for efficiency, making them ideal for large datasets. While they may slightly reduce accuracy compared to exact methods, they offer substantial improvements in speed and scalability.
                                </p>
                            </div>
                        }
                    />

                    {/* Feature Scaling & Normalization Importance */}
                    <ContentComponent
                        title="Feature Scaling & Normalization Importance"
                        list={
                            <div>
                                <p>
                                    Feature scaling and normalization are critical for k-NN as the algorithm relies on distance metrics. Features with different ranges can distort distance calculations, causing some features to dominate others.
                                </p>
                                <ul style={{ marginLeft: "20px" }}>
                                    <li><b>Standardization:</b> Rescales features to zero mean and unit variance, making them comparable.</li>
                                    <li><b>Min-Max Normalization:</b> Scales features to a fixed range, such as [0, 1].</li>
                                    <li><b>Robust Scaling:</b> Useful for datasets with outliers; scales features based on the median and interquartile range.</li>
                                </ul>
                                <p>
                                    Without these preprocessing steps, k-NN may produce unreliable predictions, as the distance comparisons would be biased.
                                </p>
                            </div>
                        }
                    />

                    {/* Recommender Systems (User Similarity) */}
                    <ContentComponent
                        title="Recommender Systems (User Similarity)"
                        list={
                            <div>
                                <p>
                                    k-NN is widely used in recommender systems, especially for user similarity-based methods. The algorithm computes the distance between users based on their interactions or ratings. It then finds the k nearest neighbors and recommends items that the neighbors liked.
                                </p>
                                <p>
                                    However, real-world recommender systems with millions of users and items can be computationally expensive. To address this, approximate methods and dimensionality reduction are often employed.
                                </p>
                            </div>
                        }
                    />

                    {/* Handwritten Digit Classification */}
                    <ContentComponent
                        title="Handwritten Digit Classification"
                        list={
                            <div>
                                <p>
                                    k-NN is a strong baseline for handwritten digit classification, such as in the MNIST dataset. The algorithm classifies each digit by comparing the test image with training samples using distance metrics like Euclidean distance.
                                </p>
                                <p>
                                    While k-NN performs well, it becomes computationally heavy for large datasets as it requires comparing the test digit with all training samples. This makes k-NN less efficient than convolutional neural networks (CNNs) for large-scale tasks.
                                </p>
                            </div>
                        }
                    />

                    {/* Medical Diagnosis Datasets */}
                    <ContentComponent
                        title="Medical Diagnosis Datasets"
                        list={
                            <div>
                                <p>
                                    In medical diagnosis, k-NN is used for tasks like disease prediction, where patients are classified based on medical attributes such as symptoms, test results, or demographics.
                                </p>
                                <p>
                                    The simplicity of k-NN is appealing in medicine, where interpretability is crucial. However, its effectiveness depends on preprocessing, handling missing values, and selecting the right distance metric.
                                </p>
                            </div>
                        }
                    />

                    {/* Compare with SVM */}
                    <ContentComponent
                        title="Compare with SVM"
                        list={
                            <div>
                                <p>
                                    k-NN and Support Vector Machines (SVM) differ significantly in their approach. k-NN is a lazy learner that stores the training data and computes distances only at prediction time. SVM, on the other hand, is an eager learner that builds a decision boundary during training.
                                </p>
                                <p>
                                    SVM generally performs better in high-dimensional spaces, while k-NN struggles due to the curse of dimensionality. However, k-NN is more intuitive and simpler to implement, especially for smaller datasets with clear local clusters.
                                </p>
                            </div>
                        }
                    />

                    {/* Computationally Expensive at Prediction Time */}
                    <ContentComponent
                        title="Computationally Expensive at Prediction Time"
                        list={
                            <div>
                                <p>
                                    k-NN is computationally expensive at prediction time because it calculates the distance between the query point and every training data point. This process becomes slow and memory-intensive for large datasets, making k-NN less suitable for real-time systems.
                                </p>
                                <p>
                                    Optimizations like KD-trees and Ball-trees can help, but they are still inefficient for very large or high-dimensional datasets.
                                </p>
                            </div>
                        }
                    />

                    {/* Sensitive to Irrelevant Features */}
                    <ContentComponent
                        title="Sensitive to Irrelevant Features"
                        list={
                            <div>
                                <p>
                                    k-NN is sensitive to irrelevant or noisy features, as they can distort the distance calculations. Irrelevant features with large scales may dominate the decision-making process.
                                </p>
                                <p>
                                    Feature selection, dimensionality reduction, and proper scaling are essential to mitigate this issue. Otherwise, k-NN may suffer from poor accuracy and unstable decision boundaries.
                                </p>
                            </div>
                        }
                    />

                    {/* Struggles with Imbalanced Data */}
                    <ContentComponent
                        title="Struggles with Imbalanced Data"
                        list={
                            <div>
                                <p>
                                    k-NN struggles with imbalanced datasets, as it assigns labels based on the majority of nearest neighbors. This can lead to low recall for minority classes, such as in fraud detection or medical diagnosis.
                                </p>
                                <p>
                                    Strategies like oversampling, undersampling, or weighting the minority class can mitigate this issue, but k-NN is still less robust to imbalance compared to other algorithms designed with class weighting.
                                </p>
                            </div>
                        }
                    />

                    {/* k-NN + Dimensionality Reduction (PCA + k-NN) */}
                    <ContentComponent
                        title="k-NN + Dimensionality Reduction (PCA + k-NN)"
                        list={
                            <div>
                                <p>
                                    Combining k-NN with dimensionality reduction methods like PCA (Principal Component Analysis) helps improve the algorithm's efficiency and performance in high-dimensional spaces. PCA reduces the dimensionality of the data, retaining only the most important features that capture maximum variance.
                                </p>
                                <p>
                                    This combination makes k-NN more scalable and accurate, especially in tasks like image recognition and text classification.
                                </p>
                            </div>
                        }
                    />

                    {/* Weighted k-NN Variants */}
                    <ContentComponent
                        title="Weighted k-NN Variants"
                        list={
                            <div>
                                <p>
                                    Weighted k-NN assigns greater importance to closer neighbors during prediction, reducing the influence of distant, less relevant neighbors. This improves the robustness and accuracy of the model, particularly in applications like medical diagnosis and pattern recognition.
                                </p>
                            </div>
                        }
                    />

                    {/* Ensemble of k-NN with Bagging */}
                    <ContentComponent
                        title="Ensemble of k-NN with Bagging"
                        list={
                            <div>
                                <p>
                                    Bagging can be applied to k-NN to improve its stability and reduce variance. By training multiple k-NN models on bootstrapped subsets of the data and aggregating their predictions, bagging creates a stronger classifier than a single k-NN model.
                                </p>
                                <p>
                                    This approach is effective for tasks like handwritten digit recognition, where small differences in data strongly influence predictions.
                                </p>
                            </div>
                        }
                    />

                </div>
            )
        },
        {
            "content": (
                <KNNVisualizer />
            )
        }





    ],

    questions: [
        {
            id: 'q1',
            question: 'What type of algorithm is K-Nearest Neighbors (KNN)?',
            options: ['A parametric model', 'An instance-based (lazy) learning algorithm', 'A deep neural network', 'A global optimization method'],
            correctAnswer: 1,
            explanation: 'KNN is instance-based and lazy: it stores training examples and makes decisions at prediction time rather than building a global parametric model.'
        },
        {
            id: 'q2',
            question: 'In KNN classification, how is the predicted class typically chosen?',
            options: ['By averaging neighbor feature values', 'By majority vote among the k nearest neighbors', 'By training a decision tree on neighbors', 'By maximizing a likelihood function'],
            correctAnswer: 1,
            explanation: 'KNN predicts the class by majority voting among the k closest training examples.'
        },
        {
            id: 'q3',
            question: 'Why is feature scaling important for KNN?',
            options: ['KNN uses feature counts, not distances', 'Features with larger scales dominate distance calculations', 'Scaling increases model complexity', 'Scaling prevents overfitting'],
            correctAnswer: 1,
            explanation: 'KNN relies on distance metrics — if features are on different scales, those with larger ranges will dominate the distance calculation.'
        },
        {
            id: 'q4',
            question: 'What does the hyperparameter k control?',
            options: ['The maximum tree depth', 'The number of neighbors to consider', 'The learning rate', 'The regularization strength'],
            correctAnswer: 1,
            explanation: 'k sets how many nearest neighbors are used when making a prediction.'
        },
        {
            id: 'q5',
            question: 'Which distance metric is most commonly used with KNN?',
            options: ['Cosine similarity', 'Euclidean distance', 'Jaccard distance', 'Hamming distance'],
            correctAnswer: 1,
            explanation: 'Euclidean distance is the most common choice, though others (Manhattan, Minkowski) are also used depending on the data.'
        },
        {
            id: 'q6',
            question: 'What is a common technique to make neighbors closer count more than distant ones?',
            options: ['Bagging neighbors', 'Distance-weighted voting', 'Using more neighbors', 'Feature hashing'],
            correctAnswer: 1,
            explanation: 'Distance-weighted voting gives closer neighbors larger influence, improving robustness in many cases.'
        },
        {
            id: 'q7',
            question: 'True or False: KNN requires a training phase that fits model parameters.',
            options: ['True', 'False'],
            correctAnswer: 1,
            explanation: 'False. KNN is a lazy learner and mostly stores training data; there is no parameter fitting step like in parametric models.'
        },
        {
            id: 'q8',
            question: 'Which scenario is a weakness for KNN?',
            options: ['Small datasets', 'Well-separated classes', 'High-dimensional data with many irrelevant features', 'Low noise data'],
            correctAnswer: 2,
            explanation: 'High-dimensional data can make distances less meaningful (the "curse of dimensionality"), and irrelevant features hurt KNN performance.'
        },
        {
            id: 'q9',
            question: 'How can you speed up KNN predictions on large datasets?',
            options: ['Use exact brute-force distance computation', 'Reduce k to 1 always', 'Use approximate nearest neighbor libraries like faiss or annoy', 'Increase feature dimensionality'],
            correctAnswer: 2,
            explanation: 'Approximate nearest neighbor methods (faiss, annoy, KD-trees for lower dims) speed up queries at little accuracy cost.'
        },
        {
            id: 'q10',
            question: 'Which preprocessing step is especially recommended before using KNN?',
            options: ['One-hot encode target', 'Feature scaling (standardization or normalization)', 'Remove labels', 'Randomly shuffle features'],
            correctAnswer: 1,
            explanation: 'Feature scaling ensures that all features contribute fairly to distance calculations.'
        },
        {
            id: 'q11',
            question: 'What happens if you set k too large?',
            options: ['Model becomes more sensitive to noise', 'Decision boundary becomes smoother and may underfit', 'Model overfits strongly', 'Training time increases dramatically'],
            correctAnswer: 1,
            explanation: 'Large k averages over many points which smooths the boundary and can lead to underfitting.'
        },
        {
            id: 'q12',
            question: 'Which of the following is a typical application of KNN?',
            options: ['Image generation', 'Recommendation systems and simple classification baselines', 'Training deep reinforcement learning agents', 'Compiler optimization'],
            correctAnswer: 1,
            explanation: 'KNN is often used in recommendation settings and as a simple baseline for classification problems.'
        },
        {
            id: 'q13',
            question: 'True or False: KNN naturally provides probability estimates for class membership.',
            options: ['True', 'False'],
            correctAnswer: 0,
            explanation: 'True — KNN can estimate class probabilities by the proportion of neighbors belonging to each class (optionally weighted by distance).'
        },
        {
            id: 'q14',
            question: 'Which method helps reduce the effect of irrelevant features for KNN?',
            options: ['Feature selection or dimensionality reduction (e.g., PCA)', 'Increasing k arbitrarily', 'Using raw features only', 'Doubling the dataset size'],
            correctAnswer: 0,
            explanation: 'Feature selection or dimensionality reduction makes distances more meaningful by removing irrelevant/noisy features.'
        },
        {
            id: 'q15',
            question: 'What is the time complexity of a naive KNN prediction (brute-force) for one query with n training examples and d dimensions?',
            options: ['O(n + d)', 'O(nd)', 'O(log n)', 'O(1)'],
            correctAnswer: 1,
            explanation: 'A brute-force KNN prediction computes distances to all n examples, each distance costing O(d), giving O(nd).'
        },
        {
            id: 'q16',
            question: 'Which option can help when there are ties in majority voting for KNN (binary classification)?',
            options: ['Use even k', 'Use odd k or distance-weighted voting', 'Remove the closest neighbor', 'Increase feature count'],
            correctAnswer: 1,
            explanation: 'Choosing an odd k avoids ties in binary classification; distance-weighted voting also reduces tie probability.'
        },
        {
            id: 'q17',
            question: 'Which library provides an efficient KNN implementation in Python?',
            options: ['scikit-learn', 'TensorFlow Serving', 'NLTK', 'Matplotlib'],
            correctAnswer: 0,
            explanation: 'Scikit-learn includes KNeighborsClassifier with options for weighting and different neighbor algorithms (ball_tree, kd_tree, brute).'
        },
        {
            id: 'q18',
            question: 'True or False: KNN can be used for regression tasks.',
            options: ['True', 'False'],
            correctAnswer: 0,
            explanation: 'True — KNN regression predicts the average (or weighted average) of the neighbors’ target values.'
        },
        {
            id: 'q19',
            question: 'What is one interpretation of KNN decision regions?',
            options: ['They are parametric bell-shaped curves', 'They are Voronoi regions around training points', 'They are Fourier transforms', 'They are clustering centroids'],
            correctAnswer: 1,
            explanation: 'KNN decision regions can be seen as Voronoi cells: each training point controls the region of queries closest to it.'
        },
        {
            id: 'q20',
            question: 'Which of the following is NOT a recommended practice when using KNN?',
            options: ['Scale your features', 'Try different k values and validate', 'Include many irrelevant features without selection', 'Consider approximate neighbors for large data'],
            correctAnswer: 2,
            explanation: 'Including many irrelevant features without selection is harmful; feature selection/dimensionality reduction is recommended.'
        }
    ]

};





















