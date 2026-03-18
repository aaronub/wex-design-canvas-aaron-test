# WexFloatLabel Demo

This file contains the implementation examples for the WexFloatLabel component.

```tsx
import * as React from "react";
import { WexFloatLabel, WexInputNumber } from "@wex/components-react/form-inputs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Eye, EyeOff } from "lucide-react";

export default function WexFloatLabelDemo() {
    const [showPassword, setShowPassword] = React.useState(false);
    const [value, setValue] = React.useState("");

  return (
    <>
            {/* WITH DIFFERENT INPUTS */}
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
            <WexFloatLabel>
              <WexFloatLabel.Input>
                <WexInputNumber floatLabel />
              </WexFloatLabel.Input>
              <WexFloatLabel.Label>Quantity</WexFloatLabel.Label>
            </WexFloatLabel>
            <WexFloatLabel>
              <WexFloatLabel.Input>
                <WexInputNumber mode="currency" currency="USD" locale="en-US" floatLabel />
              </WexFloatLabel.Input>
              <WexFloatLabel.Label>Price</WexFloatLabel.Label>
            </WexFloatLabel>

            {/* SIZES */}
            <WexFloatLabel size="sm">
              <WexFloatLabel.Input>
                <Input />
              </WexFloatLabel.Input>
              <WexFloatLabel.Label>Small</WexFloatLabel.Label>
            </WexFloatLabel>

            <WexFloatLabel size="md">
              <WexFloatLabel.Input>
                <Input />
              </WexFloatLabel.Input>
              <WexFloatLabel.Label>Medium (Default)</WexFloatLabel.Label>
            </WexFloatLabel>

            <WexFloatLabel size="lg">
              <WexFloatLabel.Input>
                <Input />
              </WexFloatLabel.Input>
              <WexFloatLabel.Label>Large</WexFloatLabel.Label>
            </WexFloatLabel>

            {/* INPUT NUMBER EXAMPLES */}
            <WexFloatLabel>
              <WexFloatLabel.Input>
                <WexInputNumber defaultValue={100} floatLabel />
              </WexFloatLabel.Input>
              <WexFloatLabel.Label>Amount</WexFloatLabel.Label>
            </WexFloatLabel>
            <WexFloatLabel>
              <WexFloatLabel.Input>
                <WexInputNumber defaultValue={5} showButtons buttonLayout="stacked" min={0} max={99} floatLabel />
              </WexFloatLabel.Input>
              <WexFloatLabel.Label>Quantity</WexFloatLabel.Label>
            </WexFloatLabel>
            <WexFloatLabel>
              <WexFloatLabel.Input>
                <WexInputNumber defaultValue={25} suffix="%" floatLabel />
              </WexFloatLabel.Input>
              <WexFloatLabel.Label>Discount</WexFloatLabel.Label>
            </WexFloatLabel>
            <WexFloatLabel>
              <WexFloatLabel.Input>
                <WexInputNumber defaultValue={1500} mode="currency" currency="EUR" locale="de-DE" floatLabel />
              </WexFloatLabel.Input>
              <WexFloatLabel.Label>Total Price</WexFloatLabel.Label>
            </WexFloatLabel>

            {/* TEXTAREA */}
            <WexFloatLabel>
              <WexFloatLabel.Input>
                <Textarea className="h-14 pt-5 pb-2 min-h-[100px] resize-none" />
              </WexFloatLabel.Input>
              <WexFloatLabel.Label>Description</WexFloatLabel.Label>
            </WexFloatLabel>
  
            {/* Password with toggle visibility example */}
            <WexFloatLabel>
                <WexFloatLabel.Input>
                    <Input 
                    type={showPassword ? "text" : "password"} 
                    className="pr-10"
                    />
                </WexFloatLabel.Input>
                <WexFloatLabel.Label>Password</WexFloatLabel.Label>
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors min-h-6 min-w-6 flex items-center justify-center"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
            </WexFloatLabel>

            {/* Controlled example component */}
            <div className="w-full max-w-sm space-y-4">
                <WexFloatLabel>
                    <WexFloatLabel.Input>
                        <Input 
                            value={value} 
                            onChange={(e) => setValue(e.target.value)} 
                        />
                    </WexFloatLabel.Input>
                    <WexFloatLabel.Label>Type something...</WexFloatLabel.Label>
                </WexFloatLabel>
                <p className="text-sm text-muted-foreground">
                Current value: {value ? `"${value}"` : "(empty)"}
                </p>
            </div>

    </>
  );
}
```
