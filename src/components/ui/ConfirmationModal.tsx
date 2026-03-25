import React, { useEffect, useState } from "react";
import { ConfirmationState } from "../systems/confirmationQueue";
import { AlertTriangle, Trash2 } from "lucide-react";
import { Button } from "./Button";

export function ConfirmationModal({ state, onAcknowledge, onConfirm, onCancel }: {
  state: ConfirmationState;
  onAcknowledge: () => void;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!state.current) return null;

  const isSecondStage = state.stage === 'second';

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[200] backdrop-blur-sm">
      <div className={`bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm transform transition-all ${
        isSecondStage ? 'ring-2 ring-red-500' : 'ring-2 ring-amber-500'
      }`}>
        
        {/* Icon and Header */}
        <div className="flex items-start space-x-4 mb-4">
          <div className={`flex-shrink-0 p-3 rounded-lg ${
            isSecondStage ? 'bg-red-100' : 'bg-amber-100'
          }`}>
            {isSecondStage ? (
              <Trash2 className="w-6 h-6 text-red-600" />
            ) : (
              <AlertTriangle className="w-6 h-6 text-amber-600" />
            )}
          </div>
          <div className="flex-1">
            <h2 className={`text-lg font-bold ${
              isSecondStage ? 'text-red-900' : 'text-amber-900'
            }`}>
              {state.current.title}
            </h2>
          </div>
        </div>

        {/* Message */}
        <div className={`mb-6 text-sm ${
          isSecondStage ? 'text-red-700' : 'text-amber-700'
        }`}>
          <p>
            {isSecondStage ? state.current.secondWarning : state.current.firstWarning}
          </p>
        </div>

        {/* Countdown Timer (Second Stage Only) */}
        {isSecondStage && state.timeRemaining !== undefined && (
          <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-xs text-red-600 font-mono">
              Auto-dismiss in {state.timeRemaining}s
            </p>
            {/* Simple countdown bar */}
            <div className="mt-2 w-full bg-red-200 rounded-full h-1 overflow-hidden">
              <div 
                className="bg-red-600 h-full transition-all"
                style={{ width: `${(state.timeRemaining / 3) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex space-x-3">
          {!isSecondStage ? (
            <>
              <Button 
                variant="ghost" 
                onClick={onCancel}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button 
                variant="primary"
                onClick={onAcknowledge}
                className="flex-1 bg-amber-600 hover:bg-amber-700 text-white"
              >
                Yes, continue
              </Button>
            </>
          ) : (
            <>
              <Button 
                variant="outline"
                disabled
                className="flex-1 opacity-50 cursor-not-allowed"
              >
                Cancel
              </Button>
              <Button 
                variant="primary"
                onClick={onConfirm}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold"
              >
                🗑️ Delete
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
