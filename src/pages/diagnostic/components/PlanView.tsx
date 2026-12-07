type PlanGoal = {
  id: number;
  title: string;
  description: string | null;
};

type PlanTask = {
  id: number;
  goal_id: number;
  title: string;
  description: string | null;
  priority: string;
  subject_name: string | null;
};

type Props = {
  goals: PlanGoal[];
  tasks: PlanTask[];
};

const priorityStyles: Record<string, string> = {
  high: 'bg-accent-100 text-accent-900',
  medium: 'bg-secondary-100 text-secondary-900',
  low: 'bg-background-100 text-foreground-600',
};

const priorityLabels: Record<string, string> = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

export default function PlanView({ goals, tasks }: Props) {
  return (
    <div className="mt-6">
      {goals.length === 0 ? (
        <p className="text-sm text-foreground-500">No goals generated yet.</p>
      ) : (
        <div className="space-y-5">
          {goals.map((goal) => {
            const goalTasks = tasks.filter((t) => t.goal_id === goal.id);
            return (
              <div key={goal.id} className="rounded-lg border border-background-200 bg-white p-5">
                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-lg bg-primary-100 text-primary-700 flex items-center justify-center shrink-0">
                    <i className="ri-flag-line"></i>
                  </span>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground-950">{goal.title}</h3>
                    {goal.description && (
                      <p className="mt-1 text-sm text-foreground-600">{goal.description}</p>
                    )}
                  </div>
                </div>

                {goalTasks.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {goalTasks.map((task) => (
                      <li
                        key={task.id}
                        className="flex items-start justify-between gap-3 rounded-md border border-background-200 bg-background-50 px-4 py-3"
                      >
                        <div className="flex items-start gap-3">
                          <i className="ri-checkbox-blank-circle-line text-primary-500 mt-0.5"></i>
                          <div>
                            <p className="text-sm font-medium text-foreground-800">
                              {task.title}
                              {task.subject_name && (
                                <span className="text-foreground-500"> — {task.subject_name}</span>
                              )}
                            </p>
                            {task.description && (
                              <p className="mt-0.5 text-xs text-foreground-500">{task.description}</p>
                            )}
                          </div>
                        </div>
                        <span
                          className={`text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${
                            priorityStyles[task.priority] ?? priorityStyles.medium
                          }`}
                        >
                          {priorityLabels[task.priority] ?? task.priority}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}