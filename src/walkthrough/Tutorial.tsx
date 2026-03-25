import React, { useState } from "react";
import { TUTORIAL_STEPS } from "./tutorialSteps";
import { TUTORIAL_EXAMPLES } from "./tutorialExamples";
import { useLicense } from "../hooks/useLicense";
import { useAppState } from "../state/appStore";
import { X, ChevronRight, ChevronLeft, CheckCircle2, BookOpen, Plus } from "lucide-react";
import { Button } from "../components/ui/Button";
import { useToast } from "../hooks/useToast";

export function Tutorial({ onClose }: { onClose: () => void }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const { isPro } = useLicense();
  const { dispatch } = useAppState();
  const toast = useToast();

  const step = TUTORIAL_STEPS[currentStepIndex];
  const isLastStep = currentStepIndex === TUTORIAL_STEPS.length - 1;

  const handleNext = () => {
    if (isLastStep) {
      onClose();
    } else {
      setCurrentStepIndex(i => i + 1);
    }
  };

  const handlePrev = () => {
    setCurrentStepIndex(i => Math.max(0, i - 1));
  };

  const handleCopyExample = (example: any) => {
    const item = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      ...example,
      lastUpdated: new Date().toISOString()
    };
    dispatch({ type: "ADD_ITEM", item });
    toast.success(`Added ${example.name} to your inventory!`);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 flex items-center justify-center z-[100] p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-teal-600 text-white p-6 relative">
          <button onClick={onClose} className="absolute top-4 right-4 text-teal-200 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-3 mb-2">
            <div className="bg-white/20 p-2 rounded-lg">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold">ShelfSignal Guide</h2>
          </div>
          <div className="flex space-x-1 mt-4">
            {TUTORIAL_STEPS.map((_, idx) => (
              <div 
                key={idx} 
                className={`h-1.5 flex-1 rounded-full ${idx <= currentStepIndex ? 'bg-white' : 'bg-teal-700'}`}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-8 flex-1 overflow-y-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
          
          <div className="prose prose-teal max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              {step.content}
            </p>
            
            {isPro && step.proContent && (
              <div className="bg-gradient-to-r from-teal-50 to-emerald-50 border border-teal-100 rounded-xl p-4 mb-6 flex items-start">
                <CheckCircle2 className="w-5 h-5 text-teal-600 mr-3 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-teal-900 font-medium m-0">{step.proContent}</p>
              </div>
            )}

            {step.id === "add-item" && (
              <div className="mt-8">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Try adding these examples:</h4>
                <div className="space-y-3">
                  {TUTORIAL_EXAMPLES.map((ex, i) => (
                    <div key={i} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-200 hover:border-teal-300 transition-colors">
                      <div>
                        <div className="font-medium text-gray-900">{ex.name}</div>
                        <div className="text-xs text-gray-500">Uses {ex.usageRate}/day • Reorder at {ex.reorderThreshold} days</div>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => handleCopyExample(ex)} className="flex-shrink-0">
                        <Plus className="w-4 h-4 mr-1" /> Add
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t bg-gray-50 flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={handlePrev} 
            disabled={currentStepIndex === 0}
            className={currentStepIndex === 0 ? 'invisible' : ''}
          >
            <ChevronLeft className="w-4 h-4 mr-2" /> Back
          </Button>
          
          <Button variant="primary" onClick={handleNext} className="bg-teal-600 hover:bg-teal-700 text-white px-8">
            {isLastStep ? "Get Started" : "Next"} {!isLastStep && <ChevronRight className="w-4 h-4 ml-2" />}
          </Button>
        </div>

      </div>
    </div>
  );
}
