import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import type { ProbabilityStage } from '../types';

interface ProbabilityProProps {
    backToMenu: () => void;
}

const CoinIcon: React.FC = () => <div className="text-4xl">🪙</div>;
const DieIcon: React.FC = () => <div className="text-4xl">🎲</div>;
const MarbleIcon: React.FC<{color: string}> = ({color}) => <div className={`w-8 h-8 rounded-full ${color} border-2 border-white/50`}></div>;
const SpinnerIcon: React.FC = () => <div className="text-4xl">🌀</div>;
const CardIcon: React.FC = () => <div className="text-4xl">🃏</div>;


// A simple function to compare fractional/decimal answers
const validateAnswer = (userAnswer: string, correctAnswer: number): boolean => {
    try {
        let evalAnswer: number;
        if (userAnswer.includes('/')) {
            const parts = userAnswer.split('/');
            if (parts.length !== 2) return false;
            const numerator = parseFloat(parts[0]);
            const denominator = parseFloat(parts[1]);
            if (isNaN(numerator) || isNaN(denominator) || denominator === 0) return false;
            evalAnswer = numerator / denominator;
        } else {
            evalAnswer = parseFloat(userAnswer);
            if (isNaN(evalAnswer)) return false;
        }
        // Compare with a small tolerance for floating point issues
        return Math.abs(evalAnswer - correctAnswer) < 0.01;
    } catch (e) {
        return false;
    }
};


const ProbabilityPro: React.FC<ProbabilityProProps> = ({ backToMenu }) => {
    const { addPoints } = useAppContext();
    const [currentStageIndex, setCurrentStageIndex] = useState(0);
    const [userAnswer, setUserAnswer] = useState('');
    const [feedback, setFeedback] = useState<{ message: string; type: 'correct' | 'incorrect' | 'info' } | null>(null);
    const [completedStages, setCompletedStages] = useState<boolean[]>(Array(6).fill(false));
    
    const stages: ProbabilityStage[] = useMemo(() => [
        {
            title: "Stage 1: The Sample Space",
            explanation: "The sample space is the set of all possible outcomes of an experiment. For example, flipping a coin has a sample space of {Heads, Tails}.",
            interaction: <div className="flex items-center justify-center gap-4 p-4 bg-dark-border rounded-lg"><CoinIcon /><DieIcon /><p className="text-lg">1 Coin (2 outcomes) & 1 Die (6 outcomes)</p></div>,
            question: "What is the total number of outcomes in the sample space if you flip one coin AND roll one die?",
            validate: (answer) => answer.trim() === '12',
            answerHint: "Hint: Multiply the outcomes of each event."
        },
        {
            title: "Stage 2: Simple Probability",
            explanation: "Probability is the measure of how likely an event is. It's calculated as: P(event) = (Number of favorable outcomes) / (Total number of outcomes).",
            interaction: <div className="flex items-center justify-center gap-2 p-4 bg-dark-border rounded-lg"><p>Bag of Marbles:</p><MarbleIcon color="bg-blue-500" /><MarbleIcon color="bg-blue-500" /><MarbleIcon color="bg-blue-500" /><MarbleIcon color="bg-red-500" /><MarbleIcon color="bg-red-500" /> <p>(3 Blue, 2 Red)</p></div>,
            question: "What is the probability of drawing a RED marble from the bag?",
            validate: (answer) => validateAnswer(answer, 2/5),
            answerHint: "Answer as a fraction (e.g., 1/2) or decimal (e.g., 0.5)."
        },
        {
            title: "Stage 3: Independent Events",
            explanation: "Two events are independent if the outcome of one doesn't affect the other. To find the probability of both happening, you multiply their individual probabilities: P(A and B) = P(A) * P(B).",
            interaction: <div className="flex items-center justify-center gap-4 p-4 bg-dark-border rounded-lg"><SpinnerIcon /><p>Spinner A (4 equal sections: A,B,C,D)</p><SpinnerIcon /><p>Spinner B (2 equal sections: Red, Blue)</p></div>,
            question: "What is the probability of landing on 'A' on Spinner A AND 'Red' on Spinner B?",
            validate: (answer) => validateAnswer(answer, (1/4) * (1/2)),
            answerHint: "P(A) is 1/4. P(Red) is 1/2. Multiply them."
        },
        {
            title: "Stage 4: Dependent Events",
            explanation: "Two events are dependent if the outcome of the first event affects the outcome of the second. This often happens in problems 'without replacement'.",
            interaction: <div className="flex items-center justify-center gap-4 p-4 bg-dark-border rounded-lg"><CardIcon /><p>A standard 52-card deck. Imagine you draw one King and DON'T put it back.</p></div>,
            question: "After drawing one King, there are 51 cards left and 3 Kings left. What is the probability the SECOND card you draw is also a King?",
            validate: (answer) => validateAnswer(answer, 3/51),
            answerHint: "Favorable outcomes (3 Kings) / Total outcomes (51 cards)."
        },
        {
            title: "Stage 5: The Addition Rule",
            explanation: "To find the probability of one event OR another occurring, you add their probabilities. For mutually exclusive events (that can't happen together), it's: P(A or B) = P(A) + P(B).",
            interaction: <div className="flex items-center justify-center gap-4 p-4 bg-dark-border rounded-lg"><DieIcon /><p>A single roll of a fair six-sided die.</p></div>,
            question: "What is the probability of rolling a 2 OR a 5?",
            validate: (answer) => validateAnswer(answer, 2/6),
            answerHint: "P(rolling a 2) is 1/6. P(rolling a 5) is 1/6. Add them."
        },
        {
            title: "Stage 6: Final Challenge",
            explanation: "Let's combine what you've learned! A bag contains 5 red marbles and 5 blue marbles. You draw one marble, DON'T replace it, and then draw a second.",
            interaction: <div className="flex items-center justify-center gap-2 p-4 bg-dark-border rounded-lg"><p>Bag:</p><MarbleIcon color="bg-red-500" />x5 <MarbleIcon color="bg-blue-500" />x5</div>,
            question: "What is the probability of drawing a red marble first, AND a blue marble second?",
            validate: (answer) => validateAnswer(answer, (5/10) * (5/9)),
            answerHint: "P(1st is Red) is 5/10. After that, P(2nd is Blue) is 5/9. Multiply them."
        },
    ], []);


    const currentStageData = stages[currentStageIndex];
    const isGameComplete = currentStageIndex >= stages.length;

    const handleCheckAnswer = () => {
        if (currentStageData.validate(userAnswer)) {
            setFeedback({ message: "Correct! You earned 25 points.", type: 'correct' });
            addPoints(25);
            const newCompleted = [...completedStages];
            newCompleted[currentStageIndex] = true;
            setCompletedStages(newCompleted);
        } else {
            setFeedback({ message: `Not quite. ${currentStageData.answerHint}`, type: 'incorrect' });
        }
    };

    const handleNextStage = () => {
        setFeedback(null);
        setUserAnswer('');
        setCurrentStageIndex(prev => prev + 1);
    };

    if (isGameComplete) {
        return (
             <div>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-dark-text-primary">Probability Pro</h2>
                    <button onClick={backToMenu} className="bg-dark-border text-dark-text-secondary px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">&larr; Back to Games</button>
                </div>
                <div className="bg-dark-card p-8 rounded-lg text-center">
                    <h3 className="text-3xl font-bold text-green-400 mb-4">Congratulations!</h3>
                    <p className="text-lg text-dark-text-secondary mb-6">You've completed all the stages and become a Probability Pro!</p>
                    <button onClick={() => {
                        setCurrentStageIndex(0);
                        setCompletedStages(Array(6).fill(false));
                        setFeedback(null);
                        setUserAnswer('');
                    }} className="bg-brand-secondary hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg text-lg">
                        Play Again
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-dark-text-primary">Probability Pro</h2>
                <button onClick={backToMenu} className="bg-dark-border text-dark-text-secondary px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
                    &larr; Back to Games
                </button>
            </div>

            {/* Progress Bar */}
            <div className="flex gap-1 mb-6">
                {stages.map((_, index) => (
                    <div key={index} className="flex-1 h-2 rounded-full transition-colors duration-300" style={{
                       backgroundColor: completedStages[index] ? '#34D399' : (index === currentStageIndex ? '#4F46E5' : '#374151')
                    }}></div>
                ))}
            </div>

            <div className="bg-dark-card p-6 rounded-lg">
                <h3 className="text-2xl font-bold text-brand-primary mb-3">{currentStageData.title}</h3>
                
                <div className="bg-dark-bg p-4 rounded-md mb-4">
                    <p className="text-dark-text-secondary font-semibold mb-2">LEARN:</p>
                    <p className="text-dark-text-primary">{currentStageData.explanation}</p>
                </div>

                <div className="bg-dark-bg p-4 rounded-md mb-4">
                    <p className="text-dark-text-secondary font-semibold mb-2">INTERACT:</p>
                    {currentStageData.interaction}
                </div>
                
                <div className="bg-dark-bg p-4 rounded-md">
                    <p className="text-dark-text-secondary font-semibold mb-2">SOLVE:</p>
                    <label htmlFor="answer-input" className="block text-dark-text-primary mb-2">{currentStageData.question}</label>
                    <div className="flex gap-2">
                        <input
                            id="answer-input"
                            type="text"
                            value={userAnswer}
                            onChange={(e) => setUserAnswer(e.target.value)}
                            placeholder="Your answer here"
                            disabled={feedback?.type === 'correct'}
                            className="flex-1 bg-dark-border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary text-dark-text-primary"
                        />
                         <button onClick={handleCheckAnswer} disabled={feedback?.type === 'correct'} className="bg-brand-primary text-white font-bold py-2 px-4 rounded-md hover:bg-indigo-700 disabled:bg-gray-600">
                           Check
                        </button>
                    </div>
                </div>

                {feedback && (
                    <div className={`mt-4 p-3 rounded-md text-center font-semibold ${
                        feedback.type === 'correct' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                       {feedback.message}
                    </div>
                )}
                
                {feedback?.type === 'correct' && (
                    <button onClick={handleNextStage} className="w-full mt-4 bg-brand-secondary hover:bg-purple-700 text-white font-bold py-3 rounded-lg">
                        Next Stage &rarr;
                    </button>
                )}
            </div>
        </div>
    );
};

export default ProbabilityPro;
