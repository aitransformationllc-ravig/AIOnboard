interface ProgressBarProps {
  progress: number;
  className?: string;
  color?: 'blue' | 'green' | 'yellow' | 'red';
}

const colorClasses = {
  blue: 'bg-ibm-blue',
  green: 'bg-success-green',
  yellow: 'bg-warning-yellow',
  red: 'bg-error-red'
};

export default function ProgressBar({ 
  progress, 
  className = "w-16 h-2", 
  color = 'blue' 
}: ProgressBarProps) {
  const clampedProgress = Math.min(Math.max(progress, 0), 100);
  
  return (
    <div className={`bg-gray-200 rounded-full ${className}`}>
      <div 
        className={`${colorClasses[color]} h-full rounded-full transition-all duration-300 ease-out`}
        style={{ width: `${clampedProgress}%` }}
      />
    </div>
  );
}
