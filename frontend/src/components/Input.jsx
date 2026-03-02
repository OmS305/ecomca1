const Input = ({ label, error, ...props }) => {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <input
        className={`w-full px-4 py-3 rounded-xl border ${
          error ? 'border-red-300' : 'border-gray-200'
        } focus:outline-none focus:ring-2 focus:ring-gray-800 focus:border-transparent transition-all`}
        {...props}
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default Input;
