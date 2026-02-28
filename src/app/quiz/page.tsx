"use client";

import { useState } from 'react';
import { QUIZ_QUESTIONS } from '@/lib/firebase-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Crown, CheckCircle2, XCircle, RefreshCcw } from 'lucide-react';

export default function QuizPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const { toast } = useToast();

  const handleAnswer = (idx: number) => {
    const isCorrect = idx === QUIZ_QUESTIONS[currentStep].correctIndex;
    if (isCorrect) {
      setScore(prev => prev + 1);
      toast({ title: "✅ Correct!", duration: 1000 });
    } else {
      toast({ title: "❌ Wrong answer", variant: "destructive", duration: 1000 });
    }

    setAnswers(prev => [...prev, idx]);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setScore(0);
    setAnswers([]);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="container mx-auto px-4 py-24 max-w-xl text-center">
        <Card className="border-none shadow-2xl p-8 space-y-6">
          <div className="flex justify-center">
            <Crown className="w-20 h-20 text-secondary fill-secondary animate-bounce" />
          </div>
          <h1 className="text-4xl font-bold">Quiz Complete!</h1>
          <div className="text-6xl font-black text-primary">
            {score} / {QUIZ_QUESTIONS.length}
          </div>
          <p className="text-lg text-muted-foreground">
            {score === QUIZ_QUESTIONS.length 
              ? "Ultimate Mastery! You are a true Firebase Hero." 
              : score > 3 
              ? "Great job! You're well on your way to mastery." 
              : "Keep studying! Firebase has a lot of powerful features to learn."}
          </p>
          <Button onClick={resetQuiz} size="lg" className="w-full h-14 text-lg">
            <RefreshCcw className="mr-2 h-5 w-5" /> Retake Quiz
          </Button>
        </Card>
      </div>
    );
  }

  const currentQuestion = QUIZ_QUESTIONS[currentStep];

  return (
    <div className="container mx-auto px-4 py-24 max-w-2xl">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold mb-2">Knowledge Quiz</h1>
          <p className="text-muted-foreground">Test your Firebase expertise</p>
        </div>
        <div className="text-right font-mono font-bold text-primary">
          Question {currentStep + 1} of {QUIZ_QUESTIONS.length}
        </div>
      </div>

      <Card className="border-none shadow-xl">
        <CardHeader>
          <CardTitle className="text-xl leading-relaxed">
            {currentQuestion.question}
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3">
          {currentQuestion.options.map((option, idx) => (
            <Button 
              key={idx} 
              variant="outline" 
              className="h-auto py-4 px-6 text-left justify-start text-base border-2 hover:border-primary hover:bg-primary/5 whitespace-normal"
              onClick={() => handleAnswer(idx)}
            >
              <div className="flex-1">{option}</div>
            </Button>
          ))}
        </CardContent>
        <CardFooter className="bg-muted/50 py-4 flex justify-between items-center text-sm font-medium">
          <span className="text-muted-foreground">Accuracy is key</span>
          <span className="text-primary">Current Score: {score}</span>
        </CardFooter>
      </Card>
    </div>
  );
}