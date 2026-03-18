# WexInputMask Demo

This file contains the implementation examples for the WexInputMask component.

```tsx
import * as React from "react";
import { WexInputMask, WexFloatLabel } from "@wex/components-react/form-inputs";

export default function WexInputMaskDemo() {
  const [value, setValue] = React.useState<string>("");

  return (
    <>
      {/* MASK PATTERNS */}
      {/* Mask characters:
      9 - Numeric (0-9)
      a - Alphabetic (A-Z, a-z)
      * - Alphanumeric (0-9, A-Z, a-z)
      Any other character is treated as a literal */}
      <WexInputMask
        mask="99999-9999"
        value={Value}
        onValueChange={(val) => setValue(val)}
        aria-label="Value"
        className="font-mono"
      />
      <p className="text-xs text-muted-foreground">
        Mask: 99999-9999 | Value: {value || "(empty)"}
      </p>

      <WexInputMask
        mask="(999) 999-9999"
        value={Value}
        onValueChange={(val) => setValue(val)}
        aria-label="Value"
        className="font-mono"
      />
      <p className="text-xs text-muted-foreground">
        Mask: (999) 999-9999 | Value: {value || "(empty)"}
      </p>

      <WexInputMask
        mask="a*999a99-9"
        value={Value}
        onValueChange={(val) => setValue(val)}
        aria-label="Value number with mixed characters"
        className="font-mono"
      />
      <p className="text-xs text-muted-foreground">
        Mask: a*999a99-9 | Value: {value || "(empty)"}
      </p>

      <WexInputMask
        mask="99/99/9999"
        value={Value}
        onValueChange={(val) => setValue(val)}
        aria-label="Value input"
        className="font-mono"
      />
      <p className="text-xs text-muted-foreground">
        Mask: 99/99/9999 | Value: {value || "(empty)"}
      </p>

      {/* FLOAT LABEL */}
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


      {/* SIZES */}
      <WexInputMask
        mask="(999) 999-9999"
        inputSize="sm"
        aria-label="Small size input"
      />

      <WexInputMask
        mask="(999) 999-9999"
        inputSize="md"
        aria-label="Medium size input"
      />

      <WexInputMask
        mask="(999) 999-9999"
        inputSize="lg"
        aria-label="Large size input"
      />

      {/* VARIANTS */}
      <WexInputMask
        mask="999999999"
        variant="filled"
        aria-label="Filled variant input"
      />

      {/* STATES */}
      <WexInputMask
        mask="(999) 999-9999"
        value={value}
        onValueChange={(val) => setValue(val)}
        invalid={invalidValue.length < 10}
        aria-label="Required phone field"
        aria-invalid={value.length < 10}
      />
      {value.length < 10 ? (
        <p className="text-xs text-destructive dark:text-red-400">Please enter a complete phone number</p>
      ) : (
        <p className="text-xs text-success">✓ Valid</p>
      )}

      <WexInputMask
        mask="999999999"
        defaultValue="123456789"
        disabled
        aria-label="Disabled value"
      />

      {/* SLOT CHARACTER */}
      <WexInputMask
        mask="99/99/9999"
        slotChar="_"
        aria-label="Default slot character"
      />

      <WexInputMask
        mask="99/99/9999"
        slotChar="-"
        aria-label="Custom slot character dash"
      />
    </>
  );
}
```
