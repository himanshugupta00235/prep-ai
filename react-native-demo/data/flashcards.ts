/** Sample interview flashcards — mirrors topics from the main Flutter app. */

export interface Flashcard {
  id: string;
  topic: string;
  question: string;
  answer: string;
}

export const flashcards: Flashcard[] = [
  {
    id: "1",
    topic: "Data Structures",
    question: "What is the time complexity of searching in a balanced BST?",
    answer:
      "O(log n). A balanced binary search tree halves the search space at each level, giving logarithmic lookup time.",
  },
  {
    id: "2",
    topic: "System Design",
    question: "Why would you choose a message queue over direct API calls?",
    answer:
      "Message queues decouple producers and consumers, improve fault tolerance, and smooth out traffic spikes by buffering work.",
  },
  {
    id: "3",
    topic: "Behavioral",
    question: "Describe a time you resolved a conflict within your team.",
    answer:
      "Use the STAR method: Situation, Task, Action, Result. Focus on empathy, communication, and a constructive outcome.",
  },
  {
    id: "4",
    topic: "Algorithms",
    question: "When is dynamic programming preferable to a greedy approach?",
    answer:
      "When the problem has overlapping sub-problems and optimal substructure but the greedy-choice property does not hold.",
  },
  {
    id: "5",
    topic: "Flutter / Mobile",
    question: "What is the difference between StatelessWidget and StatefulWidget?",
    answer:
      "A StatelessWidget is immutable and rebuilds only when its parent changes. A StatefulWidget owns mutable State that can trigger rebuilds independently.",
  },
];

