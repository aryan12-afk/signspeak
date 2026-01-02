import React, { useState, useEffect, useRef } from 'react';
import '../styles/SignVisualizer.css';

const SignVisualizer = ({ sequence = [], isPlaying, onComplete }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [progress, setProgress] = useState(0);
    const timerRef = useRef(null);
    const DISPLAY_DURATION = 1500; // Time per sign in ms

    // Reset when sequence changes
    useEffect(() => {
        setCurrentIndex(0);
        setProgress(0);
    }, [sequence]);

    useEffect(() => {
        if (isPlaying && sequence.length > 0) {
            // Start playback loop
            let startTime = Date.now();

            const animate = () => {
                const elapsed = Date.now() - startTime;
                const newProgress = Math.min((elapsed / DISPLAY_DURATION) * 100, 100);
                setProgress(newProgress);

                if (elapsed < DISPLAY_DURATION) {
                    timerRef.current = requestAnimationFrame(animate);
                } else {
                    // Move to next sign
                    if (currentIndex < sequence.length - 1) {
                        setCurrentIndex(prev => prev + 1);
                        startTime = Date.now(); // Reset timer for next sign
                        timerRef.current = requestAnimationFrame(animate);
                    } else {
                        // Sequence complete
                        if (onComplete) onComplete();
                        setProgress(100);
                    }
                }
            };

            timerRef.current = requestAnimationFrame(animate);

            return () => {
                if (timerRef.current) cancelAnimationFrame(timerRef.current);
            };
        } else {
            console.log('Playback paused or empty sequence');
            setProgress(0);
        }
    }, [isPlaying, currentIndex, sequence, onComplete]);

    if (!sequence || sequence.length === 0) {
        return <div className="sign-visualizer-empty">No signs to display</div>;
    }

    const currentSign = sequence[currentIndex];

    // Safe check if currentSign is undefined (shouldn't happen if logic is correct)
    if (!currentSign) return null;

    return (
        <div className="sign-visualizer">
            <div className="visual-display">
                {currentSign.visual ? (
                    <img
                        src={currentSign.visual}
                        alt={`ASL Sign for ${currentSign.name}`}
                        className="sign-image"
                    />
                ) : (
                    <div className="visual-placeholder">
                        <span className="placeholder-icon">📷</span>
                        <p>No visual available for "{currentSign.name}"</p>
                    </div>
                )}

                <div className="sign-label-overlay">
                    <span className="current-sign-name">{currentSign.name}</span>
                    <span className="sequence-counter">{currentIndex + 1} / {sequence.length}</span>
                </div>
            </div>

            {/* Progress Bar for Current Sign */}
            <div className="playback-progress-container">
                <div
                    className="playback-progress-bar"
                    style={{ width: `${progress}%` }}
                />
            </div>

            {/* Sequence Timeline */}
            <div className="sequence-timeline">
                {sequence.map((sign, index) => (
                    <div
                        key={index}
                        className={`timeline-dot ${index === currentIndex ? 'active' : ''} ${index < currentIndex ? 'completed' : ''}`}
                        onClick={() => {
                            // innovative: allow clicking to jump to sign
                            setCurrentIndex(index);
                            setProgress(0);
                        }}
                        title={sign.name}
                    />
                ))}
            </div>
        </div>
    );
};

export default SignVisualizer;
