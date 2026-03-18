# WexInputNumber Demo

This file contains the implementation examples for the WexInputNumber component.

```tsx
import * as React from "react";
import { WexInputNumber, WexFloatLabel } from "@wex/components-react/form-inputs";

export default function WexInputNumberDemo() {
  const [basicValue, setBasicValue] = React.useState<number | null>(42);
  const [currencyValue, setCurrencyValue] = React.useState<number | null>(1500);
  const [percentValue, setPercentValue] = React.useState<number | null>(25);
  const [quantityValue, setQuantityValue] = React.useState<number | null>(1);
  const [boundedValue, setBoundedValue] = React.useState<number | null>(50);
  const [invalidDemoValue, setInvalidDemoValue] = React.useState<number | null>(null);

  return (
    <>
      {/* OVERVIEW */}
      <WexInputNumber
        value={basicValue}
        onValueChange={setBasicValue}
      />
      <p className="text-xs text-muted-foreground">Value: {basicValue ?? "null"}</p>

      {/* NUMERALS */}
      <WexInputNumber
        defaultValue={42723}
        maxFractionDigits={0}
        aria-label="Integer only value"
      />

      <WexInputNumber
        defaultValue={58151}
        useGrouping={false}
        aria-label="Number without grouping"
      />

      <WexInputNumber
        defaultValue={2351.35}
        minFractionDigits={2}
        maxFractionDigits={5}
        aria-label="Decimal value with fraction digits"
      />

      <WexInputNumber
        value={boundedValue}
        onValueChange={setBoundedValue}
        min={0}
        max={100}
        aria-label="Bounded value between 0 and 100"
      />
      <p className="text-xs text-muted-foreground">Value: {boundedValue}</p>

      {/* CURRENCY */}
      <WexInputNumber
        value={currencyValue}
        onValueChange={setCurrencyValue}
        mode="currency"
        currency="USD"
        locale="en-US"
        aria-label="Price in US dollars"
      />

      <WexInputNumber
        defaultValue={2500}
        mode="currency"
        currency="EUR"
        locale="de-DE"
        aria-label="Price in Euros"
      />

      <WexInputNumber
        defaultValue={4250}
        mode="currency"
        currency="INR"
        currencyDisplay="code"
        locale="en-IN"
        aria-label="Price in Indian Rupees"
      />

      <WexInputNumber
        defaultValue={5002}
        mode="currency"
        currency="JPY"
        locale="ja-JP"
        aria-label="Price in Japanese Yen"
      />

      {/* PREFIX & SUFFIX */}
      <WexInputNumber
        defaultValue={99}
        prefix="$"
        aria-label="Price with dollar prefix"
      />

      <WexInputNumber
        defaultValue={20}
        suffix=" mi"
        aria-label="Distance in miles"
      />

      <WexInputNumber
        value={percentValue}
        onValueChange={setPercentValue}
        suffix="%"
        min={0}
        max={100}
        aria-label="Discount percentage"
      />

      <WexInputNumber
        defaultValue={24}
        suffix=" months"
        aria-label="Expiry duration in months"
      />

      <WexInputNumber
        defaultValue={10}
        prefix="↑ "
        suffix="°C"
        aria-label="Temperature change in Celsius"
      />

      <WexInputNumber
        defaultValue={75}
        suffix=" kg"
        aria-label="Weight in kilograms"
      />

      {/* BUTTONS */}
      <WexInputNumber
        value={quantityValue}
        onValueChange={setQuantityValue}
        showButtons
        buttonLayout="stacked"
        min={1}
        max={99}
        aria-label="Quantity with stacked buttons"
      />

      <WexInputNumber
        defaultValue={5}
        showButtons
        buttonLayout="horizontal"
        min={0}
        max={20}
        aria-label="Quantity with horizontal buttons"
      />

      <WexInputNumber
        defaultValue={50}
        showButtons
        buttonLayout="stacked"
        step={5}
        min={0}
        max={100}
        aria-label="Value with step increment of 5"
      />

      <WexInputNumber
        defaultValue={25}
        showButtons
        buttonLayout="horizontal"
        mode="currency"
        currency="USD"
        locale="en-US"
        step={5}
        min={5}
        max={500}
        aria-label="Donation amount in US dollars"
      />

      {/* SIZES */}
      <WexInputNumber
        defaultValue={100}
        inputSize="sm"
        showButtons
        buttonLayout="stacked"
        aria-label="Small size input"
      />

      <WexInputNumber
        defaultValue={100}
        inputSize="md"
        showButtons
        buttonLayout="stacked"
        aria-label="Medium size input"
      />

      <WexInputNumber
        defaultValue={100}
        inputSize="lg"
        showButtons
        buttonLayout="stacked"
        aria-label="Large size input"
      />

      {/* VARIANTS */}
      <WexInputNumber
        defaultValue={50}
        variant="filled"
        aria-label="Filled variant input"
      />

      {/* FLOAT LABEL */}
      <WexFloatLabel>
        <WexFloatLabel.Input>
          <WexInputNumber defaultValue={10} floatLabel />
        </WexFloatLabel.Input>
        <WexFloatLabel.Label>Quantity</WexFloatLabel.Label>
      </WexFloatLabel>

      <WexFloatLabel>
        <WexFloatLabel.Input>
          <WexInputNumber
            defaultValue={5}
            showButtons
            buttonLayout="stacked"
            min={1}
            max={99}
            floatLabel
          />
        </WexFloatLabel.Input>
        <WexFloatLabel.Label>Items</WexFloatLabel.Label>
      </WexFloatLabel>

      {/* STATES */}
      <WexInputNumber
        value={invalidDemoValue}
        onValueChange={setInvalidDemoValue}
        invalid={invalidDemoValue === null}
        placeholder="Enter amount"
        aria-label="Required amount field"
        aria-invalid={invalidDemoValue === null}
      />
      {invalidDemoValue === null ? (
        <p className="text-xs text-destructive dark:text-red-400">This field is required</p>
      ) : (
        <p className="text-xs text-success">✓ Valid</p>
      )}

      <WexInputNumber
        defaultValue={100}
        disabled
        showButtons
        buttonLayout="stacked"
        aria-label="Disabled read only value"
      />
    </>
  );
}
```
