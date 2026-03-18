import React from 'react';
import { WexButton } from "@wex/components-react/actions";
import { WexInput, WexTextarea, WexCheckbox, WexSwitch, WexFloatLabel, WexInputMask, WexListbox, type ListboxOptionData } from "@wex/components-react/form-inputs";
import { WexLabel } from "@wex/components-react/form-structure";
import { WexCard } from "@wex/components-react/layout";
import { Input } from "@/components/ui/input";

const cities: ListboxOptionData[] = [
  { label: "New York", value: "ny" },
  { label: "Los Angeles", value: "la" },
  { label: "Chicago", value: "chi" },
  { label: "Houston", value: "hou" },
  { label: "Phoenix", value: "phx" },
  { label: "San Diego", value: "sd" },
];

const citiesWithDisabled: ListboxOptionData[] = [
  { label: "New York", value: "ny" },
  { label: "Los Angeles", value: "la" },
  { label: "Chicago", value: "chi", disabled: true },
  { label: "Houston", value: "hou" },
  { label: "Phoenix", value: "phx", disabled: true },
  { label: "San Diego", value: "sd" },
];

export default function App() {
  const [phoneValue, setPhoneValue] = React.useState<string>("");
  const [zipValue, setZipValue] = React.useState<string>("");
  const [dateValue, setDateValue] = React.useState<string>("");
  const [cityValue, setCityValue] = React.useState<string | null>(null);
  const [multiCityValue, setMultiCityValue] = React.useState<string[]>([]);
  const [disabledCityValue, setDisabledCityValue] = React.useState<string | null>(null);

  return (
    <div className="min-h-screen p-8 bg-gray-50 dark:bg-slate-900">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl mb-2 dark:text-white">
            WEX Components Demo
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Buttons and Input Components
          </p>
        </div>

        {/* Buttons Section */}
        <WexCard className="p-6">
          <h2 className="text-2xl mb-6 dark:text-white">Buttons</h2>
          
          {/* Button Variants */}
          <div className="mb-8">
            <h3 className="text-lg mb-4 dark:text-white">Button Variants</h3>
            <div className="flex flex-wrap gap-3">
              <WexButton>Default Button</WexButton>
              <WexButton variant="outline">Outline Button</WexButton>
              <WexButton variant="ghost">Ghost Button</WexButton>
              <WexButton variant="link">Link Button</WexButton>
            </div>
          </div>

          {/* Button Intents */}
          <div className="mb-8">
            <h3 className="text-lg mb-4 dark:text-white">Button Intents</h3>
            <div className="flex flex-wrap gap-3">
              <WexButton intent="primary">Primary</WexButton>
              <WexButton intent="secondary">Secondary</WexButton>
              <WexButton intent="destructive">Destructive</WexButton>
              <WexButton intent="success">Success</WexButton>
              <WexButton intent="info">Info</WexButton>
              <WexButton intent="warning">Warning</WexButton>
              <WexButton intent="help">Help</WexButton>
            </div>
          </div>

          {/* Button Sizes */}
          <div className="mb-8">
            <h3 className="text-lg mb-4 dark:text-white">Button Sizes</h3>
            <div className="flex flex-wrap items-center gap-3">
              <WexButton size="sm">Small</WexButton>
              <WexButton>Default</WexButton>
              <WexButton size="lg">Large</WexButton>
            </div>
          </div>

          {/* Variant + Intent Combinations */}
          <div>
            <h3 className="text-lg mb-4 dark:text-white">Variant + Intent Combinations</h3>
            <div className="flex flex-wrap gap-3">
              <WexButton variant="outline" intent="primary">Outline Primary</WexButton>
              <WexButton variant="outline" intent="destructive">Outline Destructive</WexButton>
              <WexButton variant="ghost" intent="success">Ghost Success</WexButton>
              <WexButton variant="ghost" intent="warning">Ghost Warning</WexButton>
            </div>
          </div>
        </WexCard>

        {/* Input Section */}
        <WexCard className="p-6">
          <h2 className="text-2xl mb-6 dark:text-white">Input Components</h2>
          
          {/* Text Inputs */}
          <div className="mb-8 space-y-4 max-w-md">
            <div>
              <WexLabel htmlFor="input1">Text Input</WexLabel>
              <WexInput id="input1" placeholder="Enter text here..." />
            </div>

            <div>
              <WexLabel htmlFor="input2">Email Input</WexLabel>
              <WexInput id="input2" type="email" placeholder="email@example.com" />
            </div>

            <div>
              <WexLabel htmlFor="input3">Password Input</WexLabel>
              <WexInput id="input3" type="password" placeholder="Enter password" />
            </div>

            <div>
              <WexLabel htmlFor="input4">Disabled Input</WexLabel>
              <WexInput id="input4" placeholder="Disabled input" disabled />
            </div>
          </div>

          {/* Textarea */}
          <div className="mb-8 space-y-4 max-w-md">
            <div>
              <WexLabel htmlFor="textarea1">Textarea</WexLabel>
              <WexTextarea 
                id="textarea1" 
                placeholder="Enter multiple lines of text..."
                rows={4}
              />
            </div>
          </div>

          {/* Checkbox and Switch */}
          <div className="mb-8 space-y-4">
            <h3 className="text-lg mb-4 dark:text-white">Checkbox & Switch</h3>
            
            <div className="flex items-center gap-2">
              <WexCheckbox id="check1" />
              <WexLabel htmlFor="check1">Accept terms and conditions</WexLabel>
            </div>

            <div className="flex items-center gap-2">
              <WexCheckbox id="check2" defaultChecked />
              <WexLabel htmlFor="check2">Send email notifications</WexLabel>
            </div>

            <div className="flex items-center gap-2">
              <WexSwitch id="switch1" />
              <WexLabel htmlFor="switch1">Enable dark mode</WexLabel>
            </div>

            <div className="flex items-center gap-2">
              <WexSwitch id="switch2" defaultChecked />
              <WexLabel htmlFor="switch2">Enable notifications</WexLabel>
            </div>
          </div>
        </WexCard>

        {/* Float Label Section */}
        <WexCard className="p-6">
          <h2 className="text-2xl mb-6 dark:text-white">Float Label Inputs</h2>
          
          <div className="space-y-6 max-w-md">
            <WexFloatLabel>
              <WexFloatLabel.Input>
                <Input type="text" />
              </WexFloatLabel.Input>
              <WexFloatLabel.Label>Full Name</WexFloatLabel.Label>
            </WexFloatLabel>

            <WexFloatLabel>
              <WexFloatLabel.Input>
                <Input type="email" />
              </WexFloatLabel.Input>
              <WexFloatLabel.Label>Email Address</WexFloatLabel.Label>
            </WexFloatLabel>

            <WexFloatLabel size="sm">
              <WexFloatLabel.Input>
                <Input />
              </WexFloatLabel.Input>
              <WexFloatLabel.Label>Small Size</WexFloatLabel.Label>
            </WexFloatLabel>

            <WexFloatLabel size="lg">
              <WexFloatLabel.Input>
                <Input />
              </WexFloatLabel.Input>
              <WexFloatLabel.Label>Large Size</WexFloatLabel.Label>
            </WexFloatLabel>
          </div>
        </WexCard>

        {/* Input Mask Section */}
        <WexCard className="p-6">
          <h2 className="text-2xl mb-6 dark:text-white">Input Mask</h2>
          
          <div className="space-y-6 max-w-md">
            <div>
              <WexInputMask
                mask="(999) 999-9999"
                value={phoneValue}
                onValueChange={(val) => setPhoneValue(val)}
                aria-label="Phone number"
                className="font-mono"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Mask: (999) 999-9999 | Value: {phoneValue || "(empty)"}
              </p>
            </div>

            <div>
              <WexInputMask
                mask="99999-9999"
                value={zipValue}
                onValueChange={(val) => setZipValue(val)}
                aria-label="ZIP Code"
                className="font-mono"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Mask: 99999-9999 | Value: {zipValue || "(empty)"}
              </p>
            </div>

            <div>
              <WexInputMask
                mask="99/99/9999"
                value={dateValue}
                onValueChange={(val) => setDateValue(val)}
                aria-label="Date"
                className="font-mono"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Mask: 99/99/9999 | Value: {dateValue || "(empty)"}
              </p>
            </div>

            <div>
              <h3 className="text-sm mb-2 dark:text-white">With Float Label</h3>
              <WexFloatLabel>
                <WexFloatLabel.Input>
                  <WexInputMask
                    mask="(999) 999-9999"
                    floatLabel
                    aria-label="Phone number with float label"
                  />
                </WexFloatLabel.Input>
                <WexFloatLabel.Label>Phone Number</WexFloatLabel.Label>
              </WexFloatLabel>
            </div>

            <div>
              <h3 className="text-sm mb-2 dark:text-white">Different Sizes</h3>
              <div className="space-y-3">
                <WexInputMask
                  mask="(999) 999-9999"
                  inputSize="sm"
                  aria-label="Small size input"
                  placeholder="Small"
                />
                <WexInputMask
                  mask="(999) 999-9999"
                  inputSize="md"
                  aria-label="Medium size input"
                  placeholder="Medium (Default)"
                />
                <WexInputMask
                  mask="(999) 999-9999"
                  inputSize="lg"
                  aria-label="Large size input"
                  placeholder="Large"
                />
              </div>
            </div>
          </div>
        </WexCard>

        {/* Listbox Section */}
        <WexCard className="p-6">
          <h2 className="text-2xl mb-6 dark:text-white">Listbox</h2>
          
          <div className="space-y-6 max-w-md">
            <div>
              <h3 className="text-sm mb-2 dark:text-white">Single Selection</h3>
              <WexListbox
                options={cities}
                value={cityValue}
                onValueChange={(val) => setCityValue(val as string)}
                aria-label="Select a city"
              >
                <WexListbox.Options />
              </WexListbox>
              <p className="text-xs text-muted-foreground mt-1">
                Selected: {cityValue || "(none)"}
              </p>
            </div>

            <div>
              <h3 className="text-sm mb-2 dark:text-white">Single Selection with Checkmark</h3>
              <WexListbox
                options={cities}
                value={cityValue}
                onValueChange={(val) => setCityValue(val as string)}
                checkmark
                aria-label="Choose city with checkmark"
              >
                <WexListbox.Options />
              </WexListbox>
            </div>

            <div>
              <h3 className="text-sm mb-2 dark:text-white">Multiple Selection with Checkboxes</h3>
              <WexListbox
                options={cities}
                value={multiCityValue}
                onValueChange={(val) => setMultiCityValue(val as string[])}
                multiple
                checkbox
                aria-label="Select cities with checkboxes"
              >
                <WexListbox.Options />
              </WexListbox>
              <p className="text-xs text-muted-foreground mt-1">
                Selected: {multiCityValue.length > 0 ? multiCityValue.join(", ") : "(none)"}
              </p>
            </div>

            <div>
              <h3 className="text-sm mb-2 dark:text-white">Multiple with Select All</h3>
              <WexListbox
                options={cities}
                value={multiCityValue}
                onValueChange={(val) => setMultiCityValue(val as string[])}
                multiple
                checkbox
                aria-label="Select cities with select all"
              >
                <WexListbox.SelectAll />
                <WexListbox.Options />
              </WexListbox>
            </div>

            <div>
              <h3 className="text-sm mb-2 dark:text-white">With Search Filter</h3>
              <WexListbox
                options={cities}
                value={cityValue}
                onValueChange={(val) => setCityValue(val as string)}
                checkmark
                aria-label="Search and select city"
              >
                <WexListbox.Header>
                  <WexListbox.Filter placeholder="Search city..." />
                </WexListbox.Header>
                <WexListbox.Options />
                <WexListbox.Empty>No cities found</WexListbox.Empty>
              </WexListbox>
            </div>

            <div>
              <h3 className="text-sm mb-2 dark:text-white">With Disabled Options</h3>
              <WexListbox
                options={citiesWithDisabled}
                value={disabledCityValue}
                onValueChange={(val) => setDisabledCityValue(val as string)}
                checkmark
                aria-label="Select city with disabled options"
              >
                <WexListbox.Options />
              </WexListbox>
              <p className="text-xs text-muted-foreground mt-1">
                Chicago and Phoenix are disabled
              </p>
            </div>
          </div>
        </WexCard>

        {/* Interactive Demo */}
        <WexCard className="p-6">
          <h2 className="text-2xl mb-6 dark:text-white">Interactive Form Example</h2>
          
          <form className="space-y-4 max-w-md" onSubmit={(e) => e.preventDefault()}>
            <div>
              <WexLabel htmlFor="name">Full Name</WexLabel>
              <WexInput id="name" placeholder="John Doe" />
            </div>

            <div>
              <WexLabel htmlFor="email">Email Address</WexLabel>
              <WexInput id="email" type="email" placeholder="john@example.com" />
            </div>

            <div>
              <WexLabel htmlFor="message">Message</WexLabel>
              <WexTextarea 
                id="message" 
                placeholder="Type your message here..."
                rows={4}
              />
            </div>

            <div className="flex items-center gap-2">
              <WexCheckbox id="agree" />
              <WexLabel htmlFor="agree">I agree to the privacy policy</WexLabel>
            </div>

            <div className="flex gap-3 pt-4">
              <WexButton type="submit" intent="primary">Submit</WexButton>
              <WexButton type="button" variant="outline">Cancel</WexButton>
            </div>
          </form>
        </WexCard>
      </div>
    </div>
  );
}