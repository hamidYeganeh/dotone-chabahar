import { AdaptiveSlider } from "./adaptive-slider";
export default function AdaptiveSliderDemo() {
  return (
    <div className="mx-auto flex w-full max-w-sm">
      <AdaptiveSlider
        label="Value"
        min={100}
        max={800}
        step={50}
        defaultValue={300}
      />
    </div>
  );
}
