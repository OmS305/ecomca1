import { useEffect, useState } from 'react';
import Card from './Card';
import Badge from './Badge';

const OnboardingProgressCard = ({ steps = [], progress = 0, businessName = '' }) => {
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setAnimatedProgress(progress);
    }, 120);

    return () => window.clearTimeout(timer);
  }, [progress]);

  return (
    <Card className="overflow-hidden border border-gold-400/30 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white shadow-xl">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <Badge className="bg-white/12 text-white" variant="default">
              First Login Journey
            </Badge>
            <span className="text-sm text-white/70">Activation checklist for {businessName}</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight">Onboarding progress</h2>
          <p className="mt-3 text-sm leading-6 text-white/75">
            Complete GST verification, final profile details, and the first order to unlock a fully active buying account.
          </p>
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between text-sm text-white/70">
              <span>Account activation</span>
              <span>{progress}% complete</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-white/10">
              <div
                className="crm-progress-stripe h-full rounded-full bg-gradient-to-r from-gold-400 via-amber-300 to-gold-500 transition-all duration-1000 ease-out"
                style={{ width: `${animatedProgress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.key}
              className={`rounded-2xl border p-4 transition-transform duration-300 ${
                step.complete
                  ? 'border-emerald-300/30 bg-white/10'
                  : 'border-white/10 bg-white/5'
              }`}
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-semibold">
                  0{index + 1}
                </span>
                <Badge
                  className={step.complete ? 'bg-emerald-400/15 text-emerald-100' : 'bg-white/10 text-white'}
                  variant="default"
                >
                  {step.complete ? 'Done' : 'Pending'}
                </Badge>
              </div>
              <p className="font-semibold text-white">{step.label}</p>
              <p className="mt-2 text-sm leading-6 text-white/70">{step.helperText}</p>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default OnboardingProgressCard;
