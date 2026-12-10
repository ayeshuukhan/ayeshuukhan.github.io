import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

const ThemeControls = () => {
  const { theme, chooseTheme } = useTheme();

  const modeButton = (value: "light" | "dark", label: string, Icon: typeof Sun) => (
    <button
      type="button"
      onClick={(e) => chooseTheme(value, e)}
      aria-label={label}
      aria-pressed={theme === value}
      title={label}
      className={`p-1.5 transition-colors duration-300 ${
        theme === value
          ? "bg-foreground text-background"
          : "text-foreground/60 hover:text-foreground"
      }`}
    >
      <Icon
        className={`w-4 h-4 transition-transform duration-500 motion-reduce:transition-none ${
          theme === value ? "rotate-0 scale-100" : "-rotate-90 scale-75"
        }`}
      />
    </button>
  );

  return (
    <div role="group" aria-label="Theme" className="flex border border-foreground/40">
      {modeButton("light", "Light theme", Sun)}
      {modeButton("dark", "Dark theme", Moon)}
    </div>
  );
};

export default ThemeControls;