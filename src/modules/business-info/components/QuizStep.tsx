"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { QUIZ_QUESTIONS, QuizResult } from "../types";

interface QuizStepProps {
  onComplete: (level: string) => void;
  onBack: () => void;
}

export default function QuizStep({ onComplete, onBack }: QuizStepProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [result, setResult] = useState<QuizResult | null>(null);

  const question = QUIZ_QUESTIONS[currentQuestion];
  const progress = ((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100;

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === null) return;

    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);

    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {

      const correctAnswers = newAnswers.reduce((count, answer, index) => {
        return answer === QUIZ_QUESTIONS[index].correctAnswer
          ? count + 1
          : count;
      }, 0);

      let level = "Pemula";
      if (correctAnswers >= 10) level = "Ahli";
      else if (correctAnswers >= 7) level = "Lanjutan";
      else if (correctAnswers >= 5) level = "Menengah";

      const quizResult: QuizResult = {
        score: (correctAnswers / QUIZ_QUESTIONS.length) * 100,
        level,
        correctAnswers,
        totalQuestions: QUIZ_QUESTIONS.length,
      };

      setResult(quizResult);
      setQuizCompleted(true);
    }
  };

  const handleCompleteQuiz = () => {
    if (result) {
      onComplete(result.level);
    }
  };

  // Handle back to previous question or pre-quiz
  const handleBack = () => {
    if (currentQuestion > 0) {
      // Go to previous question
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(answers[currentQuestion - 1] || null);
      setShowExplanation(false);
    } else {
      // Go back to pre-quiz step
      onBack();
    }
  };

  if (quizCompleted && result) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen flex items-center justify-center p-6"
      >
        <Card className="w-full max-w-2xl bg-gradient-to-br from-green-900/90 to-blue-900/90 border-green-500/20">
          <CardHeader className="text-center pb-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 rounded-full mb-4">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-3xl font-bold text-white mb-2">
                Kuis Selesai! 🎉
              </CardTitle>
              <p className="text-gray-300">
                Berdasarkan hasil kuis, tingkat literasi keuangan Anda adalah:
              </p>
            </motion.div>
          </CardHeader>

          <CardContent className="space-y-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-6"
            >
              <div className="p-6 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-lg border border-green-500/30">
                <h3 className="text-4xl font-bold text-green-400 mb-2">
                  {result.level}
                </h3>
                <p className="text-xl text-white">
                  Skor: {result.correctAnswers}/{result.totalQuestions} (
                  {Math.round(result.score)}%)
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center justify-center space-x-2 p-3 bg-green-500/10 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-green-400">
                    Benar: {result.correctAnswers}
                  </span>
                </div>
                <div className="flex items-center justify-center space-x-2 p-3 bg-red-500/10 rounded-lg">
                  <XCircle className="w-5 h-5 text-red-400" />
                  <span className="text-red-400">
                    Salah: {result.totalQuestions - result.correctAnswers}
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex justify-between pt-4"
            >
              <Button
                type="button"
                variant="outline"
                onClick={onBack}
                className="flex items-center gap-2 border-white/20 text-white hover:bg-white/10 bg-transparent"
              >
                <ArrowLeft className="w-4 h-4" />
                Kembali
              </Button>

              <Button
                onClick={handleCompleteQuiz}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white"
              >
                Lanjut
                <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex items-center justify-center p-6"
    >
      <Card className="w-full max-w-2xl bg-gradient-to-br from-slate-900/90 to-purple-900/90 border-purple-500/20">
        <CardHeader className="pb-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Brain className="w-6 h-6 text-purple-400" />
                <span className="text-purple-400 font-medium">
                  Kuis Literasi Keuangan
                </span>
              </div>
              <span className="text-gray-400 text-sm">
                {currentQuestion + 1}/{QUIZ_QUESTIONS.length}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
            <CardTitle className="text-2xl font-bold text-white">
              {question.question}
            </CardTitle>
          </motion.div>
        </CardHeader>

        <CardContent className="space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-3"
          >
            {question.options.map((option, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                onClick={() => handleAnswerSelect(index)}
                disabled={selectedAnswer !== null}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-300 ${
                  selectedAnswer === null
                    ? "border-white/20 bg-white/5 hover:border-purple-400 hover:bg-purple-400/10 text-white"
                    : selectedAnswer === index
                    ? index === question.correctAnswer
                      ? "border-green-500 bg-green-500/20 text-green-100"
                      : "border-red-500 bg-red-500/20 text-red-100"
                    : index === question.correctAnswer
                    ? "border-green-500 bg-green-500/20 text-green-100"
                    : "border-gray-500 bg-gray-500/10 text-gray-400"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="w-6 h-6 flex items-center justify-center rounded-full bg-white/10 text-sm font-medium">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span>{option}</span>
                  {selectedAnswer !== null && (
                    <div className="ml-auto">
                      {index === question.correctAnswer ? (
                        <CheckCircle className="w-5 h-5 text-green-400" />
                      ) : selectedAnswer === index ? (
                        <XCircle className="w-5 h-5 text-red-400" />
                      ) : null}
                    </div>
                  )}
                </div>
              </motion.button>
            ))}
          </motion.div>

          <AnimatePresence>
            {showExplanation && question.explanation && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg"
              >
                <p className="text-blue-100 text-sm">
                  <strong>Penjelasan:</strong> {question.explanation}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex justify-between pt-4"
          >
            <Button
              type="button"
              variant="outline"
              onClick={handleBack}
              disabled={selectedAnswer !== null}
              className="flex items-center gap-2 border-white/20 text-white hover:bg-white/10 disabled:opacity-50 bg-transparent"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali
            </Button>

            <Button
              onClick={handleNextQuestion}
              disabled={selectedAnswer === null}
              className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white disabled:opacity-50"
            >
              {currentQuestion < QUIZ_QUESTIONS.length - 1
                ? "Soal Berikutnya"
                : "Selesai"}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
