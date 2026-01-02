// Expanded ASL Sign Library - 16 Signs (including Namaste)
// Combines MediaPipe AI + Custom Heuristic Detection

export const SIGN_LIBRARY = {
    // ===== NUMBERS (5 signs) =====
    ONE: {
        name: '1',
        description: 'Index finger pointing up',
        category: 'number',
        pattern: 'one_finger',
        visual: 'https://placehold.co/600x400/00d4ff/ffffff?text=Sign+For+ONE'
    },
    TWO: {
        name: '2',
        description: 'Index and middle fingers up (together)',
        category: 'number',
        pattern: 'two_fingers',
        visual: 'https://placehold.co/600x400/00d4ff/ffffff?text=Sign+For+TWO'
    },
    THREE: {
        name: '3',
        description: 'Thumb, index, and middle fingers extended',
        category: 'number',
        pattern: 'three_fingers',
        visual: 'https://placehold.co/600x400/00d4ff/ffffff?text=Sign+For+THREE'
    },
    FOUR: {
        name: '4',
        description: 'Four fingers up (no thumb)',
        category: 'number',
        pattern: 'four_fingers',
        visual: 'https://placehold.co/600x400/00d4ff/ffffff?text=Sign+For+FOUR'
    },
    FIVE: {
        name: '5',
        description: 'All five fingers extended (open hand)',
        category: 'number',
        pattern: 'open_hand',
        visual: 'https://placehold.co/600x400/00d4ff/ffffff?text=Sign+For+FIVE'
    },

    // ===== COMMON GESTURES (7 signs) =====
    YES: {
        name: 'Yes',
        description: 'Thumbs up gesture',
        category: 'gesture',
        pattern: 'thumbs_up',
        visual: 'https://placehold.co/600x400/00ff88/000000?text=Sign+For+YES'
    },
    HELLO: {
        name: 'Hello',
        description: 'Open hand raised (all fingers extended)',
        category: 'gesture',
        pattern: 'hand_wave',
        visual: 'https://placehold.co/600x400/00ff88/000000?text=Sign+For+HELLO'
    },
    STOP: {
        name: 'Stop',
        description: 'Closed fist',
        category: 'gesture',
        pattern: 'fist',
        visual: 'https://placehold.co/600x400/ff4444/ffffff?text=Sign+For+STOP'
    },
    PEACE: {
        name: 'Peace',
        description: 'Index and middle fingers separated in V shape',
        category: 'gesture',
        pattern: 'peace_sign',
        visual: 'https://placehold.co/600x400/00ff88/000000?text=Sign+For+PEACE'
    },
    LOVE: {
        name: 'Love',
        description: 'Thumb, index finger and pinky extended (I Love You)',
        category: 'gesture',
        pattern: 'i_love_you',
        visual: 'https://placehold.co/600x400/ff69b4/ffffff?text=Sign+For+LOVE'
    },
    L: {
        name: 'L',
        description: 'Thumb and index finger form L shape',
        category: 'gesture',
        pattern: 'l_shape',
        visual: 'https://placehold.co/600x400/00ff88/000000?text=Sign+For+L'
    },
    Y: {
        name: 'Y',
        description: 'Thumb and pinky extended (shaka/hang loose)',
        category: 'gesture',
        pattern: 'shaka',
        visual: 'https://placehold.co/600x400/00ff88/000000?text=Sign+For+Y'
    },
    NO: {
        name: 'No',
        description: 'Thumbs down gesture',
        category: 'gesture',
        pattern: 'thumbs_down',
        visual: 'https://placehold.co/600x400/ff4444/ffffff?text=Sign+For+NO'
    }
};

// Sign categories
export const CATEGORIES = {
    number: 'Numbers (1-5)',
    gesture: 'Common Gestures'
};

// Get all signs as array
export const getAllSigns = () => Object.values(SIGN_LIBRARY);

// Get signs by category
export const getSignsByCategory = (category) =>
    getAllSigns().filter(sign => sign.category === category);

// Search signs by name
export const searchSigns = (query) =>
    getAllSigns().filter(sign =>
        sign.name.toLowerCase().includes(query.toLowerCase())
    );

// Get total count
export const getSignCount = () => Object.keys(SIGN_LIBRARY).length;
