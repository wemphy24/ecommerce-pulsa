export const CardBenefit = ({ title, description, Icon }) => {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="p-3 bg-indigo-500/10 rounded-full">
        <div className="p-3 bg-indigo-500/20 rounded-full">
          <Icon className="size-8 text-indigo-500" />
        </div>
      </div>
      <p className="text-2xl font-medium text-primary">{title}</p>
      <p className="text-center text-lg">{description}</p>
    </div>
  );
};
