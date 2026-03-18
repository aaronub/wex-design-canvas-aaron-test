# WexMultiSelect Demo

This file contains the implementation examples for the WexMultiSelect component.

```tsx
import * as React from "react";
import { WexMultiSelect, WexFloatLabel } from "@wex/components-react/form-inputs";

const cities = [
  { label: "New York", value: "ny" },
  { label: "Los Angeles", value: "la" },
  { label: "Chicago", value: "chi" },
  { label: "Houston", value: "hou" },
  { label: "Phoenix", value: "phx" },
  { label: "Philadelphia", value: "phi" },
  { label: "San Antonio", value: "sa" },
  { label: "San Diego", value: "sd" },
];

const groupedCities = [
  { label: "New York", value: "ny", group: "East Coast" },
  { label: "Boston", value: "bos", group: "East Coast" },
  { label: "Philadelphia", value: "phi", group: "East Coast" },
  { label: "Los Angeles", value: "la", group: "West Coast" },
  { label: "San Francisco", value: "sf", group: "West Coast" },
  { label: "Seattle", value: "sea", group: "West Coast" },
  { label: "Chicago", value: "chi", group: "Midwest" },
  { label: "Detroit", value: "det", group: "Midwest" },
];

const citiesWithDisabled = [
  { label: "New York", value: "ny" },
  { label: "Los Angeles", value: "la" },
  { label: "Chicago", value: "chi", disabled: true },
  { label: "Houston", value: "hou" },
  { label: "Phoenix", value: "phx", disabled: true },
];

export default function WexMultiSelectDemo() {
  const [overviewValue, setOverviewValue] = React.useState<string[]>([]);
  const [commaValue, setCommaValue] = React.useState<string[]>(["ny", "la"]);
  const [chipsValue, setChipsValue] = React.useState<string[]>(["ny", "la"]);
  const [maxLabelsValue, setMaxLabelsValue] = React.useState<string[]>(["ny", "la", "chi", "hou"]);
  const [filterValue, setFilterValue] = React.useState<string[]>([]);
  const [selectAllValue, setSelectAllValue] = React.useState<string[]>([]);
  const [filterSelectAllValue, setFilterSelectAllValue] = React.useState<string[]>([]);
  const [floatDefaultValue, setFloatDefaultValue] = React.useState<string[]>([]);
  const [floatFilledValue, setFloatFilledValue] = React.useState<string[]>([]);
  const [floatChipsValue, setFloatChipsValue] = React.useState<string[]>(["ny"]);
  const [floatFilterValue, setFloatFilterValue] = React.useState<string[]>([]);
  const [sizesSmValue, setSizesSmValue] = React.useState<string[]>([]);
  const [sizesMdValue, setSizesMdValue] = React.useState<string[]>([]);
  const [sizesLgValue, setSizesLgValue] = React.useState<string[]>([]);
  const [variantFilledValue, setVariantFilledValue] = React.useState<string[]>([]);
  const [invalidValue, setInvalidValue] = React.useState<string[]>([]);
  const [disabledOptionsValue, setDisabledOptionsValue] = React.useState<string[]>([]);
  const [groupedValue, setGroupedValue] = React.useState<string[]>([]);

  return (
    <>
      {/* OVERVIEW */}
      <WexMultiSelect
        options={cities}
        value={overviewValue}
        onValueChange={setOverviewValue}
        placeholder="Select cities..."
        aria-label="Select cities"
      />
      <p className="text-xs text-muted-foreground">
        Selected: {overviewValue.length > 0 ? overviewValue.join(", ") : "(none)"}
      </p>

      {/* DISPLAY MODES */}
      <WexMultiSelect
        options={cities}
        value={commaValue}
        onValueChange={setCommaValue}
        display="comma"
        placeholder="Select cities..."
        aria-label="Comma display mode"
        maxSelectedLabels={6}
      />
      <p className="text-xs text-muted-foreground">
        Shows comma-separated labels: "Item1, Item2, Item3"
      </p>

      <WexMultiSelect
        options={cities}
        value={chipsValue}
        onValueChange={setChipsValue}
        display="chips"
        placeholder="Select cities..."
        aria-label="Chips display mode"
      />
      <p className="text-xs text-muted-foreground">
        Shows removable badge chips
      </p>

      <WexMultiSelect
        options={cities}
        value={maxLabelsValue}
        onValueChange={setMaxLabelsValue}
        placeholder="Select cities..."
        aria-label="Max labels demo"
        maxSelectedLabels={6}
      />
      <p className="text-xs text-muted-foreground">
        When more than 6 items are selected, shows "X items selected" instead
      </p>

      {/* FILTER */}
      <WexMultiSelect
        options={cities}
        value={filterValue}
        onValueChange={setFilterValue}
        filter
        filterPlaceholder="Search cities..."
        placeholder="Select cities..."
        aria-label="Searchable multi-select"
      />
      <p className="text-xs text-muted-foreground">
        Type to filter the options list
      </p>

      {/* SELECT ALL */}
      <WexMultiSelect
        options={cities}
        value={selectAllValue}
        onValueChange={setSelectAllValue}
        showSelectAll
        selectAllLabel="Select All Cities"
        placeholder="Select cities..."
        aria-label="Multi-select with select all"
      />
      <p className="text-xs text-muted-foreground">
        Use the checkbox to select/deselect all
      </p>

      <WexMultiSelect
        options={cities}
        value={filterSelectAllValue}
        onValueChange={setFilterSelectAllValue}
        filter
        showSelectAll
        placeholder="Select cities..."
        aria-label="Multi-select with filter and select all"
      />

      {/* FLOAT LABEL */}
      <WexFloatLabel>
        <WexFloatLabel.Input>
          <WexMultiSelect
            options={cities}
            value={floatDefaultValue}
            onValueChange={setFloatDefaultValue}
            floatLabel
            aria-label="Cities with float label"
          />
        </WexFloatLabel.Input>
        <WexFloatLabel.Label>Select Cities</WexFloatLabel.Label>
      </WexFloatLabel>

      <WexFloatLabel>
        <WexFloatLabel.Input>
          <WexMultiSelect
            options={cities}
            value={floatFilledValue}
            onValueChange={setFloatFilledValue}
            variant="filled"
            floatLabel
            aria-label="Cities with float label filled"
          />
        </WexFloatLabel.Input>
        <WexFloatLabel.Label>Select Cities</WexFloatLabel.Label>
      </WexFloatLabel>

      <WexFloatLabel>
        <WexFloatLabel.Input>
          <WexMultiSelect
            options={cities}
            value={floatChipsValue}
            onValueChange={setFloatChipsValue}
            display="chips"
            floatLabel
            aria-label="Chips with float label"
            maxSelectedLabels={6}
          />
        </WexFloatLabel.Input>
        <WexFloatLabel.Label>Select Cities</WexFloatLabel.Label>
      </WexFloatLabel>

      <WexFloatLabel>
        <WexFloatLabel.Input>
          <WexMultiSelect
            options={cities}
            value={floatFilterValue}
            onValueChange={setFloatFilterValue}
            filter
            floatLabel
            aria-label="Filter with float label"
          />
        </WexFloatLabel.Input>
        <WexFloatLabel.Label>Select Cities</WexFloatLabel.Label>
      </WexFloatLabel>

      {/* SIZES */}
      <WexMultiSelect
        options={cities}
        value={sizesSmValue}
        onValueChange={setSizesSmValue}
        size="sm"
        placeholder="Select cities..."
        aria-label="Small size multi-select"
      />

      <WexMultiSelect
        options={cities}
        value={sizesMdValue}
        onValueChange={setSizesMdValue}
        size="md"
        placeholder="Select cities..."
        aria-label="Medium size multi-select"
      />

      <WexMultiSelect
        options={cities}
        value={sizesLgValue}
        onValueChange={setSizesLgValue}
        size="lg"
        placeholder="Select cities..."
        aria-label="Large size multi-select"
      />

      {/* VARIANTS */}
      <WexMultiSelect
        options={cities}
        value={variantFilledValue}
        onValueChange={setVariantFilledValue}
        variant="filled"
        placeholder="Select cities..."
        aria-label="Filled variant multi-select"
      />

      {/* STATES */}
      <WexMultiSelect
        options={cities}
        value={invalidValue}
        onValueChange={setInvalidValue}
        invalid={invalidValue.length < 2}
        placeholder="Select cities..."
        aria-label="Invalid state multi-select"
      />
      {invalidValue.length < 2 ? (
        <p className="text-xs text-destructive dark:text-red-400">Please select at least 2 cities</p>
      ) : (
        <p className="text-xs text-success">✓ Valid</p>
      )}

      <WexMultiSelect
        options={cities}
        value={["ny", "la"]}
        disabled
        placeholder="Select cities..."
        aria-label="Disabled multi-select"
      />

      <WexMultiSelect
        options={citiesWithDisabled}
        value={disabledOptionsValue}
        onValueChange={setDisabledOptionsValue}
        placeholder="Select cities..."
        aria-label="Multi-select with disabled options"
      />
      <p className="text-xs text-muted-foreground">
        Chicago and Phoenix are disabled
      </p>

      {/* GROUPED OPTIONS */}
      <WexMultiSelect
        options={groupedCities}
        value={groupedValue}
        onValueChange={setGroupedValue}
        showSelectAll
        filter
        placeholder="Select cities..."
        aria-label="Grouped multi-select"
      />
      <p className="text-xs text-muted-foreground">
        Options are grouped by region
      </p>
    </>
  );
}
```
