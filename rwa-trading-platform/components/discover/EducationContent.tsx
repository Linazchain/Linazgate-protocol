'use client';
import React from 'react';
import { BookOpen, PlayCircle, GraduationCap } from 'lucide-react';
import { Badge } from '@/components/shared/Badge';
import { ProgressBar } from '@/components/shared/ProgressBar';

type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
type ContentType = 'course' | 'video' | 'guide';

interface Course {
  id: string; title: string; type: ContentType; difficulty: Difficulty;
  duration: string; lessons?: number; progress?: number; description: string;
}

const COURSES: Course[] = [
  { id: '1', title: 'Intro to Real-World Asset Tokenization', type: 'course', difficulty: 'Beginner', duration: '45 min', lessons: 8, progress: 62, description: 'Learn how physical assets are brought on-chain.' },
  { id: '2', title: 'How to Trade RWA Tokens Safely', type: 'video', difficulty: 'Beginner', duration: '12 min', description: 'A walkthrough of order types, slippage, and risk management.' },
  { id: '3', title: 'DeFi Yield Strategies for RWA Holders', type: 'guide', difficulty: 'Intermediate', duration: '20 min', description: 'Stake, farm, and lend your RWA tokens for maximum yield.' },
  { id: '4', title: 'Advanced On-Chain Analysis for RWA Markets', type: 'course', difficulty: 'Advanced', duration: '2h', lessons: 14, description: 'On-chain metrics, liquidity analysis, and alpha generation.' },
];

const typeIcon: Record<ContentType, React.ReactNode> = {
  course: <GraduationCap className="w-4 h-4" />,
  video:  <PlayCircle className="w-4 h-4" />,
  guide:  <BookOpen className="w-4 h-4" />,
};

const diffVariant: Record<Difficulty, 'success' | 'warning' | 'danger'> = {
  Beginner: 'success', Intermediate: 'warning', Advanced: 'danger',
};

export const EducationContent: React.FC = () => (
  <div className="space-y-3 px-4">
    {COURSES.map(course => (
      <div key={course.id} className="p-4 rounded-2xl bg-midnight-800/60 border border-midnight-700 hover:border-midnight-600 transition-colors cursor-pointer active:scale-[0.99]">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sage-500/20 text-sage-400 flex items-center justify-center">
              {typeIcon[course.type]}
            </div>
            <Badge variant={diffVariant[course.difficulty]} size="sm">{course.difficulty}</Badge>
          </div>
          <span className="text-xs text-charcoal-600">{course.duration}{course.lessons ? ` · ${course.lessons} lessons` : ''}</span>
        </div>
        <p className="text-sm font-semibold text-charcoal-100 mb-1">{course.title}</p>
        <p className="text-xs text-charcoal-500 mb-3">{course.description}</p>
        {course.progress !== undefined && (
          <div>
            <div className="flex justify-between text-[10px] text-charcoal-600 mb-1">
              <span>Progress</span><span>{course.progress}%</span>
            </div>
            <ProgressBar value={course.progress} color="sage" size="xs" />
          </div>
        )}
      </div>
    ))}
  </div>
);
export default EducationContent;
