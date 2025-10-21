"use client"

import { useState } from "react"
import { ChevronRight, ChevronLeft } from "lucide-react"

interface WizardStep {
  id: string
  label: string
  options: string[]
}

interface ProductFinderWizardProps {
  onSubmit?: (answers: Record<string, string>) => void
}

export function ProductFinderWizard({ onSubmit }: ProductFinderWizardProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})

  const steps: WizardStep[] = [
    {
      id: "skin_type",
      label: "Loại da của bạn?",
      options: ["Thường", "Khô", "Dầu", "Hỗn hợp", "Nhạy cảm"],
    },
    {
      id: "procedure",
      label: "Thủ thuật đã làm gần đây?",
      options: ["Laser", "Peel", "Lăn kim", "PRP", "Không có"],
    },
    {
      id: "goal",
      label: "Mục tiêu chính?",
      options: ["Phục hồi", "Dưỡng ẩm", "Chống nắng", "Chống lão hoá", "Làm dịu"],
    },
  ]

  const step = steps[currentStep]
  const progress = ((currentStep + 1) / steps.length) * 100

  const handleSelect = (option: string) => {
    const newAnswers = { ...answers, [step.id]: option }
    setAnswers(newAnswers)

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onSubmit?.(newAnswers)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-2xl font-serif font-bold text-ink">{step.label}</h2>
          <span className="text-sm text-muted-foreground">
            {currentStep + 1} / {steps.length}
          </span>
        </div>
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-deep-green to-tea-green transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {step.options.map((option) => (
          <button
            key={option}
            onClick={() => handleSelect(option)}
            className={`p-4 rounded-xl border-2 transition-smooth font-medium ${
              answers[step.id] === option
                ? "border-gold bg-gold/10 text-ink"
                : "border-border hover:border-gold text-muted-foreground"
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      {/* Navigation */}
      <div className="flex gap-4 justify-between">
        <button
          onClick={handleBack}
          disabled={currentStep === 0}
          className="flex items-center gap-2 px-6 py-3 rounded-lg border border-border hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-smooth"
        >
          <ChevronLeft className="w-4 h-4" />
          Quay lại
        </button>
        <button
          onClick={() => handleSelect(answers[step.id] || "")}
          disabled={!answers[step.id]}
          className="flex items-center gap-2 px-6 py-3 rounded-lg bg-deep-green text-white hover:bg-deep-green/90 disabled:opacity-50 disabled:cursor-not-allowed transition-smooth"
        >
          {currentStep === steps.length - 1 ? "Xem gợi ý" : "Tiếp tục"}
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
