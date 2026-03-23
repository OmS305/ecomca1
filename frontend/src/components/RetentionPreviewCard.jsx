import Card from './Card';
import Badge from './Badge';

const RetentionPreviewCard = ({
  channel,
  title,
  preheader,
  audience,
  body,
  cta,
  accent = 'from-gray-900 to-gray-700',
}) => {
  return (
    <Card className="border border-gray-200 p-0 shadow-md">
      <div className={`h-2 w-full rounded-t-2xl bg-gradient-to-r ${accent}`} />
      <div className="space-y-5 p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">{channel}</p>
            <h3 className="mt-2 text-lg font-semibold text-gray-900">{title}</h3>
          </div>
          <Badge variant="default">{audience}</Badge>
        </div>

        <div className="rounded-2xl bg-beige-50 p-4">
          <p className="text-xs uppercase tracking-[0.16em] text-gray-500">Preview</p>
          <p className="mt-3 text-sm font-medium text-gray-900">{preheader}</p>
          <p className="mt-3 text-sm leading-6 text-gray-600">{body}</p>
          <button
            type="button"
            className="mt-4 rounded-xl bg-gray-900 px-4 py-2 text-sm font-medium text-white"
          >
            {cta}
          </button>
        </div>
      </div>
    </Card>
  );
};

export default RetentionPreviewCard;
