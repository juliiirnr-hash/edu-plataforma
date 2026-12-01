# Tasks

## 1. Component Structure

- [x] 1.1 Create quiz component directory and base QuizComponent.tsx file with TypeScript interfaces for props and verify the file exists at src/components/quiz/QuizComponent.tsx
- [x] 1.2 Define TypeScript interfaces for QuizItem, QuizOption, and QuizComponentProps based on the Zod schema from C-02 and verify the interfaces compile without errors

## 2. Quiz Rendering

- [x] 2.1 Implement rendering of multiple quiz questions with radio buttons for each option (2-4 options per question) and verify the component renders all questions when given a quiz array
- [x] 2.2 Implement progress counter display (e.g., "2/5 preguntas") at the top of the component and verify the counter updates correctly as questions are completed
- [x] 2.3 Add Tailwind CSS classes for styling the quiz container, questions, options, and progress counter in dark mode and verify the visual styling matches the dark mode theme

## 3. Validation Logic

- [x] 3.1 Implement state management for selected option per question (selectedOption, isSubmitted, isCorrect) and verify state updates correctly when user selects an option
- [x] 3.2 Implement "Verificar" button that is disabled until an option is selected and verify the button enables/disables based on selection state
- [x] 3.3 Implement validation logic that compares selected option with the `correct` field from the JSON and verify the validation returns correct/incorrect status accurately
- [x] 3.4 Implement "Reintentar" button for incorrect answers that clears selection and allows re-answering and verify the user can retry without limit

## 4. Feedback Visual

- [x] 4.1 Implement green feedback display (¡Correcto!) with explanation when answer is correct and verify the feedback appears immediately after clicking "Verificar"
- [x] 4.2 Implement red feedback display (Incorrecto. Intenta de nuevo.) with explanation when answer is incorrect and verify the feedback appears immediately after clicking "Verificar"
- [x] 4.3 Add conditional styling for options (highlight correct option in green when submitted) and verify the visual distinction between correct and incorrect answers

## 5. Completion Tracking

- [x] 5.1 Implement state tracking for completed questions (completedQuestions array) and verify the array updates when a question is answered correctly
- [x] 5.2 Implement logic to check if all questions are completed and verify the check works correctly for quizzes with varying numbers of questions
- [x] 5.3 Implement onComplete callback invocation when all questions are answered correctly and verify the callback is called with the correct timing

## 6. EditorPanel Integration

- [x] 6.1 Update EditorPanel to import QuizComponent and verify the import compiles without errors
- [x] 6.2 Implement conditional rendering in EditorPanel to show QuizComponent when unit.type === 'teorico-quiz' and verify the component renders correctly for teorico-quiz units
- [x] 6.3 Verify EditorPanel still renders LabComponent for laboratorio units and does not render QuizComponent for those units

## 7. Tests

- [x] 7.1 Write unit tests for quiz rendering (verify all questions render, options display correctly) and verify all tests pass
- [x] 7.2 Write unit tests for validation logic (correct answer, incorrect answer, reattempt) and verify all tests pass
- [x] 7.3 Write unit tests for state management (selected option, isSubmitted, isCorrect, completedQuestions) and verify all tests pass
- [x] 7.4 Write unit tests for onComplete callback invocation and verify the callback is called only when all questions are completed
- [x] 7.5 Write integration test for EditorPanel conditional rendering (teorico-quiz vs laboratorio) and verify the test passes

## 8. Documentation

- [x] 8.1 Add JSDoc comments to QuizComponent.tsx documenting props, state, and behavior and verify the comments are present and accurate
- [x] 8.2 Update AGENTS.md if any new project-specific conventions are introduced (none expected for this change) and verify no changes are needed or the file is updated appropriately - No changes needed
