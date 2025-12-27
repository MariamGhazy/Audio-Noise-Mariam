import { TopicContent, Topic, QuizQuestion } from "../components/Content"
import ContentComponent from "../components/ContentComponent"
import React from "react"
// import { MathJax, MathJaxContext } from "better-react-mathjax";
import { TextSearchIcon, ChartBarStackedIcon } from "lucide-react"

export const DatasetInformation: Topic = {
  id: 'ml-dataset-Information',
  title: 'Diabetes Dataset',
  description: 'Understanding the dataset features and how dataset size impacts model accuracy, precision, and recall',
  duration: '15 min',
  icon: TextSearchIcon,
  content:
    [
      {
        content: (
          <div>
            <ContentComponent
              title="DiaBD Dataset"
              list={
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <>
                    <h3 className="text-lg font-bold">Diabetes Prediction Dataset</h3>
                    <p>This dataset is related to diabetes prediction. It contains several attributes related to health metrics, and the goal is to predict whether a person has diabetes based on these metrics. Below is a description of each attribute in the dataset:</p>
                  </>

                  <>
                    <h3 className="text-lg font-bold">Dataset Attributes:</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr style={{ backgroundColor: '#f2f2f2' }}>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Attribute Name</th>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Age</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Age of the patient.</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Gender</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Gender of the patient.</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Pulse Rate</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Pulse rate of the patient.</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Systolic BP</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Systolic blood pressure.</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Diastolic BP</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Diastolic blood pressure.</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Glucose</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Glucose level in the blood.</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Height</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Height of the patient (m).</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Weight</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Weight of the patient (kg).</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>BMI</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Body Mass Index of the patient.</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Family Diabetes</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Family history of diabetes (binary).</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Hypertensive</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Whether the patient is hypertensive (binary).</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Family Hypertension</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Family history of hypertension (binary).</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Cardiovascular Disease</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Whether the patient has cardiovascular disease (binary).</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Stroke</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Whether the patient has had a stroke (binary).</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Diabetic</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Target variable: 1 for diabetic, 0 for non-diabetic.</td>
                        </tr>
                      </tbody>
                    </table>
                  </>

                  <h2 className="text-lg font-bold">Dataset Analysis</h2>
                  <div style={{ display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", gap: "30px" }} >
                    <div>
                      <h4 className=""> Feature Distribution</h4>
                      <img src="./dataset/DiaBD_features.png" alt="Feature Distribution" style={{ width: "100%", height: "auto" }} />
                    </div>
                    <div>
                      <h4 className=""> Class Distribution</h4>
                      <img src="./dataset/DiaBD_class.png" alt="Class Distribution" style={{ width: "100%", height: "auto" }} />
                    </div>
                  </div>

                </div>
              }
            />
          </div>
        )
      },
      {
        content: (
          <div>
            <ContentComponent
              title="Diabetes Health Indicators Dataset"
              list={
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <>

                    <h3 className="text-lg font-bold">Diabetes Health Indicators Dataset</h3>
                    <p>This dataset contains various health indicators that can be used to predict diabetes risk. It includes health metrics like blood pressure, cholesterol levels, BMI, and lifestyle factors such as smoking, alcohol consumption, and physical activity. Below is an explanation of each attribute in the dataset:</p>

                  </>

                  <>
                    <h3 className="text-lg font-bold">Dataset Attributes:</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr style={{ backgroundColor: '#f2f2f2' }}>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Attribute Name</th>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Diabetes_012</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The diabetes status of the individual. 0 = No diabetes, 1 = Pre-diabetes, 2 = Diagnosed diabetes.</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>HighBP</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Whether the individual has high blood pressure (1 = Yes, 0 = No).</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>HighChol</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Whether the individual has high cholesterol (1 = Yes, 0 = No).</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>CholCheck</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Whether the individual has had a cholesterol check (1 = Yes, 0 = No).</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>BMI</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Body Mass Index (BMI) is a measure of body fat based on height and weight.</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Smoker</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Whether the individual is a smoker (1 = Yes, 0 = No).</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Stroke</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Whether the individual has a history of stroke (1 = Yes, 0 = No).</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>HeartDiseaseorAttack</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Whether the individual has a history of heart disease or attack (1 = Yes, 0 = No).</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>PhysActivity</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Whether the individual engages in physical activity (1 = Yes, 0 = No).</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Fruits</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Whether the individual consumes fruits regularly (1 = Yes, 0 = No).</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Veggies</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Whether the individual consumes vegetables regularly (1 = Yes, 0 = No).</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>HvyAlcoholConsump</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Whether the individual consumes heavy alcohol (1 = Yes, 0 = No).</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>AnyHealthcare</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Whether the individual has access to healthcare (1 = Yes, 0 = No).</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>NoDocbcCost</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Whether the individual did not visit a doctor due to cost (1 = Yes, 0 = No).</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>GenHlth</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The general health rating of the individual, rated on a scale from 1 (Poor) to 5 (Excellent).</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>MentHlth</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The number of mental health days in the past 30 days.</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>PhysHlth</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The number of physical health days in the past 30 days.</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>DiffWalk</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Whether the individual has difficulty walking (1 = Yes, 0 = No).</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Sex</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Gender of the individual (0 = Female, 1 = Male).</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Age</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The age of the individual.</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Education</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The education level of the individual. 1 = Less than high school, 2 = High school graduate, 3 = Some college, 4 = College graduate, 5 = Graduate degree.</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Income</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Income level of the individual. Various levels (1 = Less than $10,000, etc.).</td>
                        </tr>
                      </tbody>
                    </table>
                  </>
                  <h2 className="text-lg font-bold">Dataset Analysis</h2>
                  <div style={{ display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", gap: "30px" }} >
                    <div>
                      <h4 className=""> Feature Distribution</h4>
                      <img src="./dataset/Dia_012_features.png" alt="Feature Distribution" style={{ width: "100%", height: "auto" }} />
                    </div>
                    <div>
                      <h4 className=""> Class Distribution</h4>
                      <img src="./dataset/Dia_012_class.png" alt="Class Distribution" style={{ width: "100%", height: "auto" }} />
                    </div>
                  </div>


                </div>
              }
            />
          </div>
        )
      },
      {
        content: (
          <div>
            <ContentComponent
              title="Pima Indians Diabetes Dataset"
              list={
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <>

                    <h3 className="text-lg font-bold">Diabetes Prediction Dataset</h3>
                    <p>This dataset is related to diabetes prediction. It contains several attributes related to health metrics, and the goal is to predict whether a person has diabetes based on these metrics. Below is an explanation of each attribute in the dataset:</p>
                  </>

                  <>
                    <h3 className="text-lg font-bold">Dataset Attributes:</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr style={{ backgroundColor: '#f2f2f2' }}>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Attribute Name</th>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Pregnancies</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The number of times the patient has been pregnant. A higher number of pregnancies may indicate a risk factor, especially in the context of gestational diabetes.</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Glucose</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The plasma glucose concentration after 2 hours in an oral glucose tolerance test. High glucose levels are a strong indicator of diabetes.</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>BloodPressure</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The diastolic blood pressure (mm Hg). High blood pressure is often associated with diabetes.</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>SkinThickness</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The thickness of the skin at the triceps (mm). While it may not be directly correlated, higher skin thickness could indicate more fat and insulin resistance.</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Insulin</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The amount of insulin (mu U/ml) in the blood. Insulin resistance is a major factor in type 2 diabetes.</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>BMI (Body Mass Index)</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The body mass index, calculated from weight and height (kg/m²). Higher BMI is a significant risk factor for diabetes.</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>DiabetesPedigreeFunction</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>A function that represents a patient's family history of diabetes. A higher value suggests a stronger family history of diabetes.</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Age</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The age of the patient. Older age increases the likelihood of diabetes, particularly type 2 diabetes.</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Outcome</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The target variable (1 indicates the patient has diabetes, and 0 indicates they do not).</td>
                        </tr>
                      </tbody>
                    </table>
                  </>

                  <h2 className="text-lg font-bold">Dataset Analysis</h2>
                  <div style={{ display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", gap: "30px" }} >
                    <div>
                      <h4 className=""> Feature Distribution</h4>
                      <img src="./dataset/Pima_features.png" alt="Feature Distribution" style={{ width: "100%", height: "auto" }} />
                    </div>
                    <div>
                      <h4 className=""> Class Distribution</h4>
                      <img src="./dataset/Pima_class.png" alt="Class Distribution" style={{ width: "100%", height: "auto" }} />
                    </div>
                  </div>
                </div>



              }
            />
          </div>
        )
      },


      {
        content: (
          <div>
            <ContentComponent
              title="Diabetes Prediction Dataset Comparison"
              list={
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <>
                    <h3 className="text-lg font-bold">Diabetes Prediction Dataset</h3>
                    <p>
                      This dataset is related to diabetes prediction. It contains several attributes related to health metrics, and the goal is to predict whether a person has diabetes based on these metrics. Below is an explanation of each attribute in the dataset:
                    </p>
                  </>
                  <>
                    <h3 className="text-lg font-bold">Dataset Attributes:</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr style={{ backgroundColor: '#f2f2f2' }}>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Attribute Name</th>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>gender</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            The gender of the individual (e.g., Female, Male). Gender can affect the risk of diabetes and other health conditions.
                          </td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>age</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            The age of the individual. Age is a known risk factor for developing diabetes, especially type 2 diabetes.
                          </td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>hypertension</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            Indicates whether the individual has hypertension (1 for yes, 0 for no). Hypertension is a major risk factor for diabetes.
                          </td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>heart_disease</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            Indicates whether the individual has heart disease (1 for yes, 0 for no). Heart disease is commonly found alongside diabetes.
                          </td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>smoking_history</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            The individual's smoking history (e.g., "never," "No Info," "current"). Smoking increases the risk of diabetes and other health issues.
                          </td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>bmi</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            The body mass index (BMI) of the individual, calculated from weight and height (kg/m²). Higher BMI is a significant risk factor for diabetes.
                          </td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>HbA1c_level</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            The individual's HbA1c level, which indicates the average blood glucose level over the past two to three months. A higher HbA1c indicates poor long-term blood glucose control.
                          </td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>blood_glucose_level</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            The individual's blood glucose level at the time of testing. Elevated blood glucose levels are a direct indicator of diabetes.
                          </td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>diabetes</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            The target variable indicating whether the individual has diabetes (1 for yes, 0 for no).
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </>
                  <h2 className="text-lg font-bold">Dataset Analysis</h2>
                  <div style={{ display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", gap: "30px" }} >
                    <div>
                      <h4 className=""> Feature Distribution</h4>
                      <img src="./dataset/Dia_pred_feature.png" alt="Feature Distribution" style={{ width: "100%", height: "auto" }} />
                    </div>
                    <div>
                      <h4 className=""> Class Distribution</h4>
                      <img src="./dataset/Dia_pred_class.png" alt="Class Distribution" style={{ width: "100%", height: "auto" }} />
                    </div>
                  </div>

                </div>
              }
            />
          </div>
        )
      },

      {
        content: (
          <div>
            <ContentComponent
              title="Diabetes Dataset"
              list={
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <>

                    <h3 className="text-lg font-bold">Diabetes Prediction Dataset</h3>
                    <p>This dataset is related to diabetes prediction. It contains several attributes related to health metrics, and the goal is to predict whether a person has diabetes based on these metrics. Below is an explanation of each attribute in the dataset:</p>
                  </>

                  <>
                    <h3 className="text-lg font-bold">Dataset Attributes:</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr style={{ backgroundColor: '#f2f2f2' }}>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Attribute Name</th>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Pregnancies</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The number of times the patient has been pregnant. A higher number of pregnancies may indicate a risk factor, especially in the context of gestational diabetes.</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Glucose</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The plasma glucose concentration after 2 hours in an oral glucose tolerance test. High glucose levels are a strong indicator of diabetes.</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>BloodPressure</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The diastolic blood pressure (mm Hg). High blood pressure is often associated with diabetes.</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>SkinThickness</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The thickness of the skin at the triceps (mm). While it may not be directly correlated, higher skin thickness could indicate more fat and insulin resistance.</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Insulin</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The amount of insulin (mu U/ml) in the blood. Insulin resistance is a major factor in type 2 diabetes.</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>BMI (Body Mass Index)</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The body mass index, calculated from weight and height (kg/m²). Higher BMI is a significant risk factor for diabetes.</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>DiabetesPedigreeFunction</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>A function that represents a patient's family history of diabetes. A higher value suggests a stronger family history of diabetes.</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Age</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The age of the patient. Older age increases the likelihood of diabetes, particularly type 2 diabetes.</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Outcome</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>The target variable (1 indicates the patient has diabetes, and 0 indicates they do not).</td>
                        </tr>
                      </tbody>
                    </table>
                  </>

                  <h2 className="text-lg font-bold">Dataset Analysis</h2>
                  <div style={{ display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", gap: "30px" }} >
                    <div>
                      <h4 className=""> Feature Distribution</h4>
                      <img src="./dataset/Pima_more_features.png" alt="Feature Distribution" style={{ width: "100%", height: "auto" }} />
                    </div>
                    <div>
                      <h4 className=""> Class Distribution</h4>
                      <img src="./dataset/Pima_more_class.png" alt="Class Distribution" style={{ width: "100%", height: "auto" }} />
                    </div>
                  </div>
                </div>



              }
            />
          </div>
        )
      },


    ]
}
export const DatasetAnlysis: Topic = {
  id: 'ml-dataset-analysis',
  title: 'Dataset Performance Analysis on Algorithm',
  description: 'Understanding the dataset features and how dataset size impacts model accuracy, precision, and recall',
  duration: '15 min',
  icon: ChartBarStackedIcon,
  content:
    [
      {
        content: (
          <div>
            <ContentComponent
              title="DiaBD Dataset"
              list={
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>


                  <>
                    <h3 className="text-lg font-bold">Model Performance with Increasing Features by Using Random forest</h3>
                    <p>As the number of features increases, the model's performance often improves. Below is a table comparing how the accuracy, precision, and recall metrics typically change as more features are added for diabetes prediction:</p>

                    <table>
                      <thead>
                        <tr style={{ backgroundColor: '#f2f2f2' }}>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Number of Features</th>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}> Output</th>

                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>4 Features{'(age - gender - Glucose level - BMI)'}</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><img src="./dataset/DiaBD_5.png" alt="92.7%" /></td>

                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>{' 7 Features (hypertensive - Stroke - Pulse rate)'}</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><img src="./dataset/DiaBD_8.png" alt="93.2%" /></td>

                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>15 Features</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><img src="./dataset/DiaBD_15.png" alt="93.8%" /></td>

                        </tr>
                      </tbody>
                    </table>

                    <p><b>Accuracy</b>: As more features are added, the model is able to capture more information, which can lead to a better fit to the data and thus higher accuracy.</p>
                    <p><b>Precision</b>: More features provide more distinct signals, which often improve the model’s ability to correctly identify diabetic cases and thus increase precision.</p>
                    <p><b>Recall</b>: With an increase in features, the model becomes better at identifying all diabetic patients, which typically improves recall.</p>
                    <p><b>F1 Score</b>: The harmonic mean of precision and recall, which also tends to improve as more relevant features are included in the model.</p>
                  </>
                  <>
                    <h3 className="text-lg font-bold">Conclusion</h3>
                    <p>In summary, understanding the features of the diabetes prediction dataset is crucial for building effective machine learning models. Additionally, increasing the dataset size and the number of features generally leads to improved model performance across key metrics such as accuracy, precision, recall, and F1 score. which give you note to make feature selection and engineering a priority in your modeling efforts.</p>
                  </>
                </div>
              }
            />
          </div>
        )
      },
       {
        content: (
          <div>
            <ContentComponent
              title="Pima Indians Diabetes Dataset Vs Diabetes  Dataset"
              list={
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                  <>

                    <h3 className="text-lg font-bold">Model Performance with Increasing Dataset Size by Random Forest</h3>
                    <p>As the dataset grows in size, its impact on model performance is important to observe. Below is a table that compares how the accuracy, precision, and recall metrics typically change with increasing dataset size for diabetes prediction:</p>

                     <table>
                      <thead>
                        <tr style={{ backgroundColor: '#f2f2f2' }}>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Dataset </th>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Output</th>

                        </tr>
                      </thead>
                      <tbody>

                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Pima</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><img src="./dataset/Pima_out_small.png" alt="Pima Output" /></td>

                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>{'Diabetes'}</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><img src="./dataset/Pima_out.png" alt="Diabetes Health Indicators Output" /></td>

                        </tr>

                      </tbody>
                    </table>
                    <p><b>Accuracy</b>: The percentage of correctly predicted instances out of the total instances. As the dataset size increases, the model becomes better at generalizing, leading to higher accuracy.</p>
                    <p><b>Precision</b>: The percentage of true positives (correctly predicted diabetes cases) out of all predicted positives (both true positives and false positives). With more data, the model is able to distinguish better between true and false positives, improving precision.</p>
                    <p><b>Recall</b>: The percentage of true positives out of all actual positives. Increasing dataset size helps the model learn more about the features of both diabetic and non-diabetic patients, improving recall.</p>
                  </>



                </div>
              }
            />
          </div>
        )
      },
      {
        content: (
          <div>
            <ContentComponent
              title="Diabetes Health Indicators Dataset"
              list={
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                  <>

                    <h3 className="text-lg font-bold">Diabetes Health Indicators Dataset vs. Pima Indians Diabetes Dataset</h3>
                    <p>This section compares the features of the Diabetes Health Indicators dataset with the Pima Indians Diabetes dataset. Both datasets aim to predict diabetes, but they differ in the number of features, their scope, and their impact on the model's ability to make predictions.</p>

                  </>

                  <>
                    <h3 className="text-lg font-bold">Comparison of Features:</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr style={{ backgroundColor: '#f2f2f2' }}>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Feature</th>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Diabetes Health Indicators Dataset</th>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Pima Indians Diabetes Dataset</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Diabetes Status</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Diabetes_012 (0 = No diabetes, 1 = Pre-diabetes, 2 = Diagnosed diabetes)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Outcome (0 = No, 1 = Yes)</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Age</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Age</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Age</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>High Blood Pressure</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>HighBP (1 = Yes, 0 = No)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Not Available</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>High Cholesterol</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>HighChol (1 = Yes, 0 = No)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Not Available</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Cholesterol Check</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>CholCheck (1 = Yes, 0 = No)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Not Available</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>BMI</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>BMI</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>BMI</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Smoking</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Smoker (1 = Yes, 0 = No)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Not Available</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Physical Activity</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>PhysActivity (1 = Yes, 0 = No)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Not Available</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Heart Disease</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>HeartDiseaseorAttack (1 = Yes, 0 = No)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Not Available</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Education</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Education</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Not Available</td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Income</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Income</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Not Available</td>
                        </tr>
                      </tbody>
                    </table>
                  </>
                  <>

                    <h3 className="text-lg font-bold">Model Performance with  Datasets by Random Forest</h3>
                    <p>As the dataset grows in size, its impact on model performance is important to observe. Below is a table that compares how the accuracy, precision, and recall metrics typically change with increasing dataset size for diabetes prediction:</p>

                    <table>
                      <thead>
                        <tr style={{ backgroundColor: '#f2f2f2' }}>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Dataset </th>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Output</th>

                        </tr>
                      </thead>
                      <tbody>

                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Diabetes Dataset</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><img src="./dataset/Pima_out.png" alt="Pima Output" /></td>

                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>{'Diabetes_012'}</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><img src="./dataset/Dia_012_out.png" alt="Diabetes Health Indicators Output" /></td>

                        </tr>

                      </tbody>
                    </table>
                  </>

                  <>
                    <h3 className="text-lg font-bold">Impact of Feature Differences on Diabetes Prediction</h3>
                    <p>The Diabetes Health Indicators dataset has several features that the Pima Indians Diabetes dataset lacks, such as information about high blood pressure (HighBP), cholesterol levels (HighChol, CholCheck), and heart disease history. These additional features provide more detailed insights into the individual's overall health, which can improve the model's predictive accuracy. For example:</p>
                    <ul>
                      <li><b>High Blood Pressure (HighBP)</b>: High blood pressure is a well-known risk factor for diabetes. The Diabetes Health Indicators dataset includes this information, which can significantly impact the model's ability to identify individuals at risk.</li>
                      <li><b>Cholesterol Check (CholCheck)</b>: Having regular cholesterol checks may indicate the individual's awareness of their health and ability to manage risk factors like high cholesterol, which can affect diabetes risk prediction.</li>
                      <li><b>Heart Disease History (HeartDiseaseorAttack)</b>: A history of heart disease or attacks may be indicative of an individual's overall cardiovascular risk, which can be related to diabetes risk, especially type 2 diabetes.</li>
                    </ul>
                    <p>On the other hand, the Pima Indians Diabetes dataset focuses more on metabolic factors like BMI, insulin levels, and glucose concentrations. This focus makes the Pima dataset more specific to metabolic syndrome, which is closely related to type 2 diabetes.</p>
                    <p>The additional health indicators in the Diabetes Health Indicators dataset provide a more holistic view of an individual's health, allowing the model to make more informed predictions about diabetes risk. However, adding more features can also introduce noise, which may affect model performance if not carefully managed.</p>
                  </>

                </div>
              }
            />
          </div>
        )
      },
      {
        content: (
          <div>
            <ContentComponent
              title="Diabetes Prediction Dataset"
              list={
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                
                  <>
                    <h3 className="text-lg font-bold">Pima Indians Diabetes Dataset vs Diabetes Predictions Dataset</h3>
                    <p>
                      Below is a comparison of the Pima Indians Diabetes Dataset and the  Diabetes Predictions Dataset. This comparison highlights the differences in attributes and how these differences impact diabetes prediction.
                    </p>
                  </>

                  <>
                    <h3 className="text-lg font-bold">Dataset Features Comparison:</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr style={{ backgroundColor: '#f2f2f2' }}>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Feature</th>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Pima Indians Dataset</th>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Uploaded Dataset</th>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Impact on Prediction</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Pregnancies</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Yes (Number of pregnancies)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>No</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            Important for gestational diabetes prediction.
                          </td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Glucose</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Yes (Plasma glucose concentration)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>No</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            Strong indicator of diabetes.
                          </td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>BloodPressure</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Yes (Diastolic BP)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>No</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            High blood pressure correlates with diabetes risk.
                          </td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>SkinThickness</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Yes (Thickness at triceps)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>No</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            Skin thickness indicates fat and insulin resistance.
                          </td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Insulin</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Yes (Insulin level)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>No</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            Key for insulin resistance in type 2 diabetes.
                          </td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>BMI</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Yes (Body mass index)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Yes (Body mass index)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            A key risk factor for diabetes in both datasets.
                          </td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>DiabetesPedigreeFunction</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Yes (Family history of diabetes)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>No</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            Family history is a significant risk factor for diabetes.
                          </td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Age</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Yes (Age)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Yes (Age)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            Age is a known risk factor for diabetes in both datasets.
                          </td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Outcome/Diabetes</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Yes (Target variable)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Yes (Target variable)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            Both datasets include the same target variable.
                          </td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Hypertension</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>No</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Yes (Hypertension)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            Hypertension is associated with diabetes risk in the uploaded dataset.
                          </td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Heart Disease</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>No</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Yes (Heart disease)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            Heart disease is a comorbidity with diabetes in the uploaded dataset.
                          </td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>Smoking History</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>No</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Yes (Smoking history)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            Smoking history is a known risk factor for diabetes.
                          </td>
                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><b>HbA1c Level</b></td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>No</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Yes (HbA1c level)</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                            HbA1c level gives insight into long-term glucose control, enhancing prediction accuracy.
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </>
                                 <>

                    <h3 className="text-lg font-bold">Model Performance with  Datasets by Random Forest</h3>
                    <p>As the dataset grows in size, its impact on model performance is important to observe. Below is a table that compares how the accuracy, precision, and recall metrics typically change with increasing dataset size for diabetes prediction:</p>

                    <table>
                      <thead>
                        <tr style={{ backgroundColor: '#f2f2f2' }}>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Dataset </th>
                          <th style={{ padding: '8px', border: '1px solid #ddd' }}>Output</th>

                        </tr>
                      </thead>
                      <tbody>

                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>Diabetes Dataset</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><img src="./dataset/Pima_out.png" alt="Pima Output" /></td>

                        </tr>
                        <tr style={{ backgroundColor: 'rgb(0, 0, 98%)' }}>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}>{'Diabetes Prediction'}</td>
                          <td style={{ padding: '8px', border: '1px solid #ddd' }}><img src="./dataset/Dia_pred_out.png" alt="Diabetes Health Indicators Output" /></td>

                        </tr>

                      </tbody>
                    </table>
                  </>

                  <>
                    <h3 className="text-lg font-bold">Impact of Feature Differences on Diabetes Prediction</h3>
                    <p>The Diabetes Health Indicators dataset has several features that the Pima Indians Diabetes dataset lacks, such as information about high blood pressure (HighBP), cholesterol levels (HighChol, CholCheck), and heart disease history. These additional features provide more detailed insights into the individual's overall health, which can improve the model's predictive accuracy. For example:</p>
                    <ul>
                      <li><b>High Blood Pressure (HighBP)</b>: High blood pressure is a well-known risk factor for diabetes. The Diabetes Health Indicators dataset includes this information, which can significantly impact the model's ability to identify individuals at risk.</li>
                      <li><b>Cholesterol Check (CholCheck)</b>: Having regular cholesterol checks may indicate the individual's awareness of their health and ability to manage risk factors like high cholesterol, which can affect diabetes risk prediction.</li>
                      <li><b>Heart Disease History (HeartDiseaseorAttack)</b>: A history of heart disease or attacks may be indicative of an individual's overall cardiovascular risk, which can be related to diabetes risk, especially type 2 diabetes.</li>
                    </ul>
                    <p>On the other hand, the Pima Indians Diabetes dataset focuses more on metabolic factors like BMI, insulin levels, and glucose concentrations. This focus makes the Pima dataset more specific to metabolic syndrome, which is closely related to type 2 diabetes.</p>
                    <p>The additional health indicators in the Diabetes Health Indicators dataset provide a more holistic view of an individual's health, allowing the model to make more informed predictions about diabetes risk. However, adding more features can also introduce noise, which may affect model performance if not carefully managed.</p>
                  </>
                </div>
              }
            />
          </div>
        )
      },

      {
        content: (
          <div>
            <ContentComponent
              // title="Your Time to Explore"
              list={
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center', justifyContent: 'center' }}>
                  <>
                    <img src="./assets/Explore.png" alt="Dataset" style={{ width: '40%', height: '45vh', }} />
                    <h3 className="text-lg font-bold">Go To Practical Part and Explore the Dataset🙃</h3>
                    {/* <p >A dataset containing various health indicators related to diabetes.</p> */}
                    <p className="text-muted-foreground"> Did you notice the spelling mistake in the picture?😏</p>
                  </>
                </div>} />
          </div>
        )
      }


    ]
}

