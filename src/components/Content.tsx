import SoundWave from "../assets/Sound-wave.gif";
import Waveform from "../assets/Waveform.gif";
import MechanicalWaveform from "../assets/Mechanical-Waveform.gif";
import NoiseRemoval from "../assets/noise-removal.gif";
import BeatTraking from "../assets/Beat-Traking.gif";
import MusicSync from "../assets/sync music.png";
import MusicSAnalysis from "../assets/music analyis.png";
import PerformanceTools from "../assets/performanceTools.png";
import InteractiveMedia from "../assets/Iinteractive Media.png";
import AudioEditing from "../assets/AudioEditing.png";
import MobileAPP from "../assets/MobileApp.png";
import EventDetection from "../assets/EventDetection.png";

import React, { useMemo } from "react";
import ContentComponent from "./ContentComponent";
import ContentWithImage from "./ContentWithImage";
import {
  Brain,
  Bot,
  TreeDeciduous,
  ChartSpline,
  BrainCircuit,
  Syringe,
  Trees,
  Users,
  SquareDashed,
  Waypoints,
} from "lucide-react";
import { LogisticRegression } from "../topicContent/LogisticRegression";
import { log } from "console";
import { DecisionTree } from "../topicContent/DecisionTree";
import { RandomForest } from "../topicContent/RandomForest";
import { SupportVectorMachine } from "../topicContent/SVM";
import { GradientBoosting } from "../topicContent/GradientBoosting";
import { KNN } from "../topicContent/KNN";
import { Naive } from "../topicContent/Naive";
import { DatasetAnlysis, DatasetInformation } from "../topicContent/Dataset";
import { useAppDispatch } from "../store/hooks";
import { MathJax, MathJaxContext } from "better-react-mathjax";
import { setCurrentTopic } from "../store/topicsSlice";
import "./Content.css";
import ContentWithImageDesign from "./ContentWithImageDesign";
import { Color } from "three";
import CodeViewer from "./CodeViewer";

export interface TopicContent {
  content?: React.ReactNode;
  visualization?: React.ReactNode;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  content: TopicContent[];
  duration: string;
  icon: typeof Brain;
  questions?: QuizQuestion[];
}

export const useTopics = (): Topic[] => {
  const dispatch = useAppDispatch();
  return useMemo(
    () => [
      {
        id: "audio-signal-processing-time-domain",
        title: "Audio Analysis - Time Domaine",
        description:
          "Foundations of audio representation, pitch and loudness perception, Fourier transform intuition, and audio feature categorization for machine learning applications.",
        duration: "60 min",
        icon: Waypoints,
        content: [
          {
            // Major Part 1: Fundamentals of 1. Sound & Waveforms
            content: (
              <ContentWithImageDesign
                title=""
                children={
                  <div>
                    <span
                      style={{
                        color: "#F97316",
                        fontSize: "32px",
                        fontWeight: "bold",
                        marginBottom: "12px",
                      }}
                    >
                      <div className="text-center">
                        <h2 className="text-3xl font-bold text-orange-500 mb-4 leading-snug">
                          Audio Representation and Waveforms
                        </h2>

                        <img
                          src={SoundWave}
                          alt="Sound Wave"
                          className="mx-auto w-3/4 max-w-[500px] mb-8"
                        />
                      </div>
                    </span>

                    <p className="text-xl mb-6">
                      <span className="font-bold">Sound</span> originates from
                      vibrating objects. These vibrations cause air molecules to
                      move back and forth, producing pressure variations that
                      travel as waves.
                    </p>

                    <ContentWithImageDesign
                      title=""
                      imageSrc={Waveform}
                      children={
                        <div className="mb-8 text-left">
                          <h3
                            style={{
                              color: "#1F2937",
                              fontSize: "24px",
                              fontWeight: "bold",
                              marginBottom: "12px",
                            }}
                          >
                            Waveform
                          </h3>
                          <p className="text-lg leading-relaxed text-justify">
                            The alternating pressure travels through the air as
                            a wave, from its source to a listener or a
                            microphone. In audio editing or synthesis, waveforms
                            help visualize the nature of a sound signal, showing
                            its loudness changes and frequency content over
                            time. For example, a voice waveform would show
                            complex patterns due to varying pitches and tones,
                            whereas a pure musical note might display a regular
                            sinusoidal pattern (pressure–time plot).
                          </p>
                        </div>
                      }
                    />

                    <ContentWithImageDesign
                      title=""
                      imageSrc={MechanicalWaveform}
                      children={
                        <div className="mb-8 text-left">
                          <h3
                            style={{
                              color: "#1F2937",
                              fontSize: "24px",
                              fontWeight: "bold",
                              marginBottom: "12px",
                            }}
                          >
                            Mechanical Wave
                          </h3>
                          <ul className="list-disc list-inside space-y-2 text-lg text-justify">
                            <li>Oscillation that travels through space</li>
                            <li>Energy travels from one point to another</li>
                            <li>The medium is deformed</li>
                          </ul>
                        </div>
                      }
                    />
                  </div>
                }
              />
            ),
          },

          {
            // Major Part 2: Periodic / Aperiodic 1. Sound, Sinusoids, Pitch
            content: (
              <MathJaxContext>
                <ContentWithImageDesign
                  title="Periodic vs Aperiodic Sound, Sinusoids, and Pitch"
                  imageSrc="./assets/pitch-frequency-mapping.png"
                  children={
                    <div>
                      <ContentComponent
                        imageSrc=""
                        title="Periodic and aperiodic sounds"
                        list={
                          <div>
                            <p>
                              The sound classNameified into periodic and
                              aperiodic
                            </p>
                            <p>
                              In waveform, If the points of high and low air
                              pressure repeat in an alternating and regular
                              fashion, the resulting waveform is called
                              periodic. In this case, the period of the wave is
                              defined as the time required to complete a cycle.
                              The frequency, measured in Hertz (Hz), is the
                              reciprocal of the period. The simplest type of
                              periodic waveform is sine wave. A sinusoid is
                              completely specified by its frequency, its
                              amplitude (the peak deviation of the sinusoid from
                              its mean), and its phase (determining where in its
                              cycle the sinusoid is at time zero).
                            </p>

                            <div
                              style={{
                                display: "flex",
                                justifyContent: "center",
                              }}
                            >
                              <MathJax>
                                {"\\(\\ x(t) = A \\sin(2 \\pi f t + \\phi) \\)"}
                              </MathJax>
                            </div>
                            <p>
                              Where A is amplitude, f frequency which is 1/T
                              where T is the period, φ is the phase.
                            </p>

                            <p>
                              High frequency or high amplitude leads to louder
                              sound.
                            </p>
                          </div>
                        }
                      />

                      <ContentWithImageDesign
                        title="Pitch and logarithmic perception"
                        imageSrc="./assets/pitch.png"
                        children={
                          <div>
                            <p>
                              <strong>Pitch</strong> is how we perceive the
                              frequency of a sound — basically, how "high" or
                              "low" it sounds.
                            </p>
                            <p>
                              Our ears do not hear frequency linearly (equal
                              jumps in Hz). Instead, pitch perception is
                              logarithmic, meaning that when frequency doubles,
                              we hear it as the same note, but higher — this
                              doubling is called an octave.
                            </p>
                            <p>
                              For example, if you hear a tone at 440 Hz
                              (standard A4), doubling to 880 Hz sounds like the
                              same note one octave higher, even though the
                              frequency changed by 440 Hz.
                            </p>
                            <p>
                              Two frequencies are perceived as similar if one is
                              a power of 2 times the other (like 220 Hz and 440
                              Hz, 440 Hz and 880 Hz).
                            </p>
                            <p>
                              This logarithmic nature also explains why musical
                              notes are spaced based on frequency ratios rather
                              than differences, making the perceived distance
                              between intervals consistent across the scale. Our
                              brains hear pitch changes in multiplicative steps
                              — a doubling in frequency sounds like going up one
                              octave, not just a bigger jump in pitch.
                            </p>
                          </div>
                        }
                      />

                      <ContentComponent
                        imageSrc=""
                        title="Mapping pitch to frequency"
                        list={
                          <div>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "center",
                              }}
                            >
                              <MathJax>
                                {
                                  "\\( f(p) = 440 \\cdot 2^{\\frac{p - 69}{12}} \\)"
                                }
                              </MathJax>
                              ,
                              <MathJax>
                                {
                                  "\\( \\frac{f(p+1)}{f(p)} = 2^{\\frac{1}{12}} \\approx 1.059 \\)"
                                }
                              </MathJax>
                            </div>
                            <p>
                              <b>1- </b>Octave divided in 1200 cents
                            </p>
                            <p>
                              <b>2- </b>100 cents in a semitone
                            </p>
                            <p>
                              {" "}
                              <b>3- </b>Noticeable pitch difference: 10-25 cents
                            </p>
                          </div>
                        }
                      />
                    </div>
                  }
                />
              </MathJaxContext>
            ),
          },
          {
            // Major Part 3: Intensity, Loudness and Timbre
            content: (
              <ContentWithImageDesign
                title="Intensity, Loudness, and Timbre"
                // imageSrc="./assets/intensity-loudness.png"
                children={
                  <div>
                    <ContentWithImageDesign
                      title=" Sound power and intensity"
                      list={
                        <MathJaxContext>
                          <div>
                            <p>
                              <b>Sound power:</b> it is a rate at which energy
                              is transferred.it is also energy per unit of time
                              emitted by a sound source in all directions,
                              measured in watt (W)
                            </p>
                            <p>
                              <b>Sound intensity:</b> it represents sound power
                              per unit area, measured in W/m2
                            </p>
                            <p>
                              <MathJax>
                                <b>Threshold of hearing:</b> Human can perceive
                                sounds with very small intensities,
                                {
                                  "\\( \\text{TOH} = 10^{-12} \\, \\text{W}/\\text{m}^2 \\)"
                                }
                              </MathJax>
                            </p>
                            <p>
                              <MathJax>
                                <b>Threshold of pain:</b>
                                {
                                  "\\( \\text{TOP} = 10 \\, \\text{W}/\\text{m}^2 \\)"
                                }
                              </MathJax>
                            </p>
                            <p>
                              <MathJax>
                                <b>Intensity level:</b> Logarithmic scale,
                                measured in decibels (dB), Ratio between two
                                intensity values, every ~3 dBs, intensity
                                doubles, and use an intensity of reference (TOH){" "}
                                {
                                  "\\( dB(I) = 10 \\log_{10} \\left( \\frac{I}{I_{TOH}} \\right) \\)"
                                }
                              </MathJax>
                            </p>
                          </div>
                        </MathJaxContext>
                      }
                    />

                    <ContentWithImageDesign
                      title="Intensity level table"
                      list={
                        <div>
                          <table
                            style={{
                              border: "1px solid #000000",
                              borderCollapse: "collapse",
                              width: "100%",
                              textAlign: "left",
                            }}
                          >
                            <thead>
                              <tr>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  source
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  intensity
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Intensity level
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  *TOH
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Threshold of hearing (TOH)
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  10<sup>-12</sup>
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  0 dB
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  1
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Whisper
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  10<sup>-10</sup>
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  20 dB
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  10<sup>2</sup>
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Pianissimo
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  10<sup>-8</sup>
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  40 dB
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  10<sup>4</sup>
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Normal conversation
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  10<sup>-6</sup>
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  60 dB
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  10<sup>6</sup>
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Fortissimo
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  10<sup>-2</sup>
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  100 dB
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  10<sup>10</sup>
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Threshold of pain
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  10
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  130 dB
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  10<sup>13</sup>
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Jet take-off
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  10<sup>2</sup>
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  140 dB
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  10<sup>14</sup>
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Instant perforation of eardrum
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  10<sup>4</sup>
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  160 dB
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  10<sup>16</sup>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      }
                    />

                    <ContentComponent
                      title="Loudness"
                      list={
                        <div>
                          <p>
                            Loudness: Subjective perception of sound intensity,
                            depends on duration / frequency of a sound, depends
                            on age and measured in phons
                          </p>
                        </div>
                      }
                    />
                  </div>
                }
              />
            ),
          },
          {
            // Major Part 5: Audio Features, Abstraction, Temporal Scope, Music Aspect, Signal Domain
            content: (
              <ContentWithImageDesign
                title="Audio Features, Abstraction Levels, and Signal Domains"
                // imageSrc="./assets/audio-features-overview.png"
                children={
                  <div>
                    <p>
                      Audio feature categorization can be grouped across five
                      perspectives:
                    </p>

                    {/* Level of Abstraction */}
                    <ContentComponent
                      title="Level of Abstraction"
                      list={
                        <div>
                          <p>
                            Level of Abstraction in audio features refers to how
                            far the feature is from the raw signal and how
                            interpretable it is to humans. It is typically
                            divided into Low-level, Mid-level, and High-level
                            features:
                          </p>
                          <p>
                            <b>Low-level features:</b> Raw signal properties
                            (e.g., energy, zero-crossing rate, spectrum)
                          </p>
                          <p>
                            <b>Mid-level features:</b> Perceptual or tonal
                            (e.g., MFCC, chroma, spectral centroid)
                          </p>
                          <p>
                            <b>High-level features:</b> Semantic / symbolic
                            (e.g., genre, mood, instrument type)
                          </p>

                          <table
                            style={{
                              border: "1px solid #000000",
                              borderCollapse: "collapse",
                              width: "100%",
                              textAlign: "left",
                            }}
                          >
                            <thead>
                              <tr>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Abstraction Level
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Description
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Examples
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Interpretation Difficulty
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Low-level
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Extracted directly from the signal. Describe
                                  physical sound properties. No musical meaning.
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Amplitude envelope, Energy, Spectral centroid,
                                  Spectral flux, Zero-crossing rate
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Hard for humans to interpret
                                  (mathematical/digital signal features)
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Mid-level
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Derived from low-level features. Related to
                                  musical/perceptual characteristics.
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Pitch, Beat, Note onsets, MFCCs, Fluctuation
                                  patterns
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  More meaningful, but still partly technical
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  High-level
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Semantic, symbolic, or human-interpretable
                                  musical understanding.
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Instrumentation, Key, Chords, Melody, Rhythm,
                                  Tempo, Lyrics, Genre, Mood
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Easy to interpret, matches human perception
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      }
                    />

                    {/* Temporal Scope */}
                    <ContentComponent
                      title="Temporal Scope"
                      list={
                        <div>
                          <p>
                            Temporal Scope describes how much of the audio
                            signal is considered when extracting a feature.
                          </p>
                          <p>
                            Short-term features: Computed on frames (10–50 ms)
                            (e.g., MFCCs, spectral features)
                          </p>
                          <p>
                            Long-term features: Computed over seconds or full
                            tracks (e.g., rhythm patterns, tempo, key, chord
                            progression)
                          </p>

                          <table
                            style={{
                              border: "1px solid #000000",
                              borderCollapse: "collapse",
                              width: "100%",
                              textAlign: "left",
                            }}
                          >
                            <thead>
                              <tr>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Temporal Scope
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Time Span
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  What it Captures
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Examples of Features
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Instantaneous (Short-term)
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  ~20–50 ms frames
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Very local signal behavior. Used because audio
                                  is quasi-stationary only in short windows.
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  MFCCs, spectral centroid, zero-crossing rate,
                                  short-time energy
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Segment-level (Mid-term)
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  From a few seconds up to a phrase/music
                                  section
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Captures patterns, variation, and shape over
                                  time.
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Beat patterns, onset rates, vibrato, timbre
                                  evolution, rhythm descriptors
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Global (Long-term / Full-track)
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Entire recording
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  High-level musical meaning or descriptive
                                  metadata.
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Genre, mood, tempo, key, structure, average
                                  loudness
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      }
                    />

                    {/* Music Aspect */}
                    <ContentComponent
                      title="Music Aspect"
                      list={
                        <div>
                          <p>
                            Timbre-related: MFCC, spectral centroid, spectral
                            roll-off
                          </p>
                          <p>
                            Pitch-related: Fundamental frequency (F0), chroma,
                            key
                          </p>
                          <p>
                            Rhythm-related: Tempo, beat histogram, onset rate
                          </p>
                          <p>
                            Dynamics-related: RMS energy, loudness, dynamic
                            range
                          </p>
                        </div>
                      }
                    />
                  </div>
                }
              />
            ),
          },
          {
            content: (
              <div>
                <ContentComponent
                  title="Signal Domain"
                  list={
                    <div>
                      <p>
                        Signal Domain refers to the way we represent and analyze
                        an audio signal.
                      </p>
                      <p>
                        Time-domain features: ZCR, amplitude envelope,
                        autocorrelation
                      </p>
                      <p>
                        Frequency-domain features: FFT spectrum, spectral shape
                        features
                      </p>
                      <p>
                        Time–frequency domain features: STFT, Mel spectrogram,
                        MFCC
                      </p>

                      <table
                        style={{
                          border: "1px solid #000000",
                          borderCollapse: "collapse",
                          width: "100%",
                          textAlign: "left",
                        }}
                      >
                        <thead>
                          <tr>
                            <th
                              style={{
                                border: "1px solid #000000",
                                padding: "4px",
                              }}
                            >
                              Domain
                            </th>
                            <th
                              style={{
                                border: "1px solid #000000",
                                padding: "4px",
                              }}
                            >
                              Description
                            </th>
                            <th
                              style={{
                                border: "1px solid #000000",
                                padding: "4px",
                              }}
                            >
                              Visualization
                            </th>
                            <th
                              style={{
                                border: "1px solid #000000",
                                padding: "4px",
                              }}
                            >
                              What it Tells Us
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td
                              style={{
                                border: "1px solid #000000",
                                padding: "4px",
                              }}
                            >
                              Time Domain
                            </td>
                            <td
                              style={{
                                border: "1px solid #000000",
                                padding: "4px",
                              }}
                            >
                              Shows how the signal amplitude changes over time.
                            </td>
                            <td
                              style={{
                                border: "1px solid #000000",
                                padding: "4px",
                              }}
                            >
                              Waveform (left image)
                            </td>
                            <td
                              style={{
                                border: "1px solid #000000",
                                padding: "4px",
                              }}
                            >
                              Loudness, envelope, transients, silence vs
                              activity
                            </td>
                          </tr>
                          <tr>
                            <td
                              style={{
                                border: "1px solid #000000",
                                padding: "4px",
                              }}
                            >
                              Frequency Domain
                            </td>
                            <td
                              style={{
                                border: "1px solid #000000",
                                padding: "4px",
                              }}
                            >
                              Shows how much energy exists at each frequency.
                              Obtained using FFT.
                            </td>
                            <td
                              style={{
                                border: "1px solid #000000",
                                padding: "4px",
                              }}
                            >
                              Spectrum (middle image)
                            </td>
                            <td
                              style={{
                                border: "1px solid #000000",
                                padding: "4px",
                              }}
                            >
                              Pitch, harmonic content, timbre shape
                            </td>
                          </tr>
                          <tr>
                            <td
                              style={{
                                border: "1px solid #000000",
                                padding: "4px",
                              }}
                            >
                              Time–Frequency Domain
                            </td>
                            <td
                              style={{
                                border: "1px solid #000000",
                                padding: "4px",
                              }}
                            >
                              Shows how frequency content changes over time.
                              Uses STFT, spectrogram, or mel spectrogram.
                            </td>
                            <td
                              style={{
                                border: "1px solid #000000",
                                padding: "4px",
                              }}
                            >
                              Spectrogram (right image)
                            </td>
                            <td
                              style={{
                                border: "1px solid #000000",
                                padding: "4px",
                              }}
                            >
                              Evolving pitch, formants, articulation, rhythm
                              patterns
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  }
                />

                <ContentComponent
                  title="Core Time-Domain Features"
                  list={
                    <div>
                      <p>
                        <strong>Amplitude Envelope </strong>
                        Tracks how signal loudness evolves over time (attack,
                        sustain, decay).
                      </p>
                      <p>
                        <strong>Root Mean Square (RMS) Energy </strong>
                        Measures perceived loudness over short frames.
                      </p>
                      <p>
                        <strong>Short-Time Energy </strong>
                        Sum of squared sample values within a short window.
                      </p>
                      <p>
                        <strong>Zero-Crossing Rate (ZCR) </strong>
                        Number of times the signal crosses zero per frame.
                        Higher → noisier/unvoiced sounds; lower → voiced tones.
                      </p>
                      <p>
                        <strong>Autocorrelation </strong>
                        Measures periodicity → used to estimate pitch in time
                        domain.
                      </p>
                      <p>
                        <strong>Temporal Centroid </strong>
                        "Center of gravity" of energy over time (where most
                        energy occurs).
                      </p>
                      <p>
                        <strong>Attack Time / Decay Time </strong>
                        Onset and offset slope descriptors of amplitude
                        envelope.
                      </p>
                      <p>
                        <strong>Amplitude Variability / Dynamic Range </strong>
                        Variation of loudness over time.
                      </p>
                    </div>
                  }
                />
              </div>
            ),
          },
          {
            // Part 6 – Amplitude Envelope, ZCR, RMS Equations
            content: (
              <MathJaxContext>
                <ContentWithImageDesign
                  title="Key Time-Domain Formulas: Amplitude Envelope, ZCR, RMS"
                  children={
                    <div>
                      <ContentComponent
                        title="Amplitude Envelope (Frame-Based Maximum Amplitude)"
                        list={
                          <div>
                            <p>
                              For each frame of the signal, we want the largest
                              (peak) amplitude value. This gives a rough measure
                              of loudness over time.
                            </p>
                            <p>Formula</p>
                            <MathJax>
                              {"\\( E[k] = \\max_{0 \\leq n < N} |x_k[n]| \\)"}
                            </MathJax>
                            <p>
                              Where x<sub>k</sub>[n] are the samples in frame k,
                              N is the frame size, and E[k] is the amplitude
                              envelope for that frame.
                            </p>
                            <p>
                              Interpretation: divide the audio into frames of
                              length N; in each frame, find the maximum sample
                              value. Repeat to obtain a curve of loudness over
                              time.
                            </p>
                          </div>
                        }
                      />

                      <ContentComponent
                        title="Zero-Crossing Rate (ZCR)"
                        list={
                          <div>
                            <p>
                              The Zero-Crossing Rate is the number of times the
                              signal changes sign (crosses the horizontal axis)
                              within a frame.
                            </p>
                            <p>Formula</p>
                            <MathJax>
                              {
                                "\\( \\text{ZCR}[k] = \\frac{1}{2N} \\sum_{n=1}^{N} \\big| \\operatorname{sgn}(x_k[n]) - \\operatorname{sgn}(x_k[n-1]) \\big| \\)"
                              }
                            </MathJax>
                            <p>Sign function</p>
                            <MathJax>
                              {
                                "\\( \\operatorname{sgn}(x) = \\begin{cases} 1, & x > 0 \\\\ 0, & x = 0 \\\\ -1, & x < 0 \\end{cases} \\)"
                              }
                            </MathJax>
                            <p>
                              Interpretation: high ZCR → noisy / unvoiced /
                              percussive sounds; low ZCR → tonal / voiced
                              sounds.
                            </p>

                            <p>Why ZCR is Useful</p>
                            <table
                              style={{
                                border: "1px solid #000000",
                                borderCollapse: "collapse",
                                width: "100%",
                                textAlign: "left",
                              }}
                            >
                              <thead>
                                <tr>
                                  <th
                                    style={{
                                      border: "1px solid #000000",
                                      padding: "4px",
                                    }}
                                  >
                                    Type of Sound
                                  </th>
                                  <th
                                    style={{
                                      border: "1px solid #000000",
                                      padding: "4px",
                                    }}
                                  >
                                    ZCR Value
                                  </th>
                                  <th
                                    style={{
                                      border: "1px solid #000000",
                                      padding: "4px",
                                    }}
                                  >
                                    Example Use
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td
                                    style={{
                                      border: "1px solid #000000",
                                      padding: "4px",
                                    }}
                                  >
                                    Voiced (pitch present)
                                  </td>
                                  <td
                                    style={{
                                      border: "1px solid #000000",
                                      padding: "4px",
                                    }}
                                  >
                                    Low ZCR
                                  </td>
                                  <td
                                    style={{
                                      border: "1px solid #000000",
                                      padding: "4px",
                                    }}
                                  >
                                    Speech vowel detection / pitch tracking
                                  </td>
                                </tr>
                                <tr>
                                  <td
                                    style={{
                                      border: "1px solid #000000",
                                      padding: "4px",
                                    }}
                                  >
                                    Unvoiced / noisy
                                  </td>
                                  <td
                                    style={{
                                      border: "1px solid #000000",
                                      padding: "4px",
                                    }}
                                  >
                                    High ZCR
                                  </td>
                                  <td
                                    style={{
                                      border: "1px solid #000000",
                                      padding: "4px",
                                    }}
                                  >
                                    Fricative detection (“s”, “f”), noise
                                    classNameification
                                  </td>
                                </tr>
                                <tr>
                                  <td
                                    style={{
                                      border: "1px solid #000000",
                                      padding: "4px",
                                    }}
                                  >
                                    Music vs Percussion
                                  </td>
                                  <td
                                    style={{
                                      border: "1px solid #000000",
                                      padding: "4px",
                                    }}
                                  >
                                    Percussive sounds have high ZCR
                                  </td>
                                  <td
                                    style={{
                                      border: "1px solid #000000",
                                      padding: "4px",
                                    }}
                                  >
                                    Beat and onset detection
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        }
                      />

                      <ContentComponent
                        title="RMS (Root Mean Square) Energy"
                        list={
                          <div>
                            <p>
                              RMS measures the perceived loudness of the signal
                              in a frame. It is more stable and meaningful than
                              just taking the peak amplitude.
                            </p>
                            <p>Formula</p>
                            <MathJax>
                              {
                                "\\( \\text{RMS}[k] = \\sqrt{\\frac{1}{N} \\sum_{n=0}^{N-1} x_k[n]^2} \\)"
                              }
                            </MathJax>
                            <p>
                              Interpretation: square the samples (energy),
                              average them, then take the square root. Higher
                              RMS → louder segment; lower RMS → quieter segment.
                            </p>

                            <p>Comparison to Peak Amplitude</p>
                            <table
                              style={{
                                border: "1px solid #000000",
                                borderCollapse: "collapse",
                                width: "100%",
                                textAlign: "left",
                              }}
                            >
                              <thead>
                                <tr>
                                  <th
                                    style={{
                                      border: "1px solid #000000",
                                      padding: "4px",
                                    }}
                                  >
                                    Feature
                                  </th>
                                  <th
                                    style={{
                                      border: "1px solid #000000",
                                      padding: "4px",
                                    }}
                                  >
                                    Sensitive To
                                  </th>
                                  <th
                                    style={{
                                      border: "1px solid #000000",
                                      padding: "4px",
                                    }}
                                  >
                                    Meaning
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td
                                    style={{
                                      border: "1px solid #000000",
                                      padding: "4px",
                                    }}
                                  >
                                    Peak Amplitude
                                  </td>
                                  <td
                                    style={{
                                      border: "1px solid #000000",
                                      padding: "4px",
                                    }}
                                  >
                                    Sudden single spikes
                                  </td>
                                  <td
                                    style={{
                                      border: "1px solid #000000",
                                      padding: "4px",
                                    }}
                                  >
                                    Measures transients only
                                  </td>
                                </tr>
                                <tr>
                                  <td
                                    style={{
                                      border: "1px solid #000000",
                                      padding: "4px",
                                    }}
                                  >
                                    RMS Energy
                                  </td>
                                  <td
                                    style={{
                                      border: "1px solid #000000",
                                      padding: "4px",
                                    }}
                                  >
                                    The average loudness
                                  </td>
                                  <td
                                    style={{
                                      border: "1px solid #000000",
                                      padding: "4px",
                                    }}
                                  >
                                    More stable and perceptually meaningful
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        }
                      />
                    </div>
                  }
                />
              </MathJaxContext>
            ),
          },

          {
            // Part 7 – Frequency-Domain and Time–Frequency Pipelines
            content: (
              <ContentWithImageDesign
                title="Frequency-Domain and Time–Frequency Pipelines"
                children={
                  <div>
                    <ContentComponent
                      title="Frequency-Domain Feature Pipeline"
                      list={
                        <div>
                          <ol style={{ marginLeft: "20px" }}>
                            <li>
                              <strong>Input Signal (Recorded Audio)</strong> –
                              sound captured as digital waveform.
                            </li>
                            <li>
                              <strong>Framing</strong> – divide into overlapping
                              frames (e.g., 512 or 1024 samples per frame).
                            </li>
                            <li>
                              <strong>Windowing</strong> – apply Hann/Hamming
                              window to reduce spectral leakage.
                            </li>
                            <li>
                              <strong>Fourier Transform (FFT / DFT)</strong> –
                              convert each time-domain frame into
                              frequency-domain spectrum.
                            </li>
                            <li>
                              <strong>Feature Computation (per frame)</strong> –
                              compute spectral centroid, bandwidth, roll-off,
                              flatness, flux, harmonic/pitch estimates.
                            </li>
                            <li>
                              <strong>Aggregation Across Frames</strong> –
                              summarize using mean, variance, or probabilistic
                              modeling (GMM).
                            </li>
                          </ol>
                          <p>
                            Time–frequency domain pipeline:
                            <br />
                            Signal → frames → window → STFT → time–frequency
                            features → aggregation.
                          </p>
                        </div>
                      }
                    />

                    <ContentComponent
                      title="Time–Frequency Domain Pipeline"
                      list={
                        <div>
                          <ol style={{ marginLeft: "20px" }}>
                            <li>
                              Frame the waveform (overlapping short windows).
                            </li>
                            <li>
                              Apply a window function to each frame (e.g.,
                              Hann).
                            </li>
                            <li>
                              Compute STFT to get a spectrogram or
                              mel-spectrogram.
                            </li>
                            <li>
                              Compute features on the time–frequency
                              representation (MFCC, chroma, spectral contrast).
                            </li>
                            <li>
                              Aggregate frame-level features (mean, variance,
                              trajectories) to form a final feature vector.
                            </li>
                          </ol>
                        </div>
                      }
                    />
                  </div>
                }
              />
            ),
          },
        ],
      },
      {
        id: "audio-signal-processing-frequency-domain",
        title: "Audio Analysis - Frequency Domain",
        description:
          "Frequency, time, and time–frequency audio features, Fourier transform intuition, and classNameical and deep-learning-based audio denoising techniques.",
        duration: "90 min",
        icon: Waypoints,
        content: [
          {
            // Major Part 4: Fourier Transform Intuition
            content: (
              <ContentWithImageDesign
                imageSrc=""
                title=""
                children={
                  <div>
                    <h2
                      style={{
                        color: "#F97316",
                        fontSize: "32px",
                        fontWeight: "bold",
                        marginBottom: "12px",
                      }}
                      className="text-center"
                    >
                      Demystifying the Fourier Transform: The Intuition
                    </h2>
                    <img
                      src="./assets/FT.png"
                      alt="Fourier Transform"
                      className="mx-auto w-3/4 max-w-[500px] mb-8"
                    />
                    <ul className="list-disc list-inside space-y-2 text-lg text-justify">
                      <li>
                        Decompose a complex sound into its frequency components
                      </li>
                      <li>
                        Compare signal with sinusoids of various frequencies
                      </li>
                      <li>For each frequency we get a magnitude and a phase</li>
                      <li>
                        High magnitude indicates high similarity between the
                        signal and a sinusoid
                      </li>
                    </ul>
                  </div>
                }
              />
            ),
          },
          {
            // Part 1 – Main Frequency-Domain Features
            content: (
              <ContentWithImageDesign
                title="Main Frequency-Domain Features"
                children={
                  <div>
                    <p>
                      <strong>Main Frequency-Domain Features</strong>
                    </p>

                    <table
                      style={{
                        border: "1px solid #000000",
                        borderCollapse: "collapse",
                        width: "100%",
                        textAlign: "left",
                      }}
                    >
                      <thead>
                        <tr>
                          <th
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Feature
                          </th>
                          <th
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            What It Describes
                          </th>
                          <th
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Meaning / Use
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Spectrum / Power Spectrum
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Distribution of signal energy across frequency
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Base representation used to compute all other
                            features
                          </td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Spectral Centroid
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            The “center of mass” of the spectrum
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Higher values → brighter / sharper sound
                          </td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Spectral Bandwidth
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Spread of frequencies around the centroid
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Higher bandwidth → more noisy or rich timbre
                          </td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Spectral Roll-off
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Frequency below which a fixed % (e.g., 85%) of total
                            energy lies
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Indicates how much high-frequency content is present
                          </td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Spectral Flux
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Frame-to-frame spectral change
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Higher flux → more motion / onsets / rhythmic
                            texture
                          </td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Spectral Flatness
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            How noise-like the spectrum is
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            High flatness → noise; Low flatness → tonal/harmonic
                            sound
                          </td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Fundamental Frequency (F0)
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Lowest frequency of a periodic signal
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Used for pitch detection
                          </td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Harmonic-to-Noise Ratio (HNR)
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Ratio of harmonic energy to noise energy
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Higher → clearer tone; Lower → breathy / noisy voice
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                }
              />
            ),
          },

          {
            // Part 2 – Core Time–Frequency Features
            content: (
              <ContentWithImageDesign
                title="Core Time–Frequency Audio Features"
                children={
                  <div>
                    <p>
                      Core Time–Frequency Audio Features are extracted from
                      representations like the Spectrogram, Mel-Spectrogram, or
                      STFT, where frequency changes are tracked over time.
                    </p>

                    <table
                      style={{
                        border: "1px solid #000000",
                        borderCollapse: "collapse",
                        width: "100%",
                        textAlign: "left",
                      }}
                    >
                      <thead>
                        <tr>
                          <th
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Feature
                          </th>
                          <th
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            What It Describes
                          </th>
                          <th
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Why It Matters
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Mel-Spectrogram
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Energy distribution across Mel-scaled frequency
                            bands over time
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Foundation feature for speech/music ML models (CNN
                            input)
                          </td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            MFCCs (Mel Frequency Cepstral Coefficients)
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Compressed representation of spectral shape over
                            time
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Captures timbre; widely used in speech & music
                            recognition
                          </td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Chroma / Chroma Features
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Energy grouped by musical pitch classNamees (12
                            semitones) across time
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Represents harmony, chords, tonal progression
                          </td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Spectral Contrast
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Difference between spectral peaks and valleys across
                            frequency bands
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Highlights timbre and brightness changes over time
                          </td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Tonnetz
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Harmonic relationships between chords over time
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Used in key estimation, chord tracking, mood
                            analysis
                          </td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Temporal Modulation / Modulation Spectrum
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            How the spectrogram evolves rhythmically
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Used to detect rhythm and articulation patterns
                          </td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Voice Activity / Onset Detection
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Tracks when notes, beats, or syllables begin
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Used in rhythm, beat-tracking, speech segmentation
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                }
              />
            ),
          },

          {
            // Part 3 – Audio Feature Categorization Cheat Sheet
            content: (
              <ContentWithImageDesign
                title="Audio Feature Categorization – Cheat Sheet"
                children={
                  <div>
                    <p>Audio Feature Categorization – Cheat Sheet</p>

                    <ContentComponent
                      title="1) Level of Abstraction"
                      list={
                        <div>
                          <table
                            style={{
                              border: "1px solid #000000",
                              borderCollapse: "collapse",
                              width: "100%",
                              textAlign: "left",
                            }}
                          >
                            <thead>
                              <tr>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Level
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Description
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Examples
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Low-level
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Directly from the signal, no musical meaning
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Amplitude envelope, RMS energy, Zero-Crossing
                                  Rate, Spectral Centroid
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Mid-level
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Perceptual / musical descriptors
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Pitch, Beat/onset rate, MFCCs, Vibrato,
                                  Fluctuation patterns
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  High-level
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Semantic, human-interpretable meaning
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Melody, Key, Chords, Genre, Mood,
                                  Instrumentation, Tempo
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      }
                    />

                    <ContentComponent
                      title="2) Temporal Scope"
                      list={
                        <div>
                          <table
                            style={{
                              border: "1px solid #000000",
                              borderCollapse: "collapse",
                              width: "100%",
                              textAlign: "left",
                            }}
                          >
                            <thead>
                              <tr>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Scope
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Time Span
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Features
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Instantaneous (~20–50 ms)
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Short frame
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  MFCCs, Spectral features, ZCR
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Segment-level (seconds)
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Phrases / motifs
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Rhythm patterns, Onset density, Timbre
                                  evolution
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Global (full recording)
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Entire track
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Genre, Mood, Average tempo, Key, Structure
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      }
                    />

                    <ContentComponent
                      title="3) Music Aspect"
                      list={
                        <div>
                          <table
                            style={{
                              border: "1px solid #000000",
                              borderCollapse: "collapse",
                              width: "100%",
                              textAlign: "left",
                            }}
                          >
                            <thead>
                              <tr>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Aspect
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Meaning
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Example Features
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Timbre
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Tone color / quality
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  MFCC, Spectral centroid, Spectral bandwidth
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Pitch / Harmony
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Notes + chord structure
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  F0, Chroma, Key, Chord profiles
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Rhythm
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Timing + pulse
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Tempo, Beat histogram, Onset rate
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Dynamics
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Loudness variation
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  RMS, Dynamic range, Crest factor
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      }
                    />

                    <ContentComponent
                      title="4) Signal Domain"
                      list={
                        <div>
                          <table
                            style={{
                              border: "1px solid #000000",
                              borderCollapse: "collapse",
                              width: "100%",
                              textAlign: "left",
                            }}
                          >
                            <thead>
                              <tr>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Domain
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Representation
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Examples
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Time Domain
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Waveform
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  RMS, ZCR, Autocorrelation, Envelope
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Frequency Domain
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  FFT / Spectrum
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Spectral centroid, Bandwidth, Roll-off,
                                  Harmonic ratio
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Time–Frequency Domain
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Spectrogram / Mel-spectrogram
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  MFCCs, Chroma, Spectral contrast, Onset curves
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      }
                    />

                    <ContentComponent
                      title="5) ML Approach"
                      list={
                        <div>
                          <table
                            style={{
                              border: "1px solid #000000",
                              borderCollapse: "collapse",
                              width: "100%",
                              textAlign: "left",
                            }}
                          >
                            <thead>
                              <tr>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Approach
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Description
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Examples
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Handcrafted Features
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Designed using DSP knowledge
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  MFCC + SVM, Chroma + HMM
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Learned Features
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Learned automatically from data
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  CNN on spectrograms, wav2vec, Audio
                                  Transformers
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      }
                    />
                  </div>
                }
              />
            ),
          },

          {
            // Part 4 – Frames and Windowing
            content: (
              <ContentWithImageDesign
                title="Frames, Windowing, and Spectral Leakage"
                children={
                  <div>
                    <ContentComponent
                      title="Frames (Short-Time Analysis Windows)"
                      list={
                        <div>
                          <p>
                            Audio is not analyzed sample-by-sample, because
                            individual samples carry very little meaning.
                            Instead, we group samples into frames (small time
                            chunks), where the signal can be assumed
                            approximately stationary.
                          </p>
                          <p>Key Points</p>
                          <ul style={{ marginLeft: "20px" }}>
                            <li>
                              A frame is a small segment of audio used for
                              processing (e.g., STFT, MFCC).
                            </li>
                            <li>
                              Frames typically contain a power-of-two number of
                              samples (for efficient FFT).
                            </li>
                            <li>
                              Common frame sizes: 256, 512, 1024, 2048, 4096,
                              8192 samples.
                            </li>
                          </ul>
                          <p>Frame Duration Formula</p>
                          <MathJaxContext>
                            <MathJax>
                              {
                                "\\( \\text{Frame duration (seconds)} = \\frac{N_{\\text{frame}}}{f_s} \\)"
                              }
                            </MathJax>
                          </MathJaxContext>
                          <p>
                            Where: N<sub>frame</sub> = frame size (samples), f
                            <sub>s</sub> = sampling rate (samples per second).
                          </p>
                          <p>Example Calculation</p>
                          <p>
                            If sampling rate = 16 kHz and frame size = 160
                            samples, then duration ≈ 10 ms. Frames of ~10–25 ms
                            are typical in speech/music processing.
                          </p>
                        </div>
                      }
                    />

                    <ContentComponent
                      title="Windowing and Spectral Leakage"
                      list={
                        <div>
                          <p>
                            When we analyze audio in short frames (for FFT,
                            MFCC, etc.), the frame almost never ends exactly at
                            a zero point or completes a full waveform cycle.
                            This causes discontinuities at the frame boundaries,
                            which leads to spectral leakage (extra unwanted
                            frequency content).
                          </p>
                          <p>The Problem (Without Windowing)</p>
                          <table
                            style={{
                              border: "1px solid #000000",
                              borderCollapse: "collapse",
                              width: "100%",
                              textAlign: "left",
                            }}
                          >
                            <thead>
                              <tr>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Issue
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Explanation
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Discontinuous endpoints
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Frame start and end don't match →
                                  jump/discontinuity
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Spectral leakage
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Sharp discontinuity spreads energy into nearby
                                  frequencies
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Unclear spectral peaks
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Harmonics become smeared; pitch/timbre harder
                                  to detect
                                </td>
                              </tr>
                            </tbody>
                          </table>

                          <p>Windowing Techniques (Common Window Functions)</p>
                          <table
                            style={{
                              border: "1px solid #000000",
                              borderCollapse: "collapse",
                              width: "100%",
                              textAlign: "left",
                            }}
                          >
                            <thead>
                              <tr>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Window
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Shape
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Properties
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Use Case
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Rectangular
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Flat
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  No smoothing → max leakage
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Not recommended except for simple signals
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Hann (Hanning)
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Smooth cosine fade
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Good balance: low leakage + good frequency
                                  resolution
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Used widely in speech & music analysis
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Hamming
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Similar to Hann but keeps middle louder
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Reduces leakage slightly more than Hann
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Good for voice features (MFCC, pitch)
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Blackman
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Wider tapering
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Very low leakage, but poorer frequency
                                  resolution
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Good for high-quality spectral analysis
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Kaiser
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Adjustable shape
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Allows tuning trade-off between leakage and
                                  resolution
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Used when precision is needed
                                </td>
                              </tr>
                            </tbody>
                          </table>

                          <p>
                            Windowing reduces the amplitude of samples near
                            frame edges, makes the frame start and end smoothly,
                            and reduces spectral leakage. Remaining challenge:
                            it also reduces some signal energy and can smooth
                            transients.
                          </p>

                          <p>
                            To avoid losing important information we use
                            overlapping frames, typically 50% overlap or more
                            (e.g., frame = 1024 samples → hop size = 512
                            samples).
                          </p>
                        </div>
                      }
                    />
                  </div>
                }
              />
            ),
          },

          {
            // Part 5 – Time-Domain Pipeline and Features
            content: (
              <ContentWithImageDesign
                title="Time-Domain Feature Pipeline and Core Features"
                children={
                  <div>
                    <ContentComponent
                      title="Time-Domain Feature Pipeline (How Time-Domain Features Are Computed)"
                      list={
                        <div>
                          <p>
                            Time-Domain Feature Pipeline (How Time-Domain
                            Features Are Computed)
                          </p>
                          <ol style={{ marginLeft: "20px" }}>
                            <li>
                              <strong>Sound Source (Instrument / Voice)</strong>{" "}
                              – a physical sound is produced and captured by a
                              microphone.
                            </li>
                            <li>
                              <strong>Analog → Digital Conversion</strong> – the
                              continuous waveform is sampled and quantized,
                              resulting in a sequence of digital samples.
                            </li>
                            <li>
                              <strong>Framing</strong> – the signal is divided
                              into overlapping frames (e.g., 128 samples per
                              frame). Each frame is treated as a small
                              stationary segment:
                              <br />
                              frame 1: samples 1–128
                              <br />
                              frame 2: samples 64–192
                              <br />
                              frame 3: samples 128–256
                            </li>
                            <li>
                              <strong>Feature Computation per Frame</strong> –
                              for each frame, we compute time-domain features
                              such as RMS energy, Zero-crossing rate, envelope
                              shape, autocorrelation (for pitch), temporal
                              centroid.
                            </li>
                            <li>
                              <strong>Aggregation Across Frames</strong> – to
                              represent the entire recording, frame-based
                              features are aggregated (mean, median, min, max,
                              variance, or statistical models like GMM). The
                              result becomes a fixed-size feature vector or
                              matrix suitable for ML.
                            </li>
                          </ol>
                        </div>
                      }
                    />

                    <ContentComponent
                      title="Time-Domain Features (Frame-Based)"
                      list={
                        <div>
                          <table
                            style={{
                              border: "1px solid #000000",
                              borderCollapse: "collapse",
                              width: "100%",
                              textAlign: "left",
                            }}
                          >
                            <thead>
                              <tr>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Feature
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Description
                                </th>
                                <th
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  What it Indicates
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Amplitude Envelope
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Smooth contour of signal amplitude over time
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Loudness shape (attack, sustain, decay)
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Short-Time Energy (STE)
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Sum of squared samples within a frame
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Overall loudness / intensity
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Root Mean Square (RMS) Energy
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Average power of the signal
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Perceived loudness (more robust than STE)
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Zero-Crossing Rate (ZCR)
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Number of sign changes per frame
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Noisy/unvoiced sound vs voiced tone
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Peak Amplitude
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Highest magnitude per frame
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Clipping / dynamic peaks
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Crest Factor
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Peak / RMS ratio
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Dynamic range & transient sharpness
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Dynamic Range
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Difference between max and min signal levels
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Expressiveness / variation in loudness
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Temporal Centroid
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  “Center of mass” of energy in time
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Where energy is concentrated (attack vs decay)
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Attack Time / Decay Time
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Time for signal to rise or fall
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Sharp vs smooth articulation
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Short-Time Autocorrelation
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Similarity of signal with delayed version
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Used for pitch estimation in time domain
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Harmonicity (Time-domain HNR)
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Ratio of periodic to noise energy
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Clarity of voice → high HNR = cleaner tone
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Jitter (Audio/Jitter)
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Variation in period length
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Irregular vocal fold vibration (speech
                                  analysis)
                                </td>
                              </tr>
                              <tr>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Shimmer (Amplitude Shimmer)
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Variation in amplitude across cycles
                                </td>
                                <td
                                  style={{
                                    border: "1px solid #000000",
                                    padding: "4px",
                                  }}
                                >
                                  Voice stability / breathiness
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      }
                    />
                  </div>
                }
              />
            ),
          },

          {
            // Part 8 – Fourier Transform Intuition, Complex Numbers, CTFT
            content: (
              <MathJaxContext>
                <ContentWithImageDesign
                  title="Fourier Transform, Complex Numbers, and CTFT"
                  children={
                    <div>
                      <ContentComponent
                        title="Fourier Transform – Step by Step (Intuition)"
                        list={
                          <div>
                            <p>
                              The idea of the Fourier Transform is to figure out
                              what frequencies make up a signal by testing each
                              frequency and seeing how much of it is present.
                            </p>
                            <ol style={{ marginLeft: "20px" }}>
                              <li>
                                <strong>Choose a Frequency</strong> – pick one
                                frequency value (e.g., 100 Hz, 200 Hz, 300 Hz…)
                                and ask “Does the signal contain a wave at this
                                frequency?”
                              </li>
                              <li>
                                <strong>Optimize Phase</strong> – shift the
                                phase of a sine wave at that frequency to best
                                align with the signal.
                              </li>
                              <li>
                                <strong>Calculate Magnitude</strong> – compare
                                the test sine wave with the actual signal. High
                                magnitude → strong presence; low magnitude →
                                weak presence.
                              </li>
                              <li>
                                <strong>Repeat for All Frequencies</strong> –
                                build the spectrum: frequency vs magnitude.
                              </li>
                            </ol>
                            <p>
                              Reconstructing a signal: superimpose sinusoids,
                              weight them by the relative magnitude, and use the
                              relative phase. Original signal and FT have the
                              same information.
                            </p>
                          </div>
                        }
                      />

                      <ContentComponent
                        title="Complex Numbers and Euler’s Formula"
                        list={
                          <div>
                            <p>
                              A complex number has algebraic form z = a + jb,
                              where a is the real part and b is the imaginary
                              part.
                            </p>
                            <p>Polar form:</p>
                            <MathJax>{"\\( z = r e^{j\\theta} \\)"}</MathJax>
                            <p>
                              where r is magnitude, θ is phase. Euler’s formula
                              links complex exponentials with sine and cosine:
                            </p>
                            <MathJax>
                              {
                                "\\( e^{j\\theta} = \\cos\\theta + j\\sin\\theta \\)"
                              }
                            </MathJax>
                            <p>
                              This allows the Fourier Transform to measure both
                              how strong a frequency component is (magnitude)
                              and how shifted it is in time (phase).
                            </p>
                          </div>
                        }
                      />

                      <ContentComponent
                        title="Continuous-Time Fourier Transform (CTFT)"
                        list={
                          <div>
                            <p>
                              The CTFT converts a time-domain signal into its
                              frequency-domain representation.
                            </p>
                            <MathJax>
                              {
                                "\\( X(\\omega) = \\int_{-\\infty}^{\\infty} x(t) e^{-j\\omega t} \\, dt \\)"
                              }
                            </MathJax>
                            <p>
                              x(t): input signal in time domain; X(ω): output
                              spectrum (complex-valued); ω: angular frequency.
                              This transform is fundamental in signal
                              processing, communications, and physics.
                            </p>
                          </div>
                        }
                      />

                      <ContentComponent
                        title="Fourier Transform Variants"
                        list={
                          <div>
                            <ul style={{ marginLeft: "20px" }}>
                              <li>
                                <strong>Fourier Transform (FT)</strong> –
                                continuous time to continuous frequency.
                              </li>
                              <li>
                                <strong>
                                  Discrete Fourier Transform (DFT)
                                </strong>{" "}
                                – discrete-time, finite-length signals to
                                frequency components.
                              </li>
                              <li>
                                <strong>Fast Fourier Transform (FFT)</strong> –
                                efficient algorithm to compute DFT.
                              </li>
                              <li>
                                <strong>
                                  Short-Time Fourier Transform (STFT)
                                </strong>{" "}
                                – analyzes how frequency content changes over
                                time by applying FT on overlapping windows.
                              </li>
                            </ul>
                            <p>STFT formula:</p>
                            <MathJax>
                              {
                                "\\( X(\\tau, \\omega) = \\int_{-\\infty}^{\\infty} x(t) w(t-\\tau) e^{-j\\omega t} dt \\)"
                              }
                            </MathJax>
                            <p>
                              where w(t–τ) is a window centered at time τ.
                              Moving the window along time yields a spectrogram.
                            </p>
                          </div>
                        }
                      />
                    </div>
                  }
                />
              </MathJaxContext>
            ),
          },

          {
            // Part 9 – Spectrograms, Mel Spectrograms, MFCCs
            content: (
              <ContentWithImageDesign
                title="Spectrograms, Mel Spectrograms, and MFCCs"
                children={
                  <div>
                    <ContentComponent
                      title="Spectrogram and Mel Spectrogram"
                      list={
                        <div>
                          <p>
                            A spectrogram visualizes how an audio signal’s
                            frequency content changes over time, computed using
                            the STFT.
                          </p>
                          <p>
                            Mel spectrogram: STFT → magnitude/power → apply Mel
                            filter bank → convert to dB.
                          </p>
                          <p>Typical STFT / Mel parameters:</p>
                          <ul style={{ marginLeft: "20px" }}>
                            <li>
                              n_fft = 1024 – FFT size, bin width = sr/1024 Hz.
                            </li>
                            <li>
                              hop = 256 – step between STFT frames (75%
                              overlap).
                            </li>
                            <li>n_mels = 128 – number of Mel filters.</li>
                          </ul>
                          <p>Resolution vs speed:</p>
                          <ul style={{ marginLeft: "20px" }}>
                            <li>
                              Larger n_fft → finer frequency resolution, higher
                              latency/CPU.
                            </li>
                            <li>
                              Smaller hop → finer time resolution, more
                              frames/CPU.
                            </li>
                            <li>
                              More n_mels → smoother spectrum, more features.
                            </li>
                          </ul>
                          <p>Concrete examples:</p>
                          <ul style={{ marginLeft: "20px" }}>
                            <li>
                              sr=16 kHz → bin ≈ 15.6 Hz, hop ≈ 16 ms, window ≈
                              64 ms.
                            </li>
                            <li>
                              sr=22.05 kHz → bin ≈ 21.5 Hz, hop ≈ 11.6 ms,
                              window ≈ 46.4 ms.
                            </li>
                            <li>
                              sr=44.1 kHz → bin ≈ 43 Hz, hop ≈ 5.8 ms, window ≈
                              23.2 ms.
                            </li>
                          </ul>
                          <p>
                            Good defaults: Speech (16 kHz) – use these values;
                            Music (44.1 kHz) – often n_fft=2048, hop=512,
                            n_mels=128–256.
                          </p>
                        </div>
                      }
                    />

                    <ContentComponent
                      title="Generate Audio Spectrogram – Steps"
                      list={
                        <div>
                          <ol style={{ marginLeft: "20px" }}>
                            <li>Load the audio.</li>
                            <li>
                              Frame the signal (windowing): choose n_fft,
                              hop_length, and window type (Hann).
                            </li>
                            <li>
                              Apply STFT:
                              <br />Z = librosa.stft(y, n_fft=1024,
                              hop_length=256, window="hann")
                            </li>
                            <li>Take magnitude: S_mag = np.abs(Z)</li>
                            <li>
                              Convert to dB: S_db =
                              librosa.amplitude_to_db(S_mag, ref=np.max)
                            </li>
                            <li>Plot the spectrogram.</li>
                          </ol>
                        </div>
                      }
                    />

                    <ContentComponent
                      title="Generate Mel Spectrogram – Steps"
                      list={
                        <div>
                          <ol style={{ marginLeft: "20px" }}>
                            <li>Load the audio.</li>
                            <li>Compute STFT and power spectrogram.</li>
                            <li>
                              Construct Mel filter banks and map linear
                              frequencies to Mel scale.
                            </li>
                            <li>
                              Apply Mel filters:
                              <br />M = librosa.filters.mel(sr=sr, n_fft=1024,
                              n_mels=128, fmin=0, fmax=sr/2)
                            </li>
                            <li>
                              mel_spec = M @ S; convert to dB with
                              librosa.power_to_db.
                            </li>
                            <li>Visualize the Mel spectrogram.</li>
                          </ol>
                        </div>
                      }
                    />

                    <ContentComponent
                      title="Generate MFCCs – Steps"
                      list={
                        <div>
                          <ol style={{ marginLeft: "20px" }}>
                            <li>Load audio.</li>
                            <li>Compute STFT and power spectrogram.</li>
                            <li>Apply Mel filter bank → Mel spectrogram.</li>
                            <li>Take log-energy.</li>
                            <li>
                              Apply Discrete Cosine Transform (DCT) to get
                              MFCCs.
                            </li>
                            <li>Keep first few coefficients (e.g., 13).</li>
                          </ol>
                          <p>
                            Speech can be seen as convolution of vocal tract
                            frequency response with glottal pulse. Mapping
                            terminology: Cepstrum, Quefrency, Liftering,
                            Rhamonic.
                          </p>
                        </div>
                      }
                    />
                  </div>
                }
              />
            ),
          },

          {
            // Part 10 – Audio Denoising Overview and STFT Concept
            content: (
              <ContentWithImageDesign
                title="Audio Denoising and STFT Concept"
                children={
                  <div>
                    <ContentComponent
                      title="What is Audio Denoising?"
                      list={
                        <div>
                          <p>
                            Audio Denoising is the process of removing noises
                            from a speech signal without affecting the speech
                            quality. Noise includes any unwanted segments like
                            vehicle horns, wind noise, static noise, etc.
                            (speech enhancement).
                          </p>
                        </div>
                      }
                    />

                    <ContentComponent
                      title="Concept of Short-Time Fourier Transform (STFT)"
                      list={
                        <div>
                          <p>
                            A standard Fourier Transform assumes the signal is
                            stationary. Real-world signals (speech, music)
                            change over time, so we use STFT:
                          </p>
                          <ul style={{ marginLeft: "20px" }}>
                            <li>
                              Break the signal into short overlapping windows.
                            </li>
                            <li>Apply Fourier Transform to each window.</li>
                            <li>
                              Stack results to see how frequency content changes
                              over time.
                            </li>
                          </ul>
                          <p>
                            Spectral leakage happens because the frame “cuts”
                            the waveform at non-matching endpoints, causing
                            artificial frequency spreading in the FFT.
                          </p>
                        </div>
                      }
                    />
                  </div>
                }
              />
            ),
          },

          {
            // Part 11 – classNameical Signal Processing Techniques
            content: (
              <ContentWithImageDesign
                title="classNameical Signal Processing Techniques for Audio Denoising"
                children={
                  <div>
                    <ContentComponent
                      title="a) Spectral Subtraction"
                      list={
                        <div>
                          <p>
                            Concept: estimate noise spectrum from silent
                            segments and subtract it from the noisy spectrum.
                          </p>
                          <p>Steps:</p>
                          <ol style={{ marginLeft: "20px" }}>
                            <li>Compute STFT of the noisy signal.</li>
                            <li>Estimate noise magnitude spectrum.</li>
                            <li>
                              Subtract noise spectrum from noisy spectrum.
                            </li>
                            <li>Reconstruct signal using inverse STFT.</li>
                          </ol>
                          <p>
                            Pros: simple and effective for stationary noise.
                            Cons: may introduce “musical noise” artifacts.
                          </p>
                        </div>
                      }
                    />

                    <ContentComponent
                      title="b) Wiener Filtering"
                      list={
                        <div>
                          <p>
                            Concept: minimizes mean square error between the
                            estimated clean signal and the true signal.
                          </p>
                          <MathJaxContext>
                            <MathJax>
                              {
                                "\\( H(\\omega) = \\frac{S_{xx}(\\omega)}{S_{xx}(\\omega) + S_{nn}(\\omega)} \\)"
                              }
                            </MathJax>
                          </MathJaxContext>
                          <p>
                            Where S<sub>xx</sub> and S<sub>nn</sub> are power
                            spectra of signal and noise. Pros: works well for
                            stationary and colored noise. Cons: requires noise
                            statistics.
                          </p>
                          <p>High-level algorithm:</p>
                          <ol style={{ marginLeft: "20px" }}>
                            <li>Frame noisy audio and compute STFT.</li>
                            <li>
                              Estimate noise power spectrum from noise-only
                              frames.
                            </li>
                            <li>
                              Estimate SNR and compute Wiener gain per bin:
                              G(ω).
                            </li>
                            <li>
                              Apply gain to noisy spectrum and perform ISTFT.
                            </li>
                          </ol>
                        </div>
                      }
                    />

                    <ContentComponent
                      title="c) Adaptive Filtering"
                      list={
                        <div>
                          <p>
                            Concept: filters like LMS adaptively model and
                            subtract noise using a reference noise signal.
                          </p>
                          <p>Adaptive Noise Cancellation (ANC) setup:</p>
                          <ul style={{ marginLeft: "20px" }}>
                            <li>
                              Primary signal y[n] = s[n] + d[n] (speech +
                              noise).
                            </li>
                            <li>Reference noise x[n] correlated with d[n].</li>
                          </ul>
                          <p>Steps:</p>
                          <ol style={{ marginLeft: "20px" }}>
                            <li>
                              Filter reference noise with adaptive filter.
                            </li>
                            <li>
                              Compute error e[n] = y[n] − ŷ[n] (clean estimate).
                            </li>
                            <li>
                              Update filter coefficients using LMS, NLMS, or
                              RLS.
                            </li>
                          </ol>
                        </div>
                      }
                    />

                    <ContentComponent
                      title="d) Subspace Methods (SVD/PCA)"
                      list={
                        <div>
                          <p>
                            Concept: represent signal in a subspace; noise
                            usually occupies low-energy components.
                          </p>
                          <p>Steps:</p>
                          <ol style={{ marginLeft: "20px" }}>
                            <li>Convert signal to spectrogram matrix.</li>
                            <li>Apply SVD or PCA.</li>
                            <li>
                              Keep top K singular values (signal subspace),
                              discard small ones (noise).
                            </li>
                            <li>
                              Reconstruct clean spectrogram and perform ISTFT.
                            </li>
                          </ol>
                        </div>
                      }
                    />

                    <ContentComponent
                      title="e) Median Filtering"
                      list={
                        <div>
                          <p>Two approaches:</p>
                          <p>
                            <strong>Time-domain median filter (1D)</strong> –
                            replace each sample with median of neighbors; good
                            for clicks and pops but can distort harmonics.
                          </p>
                          <p>
                            <strong>Spectrogram median filter (2D)</strong> –
                            median filtering across time, frequency, or both to
                            smooth noise while preserving harmonic structure.
                          </p>
                          <p>Steps for spectrogram median filtering:</p>
                          <ol style={{ marginLeft: "20px" }}>
                            <li>Compute STFT: X(f, t).</li>
                            <li>
                              Apply median filter with chosen kernel
                              (time/frequency).
                            </li>
                            <li>Combine with phase and perform ISTFT.</li>
                          </ol>
                        </div>
                      }
                    />
                  </div>
                }
              />
            ),
          },

          {
            // Part 12 – Modern Deep Learning Approaches
            content: (
              <ContentWithImageDesign
                title="Modern Machine Learning and Deep Learning for Audio Denoising"
                children={
                  <div>
                    <ContentComponent
                      title="a) Denoising Autoencoders (DAE)"
                      list={
                        <div>
                          <p>
                            A Denoising Autoencoder is a neural network trained
                            to map noisy audio features to clean ones.
                          </p>
                          <p>Core idea:</p>
                          <MathJaxContext>
                            <MathJax>
                              {
                                "\\( \\tilde{x} = x + n, \\quad \\hat{x} = f_\\theta(\\tilde{x}) \\)"
                              }
                            </MathJax>
                          </MathJaxContext>
                          <p>
                            Train f<sub>θ</sub> to minimize reconstruction loss
                            between x and x̂. Commonly trained on log-magnitude
                            spectrograms or log-Mel spectrograms.
                          </p>
                          <p>Steps:</p>
                          <ol style={{ marginLeft: "20px" }}>
                            <li>Prepare clean and noisy pairs.</li>
                            <li>
                              Extract STFT-based features (log |STFT| or
                              log-Mel).
                            </li>
                            <li>
                              Build encoder–decoder (often convolutional) and
                              train with MSE or L1 loss.
                            </li>
                            <li>
                              At inference, feed noisy features, get denoised
                              features and reconstruct waveform via ISTFT.
                            </li>
                          </ol>
                        </div>
                      }
                    />

                    <ContentComponent
                      title="c) Convolutional Neural Networks (CNNs)"
                      list={
                        <div>
                          <p>
                            CNNs treat spectrograms as images and learn noise
                            patterns.
                          </p>
                          <p>Two formulations:</p>
                          <ul style={{ marginLeft: "20px" }}>
                            <li>
                              Direct mapping: CNN(noisy) → clean spectrogram.
                            </li>
                            <li>
                              Mask estimation: CNN(noisy) → mask; clean = mask ×
                              noisy.
                            </li>
                          </ul>
                          <p>
                            Typical pipeline: create log-spectrogram patches,
                            train CNN/U-Net with MSE loss, then apply predicted
                            masks and ISTFT for reconstruction.
                          </p>
                        </div>
                      }
                    />

                    <ContentComponent
                      title="d) Wave-U-Net and Temporal Convolutional Networks (TCN)"
                      list={
                        <div>
                          <p>
                            Wave-U-Net operates directly on waveform with 1D
                            conv encoder–decoder, using skip connections to
                            preserve fine temporal detail.
                          </p>
                          <p>
                            TCNs use dilated 1D convolutions with residual
                            blocks to capture long temporal context; used in
                            Conv-TasNet-style models for source separation and
                            denoising.
                          </p>
                          <p>
                            Both can be trained end-to-end on raw waveform using
                            waveform loss or SI-SDR/SDR loss.
                          </p>
                        </div>
                      }
                    />

                    <ContentComponent
                      title="3) Hybrid Approaches"
                      list={
                        <div>
                          <p>
                            Hybrid methods combine classNameical filters with
                            deep learning:
                          </p>
                          <ul style={{ marginLeft: "20px" }}>
                            <li>Spectral subtraction + DNN refinement.</li>
                            <li>Wiener filtering + neural enhancement.</li>
                          </ul>
                        </div>
                      }
                    />
                  </div>
                }
              />
            ),
          },

          {
            // Part 13 – Types of Noise
            content: (
              <ContentWithImageDesign
                title="Types of Noise in Audio Denoising"
                children={
                  <div>
                    <p>Type of Noise</p>
                    <table
                      style={{
                        border: "1px solid #000000",
                        borderCollapse: "collapse",
                        width: "100%",
                        textAlign: "left",
                      }}
                    >
                      <thead>
                        <tr>
                          <th
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Category
                          </th>
                          <th
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Description / Examples
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Stationary
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Noise that does not change much over time in its
                            frequency and amplitude. Examples: white noise, pink
                            noise, thermal noise, quantization noise, hum/mains
                            interference (50/60 Hz), constant fan/AC portion
                            when steady.
                          </td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Non-Stationary
                          </td>
                          <td
                            style={{
                              border: "1px solid #000000",
                              padding: "4px",
                            }}
                          >
                            Noise that changes over time in frequency or
                            loudness. Examples: impulse noise (clicks, taps,
                            pops), environmental/ambient noise (people talking,
                            traffic, wind), reverberation, microphone handling
                            noise, transmission noise (packet loss, codec
                            artifacts).
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                }
              />
            ),
          },
        ],
      },
      {
        id: "audio-noise-removal",
        title: "Audio Noise Removal",
        description:
          "Frequency, time, and time–frequency audio features, Fourier transform intuition, and classNameical and deep-learning-based audio denoising techniques.",
        duration: "90 min",
        icon: Waypoints,
        content: [
          {
            content: (
              <ContentWithImageDesign
                imageSrc=""
                title=""
                children={
                  <div>
                    <h2
                      style={{
                        color: "#F97316",
                        fontSize: "32px",
                        fontWeight: "bold",
                        marginBottom: "12px",
                      }}
                    >
                      Audio Noise Removal
                    </h2>
                    <p className="text-xl mb-6">
                      <span className="font-bold">Noise</span> is any unwanted,
                      random, or irregular disturbance or variation in an
                      electrical signal, communication channel, or data
                      transmission. This noise can corrupt or interfere with the
                      original signal, making it more challenging to interpret
                      or process. It affects many types of signals, including
                      audio, video, digital data, and electromagnetic signals.
                    </p>
                    <img
                      src={NoiseRemoval}
                      alt="Noise Removal"
                      className="mx-auto w-3/4 max-w-[500px] mb-8"
                    />
                    <p
                      style={{
                        color: "#1F2937",
                        fontWeight: "bold",
                        fontSize: "20px",
                      }}
                    >
                      Adding Noise to Audio
                    </p>{" "}
                    <h2 color="black">
                      After loading an audio, we can add noise to it by adding
                      random numbers to the audio file:
                    </h2>
                    <br />
                    <CodeViewer
                      code={`# Load the original audio file
original_audio_file = 'original_audio.wav'  # Replace with your audio file path
y, sr = librosa.load(original_audio_file, sr=None)

# Generate noise with the same length as the original audio
noise_level = 0.02  # Adjust this value to control the noise level
noise = np.random.normal(0, noise_level, len(y))

# Add the noise to the original audio
noisy_audio = y + noise

# Save the noisy audio to a new file
output_audio_file = 'noisy_audio.wav'
sf.write(output_audio_file, noisy_audio, sr)

# Optionally print confirmation
# print(f"Noise added and saved as {output_audio_file}")
`}
                    />
                    <p
                      style={{
                        color: "#1F2937",
                        fontWeight: "bold",
                        fontSize: "20px",
                        marginTop: "20px", // space before paragraph
                        marginBottom: "12px", // space after paragraph
                      }}
                    >
                      Removing Noise from Audio
                    </p>
                    <h2
                      style={{
                        color: "black",
                        fontSize: "18px",
                        fontWeight: "normal",
                        marginBottom: "20px", // space after h2
                      }}
                    >
                      To reduce noise in an audio signal, one approach is to
                      apply a simple amplitude threshold to remove quiet or
                      low-amplitude portions. Alternatively, moving average or
                      smoothing techniques can be used:
                    </h2>
                    <CodeViewer
                      code={`import numpy as np
from scipy import signal
import librosa
import soundfile as sf

# Load the original audio file
original_audio_file = 'original_audio.wav'
y, sr = librosa.load(original_audio_file, sr=None)

# Define the kernel size (window size) for the moving average filter
kernel_size = 3

# Create the averaging filter kernel
b = np.ones(kernel_size) / kernel_size

# Apply the moving average filter to the audio signal
y_filtered = signal.lfilter(b, 1, y)

# Save the filtered audio to a new file
output_audio_file = 'filtered_audio.wav'
sf.write(output_audio_file, y_filtered, sr)

# Optionally print confirmation
# print(f"Filtered audio saved as {output_audio_file}")
`}
                    />
                  </div>
                }
              />
            ),
          },
        ],
      },
      {
        id: "beat-tracking",
        title: "Beat Tracking",
        description: "A base topic for export.",
        duration: "5 min",
        icon: Waypoints,
        content: [
          {
            // Part 1 – Introduction to Topics
            content: (
              <ContentWithImageDesign
                title=""
                children={
                  <div>
                    <span
                      style={{
                        color: "#F97316",
                        fontSize: "32px",
                        fontWeight: "bold",
                        marginBottom: "12px",
                      }}
                    >
                      <div className="text-center">
                        <h2 className="text-3xl font-bold text-orange-500 mb-4 leading-snug">
                          🎵 Beat Tracking
                        </h2>
                      </div>
                    </span>
                    <p className="text-xl mb-6">
                      <span className="font-bold">Audio beat tracking</span> is
                      the process of determining the time instances in a music
                      recording where a human listener would naturally tap their
                      foot to the rhythm. This fundamental Music Information
                      Retrieval (MIR) task enables "beat-synchronous" analysis
                      of music, allowing systems to align processing with the
                      musical pulse.
                    </p>

                    <img
                      src={BeatTraking}
                      alt="BeatTraking"
                      style={{
                        display: "block", // centers the image horizontally
                        margin: "0 auto", // centers the image
                        width: "60%", // adjust width to make it bigger
                        maxWidth: "1000px", // optional max width
                        height: "auto", // maintain aspect ratio
                      }}
                    />
                    <h2
                      style={{
                        color: "#064635",
                        fontSize: "26px",
                        fontWeight: "bold",
                        marginTop: "24px",
                        marginBottom: "16px",
                      }}
                    >
                      Applications of Beat Tracking
                    </h2>
                    <p
                      style={{
                        textAlign: "justify", // justify text
                        fontWeight: "bold", // make it bold
                        fontSize: "20px", // optional: adjust size
                        marginBottom: "16px", // optional spacing
                        color: "#1F2937", // optional dark color for readability
                      }}
                    >
                      Beat tracking technology powers numerous innovative
                      applications across music and multimedia:
                    </p>

                    <ContentWithImageDesign
                      title=""
                      imageSrc={MusicSync}
                      children={
                        <div className="mb-8 text-left">
                          <h3
                            style={{
                              color: "#1F2937",
                              fontSize: "24px",
                              fontWeight: "bold",
                              marginBottom: "12px",
                            }}
                          >
                            🎶 Music Synchronization{" "}
                          </h3>
                          <p className="text-lg leading-relaxed text-justify">
                            Automatic alignment of lights, visuals, and stage
                            effects with live music, enhancing concerts, shows,
                            multimedia, and interactive installations. By
                            analyzing beats and tempo in real time, it creates
                            dynamic, engaging, and immersive experiences that
                            respond seamlessly to the music.
                          </p>
                        </div>
                      }
                    />
                    <ContentWithImageDesign
                      title=""
                      imageSrc={MusicSAnalysis}
                      children={
                        <div className="mb-8 text-left">
                          <h3
                            style={{
                              color: "#1F2937",
                              fontSize: "24px",
                              fontWeight: "bold",
                              marginBottom: "12px",
                            }}
                          >
                            📊 Music Analysis{" "}
                          </h3>
                          <p className="text-lg leading-relaxed text-justify">
                            Systems that analyze rhythm, tempo, and other
                            musical features to classify tracks and deliver
                            personalized recommendations. By detecting patterns
                            in beats and style, they enable dynamic playlists,
                            music discovery, and tailored listening experiences,
                            enhancing engagement on streaming platforms and
                            music libraries.
                          </p>
                        </div>
                      }
                    />
                    <ContentWithImageDesign
                      title=""
                      imageSrc={PerformanceTools}
                      children={
                        <div className="mb-8 text-left">
                          <h3
                            style={{
                              color: "#1F2937",
                              fontSize: "24px",
                              fontWeight: "bold",
                              marginBottom: "12px",
                            }}
                          >
                            🎹 Performance Tools{" "}
                          </h3>
                          <p className="text-lg leading-relaxed text-justify">
                            Real-time audio analysis for musicians, DJs, and
                            music producers to enhance live performances.
                          </p>
                        </div>
                      }
                    />
                    <ContentWithImageDesign
                      title=""
                      imageSrc={InteractiveMedia}
                      children={
                        <div className="mb-8 text-left">
                          <h3
                            style={{
                              color: "#1F2937",
                              fontSize: "24px",
                              fontWeight: "bold",
                              marginBottom: "12px",
                            }}
                          >
                            🎮 Interactive Media{" "}
                          </h3>
                          <p className="text-lg leading-relaxed text-justify">
                            Real-time audio analysis for musicians, DJs, and
                            music producers to enhance live performances.
                          </p>
                        </div>
                      }
                    />
                    <ContentWithImageDesign
                      title=""
                      imageSrc={AudioEditing}
                      children={
                        <div className="mb-8 text-left">
                          <h3
                            style={{
                              color: "#1F2937",
                              fontSize: "24px",
                              fontWeight: "bold",
                              marginBottom: "12px",
                            }}
                          >
                            🎧 Audio Editing{" "}
                          </h3>
                          <p className="text-lg leading-relaxed text-justify">
                            Automatic beat detection for precise audio editing
                            and music production workflows.
                          </p>
                        </div>
                      }
                    />
                    <ContentWithImageDesign
                      title=""
                      imageSrc={MobileAPP}
                      children={
                        <div className="mb-8 text-left">
                          <h3
                            style={{
                              color: "#1F2937",
                              fontSize: "24px",
                              fontWeight: "bold",
                              marginBottom: "12px",
                            }}
                          >
                            📱 Mobile Apps{" "}
                          </h3>
                          <p className="text-lg leading-relaxed text-justify">
                            Fitness trackers and dance apps that count steps or
                            movements synchronized to music beats.
                          </p>
                        </div>
                      }
                    />
                  </div>
                }
              />
            ),
          },
        ],
      },
      {
        id: "Event-detection",
        title: "Event Detection",
        description: "A base topic for export.",
        duration: "5 min",
        icon: Waypoints,
        content: [
          {
            content: (
              <ContentWithImageDesign
                title=""
                imageSrc={EventDetection}
                children={
                  <div>
                    <span
                      style={{
                        color: "#F97316",
                        fontSize: "32px",
                        fontWeight: "bold",
                        marginBottom: "12px",
                      }}
                    >
                      <div className="text-center">
                        <h2 className="text-3xl font-bold text-orange-500 mb-4 leading-snug">
                          Event Detection
                        </h2>
                      </div>
                    </span>
                    <p>
                      <span className="font-bold">
                        Advanced techniques for identifying and classifying
                        sound events in audio recordings
                      </span>
                    </p>
                    <p>
                      Event detection in audio signals, also known as audio
                      event detection or audio event classification, is a
                      process of identifying and categorizing specific events or
                      sound events within an audio recording. These events can
                      be various sounds, such as speech, music, environmental
                      sounds, or any other distinct audio phenomena.
                    </p>
                    <p>
                      Event detection is a crucial task in many applications,
                      including speech recognition, music analysis,
                      surveillance, and more.
                    </p>
                    <div className="mb-8 text-left">
                      <h3
                        style={{
                          color: "#8B0000", // Dark red
                          fontSize: "24px",
                          fontWeight: "bold",
                          marginTop: "20px", // space before
                          marginBottom: "20px", // space after
                        }}
                      >
                        Process Overview
                      </h3>
                      <ol className="list-disc list-inside space-y-2 text-lg text-justify">
                        <li style={{ color: "#1F2937", fontWeight: "bold" }}>
                          Signal Representation
                        </li>
                        <ul>
                          <li>
                            {" "}
                            Event detection starts with the representation of
                            audio signals in a suitable format. Typically, audio
                            signals are represented as time-domain waveforms or
                            transformed into a frequency-domain representation,
                            such as spectrograms or Mel-frequency cepstral
                            coefficients (MFCCs).
                          </li>
                        </ul>
                        <li style={{ color: "#1F2937", fontWeight: "bold" }}>
                          Feature Extraction
                        </li>
                        <ul>
                          <li>
                            {" "}
                            To analyze audio signals effectively, relevant
                            features are extracted. These features capture the
                            characteristics of the audio signal that are
                            essential for event detection. Common features
                            include spectral features (e.g., spectral energy,
                            spectral centroid), temporal features (e.g.,
                            zero-crossing rate), and more advanced features like
                            MFCCs.
                          </li>
                        </ul>
                        <li style={{ color: "#1F2937", fontWeight: "bold" }}>
                          Event Definition and Annotation{" "}
                        </li>
                        <ul>
                          <li>
                            {" "}
                            Before building a detection model, you need to
                            define and annotate the target audio events. This
                            involves specifying what constitutes an event and
                            labeling examples in your dataset accordingly. For
                            example, in environmental sound analysis, an event
                            might be the sound of a dog barking, and you'd need
                            a dataset with examples of dog barking labeled as
                            such.
                          </li>
                        </ul>
                      </ol>
                    </div>
                  </div>
                }
              />
            ),
          },
        ],
      },
      {
        title: "Harmonic-Percussion Separation",
        id: "Harmonic-Percussion-Separation",
        description: "A base topic for export.",
        duration: "5 min",
        icon: Waypoints,
        content: [
          {
            content: (
              <div className="hpss-container">
                <span
                  style={{
                    color: "orange",
                    fontSize: "28px",
                    fontWeight: "bold",
                  }}
                >
                  🎵 Harmonic-Percussion Separation{" "}
                </span>
                <p>
                  <b>Understanding Source Separation</b>
                </p>
                <p>
                  Audio signals can be decomposed into two fundamental
                  components: harmonic (pitched) and percussive (transient)
                  elements. Harmonic-Percussive Source Separation (HPSS) is a
                  powerful technique that isolates these components, enabling
                  advanced audio processing and analysis.
                </p>

                <div className="concept-card">
                  <p
                    style={{
                      color: "#8B0000",
                      fontWeight: "bold",
                      fontSize: "20px",
                    }}
                  >
                    🎼 Harmonic Sounds
                  </p>{" "}
                  <p>
                    Harmonic sounds are characterized by their musical pitch,
                    allowing us to perceive melodies and chords. These sounds
                    typically originate from sustained vibrations, like those
                    produced by string or wind instruments. A violin's rich
                    tones or a singer's sustained notes are perfect examples of
                    harmonic content that HPSS can extract.
                  </p>
                </div>

                <div className="concept-card">
                  <p
                    style={{
                      color: "#8B0000",
                      fontWeight: "bold",
                      fontSize: "20px",
                    }}
                  >
                    🥁 Percussive Sounds
                  </p>{" "}
                  <p>
                    Percussive elements are transient, noise-like sounds with
                    sharp attacks but no discernible pitch. These typically
                    result from impacts or collisions, like drum hits or speech
                    consonants. HPSS identifies these temporally localized
                    sounds, separating them from the harmonic background. The
                    crisp snap of a snare drum or the click of castanets
                    exemplify percussive components.
                  </p>
                </div>

                <span
                  style={{
                    color: "orange",
                    fontSize: "28px",
                    fontWeight: "bold",
                  }}
                >
                  Real-World Applications{" "}
                </span>

                <p>
                  Most audio recordings contain mixtures of both components. For
                  instance, a piano note begins with a percussive hammer strike
                  (transient) followed by the harmonic string vibration. HPSS
                  enables numerous applications:
                </p>

                <ul style={{ listStyleType: "none", paddingLeft: 0 }}>
                  <li
                    style={{
                      padding: "10px 15px",
                      marginBottom: "10px",
                      backgroundColor: "var(--light-color)",
                      borderRadius: "var(--border-radius)",
                    }}
                  >
                    <strong>🎚️ Audio Enhancement:</strong> Isolating components
                    for separate processing (e.g., noise reduction)
                  </li>
                  <li
                    style={{
                      padding: "10px 15px",
                      marginBottom: "10px",
                      backgroundColor: "var(--light-color)",
                      borderRadius: "var(--border-radius)",
                    }}
                  >
                    <strong>🎧 Music Production:</strong> Creating stems for
                    remixing or mastering
                  </li>
                  <li
                    style={{
                      padding: "10px 15px",
                      marginBottom: "10px",
                      backgroundColor: "var(--light-color)",
                      borderRadius: "var(--border-radius)",
                    }}
                  >
                    <strong>🔍 Audio Analysis:</strong> Studying instrument
                    characteristics or rhythmic patterns
                  </li>
                  <li
                    style={{
                      padding: "10px 15px",
                      backgroundColor: "var(--light-color)",
                      borderRadius: "var(--border-radius)",
                    }}
                  >
                    <strong>🎛️ Sound Design:</strong> Extracting elements for
                    creative reuse
                  </li>
                </ul>
              </div>
            ),
          },
        ],
      },
      {
        title: "Sampling & Quantization",
        id: "Sampling-Quantization",
        description: "A base topic for export.",
        duration: "5 min",
        icon: Waypoints,
        content: [
          {
            content: (
              <MathJaxContext>
                <div className="audio2">
                  <h1>Sampling & Quantization</h1>
                  <h2>Signal Acquisition</h2>
                  <p>
                    Usually, the computer, the microcontrollers, and the
                    standalone digital signal processors (DSP) are used for
                    performing signal processing operations. These are digital
                    machines, so, the signal should be inputted to these
                    machines in digital form. However, since the physical
                    parameter is sensed by different sensors which provide a
                    continuous-time signal. Therefore, signal acquisition is
                    performed by the following three procedures:
                  </p>
                  <ol>
                    <li>
                      A sensor or a transducer to sense the physical quantity
                      and converts it to electrical voltage.
                    </li>
                    <li>
                      A signal conditioning circuit, to filter and amplify the
                      electrical analog voltage provided by the sensor.
                    </li>
                    <li>
                      An analog-to-digital converter (ADC), to convert the
                      analog signal provided by the signal conditioner to a
                      digital signal before delivering it to the digital
                      machine.
                    </li>
                  </ol>

                  <h5>
                    Typical signal acquisition system in speech applications:
                  </h5>
                  <ul>
                    <li>
                      A Physical System (Human talking, speaking, singing,
                      music, etc.)
                    </li>
                    <li>A Transducer and A Sensor (Microphone)</li>
                    <li>
                      A Signal Conditioning circuit (Lowpass Filter and
                      Amplifiers)
                    </li>
                    <li>
                      Sampling, Quantizer and Analog-to-Digital Converter (ADC)
                    </li>
                    <li>
                      A Digital Machine (e.g., Desktop, Laptop, IPad, Mobile
                      phone, etc.)
                    </li>
                    <li>
                      A Digital to Analog Converter (DAC) (can be a part of the
                      digital machine)
                    </li>
                    <li>A Transducer (Speaker)</li>
                    <li>A Physical System (Human, Listener)</li>
                  </ul>

                  <img
                    src="../static/images/speech.png"
                    className="image-centered"
                    alt="Speech Signal Acquisition"
                    style={{ width: "80%" }}
                  />

                  <h5>Sampling and Sampling Theorem:</h5>
                  <p>
                    <MathJax>
                      A sampling circuit is needed to pass a sample every{" "}
                      {`\\( T_s \\)`} second of the signal being conditioned.
                      Thus, the sampling circuit passes
                      {` \\( F_s =\\frac{1}{T_s} \\)`} samples/sec, where{" "}
                      {`\\( F_s \\)`} is called the sampling frequency.
                    </MathJax>
                  </p>
                  <img
                    src="../static/images/sampling1.png"
                    className="image-centered"
                    alt="Sampling Diagram"
                    style={{ width: "80%" }}
                  />
                  <p>
                    {" "}
                    <MathJax>
                      Locating sample: {`\\(t_n = n \\cdot T \\)`}{" "}
                    </MathJax>
                  </p>

                  <p>
                    {" "}
                    <MathJax>
                      Sampling rate: {`\\( S_r = \\frac{1}{T} \\)`}{" "}
                    </MathJax>
                  </p>

                  <h2>Nyquist Rate of Sampling</h2>
                  <p>
                    The theoretical minimum sampling rate at which a signal can
                    be sampled and still can be reconstructed from its samples
                    without any distortion is called the Nyquist rate of
                    sampling. Mathematically,
                  </p>
                  <p>
                    <strong>NyquistRate (fN) = 2fm</strong>
                  </p>
                  <p>
                    where <strong>fm</strong> is the maximum frequency component
                    present in the signal.
                  </p>
                  <ul>
                    <li>
                      If the signal is sampled at the rate greater than the
                      Nyquist rate, then the signal is called{" "}
                      <strong>over sampled</strong>.
                    </li>
                    <li>
                      If the signal is sampled at the rate less than its Nyquist
                      rate, then it is said to be <strong>under sampled</strong>
                      .
                    </li>
                  </ul>

                  <h3>Nyquist Interval</h3>
                  <p>
                    When the rate of sampling is equal to the Nyquist rate, then
                    the time interval between any two adjacent samples is called
                    the Nyquist interval.
                  </p>
                  <p>Mathematically, the Nyquist interval is given by:</p>
                  <p>{`\\[
                    \\text{interval} = \\frac{1}{f_N} = \\frac{1}{2f_m}
                    \\]`}</p>

                  <h5>Quantizations:</h5>
                  <p>
                    While the sampled signal {`\\( x(nT_s) \\)`} is discrete in
                    time, it has continuous amplitude in the range between the
                    minimum and maximum values. But, since the digital systems
                    have a finite word length or a finite number of bits
                    assigned to the digital signals, the analog voltage range
                    should be discretized and quantized to a finite number of
                    voltage intervals.
                  </p>
                  <img
                    src="../static/images/quantization.png"
                    className="image-centered"
                    alt="Quantization Diagram"
                    style={{ width: "80%" }}
                  />

                  <h2>Type of Uniform Quantizers</h2>
                  <p>
                    There are two types of uniform quantizers: mid-tread and
                    mid-rise. The names are based on the shape of the
                    input-output function of the quantizer, which looks like a
                    stairway. The mid-tread type has an output value of zero at
                    the origin, and the number of output levels is odd. The
                    mid-rise type has a gap at the origin, and the number of
                    output levels is even. The following figure shows the
                    difference between the two types.
                  </p>

                  <div className="columns">
                    <img
                      src="../static/images/midrise.png"
                      alt="Mid-Rise Quantizer"
                      style={{ width: "50%" }}
                    />
                    <img
                      src="../static/images/midt.png"
                      alt="Mid-Tread Quantizer"
                      style={{ width: "50%" }}
                    />
                  </div>

                  <p>
                    The mid-tread type is more suitable for signals that have a
                    high probability of being zero, such as speech signals. The
                    mid-rise type is more suitable for signals that have a
                    uniform distribution, such as image signals. The performance
                    of a uniform quantizer depends on the number of output
                    levels, the step size, and the statistical characteristics
                    of the input signal.
                  </p>
                </div>
              </MathJaxContext>
            ),
          },
        ],
      },
    ],
    [dispatch]
  );
};

export type { Topic as BaseTopic };
