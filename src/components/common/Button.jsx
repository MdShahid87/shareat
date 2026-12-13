/**
 * Implements a reusable UI component with consistent Shareat styling and accessible interaction.
 */
const variants = {
  primary:
    "bg-green-800 text-white hover:bg-green-900 focus-visible:ring-green-700",
  secondary:
    "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 focus-visible:ring-green-700",
  subtle: "text-green-800 hover:bg-green-50 focus-visible:ring-green-700",
  danger: "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-600",
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  size = "md",
  className = "",
  children,
  type = "button",
  ...props
}) {
  const sizes = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-2.5 text-sm",
    lg: "px-5 py-3 text-base",
  };
  return (
    <Component
      {...(Component === "button" ? { type } : {})}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant] ?? variants.primary} ${sizes[size] ?? sizes.md} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
